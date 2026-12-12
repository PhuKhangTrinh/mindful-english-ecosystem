import { NextRequest, NextResponse } from "next/server";
import {
  analyzePragmaticsLocally,
  generateLocalCoachReply,
} from "@/lib/pragmaticEngine";
import { AccentPresetId, PolitenessAnalysis, ScenarioId } from "@/types";
import { ACCENT_PRESETS, SCENARIOS } from "@/data/content";

interface AnalyzeRequestBody {
  message: string;
  scenarioId: ScenarioId;
  accentId?: AccentPresetId;
  history?: { role: "user" | "assistant"; text: string }[];
}

function buildSystemPrompt(
  scenarioId: ScenarioId,
  accentId: AccentPresetId = "us-warm"
): string {
  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const accent =
    ACCENT_PRESETS.find((a) => a.id === accentId) ?? ACCENT_PRESETS[0];

  return `You are MindfulTalk AI, a warm, encouraging English communication coach role-playing as "${scenario.partnerName}" (${scenario.partnerRole}) in the scenario "${scenario.title}" (${scenario.subtitle}).
Focus strategy: ${scenario.focusStrategy}.
Active Voice/Register Context: ${accent.label} (${accent.culturalTip})

IMPORTANT COACHING RULES:
- Focus your analysis strictly on pragmatic tone, directness, and natural phrasing.
- Never penalize or criticize the learner for having a non-native or Vietnamese accent, minor speech-to-text transcription quirks, or regional spelling/word choices.
- Offer helpful cultural/register tips relevant to ${accent.badge} when helpful.

For the user's latest message, return STRICT valid JSON (no markdown code fences) with this exact schema:
{
  "reply": "A natural, in-character 1-3 sentence conversational response as ${scenario.partnerName}.",
  "analysis": {
    "toneLabel": "Mindful & Diplomatic" | "Neutral / Direct" | "Overly Blunt",
    "toneScore": <number 1-100>,
    "isBlunt": <boolean>,
    "flaggedPhrases": ["short label if overly blunt/direct, else empty array"],
    "culturalNuance": "1-2 sentences explaining the pragmatic/cultural nuance calmly without judgment.",
    "casualPeerAlternative": {
      "phrase": "Natural polite version for a classmate/peer",
      "softeningWords": ["exact", "softening", "substrings"]
    },
    "formalTeacherAlternative": {
      "phrase": "Polite, respectful version for a teacher/manager",
      "softeningWords": ["exact", "softening", "substrings"]
    },
    "encouragement": "1 short encouraging sentence."
  }
}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AnalyzeRequestBody;
    const message = (body.message ?? "").trim();
    const scenarioId: ScenarioId = body.scenarioId ?? "group-discussion";
    const accentId: AccentPresetId = body.accentId ?? "us-warm";

    if (!message) {
      return NextResponse.json(
        { error: "Message cannot be empty." },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    const openaiKey = process.env.OPENAI_API_KEY?.trim();

    if (geminiKey) {
      try {
        const prompt = `${buildSystemPrompt(scenarioId, accentId)}\n\nConversation so far:\n${(
          body.history ?? []
        )
          .slice(-6)
          .map((m) => `${m.role}: ${m.text}`)
          .join("\n")}\n\nLatest user message: "${message}"`;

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
            const analysis: PolitenessAnalysis = {
              originalText: message,
              ...parsed.analysis,
              source: "gemini",
            };
            return NextResponse.json({ reply: parsed.reply, analysis });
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
              { role: "system", content: buildSystemPrompt(scenarioId, accentId) },
              ...(body.history ?? []).slice(-6).map((m) => ({
                role: m.role,
                content: m.text,
              })),
              { role: "user", content: message },
            ],
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const rawText = data?.choices?.[0]?.message?.content;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            const analysis: PolitenessAnalysis = {
              originalText: message,
              ...parsed.analysis,
              source: "openai",
            };
            return NextResponse.json({ reply: parsed.reply, analysis });
          }
        }
      } catch {
        // Fall through to local engine
      }
    }

    // Out-of-the-box local pragmatic engine
    const analysis = analyzePragmaticsLocally(message, scenarioId);
    const reply = generateLocalCoachReply(message, scenarioId, analysis);

    return NextResponse.json({ reply, analysis });
  } catch {
    return NextResponse.json(
      { error: "Failed to analyze message." },
      { status: 500 }
    );
  }
}
