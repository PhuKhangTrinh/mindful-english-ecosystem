import { NextRequest, NextResponse } from "next/server";
import {
  evaluateSpeakingLocally,
  findTopicSet,
  generateLocalExaminerTurn,
} from "@/lib/ieltsCoachEngine";
import { detectCanonicalIdiomsInText } from "@/lib/idiomMatcher";
import { IeltsEvaluation, IeltsPart } from "@/types";

interface IeltsCoachRequestBody {
  action: "question" | "evaluate";
  topic: string;
  topicSetId?: string;
  part?: IeltsPart;
  history?: { role: "examiner" | "user"; text: string }[];
}

function buildQuestionPrompt(
  topic: string,
  part: IeltsPart,
  history: { role: "examiner" | "user"; text: string }[],
  topicSetId?: string
): string {
  const curated = findTopicSet(topicSetId, topic);
  const transcript = history
    .slice(-8)
    .map((m) => `${m.role === "examiner" ? "Examiner" : "Candidate"}: ${m.text}`)
    .join("\n");

  const curatedHint = curated
    ? `\nCurated Ngoc Bach Topic Reference (${curated.topic}):
Part 1 examples: ${curated.part1Questions.join(" | ")}
Part 2 cue card: ${curated.part2CueCard.prompt}
Part 3 examples: ${curated.part3Questions.join(" | ")}`
    : "";

  return `You are an authentic, fair, and encouraging IELTS Speaking Examiner.
Topic / Scenario: "${topic}"
Requested Exam Format: "${part}"${curatedHint}
Transcript so far:
${transcript || "(Session just started)"}

Rules:
- Ask ONE progressive, natural IELTS Speaking question centered strictly on "${topic}" and responsive to what the Candidate just said.
- Part 1: personal habits, frequency, everyday preferences.
- Part 2: 1-2 minute "Describe..." cue card with 3-4 short bullet prompts in "cueCardBullets".
- Part 3: abstract, analytical, comparative, societal/future discussion.
- Full Mock: progress naturally from Part 1 -> Part 2 (cue card) -> Part 3 based on the transcript turn count.
- Never penalize non-native accents.

Return STRICT valid JSON (no markdown fences):
{
  "examinerQuestion": "1-3 natural sentences ending with a clear question.",
  "nextPart": "Part 1" | "Part 2" | "Part 3" | "Full Mock" | "Free Practice",
  "cueCardBullets": ["optional bullet 1", "optional bullet 2"]
}`;
}

