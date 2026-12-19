import { NextRequest, NextResponse } from "next/server";
import { CURATED_ACADEMIC_LEXICON } from "@/data/academic-lexicon";
import { CURATED_COLLOCATIONS } from "@/data/collocations-bank";
import { PRAGMATIC_PHRASE_BANK } from "@/data/content";
import { IDIOM_PHRASAL_BANK } from "@/data/idioms-phrasal-verbs";
import { HIGH_BAND_LEXICAL_BANK } from "@/data/high-band-lexical-bank";
import { IELTS_SPEAKING_SETS } from "@/data/ielts-speaking-sets";
import { matchCanonicalIdiom } from "@/lib/idiomMatcher";
import { getWordFormationFamily } from "@/lib/wordFamily";
import {
  DictionaryCollocation,
  DictionaryLookupResult,
  DictionaryMeaning,
  HighBandLexicalEntry,
  WordFormationItem,
} from "@/types";

const dictionaryCache = new Map<string, DictionaryLookupResult>();
const viTranslationCache = new Map<string, string>();
const wordExistsCache = new Map<string, boolean>();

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

interface DatamuseWord {
  word: string;
  defs?: string[];
}

function shortPosFromDatamuse(defs?: string[]): string {
  const first = defs?.[0]?.split("\t")[0] ?? "";
  if (first === "n") return "n";
  if (first === "v") return "v";
  if (first === "adj") return "adj";
  if (first === "adv") return "adv";
  return first || "word";
}

async function checkWordExistsViaDatamuse(word: string): Promise<boolean> {
  const key = word.trim().toLowerCase();
  if (!key) return false;
  if (wordExistsCache.has(key)) return wordExistsCache.get(key)!;
  if (CURATED_ACADEMIC_LEXICON[key]) {
    wordExistsCache.set(key, true);
    return true;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(
      `https://api.datamuse.com/words?sp=${encodeURIComponent(key)}&md=d&max=3`,
      { signal: controller.signal }
    );
    clearTimeout(timeout);
    if (res.ok) {
      const data = (await res.json()) as DatamuseWord[];
      const exact = data.find(
        (d) =>
          d.word.toLowerCase() === key &&
          Array.isArray(d.defs) &&
          d.defs.length > 0
      );
      const exists = Boolean(exact);
      wordExistsCache.set(key, exists);
      return exists;
    }
  } catch {
    // Do not cache transient network failure
  }
  return false;
}

async function discoverAdditionalWordForms(
  headword: string,
  existing: WordFormationItem[]
): Promise<WordFormationItem[]> {
  const clean = headword.trim().toLowerCase();
  if (!clean || clean.includes(" ") || existing.length >= 4) return existing;

  const root =
    clean.length >= 6
      ? clean.slice(0, Math.min(clean.length - 1, 6))
      : clean.slice(0, Math.max(3, clean.length - 1));

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(
      `https://api.datamuse.com/words?sp=${encodeURIComponent(root)}*&md=d&max=12`,
      { signal: controller.signal }
    );
    clearTimeout(timeout);
    if (!res.ok) return existing;

    const data = (await res.json()) as DatamuseWord[];
    const seen = new Set(existing.map((e) => e.word.toLowerCase()));
    const combined = [...existing];

    for (const entry of data) {
      const w = entry.word.toLowerCase();
      if (
        !w.includes(" ") &&
        !seen.has(w) &&
        Array.isArray(entry.defs) &&
        entry.defs.length > 0
      ) {
        const pos = shortPosFromDatamuse(entry.defs);
        seen.add(w);
        combined.push({ word: w, pos, label: `${w} (${pos})` });
        if (combined.length >= 6) break;
      }
    }
    return combined;
  } catch {
    return existing;
  }
}

async function verifyWordFormationItems(
  headword: string,
  candidates: WordFormationItem[]
): Promise<WordFormationItem[]> {
  if (candidates.length === 0) return [];
  const headLower = headword.toLowerCase();

  const checks = await Promise.all(
    candidates.map(async (item) => {
      if (item.word.toLowerCase() === headLower) return item;
      const exists = await checkWordExistsViaDatamuse(item.word);
      return exists ? item : null;
    })
  );

  const verified = checks.filter(
    (item): item is WordFormationItem => item !== null
  );
  return discoverAdditionalWordForms(headword, verified);
}

