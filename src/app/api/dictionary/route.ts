import { NextRequest, NextResponse } from "next/server";
import { PRAGMATIC_PHRASE_BANK } from "@/data/content";
import { IELTS_SPEAKING_SETS } from "@/data/ielts-speaking-sets";
import { getWordFormationFamily } from "@/lib/wordFamily";
import { DictionaryLookupResult, DictionaryMeaning } from "@/types";

const dictionaryCache = new Map<string, DictionaryLookupResult>();
const viTranslationCache = new Map<string, string>();

interface FreeDictPhonetic {
  text?: string;
  audio?: string;
}

interface FreeDictDefinition {
  definition?: string;
  example?: string;
  synonyms?: string[];
  antonyms?: string[];
}

interface FreeDictMeaning {
  partOfSpeech?: string;
  definitions?: FreeDictDefinition[];
  synonyms?: string[];
  antonyms?: string[];
}

interface FreeDictEntry {
  word?: string;
  phonetic?: string;
  phonetics?: FreeDictPhonetic[];
  meanings?: FreeDictMeaning[];
}

async function translateToVietnamese(text: string): Promise<string | undefined> {
  const clean = text.trim();
  if (!clean) return undefined;

  const key = clean.toLowerCase();
  const cached = viTranslationCache.get(key);
  if (cached) return cached;

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4500);
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Translate this concise English word or dictionary definition into natural Vietnamese. Return ONLY the Vietnamese translation:\n\n${clean}`,
                  },
                ],
              },
            ],
            generationConfig: { temperature: 0.1 },
          }),
        }
      );
      clearTimeout(timeout);
      if (res.ok) {
        const data = await res.json();
        const vi = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (vi) {
          viTranslationCache.set(key, vi);
          return vi;
        }
      }
    } catch {
      // Fall through to MyMemory
    }
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        clean
      )}&langpair=en|vi`,
      { signal: controller.signal }
    );
    clearTimeout(timeout);

    if (res.ok) {
      const data = await res.json();
      const vi = data?.responseData?.translatedText?.trim();
      if (vi && data?.responseStatus === 200) {
        viTranslationCache.set(key, vi);
        return vi;
      }
    }
  } catch {
    // Graceful offline / rate-limit fallback
  }

  return undefined;
}

function searchCuratedFallback(term: string): DictionaryLookupResult | null {
  const q = term.toLowerCase();

  for (const set of IELTS_SPEAKING_SETS) {
    const match = set.vocabularyBank.find(
      (v) => v.term.toLowerCase() === q || v.term.toLowerCase().includes(q)
    );
    if (match) {
      const wf = getWordFormationFamily(match.term);
      return {
        word: match.term,
        meanings: [
          {
            partOfSpeech: `${match.type} (${set.topic})`,
            definitions: [
              {
                definition: match.meaning,
                example: match.example,
              },
            ],
            synonyms: [],
            antonyms: [],
          },
        ],
        wordFormationItems: wf.items,
        wordFormationChain: wf.chain || undefined,
        source: "curated-fallback",
        fallbackNote:
          "Matched from MindfulTalk AI's curated IELTS Speaking collocation & idiom bank.",
      };
    }
  }

  const phraseMatch = PRAGMATIC_PHRASE_BANK.find((p) =>
    p.phrase.toLowerCase().includes(q)
  );
  if (phraseMatch) {
    return {
      word: phraseMatch.phrase,
      meanings: [
        {
          partOfSpeech: `${phraseMatch.register} • ${phraseMatch.category}`,
          definitions: [
            {
              definition: phraseMatch.pragmaticNote,
              example: phraseMatch.usageContext,
            },
          ],
          synonyms: phraseMatch.softeningWords,
          antonyms: [],
        },
      ],
      source: "curated-fallback",
      fallbackNote: "Matched from MindfulTalk AI's Pragmatic Phrase Bank.",
    };
  }

  return null;
}