function buildEvaluatePrompt(
  topic: string,
  history: { role: "examiner" | "user"; text: string }[],
  topicSetId?: string
): string {
  const curated = findTopicSet(topicSetId, topic);
  const transcript = history
    .map((m) => `${m.role === "examiner" ? "Examiner" : "Candidate"}: ${m.text}`)
    .join("\n");

  const vocabHint = curated
    ? `\nSuggested Topic Collocations: ${curated.vocabularyBank
        .map((v) => v.term)
        .join(", ")}`
    : "";

  const userCombined = history
    .filter((m) => m.role === "user")
    .map((m) => m.text)
    .join(" ");
  const detectedIdioms = detectCanonicalIdiomsInText(userCombined);
  const idiomHint =
    detectedIdioms.length > 0
      ? `\nCanonical Idioms Detected in Candidate Speech: ${detectedIdioms
          .map((d) => `"${d.matchedSpan}" -> ${d.canonicalForm}`)
          .join("; ")}`
      : "";

  return `You are an authentic, fair IELTS Speaking Examiner grading a candidate's responses.
Topic / Scenario: "${topic}"${vocabHint}${idiomHint}
Transcript:
${transcript}

IMPORTANT ASR & CONTEXT RECONSTRUCTION RULES:
1. First perform Context-Aware Acoustic & Semantic Reconstruction: if an isolated word is clearly a speech-to-text phonetic mishearing given the surrounding syntax and question (e.g., "math" instead of "that" in "I think math...", or "tree" instead of "three" in "tree years"), recognize the learner's intended word in "cleanIntendedTranscript" and list it in "asrGlitchesDetected" with a gentle pronunciation tip (e.g., /ð/ vs /m/), WITHOUT unfairly penalizing Lexical Resource or Grammatical Range.
2. Score fairly across the 4 official IELTS criteria: FC, LR, GRA, and P (explicitly note in "pronunciationNote" that P is estimated from text/transcript phrasing). If canonical idioms were used, praise them in Lexical Resource using their canonical dictionary form (e.g. "on the tip of sb's tongue"), and suggest 1-2 natural canonical idioms (sb/sth notation) in "c1c2Upgrades".

Return STRICT valid JSON (no markdown fences):
{
  "overallBand": <number between 4.5 and 9.0 in 0.5 increments>,
  "cleanIntendedTranscript": "The candidate's reconstructed intended response with any obvious ASR slips smoothed.",
  "asrGlitchesDetected": [
    { "heard": "raw ASR word if any", "intended": "intended word", "pronunciationTip": "gentle articulation tip" }
  ],
  "pronunciationTips": ["1-2 concise pronunciation & clarity tips"],
  "criteria": [
    { "criterion": "Fluency & Coherence (FC)", "band": <number>, "feedback": "1-2 actionable sentences" },
    { "criterion": "Lexical Resource (LR)", "band": <number>, "feedback": "1-2 actionable sentences" },
    { "criterion": "Grammatical Range & Accuracy (GRA)", "band": <number>, "feedback": "1-2 actionable sentences" },
    { "criterion": "Pronunciation (P)", "band": <number>, "feedback": "1-2 actionable sentences" }
  ],
  "pronunciationNote": "Explicit note that P is estimated from text/transcript.",
  "strengths": ["1-2 specific strengths"],
  "errors": [
    { "original": "exact or summarized slip", "improved": "natural improved version", "reason": "brief reason" }
  ],
  "suggestedCollocations": ["collocation 1", "collocation 2"],
  "c1c2Upgrades": [
    { "originalOrTopicIdea": "simple phrase or idea", "upgradedExpression": "C1-C2 collocation or idiom", "meaning": "brief meaning" }
  ],
  "sampleRewrite": "A natural Band 8.0+ upgraded model response (2-4 sentences) on this topic.",
  "encouragement": "1 warm encouraging sentence."
}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as IeltsCoachRequestBody;
    const action = body.action === "evaluate" ? "evaluate" : "question";
    const topic = (body.topic ?? "").trim() || "Effective everyday communication";
    const topicSetId = body.topicSetId;
    const part: IeltsPart = body.part ?? "Part 1";
    const history = Array.isArray(body.history) ? body.history : [];

    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    const openaiKey = process.env.OPENAI_API_KEY?.trim();
    const prompt =
      action === "evaluate"
        ? buildEvaluatePrompt(topic, history, topicSetId)
        : buildQuestionPrompt(topic, part, history, topicSetId);

    if (geminiKey) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
            geminiKey
          )}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                responseMimeType: "application/json",
                temperature: 0.5,
              },
            }),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            if (action === "evaluate") {
              const userCombined = history
                .filter((m) => m.role === "user")
                .map((m) => m.text)
                .join(" ");
              const detected = detectCanonicalIdiomsInText(userCombined);
              const evaluation: IeltsEvaluation = {
                ...parsed,
                detectedIdioms:
                  parsed.detectedIdioms ??
                  (detected.length > 0
                    ? detected.map((d) => ({
                        canonicalForm: d.canonicalForm,
                        matchedSpan: d.matchedSpan,
                        meaningEn: d.meaningEn,
                        meaningVi: d.meaningVi,
                      }))
                    : undefined),
                source: "gemini",
              };
              return NextResponse.json({ evaluation });
            }
            return NextResponse.json({ ...parsed, source: "gemini" });
          }
        }
      } catch {
        // Fall through to OpenAI or local engine
      }
    }

    if (openaiKey) {
      try {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openaiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            response_format: { type: "json_object" },
            temperature: 0.5,
            messages: [
              { role: "system", content: prompt },
              {
                role: "user",
                content:
                  action === "evaluate"
                    ? "Evaluate this speaking session."
                    : "Ask the next examiner question.",
              },
            ],
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const rawText = data?.choices?.[0]?.message?.content;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            if (action === "evaluate") {
              const userCombined = history
                .filter((m) => m.role === "user")
                .map((m) => m.text)
                .join(" ");
              const detected = detectCanonicalIdiomsInText(userCombined);
              const evaluation: IeltsEvaluation = {
                ...parsed,
                detectedIdioms:
                  parsed.detectedIdioms ??
                  (detected.length > 0
                    ? detected.map((d) => ({
                        canonicalForm: d.canonicalForm,
                        matchedSpan: d.matchedSpan,
                        meaningEn: d.meaningEn,
                        meaningVi: d.meaningVi,
                      }))
                    : undefined),
                source: "openai",
              };
              return NextResponse.json({ evaluation });
            }
            return NextResponse.json({ ...parsed, source: "openai" });
          }
        }
      } catch {
        // Fall through to local engine
      }
    }

    if (action === "evaluate") {
      const evaluation = evaluateSpeakingLocally(topic, history, topicSetId);
      return NextResponse.json({ evaluation });
    }

    const turn = generateLocalExaminerTurn(topic, part, history, topicSetId);
    return NextResponse.json({ ...turn, source: "local-engine" });
  } catch {
    return NextResponse.json(
      { error: "Unable to process IELTS coach request." },
      { status: 500 }
    );
  }
}