async function translateToVietnamese(
  text: string,
  contextHint?: string
): Promise<string | undefined> {
  const clean = text.trim();
  if (!clean) return undefined;

  const cacheKey = `${contextHint ?? ""}::${clean.toLowerCase()}`;
  const cached = viTranslationCache.get(cacheKey);
  if (cached) return cached;

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4500);
      const promptText = contextHint
        ? `Translate this English dictionary sense into natural, accurate Vietnamese ("dịch sát nghĩa") matching the part of speech and sense (${contextHint}). Return ONLY the Vietnamese translation:\n\n${clean}`
        : `Translate this English dictionary definition or example sentence into natural, accurate Vietnamese. Return ONLY the Vietnamese translation:\n\n${clean}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
            generationConfig: { temperature: 0.1 },
          }),
        }
      );
      clearTimeout(timeout);
      if (res.ok) {
        const data = await res.json();
        const vi = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (vi) {
          viTranslationCache.set(cacheKey, vi);
          return vi;
        }
      }
    } catch {
      // Fall through
    }
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(
        clean
      )}`,
      { signal: controller.signal }
    );
    clearTimeout(timeout);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.[0])) {
        const vi = data[0]
          .map((seg: unknown[]) => (typeof seg?.[0] === "string" ? seg[0] : ""))
          .join("")
          .trim();
        if (vi) {
          viTranslationCache.set(cacheKey, vi);
          return vi;
        }
      }
    }
  } catch {
    // Fall through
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
      if (
        vi &&
        data?.responseStatus === 200 &&
        !vi.toUpperCase().includes("MYMEMORY WARNING")
      ) {
        viTranslationCache.set(cacheKey, vi);
        return vi;
      }
    }
  } catch {
    // Graceful offline fallback
  }

  return undefined;
}

async function resolveCollocations(
  headword: string,
  primaryPos: string
): Promise<DictionaryCollocation[]> {
  const key = headword.trim().toLowerCase();
  if (CURATED_COLLOCATIONS[key]) {
    return CURATED_COLLOCATIONS[key];
  }

  // Check IELTS sets for matching collocation examples
  const ieltsMatches: DictionaryCollocation[] = [];
  for (const set of IELTS_SPEAKING_SETS) {
    for (const v of set.vocabularyBank) {
      if (
        v.term.toLowerCase().includes(key) &&
        v.term.toLowerCase() !== key
      ) {
        const vi = await translateToVietnamese(v.term);
        ieltsMatches.push({
          pattern: `${v.type} (${set.topic})`,
          phrase: v.term,
          vietnamese: vi ?? v.meaning,
          example: v.example,
        });
      }
    }
    if (ieltsMatches.length >= 3) break;
  }
  if (ieltsMatches.length > 0) return ieltsMatches.slice(0, 3);

  // Dynamic statistical collocates via Datamuse
  if (!key.includes(" ")) {
    try {
      const relParam = primaryPos.includes("adj")
        ? `rel_jja=${encodeURIComponent(key)}`
        : `rel_jjb=${encodeURIComponent(key)}`;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(
        `https://api.datamuse.com/words?${relParam}&max=4`,
        { signal: controller.signal }
      );
      clearTimeout(timeout);
      if (res.ok) {
        const data = (await res.json()) as { word: string }[];
        const topWords = data.slice(0, 3).map((d) => d.word);
        if (topWords.length > 0) {
          const results = await Promise.all(
            topWords.map(async (colWord) => {
              const phrase = primaryPos.includes("adj")
                ? `${key} ${colWord}`
                : `${colWord} ${key}`;
              const vi = (await translateToVietnamese(phrase)) ?? phrase;
              return {
                pattern: "adj + noun",
                phrase,
                vietnamese: vi,
                example: `Try using "${phrase}" naturally in your speaking response.`,
              };
            })
          );
          return results;
        }
      }
    } catch {
      // Ignore collocation fallback failure
    }
  }

  return [];
}

