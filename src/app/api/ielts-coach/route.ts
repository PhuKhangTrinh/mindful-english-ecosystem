import { NextRequest, NextResponse } from "next/server";
import {
  evaluateSpeakingLocally,
  generateLocalExaminerTurn,
} from "@/lib/ieltsCoachEngine";
import { IeltsEvaluation, IeltsPart } from "@/types";

interface IeltsCoachRequestBody {
  action: "question" | "evaluate";
  topic: string;
  part?: IeltsPart;
  history?: { role: "examiner" | "user"; text: string }[];
}

function buildQuestionPrompt(
  topic: string,
  part: IeltsPart,
  history: { role: "examiner" | "user"; text: string }[]
): string {
  const transcript = history
    .slice(-8)
    .map((m) => `${m.role === "examiner" ? "Examiner" : "Candidate"}: ${m.text}`)
    .join("\n");

  return `You are a warm, encouraging IELTS Speaking Examiner & Communication Coach.
Topic / Scenario: "${topic}"
Requested Stage: "${part}"
Transcript so far:
${transcript || "(Session just started)"}

Rules:
- Ask ONE progressive, natural follow-up question centered strictly on "${topic}".
- If Stage is Part 1, ask a grounded personal/daily-life question.
- If Stage is Part 2, provide a concise cue-card prompt and 3-4 short bullet points in "cueCardBullets".
- If Stage is Part 3, ask an abstract, analytical discussion question.
- Never penalize non-native accents.

Return STRICT valid JSON (no markdown fences):
{
  "examinerQuestion": "1-3 natural sentences ending with a clear question.",
  "nextPart": "Part 1" | "Part 2" | "Part 3" | "Free Practice",
  "cueCardBullets": ["optional bullet 1", "optional bullet 2"]
}`;
}

function buildEvaluatePrompt(
  topic: string,
  history: { role: "examiner" | "user"; text: string }[]
): string {
  const transcript = history
    .map((m) => `${m.role === "examiner" ? "Examiner" : "Candidate"}: ${m.text}`)
    .join("\n");

  return `You are an encouraging IELTS Speaking Examiner & Coach.
Topic / Scenario: "${topic}"
Transcript:
${transcript}

Evaluate the Candidate's responses across the 4 IELTS criteria. Be supportive, specific, and practical.
Return STRICT valid JSON (no markdown fences):
{
  "overallBand": <number between 4.5 and 9.0 in 0.5 increments>,
  "criteria": [
    { "criterion": "Fluency & Coherence", "band": <number>, "feedback": "1-2 actionable sentences" },
    { "criterion": "Lexical Resource", "band": <number>, "feedback": "1-2 actionable sentences" },
    { "criterion": "Grammatical Range & Accuracy", "band": <number>, "feedback": "1-2 actionable sentences" },
    { "criterion": "Pronunciation & Pragmatic Naturalness", "band": <number>, "feedback": "1-2 actionable sentences" }
  ],
  "strengths": ["1-2 short strengths"],
  "c1c2Upgrades": [
    { "originalOrTopicIdea": "simple phrase or idea", "upgradedExpression": "C1-C2 collocation or idiom", "meaning": "brief meaning" }
  ],
  "sampleRewrite": "A natural Band 7.5-8.0 sample response (2-4 sentences) on this topic.",
  "encouragement": "1 warm encouraging sentence."
}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as IeltsCoachRequestBody;
    const action = body.action === "evaluate" ? "evaluate" : "question";
    const topic = (body.topic ?? "").trim() || "Effective everyday communication";
    const part: IeltsPart = body.part ?? "Part 1";
    const history = Array.isArray(body.history) ? body.history : [];

    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    const openaiKey = process.env.OPENAI_API_KEY?.trim();
    const prompt =
      action === "evaluate"
        ? buildEvaluatePrompt(topic, history)
        : buildQuestionPrompt(topic, part, history);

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
              const evaluation: IeltsEvaluation = {
                ...parsed,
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
              const evaluation: IeltsEvaluation = {
                ...parsed,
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

    // Reliable local fallback engine
    if (action === "evaluate") {
      const evaluation = evaluateSpeakingLocally(topic, history);
      return NextResponse.json({ evaluation });
    }

    const turn = generateLocalExaminerTurn(topic, part, history);
    return NextResponse.json({ ...turn, source: "local-engine" });
  } catch {
    return NextResponse.json(
      { error: "Unable to process IELTS coach request." },
      { status: 500 }
    );
  }
}
