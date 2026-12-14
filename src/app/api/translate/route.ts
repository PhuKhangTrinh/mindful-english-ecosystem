import { NextRequest, NextResponse } from "next/server";
import { INSPIRATIONAL_QUOTES } from "@/data/content";
import { TranslationResult } from "@/types";

interface TranslateRequestBody {
  text: string;
  sourceLang: "en" | "vi";
  targetLang: "en" | "vi";
}

const translationCache = new Map<string, TranslationResult>();

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as TranslateRequestBody;
    const text = (body.text ?? "").trim();
    const sourceLang = body.sourceLang === "vi" ? "vi" : "en";
    const targetLang = body.targetLang === "vi" ? "vi" : "en";

    if (!text) {
      return NextResponse.json(
        { error: "Please enter text to translate." },
        { status: 400 }
      );
    }

    if (sourceLang === targetLang) {
      return NextResponse.json({
        sourceText: text,
        translatedText: text,
        sourceLang,
        targetLang,
        source: "local-fallback",
      } satisfies TranslationResult);
    }

    const cacheKey = `${sourceLang}:${targetLang}:${text.toLowerCase()}`;
    const cached = translationCache.get(cacheKey);
    if (cached) {
      return NextResponse.json(cached);
    }

    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    const openaiKey = process.env.OPENAI_API_KEY?.trim();

    if (geminiKey) {
      try {
        const prompt = `Translate naturally from ${
          sourceLang === "en" ? "English" : "Vietnamese"
        } to ${
          targetLang === "en" ? "English" : "Vietnamese"
        }. Preserve tone and polite nuance. Return ONLY the translated text without quotes or commentary:\n\n${text}`;

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
            geminiKey
          )}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.2 },
            }),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const translatedText =
            data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (translatedText) {
            const result: TranslationResult = {
              sourceText: text,
              translatedText,
              sourceLang,
              targetLang,
              source: "gemini",
            };
            translationCache.set(cacheKey, result);
            return NextResponse.json(result);
          }
        }
      } catch {
        // Fall through to OpenAI or MyMemory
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
            temperature: 0.2,
            messages: [
              {
                role: "system",
                content: `Translate naturally from ${
                  sourceLang === "en" ? "English" : "Vietnamese"
                } to ${
                  targetLang === "en" ? "English" : "Vietnamese"
                }. Return only the translation.`,
              },
              { role: "user", content: text },
            ],
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const translatedText =
            data?.choices?.[0]?.message?.content?.trim();
          if (translatedText) {
            const result: TranslationResult = {
              sourceText: text,
              translatedText,
              sourceLang,
              targetLang,
              source: "openai",
            };
            translationCache.set(cacheKey, result);
            return NextResponse.json(result);
          }
        }
      } catch {
        // Fall through to MyMemory
      }
    }

    // Free public MyMemory Translation API
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          text
        )}&langpair=${sourceLang}|${targetLang}`,
        { signal: controller.signal }
      );
      clearTimeout(timeout);

      if (res.ok) {
        const data = await res.json();
        const translatedText = data?.responseData?.translatedText?.trim();
        if (translatedText && data?.responseStatus === 200) {
          const result: TranslationResult = {
            sourceText: text,
            translatedText,
            sourceLang,
            targetLang,
            source: "mymemory",
          };
          translationCache.set(cacheKey, result);
          return NextResponse.json(result);
        }
      }
    } catch {
      // Fall through to graceful fallback
    }

    // Check local bilingual quotes if exact match
    const quoteMatch = INSPIRATIONAL_QUOTES.find(
      (q) =>
        q.originalQuote.toLowerCase() === text.toLowerCase() ||
        q.translatedQuote.toLowerCase() === text.toLowerCase()
    );
    if (quoteMatch) {
      const translatedText =
        quoteMatch.originalQuote.toLowerCase() === text.toLowerCase()
          ? quoteMatch.translatedQuote
          : quoteMatch.originalQuote;
      return NextResponse.json({
        sourceText: text,
        translatedText,
        sourceLang,
        targetLang,
        source: "local-fallback",
      } satisfies TranslationResult);
    }

    return NextResponse.json({
      sourceText: text,
      translatedText: "",
      sourceLang,
      targetLang,
      source: "local-fallback",
      note: "Online translation service is temporarily unreachable or rate-limited. Please check your connection or configure GEMINI_API_KEY / OPENAI_API_KEY.",
    } satisfies TranslationResult);
  } catch {
    return NextResponse.json(
      { error: "Unable to process translation request." },
      { status: 500 }
    );
  }
}