async function enrichWithVietnamese(
  result: DictionaryLookupResult
): Promise<DictionaryLookupResult> {
  // Translate headword + up to 4 definitions in parallel
  const defTargets: { mIdx: number; dIdx: number; text: string }[] = [];
  result.meanings.forEach((m, mIdx) => {
    m.definitions.forEach((d, dIdx) => {
      if (defTargets.length < 4 && d.definition) {
        defTargets.push({ mIdx, dIdx, text: d.definition });
      }
    });
  });

  const [headwordVi, ...defVis] = await Promise.all([
    translateToVietnamese(result.word),
    ...defTargets.map((t) => translateToVietnamese(t.text)),
  ]);

  const enrichedMeanings = result.meanings.map((m, mIdx) => ({
    ...m,
    definitions: m.definitions.map((d, dIdx) => {
      const targetIdx = defTargets.findIndex(
        (t) => t.mIdx === mIdx && t.dIdx === dIdx
      );
      const viDef = targetIdx >= 0 ? defVis[targetIdx] : undefined;
      return {
        ...d,
        vietnameseDefinition: viDef,
      };
    }),
  }));

  return {
    ...result,
    vietnameseSummary: headwordVi,
    meanings: enrichedMeanings,
  };
}

export async function GET(req: NextRequest) {
  const rawWord = req.nextUrl.searchParams.get("word") ?? "";
  const term = rawWord.trim();

  if (!term) {
    return NextResponse.json(
      { error: "Please enter a word or phrase to look up." },
      { status: 400 }
    );
  }

  const cacheKey = term.toLowerCase();
  const cached = dictionaryCache.get(cacheKey);
  if (cached) {
    return NextResponse.json(cached);
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(
        term
      )}`,
      { signal: controller.signal }
    );
    clearTimeout(timeout);

    if (res.ok) {
      const entries = (await res.json()) as FreeDictEntry[];
      const first = entries?.[0];
      if (first && Array.isArray(first.meanings)) {
        const phonetic =
          first.phonetic ||
          first.phonetics?.find((p) => p.text)?.text ||
          undefined;
        const audioUrl =
          first.phonetics?.find((p) => p.audio && p.audio.trim() !== "")
            ?.audio || undefined;

        const meanings: DictionaryMeaning[] = first.meanings.map((m) => ({
          partOfSpeech: m.partOfSpeech || "word",
          definitions: (m.definitions ?? [])
            .slice(0, 3)
            .map((d) => ({
              definition: d.definition ?? "",
              example: d.example,
            }))
            .filter((d) => d.definition !== ""),
          synonyms: Array.from(
            new Set([
              ...(m.synonyms ?? []),
              ...(m.definitions ?? []).flatMap((d) => d.synonyms ?? []),
            ])
          ).slice(0, 6),
          antonyms: Array.from(
            new Set([
              ...(m.antonyms ?? []),
              ...(m.definitions ?? []).flatMap((d) => d.antonyms ?? []),
            ])
          ).slice(0, 6),
        }));

        const posList = Array.from(
          new Set(meanings.map((m) => m.partOfSpeech))
        );
        const headword = first.word || term;
        const wf = getWordFormationFamily(headword, posList);

        const baseResult: DictionaryLookupResult = {
          word: headword,
          phonetic,
          audioUrl,
          meanings,
          wordFormationItems: wf.items,
          wordFormationChain: wf.chain || undefined,
          wordFormationHint:
            posList.length > 1
              ? `Appears as: ${posList.join(" / ")}`
              : undefined,
          source: "free-dictionary-api",
        };

        const enriched = await enrichWithVietnamese(baseResult);
        dictionaryCache.set(cacheKey, enriched);
        return NextResponse.json(enriched);
      }
    }
  } catch {
    // Fall through to curated fallback
  }

  const curated = searchCuratedFallback(term);
  if (curated) {
    const enriched = await enrichWithVietnamese(curated);
    dictionaryCache.set(cacheKey, enriched);
    return NextResponse.json(enriched);
  }

  const wf = getWordFormationFamily(term);
  const headwordVi = await translateToVietnamese(term);

  const notFoundResult: DictionaryLookupResult = {
    word: term,
    vietnameseSummary: headwordVi,
    meanings: [],
    wordFormationItems: wf.items,
    wordFormationChain: wf.chain || undefined,
    source: "curated-fallback",
    fallbackNote:
      "Standard dictionary entry not found (multi-word idioms/collocations or offline mode). Try clicking a Word Formation form or use the Translation panel.",
  };
  return NextResponse.json(notFoundResult);
}
