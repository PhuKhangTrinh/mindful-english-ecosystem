import { NextRequest, NextResponse } from "next/server";
import { analyzeConfidenceLocally } from "@/lib/confidenceEngine";
import { ConfidenceReflection } from "@/types";

interface ConfidenceRequestBody {
  message: string;
  goal?: string;
}

function buildConfidencePrompt(goal?: string): string {
  return `You are the Mindful & Confidence Coach AI — a warm, supportive speaking psychology coach.
Your job is STRICTLY emotional support, vocal/expressive tone reflection, and confidence building. DO NOT grade grammar or penalize non-native/Vietnamese accents.
${goal ? `Learner's Pre-Speaking Goal: "${goal}"` : ""}

Analyze the learner's spoken/typed text for delivery cues (e.g., self-deprecating apologies like "sorry my English is bad", rushed/fragmented phrasing, hesitation fillers, or grounded self-assurance).
Return STRICT valid JSON (no markdown fences):
{
  "confidentStrengths": ["1-2 specific strengths in their tone or intent"],
  "gentleToneTips": ["1-2 gentle, encouraging tips for self-assurance and pacing"],
  "mindsetReframe": "1 warm psychological reframe to keep them calm and encouraged",
  "detectedCues": ["short cue tags if any, e.g. 'Self-deprecating apology', 'Steady pacing', else empty array"]
}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ConfidenceRequestBody;
    const message = (body.message ?? "").trim();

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
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
            geminiKey
          )}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `${buildConfidencePrompt(
                        body.goal
                      )}\n\nLearner's response: "${message}"`,
                    },
                  ],
                },
              ],
              generationConfig: {
                responseMimeType: "application/json",
                temperature: 0.6,
              },
            }),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            const reflection: ConfidenceReflection = {
              originalText: message,
              ...parsed,
              source: "gemini",
            };
            return NextResponse.json({ reflection });
          }
        }
      } catch {
        // Fallback to OpenAI or local engine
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
            temperature: 0.6,
            messages: [
              { role: "system", content: buildConfidencePrompt(body.goal) },
              { role: "user", content: message },
            ],
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const rawText = data?.choices?.[0]?.message?.content;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            const reflection: ConfidenceReflection = {
              originalText: message,
              ...parsed,
              source: "openai",
            };
            return NextResponse.json({ reflection });
          }
        }
      } catch {
        // Fallback to local engine
      }
    }

    const reflection = analyzeConfidenceLocally(message);
    return NextResponse.json({ reflection });
  } catch {
    return NextResponse.json(
      { error: "Failed to analyze confidence cues." },
      { status: 500 }
    );
  }
}