function searchCuratedFallback(term: string): DictionaryLookupResult | null {
  const q = term.toLowerCase();

  // Check Idioms & Phrasal Verbs Bank first
  const idiomMatch = IDIOM_PHRASAL_BANK.find(
    (entry) => entry.term.toLowerCase() === q
  );
  if (idiomMatch) {
    return {
      word: idiomMatch.term,
      found: true,
      phonetic: idiomMatch.ipa,
      vietnameseSummary: idiomMatch.figurativeVietnamese,
      grammarNote: idiomMatch.grammarNote,
      meanings: [
        {
          partOfSpeech: idiomMatch.kind,
          definitions: [
            {
              definition: idiomMatch.englishDefinition,
              vietnameseDefinition: idiomMatch.figurativeVietnamese,
              example: idiomMatch.example,
              vietnameseExample: idiomMatch.vietnameseExample,
            },
          ],
          synonyms: [],
          antonyms: [],
        },
      ],
      collocations: idiomMatch.collocations,
      source: "curated-fallback",
      fallbackNote: `Matched from MindfulTalk AI's ${idiomMatch.kind} Bank (figurative meaning).`,
    };
  }

  if (CURATED_ACADEMIC_LEXICON[q]) {
    return {
      ...CURATED_ACADEMIC_LEXICON[q],
      collocations:
        CURATED_COLLOCATIONS[q] ?? CURATED_ACADEMIC_LEXICON[q].collocations,
    };
  }

  for (const set of IELTS_SPEAKING_SETS) {
    const match = set.vocabularyBank.find(
      (v) => v.term.toLowerCase() === q || v.term.toLowerCase().includes(q)
    );
    if (match) {
      const grammarParts = [
        match.patternOrUsage,
        match.cefr ? `CEFR ${match.cefr}` : undefined,
        match.register,
        match.commonPitfall ? `Pitfall: ${match.commonPitfall}` : undefined,
      ].filter(Boolean);
      return {
        word: match.term,
        found: true,
        phonetic: match.ipa,
        vietnameseSummary: match.meaningVi,
        grammarNote:
          grammarParts.length > 0 ? grammarParts.join(" • ") : undefined,
        meanings: [
          {
            partOfSpeech: `${match.type} (${set.topic})`,
            definitions: [
              {
                definition: match.meaning,
                vietnameseDefinition: match.meaningVi,
                example: match.example,
                vietnameseExample: match.exampleVi,
              },
            ],
            synonyms: [],
            antonyms: [],
          },
        ],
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
      found: true,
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

async function lookupViaDatamuse(
  term: string
): Promise<DictionaryLookupResult | null> {
  const q = term.trim().toLowerCase();
  if (!q) return null;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(
      `https://api.datamuse.com/words?sp=${encodeURIComponent(q)}&md=dp&max=3`,
      { signal: controller.signal }
    );
    clearTimeout(timeout);
    if (!res.ok) return null;

    const data = (await res.json()) as DatamuseWord[];
    const exact = data.find(
      (d) =>
        d.word.toLowerCase() === q &&
        Array.isArray(d.defs) &&
        d.defs.length > 0
    );
    if (!exact || !exact.defs) return null;

    const meaningMap = new Map<string, DictionaryMeaning>();
    for (const rawDef of exact.defs) {
      const [posCode, defText] = rawDef.split("\t");
      if (!defText) continue;
      const pos =
        posCode === "n"
          ? "noun"
          : posCode === "v"
            ? "verb"
            : posCode === "adj"
              ? "adjective"
              : posCode === "adv"
                ? "adverb"
                : posCode || "word";

      const existing = meaningMap.get(pos) ?? {
        partOfSpeech: pos,
        definitions: [],
        synonyms: [],
        antonyms: [],
      };
      if (existing.definitions.length < 6) {
        existing.definitions.push({ definition: defText.trim() });
      }
      meaningMap.set(pos, existing);
    }

    const meanings = Array.from(meaningMap.values());
    if (meanings.length === 0) return null;

    const posList = meanings.map((m) => m.partOfSpeech);
    const rawFamily = getWordFormationFamily(exact.word, posList);
    const verifiedItems = await verifyWordFormationItems(
      exact.word,
      rawFamily.items
    );

    return {
      word: exact.word,
      found: true,
      meanings,
      wordFormationItems: verifiedItems,
      wordFormationChain:
        verifiedItems.map((i) => i.label).join(" -> ") || undefined,
      source: "free-dictionary-api",
    };
  } catch {
    return null;
  }
}

async function enrichWithVietnameseAndCollocations(
  result: DictionaryLookupResult
): Promise<DictionaryLookupResult> {
  const primaryPos = result.meanings[0]?.partOfSpeech ?? "";
  const collocationsPromise =
    result.collocations && result.collocations.length > 0
      ? Promise.resolve(result.collocations)
      : resolveCollocations(result.word, primaryPos);

  const needsTranslation =
    !result.vietnameseSummary ||
    result.meanings.some((m) =>
      m.definitions.some((d) => !d.vietnameseDefinition)
    );

  if (!needsTranslation) {
    const collocations = await collocationsPromise;
    return { ...result, collocations };
  }

  const defTargets: {
    mIdx: number;
    dIdx: number;
    pos: string;
    text: string;
    example?: string;
  }[] = [];

  result.meanings.forEach((m, mIdx) => {
    m.definitions.forEach((d, dIdx) => {
      if (defTargets.length < 8 && d.definition) {
        defTargets.push({
          mIdx,
          dIdx,
          pos: m.partOfSpeech,
          text: d.definition,
          example: dIdx < 2 ? d.example : undefined,
        });
      }
    });
  });

  const firstDefText = result.meanings[0]?.definitions[0]?.definition ?? "";

  const [collocations, headwordVi, ...defResults] = await Promise.all([
    collocationsPromise,
    firstDefText
      ? translateToVietnamese(
          result.word,
          `${result.word} (${primaryPos}): ${firstDefText}`
        )
      : translateToVietnamese(result.word),
    ...defTargets.map(async (t) => {
      const [viDef, viEx] = await Promise.all([
        translateToVietnamese(t.text, `${result.word} (${t.pos})`),
        t.example ? translateToVietnamese(t.example) : Promise.resolve(undefined),
      ]);
      return { viDef, viEx };
    }),
  ]);

  const enrichedMeanings = result.meanings.map((m, mIdx) => ({
    ...m,
    definitions: m.definitions.map((d, dIdx) => {
      const targetIdx = defTargets.findIndex(
        (t) => t.mIdx === mIdx && t.dIdx === dIdx
      );
      const translated = targetIdx >= 0 ? defResults[targetIdx] : undefined;
      return {
        ...d,
        vietnameseDefinition: d.vietnameseDefinition || translated?.viDef,
        vietnameseExample: d.vietnameseExample || translated?.viEx,
      };
    }),
  }));

  const firstSenseVi = enrichedMeanings[0]?.definitions[0]?.vietnameseDefinition;

  const qLower = result.word.trim().toLowerCase();
  const relatedHighBand =
    result.relatedHighBandEntries ??
    HIGH_BAND_LEXICAL_BANK.filter(
      (entry) =>
        entry.term.toLowerCase() === qLower ||
        entry.term.toLowerCase().includes(qLower) ||
        (qLower.length >= 4 && entry.topic.toLowerCase().includes(qLower))
    ).slice(0, 5);

  return {
    ...result,
    vietnameseSummary: result.vietnameseSummary || headwordVi || firstSenseVi,
    meanings: enrichedMeanings,
    collocations: collocations.length > 0 ? collocations : undefined,
    relatedHighBandEntries:
      relatedHighBand.length > 0 ? relatedHighBand : undefined,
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

  // Check curated Idioms & Phrasal Verbs Bank first for multi-word expressions
  const idiomOrPhrasal = IDIOM_PHRASAL_BANK.find(
    (entry) => entry.term.toLowerCase() === cacheKey
  );
  if (idiomOrPhrasal) {
    const curated = searchCuratedFallback(term)!;
    const enriched = await enrichWithVietnameseAndCollocations(curated);
    dictionaryCache.set(cacheKey, enriched);
    return NextResponse.json(enriched);
  }

  // Check curated C1-C2 High-Band Lexical Bank (Idioms, Collocations, Phrasal Verbs)
  const highBandMatch = HIGH_BAND_LEXICAL_BANK.find(
    (entry) => entry.term.toLowerCase() === cacheKey
  );
  if (highBandMatch) {
    const typeLabel =
      highBandMatch.posOrType === "idiom"
        ? "Idiom"
        : highBandMatch.posOrType === "phrasal_verb"
          ? "Phrasal Verb"
          : "Collocation";
    const hbResult: DictionaryLookupResult = {
      word: highBandMatch.term,
      found: true,
      phonetic: highBandMatch.ipa,
      vietnameseSummary: highBandMatch.meaningVi,
      grammarNote: `${highBandMatch.patternOrUsage} • CEFR ${highBandMatch.cefr} • ${highBandMatch.register} • Pitfall: ${highBandMatch.commonPitfall}`,
      meanings: [
        {
          partOfSpeech: `${typeLabel} (${highBandMatch.topic})`,
          definitions: [
            {
              definition: highBandMatch.meaningEn,
              vietnameseDefinition: highBandMatch.meaningVi,
              example: highBandMatch.exampleEn,
              vietnameseExample: highBandMatch.exampleVi,
            },
          ],
          synonyms: [],
          antonyms: [],
        },
      ],
      source: "curated-fallback",
      fallbackNote: `Matched from MindfulTalk AI's C1-C2 High-Band Lexical Bank (${highBandMatch.topic}).`,
    };
    const enriched = await enrichWithVietnameseAndCollocations(hbResult);
    dictionaryCache.set(cacheKey, enriched);
    return NextResponse.json(enriched);
  }

  // Check Canonical Idiom & Phrasal Verb Pattern Matcher (pronoun-slot & verb-inflection normalization)
  const canonicalHit = matchCanonicalIdiom(term);
  if (canonicalHit) {
    const grammarParts = [
      canonicalHit.usageNote,
      canonicalHit.patternOrSlotNote,
      `CEFR ${canonicalHit.cefr}`,
      canonicalHit.register,
    ].filter(Boolean);
    const idiomResult: DictionaryLookupResult = {
      word: canonicalHit.canonicalForm,
      found: true,
      phonetic: canonicalHit.ipa,
      vietnameseSummary: canonicalHit.meaningVi,
      grammarNote: grammarParts.join(" • "),
      matchedIdiom: canonicalHit,
      meanings: [
        {
          partOfSpeech: `Idiom / Expression (${canonicalHit.register})`,
          definitions: [
            {
              definition: canonicalHit.meaningEn,
              vietnameseDefinition: canonicalHit.meaningVi,
              example: canonicalHit.exampleEn,
              vietnameseExample: canonicalHit.exampleVi,
            },
          ],
          synonyms: [],
          antonyms: [],
        },
      ],
      source: "curated-fallback",
      fallbackNote: `Matched Idiom: "${canonicalHit.matchedSpan}" → "${canonicalHit.canonicalForm}"`,
    };
    const enriched = await enrichWithVietnameseAndCollocations(idiomResult);
    dictionaryCache.set(cacheKey, enriched);
    return NextResponse.json(enriched);
  }

  // Tier 1: Primary Free Dictionary API
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);

    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(
        term
      )}`,
      { signal: controller.signal }
    );
    clearTimeout(timeout);

    if (res.ok) {
      const entries = (await res.json()) as FreeDictEntry[];
      if (Array.isArray(entries) && entries.length > 0) {
        wordExistsCache.set(cacheKey, true);
        const first = entries[0];

        const allPhonetics = entries.flatMap((e) => e.phonetics ?? []);
        const ukPhonetic = allPhonetics.find(
          (p) => p.text && p.audio?.toLowerCase().includes("-uk")
        )?.text;
        const usPhonetic = allPhonetics.find(
          (p) => p.text && p.audio?.toLowerCase().includes("-us")
        )?.text;
        const phonetic =
          first.phonetic ||
          allPhonetics.find((p) => p.text)?.text ||
          undefined;
        const audioUrl =
          allPhonetics.find((p) => p.audio && p.audio.trim() !== "")?.audio ||
          undefined;

        const meaningMap = new Map<string, DictionaryMeaning>();
        for (const entry of entries) {
          for (const m of entry.meanings ?? []) {
            const pos = (m.partOfSpeech || "word").toLowerCase();
            const existing = meaningMap.get(pos) ?? {
              partOfSpeech: pos,
              definitions: [],
              synonyms: [],
              antonyms: [],
            };

            const seenDefs = new Set(
              existing.definitions.map((d) => d.definition.toLowerCase())
            );
            for (const d of m.definitions ?? []) {
              const defText = (d.definition ?? "").trim();
              if (
                defText &&
                !seenDefs.has(defText.toLowerCase()) &&
                existing.definitions.length < 6
              ) {
                seenDefs.add(defText.toLowerCase());
                existing.definitions.push({
                  definition: defText,
                  example: d.example,
                });
              }
            }

            existing.synonyms = Array.from(
              new Set([
                ...existing.synonyms,
                ...(m.synonyms ?? []),
                ...(m.definitions ?? []).flatMap((d) => d.synonyms ?? []),
              ])
            ).slice(0, 6);

            existing.antonyms = Array.from(
              new Set([
                ...existing.antonyms,
                ...(m.antonyms ?? []),
                ...(m.definitions ?? []).flatMap((d) => d.antonyms ?? []),
              ])
            ).slice(0, 6);

            meaningMap.set(pos, existing);
          }
        }

        const meanings = Array.from(meaningMap.values()).filter(
          (m) => m.definitions.length > 0
        );

        if (meanings.length > 0) {
          const posList = meanings.map((m) => m.partOfSpeech);
          const headword = first.word || term;
          const rawFamily = getWordFormationFamily(headword, posList);
          const verifiedItems = await verifyWordFormationItems(
            headword,
            rawFamily.items
          );
          const verifiedChain = verifiedItems.map((i) => i.label).join(" -> ");

          const baseResult: DictionaryLookupResult = {
            word: headword,
            found: true,
            phonetic,
            ukPhonetic,
            usPhonetic,
            audioUrl,
            meanings,
            wordFormationItems: verifiedItems,
            wordFormationChain: verifiedChain || undefined,
            wordFormationHint:
              posList.length > 1
                ? `Appears as: ${posList.join(" / ")}`
                : undefined,
            source: "free-dictionary-api",
          };

          const enriched = await enrichWithVietnameseAndCollocations(baseResult);
          dictionaryCache.set(cacheKey, enriched);
          return NextResponse.json(enriched);
        }
      }
    }
  } catch {
    // Fall through to Tier 2 & Tier 3
  }

  // Tier 2: Secondary Datamuse Lexical API
  const datamuseResult = await lookupViaDatamuse(term);
  if (datamuseResult) {
    const curatedExtra = CURATED_ACADEMIC_LEXICON[cacheKey];
    const merged: DictionaryLookupResult = curatedExtra
      ? {
          ...datamuseResult,
          ukPhonetic: curatedExtra.ukPhonetic,
          usPhonetic: curatedExtra.usPhonetic,
          vietnameseSummary: curatedExtra.vietnameseSummary,
        }
      : datamuseResult;
    const enriched = await enrichWithVietnameseAndCollocations(merged);
    dictionaryCache.set(cacheKey, enriched);
    return NextResponse.json(enriched);
  }

  // Tier 3: Curated Academic & IELTS Lexicon Fallback
  const curated = searchCuratedFallback(term);
  if (curated) {
    const enriched = await enrichWithVietnameseAndCollocations(curated);
    dictionaryCache.set(cacheKey, enriched);
    return NextResponse.json(enriched);
  }

  const notFoundResult: DictionaryLookupResult = {
    word: term,
    found: false,
    meanings: [],
    source: "free-dictionary-api",
    fallbackNote: `Not found in dictionary: "${term}" does not have a verified English dictionary entry.`,
  };
  return NextResponse.json(notFoundResult);
}
