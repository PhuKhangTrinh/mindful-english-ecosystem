import { NextRequest, NextResponse } from "next/server";
import { CURATED_ACADEMIC_LEXICON } from "@/data/academic-lexicon";
import { INSPIRATIONAL_QUOTES } from "@/data/content";
import { IDIOM_PHRASAL_BANK } from "@/data/idioms-phrasal-verbs";
import { matchCanonicalIdiom } from "@/lib/idiomMatcher";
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

    // Figurative idiom / phrasal verb match for EN -> VI (exact or canonicalized)
    let detectedIdiom =
      sourceLang === "en" ? matchCanonicalIdiom(text) ?? undefined : undefined;

    if (sourceLang === "en" && targetLang === "vi") {
      const idiomHit = IDIOM_PHRASAL_BANK.find(
        (entry) => entry.term.toLowerCase() === text.toLowerCase()
      );
      if (idiomHit) {
        const result: TranslationResult = {
          sourceText: text,
          translatedText: `${idiomHit.figurativeVietnamese} (${idiomHit.kind})`,
          sourceLang,
          targetLang,
          source: "local-fallback",
          note: `${idiomHit.grammarNote} Example: "${idiomHit.example}"`,
          matchedIdiom: detectedIdiom,
        };
        translationCache.set(cacheKey, result);
        return NextResponse.json(result);
      }

      const wordCount = text.split(/\s+/).filter(Boolean).length;
      if (detectedIdiom && wordCount <= 8) {
        const result: TranslationResult = {
          sourceText: text,
          translatedText: `${detectedIdiom.meaningVi} (${detectedIdiom.canonicalForm})`,
          sourceLang,
          targetLang,
          source: "local-fallback",
          note: `${detectedIdiom.usageNote} Example: "${detectedIdiom.exampleEn}"`,
          matchedIdiom: detectedIdiom,
        };
        translationCache.set(cacheKey, result);
        return NextResponse.json(result);
      }
    }

    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    const openaiKey = process.env.OPENAI_API_KEY?.trim();

    if (geminiKey) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 6000);
        const prompt = `Translate naturally from ${
          sourceLang === "en" ? "English" : "Vietnamese"
        } to ${
          targetLang === "en" ? "English" : "Vietnamese"
        }. Preserve tone, pragmatic politeness, and speaking fluency. Return ONLY the translated text without quotes or commentary:\n\n${text}`;

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
            geminiKey
          )}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.2 },
            }),
          }
        );
        clearTimeout(timeout);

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
              matchedIdiom: detectedIdiom,
            };
            translationCache.set(cacheKey, result);
            return NextResponse.json(result);
          }
        }
      } catch {
        // Fall through
      }
    }

    if (openaiKey) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 6000);
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openaiKey}`,
          },
          signal: controller.signal,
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
        clearTimeout(timeout);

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
              matchedIdiom: detectedIdiom,
            };
            translationCache.set(cacheKey, result);
            return NextResponse.json(result);
          }
        }
      } catch {
        // Fall through
      }
    }

    // Resilient Google Translate GTX endpoint (high accuracy for EN <-> VI sentences)
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(
          text
        )}`,
        { signal: controller.signal }
      );
      clearTimeout(timeout);

      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.[0])) {
          const translatedText = data[0]
            .map((seg: unknown[]) =>
              typeof seg?.[0] === "string" ? seg[0] : ""
            )
            .join("")
            .trim();
          if (translatedText) {
            const result: TranslationResult = {
              sourceText: text,
              translatedText,
              sourceLang,
              targetLang,
              source: "mymemory", // keep union compatibility while using GTX
              matchedIdiom: detectedIdiom,
            };
            translationCache.set(cacheKey, result);
            return NextResponse.json(result);
          }
        }
      }
    } catch {
      // Fall through to MyMemory
    }

    // Secondary free public MyMemory Translation API
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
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
        if (
          translatedText &&
          data?.responseStatus === 200 &&
          !translatedText.toUpperCase().includes("MYMEMORY WARNING")
        ) {
          const result: TranslationResult = {
            sourceText: text,
            translatedText,
            sourceLang,
            targetLang,
            source: "mymemory",
            matchedIdiom: detectedIdiom,
          };
          translationCache.set(cacheKey, result);
          return NextResponse.json(result);
        }
      }
    } catch {
      // Fall through to local fallback
    }

    // Local lexicon & quotes fallback
    if (sourceLang === "en" && CURATED_ACADEMIC_LEXICON[text.toLowerCase()]) {
      const lex = CURATED_ACADEMIC_LEXICON[text.toLowerCase()];
      if (lex.vietnameseSummary) {
        return NextResponse.json({
          sourceText: text,
          translatedText: lex.vietnameseSummary,
          sourceLang,
          targetLang,
          source: "local-fallback",
        } satisfies TranslationResult);
      }
    }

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
      note: "Online translation services are temporarily unreachable or rate-limited. Please check your internet connection or try again in a moment.",
    } satisfies TranslationResult);
  } catch {
    return NextResponse.json(
      { error: "Unable to process translation request." },
      { status: 500 }
    );
  }
}
