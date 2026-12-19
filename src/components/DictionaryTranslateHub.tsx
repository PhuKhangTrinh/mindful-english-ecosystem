"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  BookA,
  Check,
  Copy,
  GitBranch,
  Globe,
  Languages,
  Loader2,
  PlusCircle,
  Search,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { ACCENT_PRESETS } from "@/data/content";
import { speakText } from "@/lib/speech";
import {
  AccentPresetId,
  DictionaryLookupResult,
  FlashcardDraftPrefill,
  TranslationResult,
} from "@/types";

interface DictionaryTranslateHubProps {
  accentId?: AccentPresetId;
  speechRate?: 0.85 | 1.0;
  initialQuery?: string | null;
  isDrawer?: boolean;
  collectedCount?: number;
  onCloseDrawer?: () => void;
  onSendToFlashcardDraft: (draft: FlashcardDraftPrefill) => void;
  onCollectToBatch?: (draft: FlashcardDraftPrefill) => void;
  onOpenBatchQueue?: () => void;
  onLightStudyActivity?: () => void;
}

const SAMPLE_WORDS = [
  "inform",
  "resilience",
  "articulate",
  "take up",
  "bite the bullet",
];

const DICT_CACHE_KEY = "mindful_dict_cache_v6";

function readClientDictCache(word: string): DictionaryLookupResult | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DICT_CACHE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, DictionaryLookupResult>;
    return map[word.toLowerCase()] ?? null;
  } catch {
    return null;
  }
}

function writeClientDictCache(
  word: string,
  result: DictionaryLookupResult
): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(DICT_CACHE_KEY);
    const map = raw
      ? (JSON.parse(raw) as Record<string, DictionaryLookupResult>)
      : {};
    map[word.toLowerCase()] = result;
    // Keep cache compact (max 60 entries)
    const keys = Object.keys(map);
    if (keys.length > 60) {
      delete map[keys[0]];
    }
    window.localStorage.setItem(DICT_CACHE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export default function DictionaryTranslateHub({
  accentId = "us-warm",
  speechRate = 1.0,
  initialQuery = null,
  isDrawer = false,
  collectedCount = 0,
  onCloseDrawer,
  onSendToFlashcardDraft,
  onCollectToBatch,
  onOpenBatchQueue,
  onLightStudyActivity,
}: DictionaryTranslateHubProps) {
  // Dictionary state
  const [dictQuery, setDictQuery] = useState(initialQuery ?? "");
  const [dictResult, setDictResult] = useState<DictionaryLookupResult | null>(
    null
  );
  const [lookupTrail, setLookupTrail] = useState<string[]>([]);
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [dictError, setDictError] = useState<string | null>(null);

  // Translation state
  const [sourceLang, setSourceLang] = useState<"en" | "vi">("en");
  const [targetLang, setTargetLang] = useState<"en" | "vi">("vi");
  const [translateInput, setTranslateInput] = useState(initialQuery ?? "");
  const [translateResult, setTranslateResult] =
    useState<TranslationResult | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [translateError, setTranslateError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activeAccent =
    ACCENT_PRESETS.find((a) => a.id === accentId) ?? ACCENT_PRESETS[0];

  const speakWithAccent = (text: string) => {
    speakText(text, {
      rate: speechRate,
      pitch: activeAccent.pitch,
      locale: activeAccent.locale,
      fallbackLocales: activeAccent.fallbackLocales,
      voiceHints: activeAccent.voiceHints,
    });
  };

  const playDictionaryAudio = (result: DictionaryLookupResult) => {
    if (result.audioUrl) {
      const audio = new Audio(result.audioUrl);
      audio.play().catch(() => speakWithAccent(result.word));
      return;
    }
    speakWithAccent(result.word);
  };

  const handleLookup = async (
    customWord?: string,
    options?: { skipTrailPush?: boolean }
  ) => {
    const term = (customWord ?? dictQuery).trim();
    if (!term) return;

    if (
      !options?.skipTrailPush &&
      dictResult &&
      dictResult.word.toLowerCase() !== term.toLowerCase()
    ) {
      setLookupTrail((prev) => [...prev.slice(-7), dictResult.word]);
    }

    setDictQuery(term);
    setDictError(null);

    const cached = readClientDictCache(term);
    if (cached) {
      setDictResult(cached);
      onLightStudyActivity?.();
      return;
    }

    setIsLookingUp(true);
    try {
      const res = await fetch(
        `/api/dictionary?word=${encodeURIComponent(term)}`
      );
      const data = await res.json();
      if (!res.ok) {
        setDictError(data.error ?? "Unable to look up that word.");
        setDictResult(null);
      } else {
        const typed = data as DictionaryLookupResult;
        setDictResult(typed);
        writeClientDictCache(term, typed);
        onLightStudyActivity?.();
      }
    } catch {
      setDictError("Network error while contacting the dictionary service.");
      setDictResult(null);
    } finally {
      setIsLookingUp(false);
    }
  };

  const handleBackToPreviousWord = () => {
    if (lookupTrail.length === 0) return;
    const prevWord = lookupTrail[lookupTrail.length - 1];
    setLookupTrail((prev) => prev.slice(0, -1));
    void handleLookup(prevWord, { skipTrailPush: true });
  };

  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      setDictQuery(initialQuery.trim());
      setTranslateInput(initialQuery.trim());
      void handleLookup(initialQuery.trim(), { skipTrailPush: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    if (translateResult?.translatedText) {
      setTranslateInput(translateResult.translatedText);
      setTranslateResult(null);
    }
  };

  const handleTranslate = async () => {
    const text = translateInput.trim();
    if (!text) return;
    setIsTranslating(true);
    setTranslateError(null);
    setCopied(false);

    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          sourceLang,
          targetLang,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setTranslateError(data.error ?? "Translation failed.");
        setTranslateResult(null);
      } else {
        setTranslateResult(data as TranslationResult);
        onLightStudyActivity?.();
      }
    } catch {
      setTranslateError("Network error while translating.");
      setTranslateResult(null);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleCopyTranslation = async () => {
    if (!translateResult?.translatedText) return;
    try {
      await navigator.clipboard.writeText(translateResult.translatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const buildDictDraft = (
    result: DictionaryLookupResult
  ): FlashcardDraftPrefill => {
    const firstMeaning = result.meanings[0];
    const firstDef = firstMeaning?.definitions[0];
    const viMeaning =
      firstDef?.vietnameseDefinition || result.vietnameseSummary;
    const enGloss = firstDef?.definition;
    const combinedMeaning =
      viMeaning && enGloss
        ? `${viMeaning} (${enGloss})`
        : viMeaning || enGloss || "";

    const parts = result.meanings.map((m) => m.partOfSpeech).filter(Boolean);
    const wordFormation =
      result.wordFormationChain ||
      result.wordFormationHint ||
      (parts.length > 0 ? parts.join(" / ") : undefined);

    return {
      front: result.word,
      ipa: result.ukPhonetic || result.usPhonetic || result.phonetic,
      back: combinedMeaning,
      wordFormation,
      exampleOrNote: firstDef?.example,
      registerOrCategory: "Everyday Vocabulary",
    };
  };

  const handleSendDictToFlashcard = (result: DictionaryLookupResult) => {
    onSendToFlashcardDraft(buildDictDraft(result));
  };

  const handleSendTranslationToFlashcard = (result: TranslationResult) => {
    const isEnSource = result.sourceLang === "en";
    onSendToFlashcardDraft({
      front: isEnSource ? result.sourceText : result.translatedText,
      back: isEnSource ? result.translatedText : result.sourceText,
      registerOrCategory: "Everyday Vocabulary",
    });
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
            Online Dictionary &amp; EN ↔ VI Translator
          </h2>
          <p className="text-sm text-slate-600">
            Explore bilingual EN–VI meanings, IPA phonetics, interactive Word Formation chains, and send any result directly to your Flashcard Draft queue.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {collectedCount > 0 && onOpenBatchQueue && (
            <button
              type="button"
              onClick={onOpenBatchQueue}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-600 text-white text-xs font-semibold hover:bg-amber-700 transition"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              Save Collected ({collectedCount})
            </button>
          )}
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-sage-200 text-slate-700 text-xs font-medium">
            <Globe className="w-3.5 h-3.5 text-sage-600" />
            {activeAccent.badge}
          </span>
          {isDrawer && onCloseDrawer && (
            <button
              onClick={onCloseDrawer}
              className="p-2 rounded-xl bg-white border border-sage-200 text-slate-600 hover:text-slate-900"
              aria-label="Close quick lookup"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Two-Column Split Layout */}
      <div
        className={`grid grid-cols-1 ${
          isDrawer ? "" : "lg:grid-cols-12"
        } gap-6 items-start`}
      >
        {/* LEFT PANEL: Online Dictionary Lookup */}
        <section
          className={`${
            isDrawer ? "" : "lg:col-span-6"
          } bg-white rounded-2xl border border-sage-200 shadow-calm p-5 sm:p-6 space-y-4`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-sage-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-sage-600 text-white flex items-center justify-center shrink-0">
                <BookA className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Bilingual Dictionary &amp; Word Family
                </h3>
                <p className="text-xs text-slate-500">
                  IPA, EN–VI meanings, examples &amp; clickable Word Formation
                </p>
              </div>
            </div>

            {lookupTrail.length > 0 && (
              <button
                type="button"
                onClick={handleBackToPreviousWord}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50 shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to {lookupTrail[lookupTrail.length - 1]}
              </button>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleLookup();
            }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={dictQuery}
                onChange={(e) => setDictQuery(e.target.value)}
                placeholder="Look up an English word or idiom..."
                className="w-full rounded-xl border border-sage-200 bg-ivory-100 pl-9 pr-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-400"
              />
            </div>
            <button
              type="submit"
              disabled={!dictQuery.trim() || isLookingUp}
              className="px-4 py-2.5 rounded-xl bg-sage-600 text-white text-xs sm:text-sm font-semibold hover:bg-sage-700 disabled:opacity-50 inline-flex items-center gap-1.5 shrink-0"
            >
              {isLookingUp ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              Look Up
            </button>
          </form>

          {/* Sample Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-slate-500">
              Try:
            </span>
            {SAMPLE_WORDS.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => void handleLookup(w)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-sage-50 border border-sage-200 text-sage-800 hover:bg-sage-100 transition"
              >
                {w}
              </button>
            ))}
          </div>

          {/* Breadcrumb Trail */}
          {lookupTrail.length > 0 && dictResult && (
            <div className="flex flex-wrap items-center gap-1 text-[11px] text-slate-500 bg-ivory-100 px-3 py-1.5 rounded-xl border border-sage-200/70">
              <span className="font-semibold text-slate-600">Trail:</span>
              {lookupTrail.map((w, i) => (
                <React.Fragment key={`${w}-${i}`}>
                  <button
                    type="button"
                    onClick={() => void handleLookup(w, { skipTrailPush: true })}
                    className="hover:text-sage-700 underline"
                  >
                    {w}
                  </button>
                  <ArrowRight className="w-3 h-3 text-slate-400" />
                </React.Fragment>
              ))}
              <span className="font-bold text-sage-800">{dictResult.word}</span>
            </div>
          )}

          {dictError && (
            <div className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{dictError}</span>
            </div>
          )}

          {dictResult &&
            (dictResult.found === false || dictResult.meanings.length === 0 ? (
              <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Not found in dictionary</span>
                </div>
                <p className="text-xs text-amber-800 leading-relaxed">
                  {dictResult.fallbackNote ??
                    `No verified dictionary entry was found for "${dictResult.word}". Check the spelling or use the EN ↔ VI Translator on the right.`}
                </p>
              </div>
            ) : (
            <div className="rounded-2xl bg-ivory-100/80 border border-sage-200 p-4 space-y-4">
              {/* Headword + IPA + Vietnamese Summary + Audio + Send to Flashcard */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-sage-200/70 pb-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h4 className="text-xl font-bold text-slate-900">
                      {dictResult.word}
                    </h4>
                    {dictResult.ukPhonetic && (
                      <span className="text-xs font-mono text-sage-700 bg-white px-2 py-0.5 rounded-lg border border-sage-200">
                        UK {dictResult.ukPhonetic}
                      </span>
                    )}
                    {dictResult.usPhonetic && (
                      <span className="text-xs font-mono text-sage-700 bg-white px-2 py-0.5 rounded-lg border border-sage-200">
                        US {dictResult.usPhonetic}
                      </span>
                    )}
                    {!dictResult.ukPhonetic &&
                      !dictResult.usPhonetic &&
                      dictResult.phonetic && (
                        <span className="text-sm font-mono text-sage-700 bg-white px-2 py-0.5 rounded-lg border border-sage-200">
                          {dictResult.phonetic}
                        </span>
                      )}
                  </div>
                  {dictResult.vietnameseSummary && (
                    <p className="text-sm font-semibold text-amber-800">
                      Nghĩa tiếng Việt: {dictResult.vietnameseSummary}
                    </p>
                  )}
                  {dictResult.wordFormationHint && (
                    <p className="text-[11px] text-slate-500">
                      {dictResult.wordFormationHint}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => playDictionaryAudio(dictResult)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-sage-600" />
                    Pronounce
                  </button>
                  {onCollectToBatch && (
                    <button
                      type="button"
                      onClick={() => onCollectToBatch(buildDictDraft(dictResult))}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-sage-600 text-white text-xs font-semibold hover:bg-sage-700"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      + Collect
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleSendDictToFlashcard(dictResult)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-semibold hover:bg-amber-700"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    Send to Flashcard Draft
                  </button>
                </div>
              </div>

              {/* Interactive Word Formation (Word Family) Chain */}
              {dictResult.wordFormationItems &&
                dictResult.wordFormationItems.length > 0 && (
                  <div className="bg-white rounded-xl p-3 border border-sage-200 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sage-800">
                      <GitBranch className="w-3.5 h-3.5 text-sage-600" />
                      Word Formation (Click any form to explore)
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {dictResult.wordFormationItems.map((item, idx) => {
                        const isActive =
                          item.word.toLowerCase() ===
                          dictResult.word.toLowerCase();
                        return (
                          <React.Fragment key={item.label}>
                            <button
                              type="button"
                              onClick={() => void handleLookup(item.word)}
                              className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition ${
                                isActive
                                  ? "bg-sage-600 text-white border-sage-600 shadow-soft"
                                  : "bg-sage-50 text-sage-800 border-sage-200 hover:bg-sage-100"
                              }`}
                            >
                              {item.label}
                            </button>
                            {idx <
                              dictResult.wordFormationItems!.length - 1 && (
                              <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  </div>
                )}

              {dictResult.matchedIdiom && (
                <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3.5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-amber-900">
                        Matched Idiom:
                      </span>
                      <code className="text-xs sm:text-sm font-bold text-slate-900 bg-white px-2 py-0.5 rounded-md border border-amber-200">
                        {dictResult.matchedIdiom.canonicalForm}
                      </code>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">
                        {dictResult.matchedIdiom.cefr}
                      </span>
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white text-slate-700 border border-sage-200 capitalize">
                        {dictResult.matchedIdiom.register}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs font-medium text-amber-900">
                    VN: {dictResult.matchedIdiom.meaningVi}
                  </p>
                  <p className="text-xs text-slate-700">
                    {dictResult.matchedIdiom.meaningEn}
                  </p>
                  <p className="text-[11px] text-slate-600 italic">
                    “{dictResult.matchedIdiom.exampleEn}”
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {onCollectToBatch && (
                      <button
                        type="button"
                        onClick={() =>
                          onCollectToBatch({
                            front: dictResult.matchedIdiom!.canonicalForm,
                            ipa: dictResult.matchedIdiom!.ipa,
                            back: `${dictResult.matchedIdiom!.meaningVi} (${dictResult.matchedIdiom!.meaningEn})`,
                            wordFormation:
                              dictResult.matchedIdiom!.patternOrSlotNote ??
                              dictResult.matchedIdiom!.usageNote,
                            exampleOrNote: dictResult.matchedIdiom!.exampleEn,
                            registerOrCategory: `Idiom • ${dictResult.matchedIdiom!.cefr} • ${dictResult.matchedIdiom!.register}`,
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sage-600 text-white text-[11px] font-semibold hover:bg-sage-700"
                      >
                        <PlusCircle className="w-3 h-3" />
                        + Collect Canonical Form
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        onSendToFlashcardDraft({
                          front: dictResult.matchedIdiom!.canonicalForm,
                          ipa: dictResult.matchedIdiom!.ipa,
                          back: `${dictResult.matchedIdiom!.meaningVi} (${dictResult.matchedIdiom!.meaningEn})`,
                          wordFormation:
                            dictResult.matchedIdiom!.patternOrSlotNote ??
                            dictResult.matchedIdiom!.usageNote,
                          exampleOrNote: dictResult.matchedIdiom!.exampleEn,
                          registerOrCategory: `Idiom • ${dictResult.matchedIdiom!.cefr} • ${dictResult.matchedIdiom!.register}`,
                        })
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-semibold hover:bg-amber-700"
                    >
                      <PlusCircle className="w-3 h-3" />
                      Send Canonical Form to Flashcard
                    </button>
                  </div>
                </div>
              )}

              {dictResult.fallbackNote && (
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                  {dictResult.fallbackNote}
                </p>
              )}

              {dictResult.grammarNote && (
                <div className="rounded-xl bg-ivory-100 border border-sage-200 px-3 py-2 text-xs text-slate-700">
                  <span className="font-bold text-sage-800">Grammar & Usage: </span>
                  {dictResult.grammarNote}
                </div>
              )}

              {/* Meanings with Bilingual Vietnamese Definitions */}
              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {dictResult.meanings.map((m, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl p-3.5 border border-sage-200 space-y-2"
                  >
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-md bg-sage-100 text-sage-800">
                      {m.partOfSpeech}
                    </span>

                    <ol className="space-y-2.5 text-xs sm:text-sm text-slate-800">
                      {m.definitions.map((d, dIdx) => (
                        <li
                          key={dIdx}
                          className="leading-relaxed border-l-2 border-sage-200 pl-3"
                        >
                          <div>
                            <span className="text-[11px] font-bold text-sage-700 mr-1.5">
                              Sense {dIdx + 1}:
                            </span>
                            <span>{d.definition}</span>
                          </div>
                          {d.vietnameseDefinition && (
                            <p className="text-xs font-medium text-amber-800 mt-0.5">
                              VN: {d.vietnameseDefinition}
                            </p>
                          )}
                          {d.example && (
                            <p className="text-xs text-slate-600 italic mt-0.5">
                              Example: “{d.example}”
                            </p>
                          )}
                          {d.vietnameseExample && (
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              VN (ví dụ): {d.vietnameseExample}
                            </p>
                          )}
                        </li>
                      ))}
                    </ol>

                    {m.synonyms.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1 pt-1">
                        <span className="text-[11px] font-semibold text-slate-500">
                          Synonyms:
                        </span>
                        {m.synonyms.map((syn) => (
                          <button
                            key={syn}
                            type="button"
                            onClick={() => void handleLookup(syn)}
                            className="text-[11px] px-2 py-0.5 rounded-full bg-sage-50 border border-sage-200 text-sage-700 hover:bg-sage-100"
                          >
                            {syn}
                          </button>
                        ))}
                      </div>
                    )}

                    {m.antonyms.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1">
                        <span className="text-[11px] font-semibold text-slate-500">
                          Antonyms:
                        </span>
                        {m.antonyms.map((ant) => (
                          <button
                            key={ant}
                            type="button"
                            onClick={() => void handleLookup(ant)}
                            className="text-[11px] px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100"
                          >
                            {ant}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Collocations Bank Attached to Searched Word */}
              {dictResult.collocations && dictResult.collocations.length > 0 && (
                <div className="bg-white rounded-xl p-3.5 border border-sage-200 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-sage-800 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      Common Collocations
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {dictResult.collocations.length} combinations
                    </span>
                  </div>

                  <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                    {dictResult.collocations.map((col, cIdx) => {
                      const colDraft: FlashcardDraftPrefill = {
                        front: col.phrase,
                        ipa: "",
                        back: col.vietnamese,
                        wordFormation: col.pattern,
                        exampleOrNote: col.example,
                        registerOrCategory: col.pattern || "Collocation",
                      };
                      return (
                        <div
                          key={`${col.phrase}-${cIdx}`}
                          className="rounded-xl bg-ivory-100/70 border border-sage-200 p-2.5 space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-sage-100 text-sage-800">
                                {col.pattern}
                              </span>
                              <span className="text-xs sm:text-sm font-bold text-slate-900">
                                {col.phrase}
                              </span>
                            </div>
                            <span className="text-xs font-medium text-amber-800">
                              {col.vietnamese}
                            </span>
                          </div>

                          {col.example && (
                            <p className="text-[11px] text-slate-600 italic">
                              “{col.example}”
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                            <button
                              type="button"
                              onClick={() => {
                                setTranslateInput(col.phrase);
                                void handleLookup(col.phrase);
                              }}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-sage-200 text-[11px] font-medium text-slate-700 hover:bg-sage-50"
                            >
                              <Search className="w-3 h-3 text-sage-600" />
                              Inspect / Translate
                            </button>
                            {onCollectToBatch && (
                              <button
                                type="button"
                                onClick={() => onCollectToBatch(colDraft)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-sage-600 text-white text-[11px] font-semibold hover:bg-sage-700"
                              >
                                <PlusCircle className="w-3 h-3" />
                                + Collect
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onSendToFlashcardDraft(colDraft)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-semibold hover:bg-amber-700"
                            >
                              <PlusCircle className="w-3 h-3" />
                              Send to Flashcard Draft
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* High-Band C1-C2 Idioms, Collocations & Phrasal Verbs */}
              {dictResult.relatedHighBandEntries &&
                dictResult.relatedHighBandEntries.length > 0 && (
                  <div className="bg-white rounded-xl p-3.5 border border-sage-200 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                        High-Band C1–C2 Idioms, Collocations &amp; Phrasal Verbs
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {dictResult.relatedHighBandEntries.length} curated
                      </span>
                    </div>

                    <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                      {dictResult.relatedHighBandEntries.map((hb) => {
                        const hbDraft: FlashcardDraftPrefill = {
                          front: hb.term,
                          ipa: hb.ipa,
                          back: `${hb.meaningVi} (${hb.meaningEn})`,
                          wordFormation: hb.patternOrUsage,
                          exampleOrNote: hb.exampleEn,
                          registerOrCategory: `${hb.topic} • ${hb.cefr} • ${hb.register}`,
                        };
                        return (
                          <div
                            key={hb.id}
                            className="rounded-xl bg-amber-50/50 border border-amber-200/80 p-2.5 space-y-1.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-baseline gap-1.5">
                                <span className="text-xs sm:text-sm font-bold text-slate-900">
                                  {hb.term}
                                </span>
                                <span className="text-[11px] font-mono text-slate-500">
                                  {hb.ipa}
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-1">
                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">
                                  {hb.cefr}
                                </span>
                                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white text-slate-700 border border-sage-200 capitalize">
                                  {hb.register}
                                </span>
                                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-sage-100 text-sage-800 capitalize">
                                  {hb.posOrType.replace("_", " ")}
                                </span>
                              </div>
                            </div>

                            <p className="text-xs font-medium text-amber-900">
                              VN: {hb.meaningVi}
                            </p>
                            <p className="text-[11px] text-slate-700">
                              {hb.meaningEn}
                            </p>
                            <p className="text-[11px] text-slate-600 italic">
                              “{hb.exampleEn}”
                            </p>
                            <p className="text-[11px] text-amber-800">
                              <strong>Pitfall:</strong> {hb.commonPitfall}
                            </p>

                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                              <button
                                type="button"
                                onClick={() => void handleLookup(hb.term)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-sage-200 text-[11px] font-medium text-slate-700 hover:bg-sage-50"
                              >
                                <Search className="w-3 h-3 text-sage-600" />
                                Inspect
                              </button>
                              {onCollectToBatch && (
                                <button
                                  type="button"
                                  onClick={() => onCollectToBatch(hbDraft)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-sage-600 text-white text-[11px] font-semibold hover:bg-sage-700"
                                >
                                  <PlusCircle className="w-3 h-3" />
                                  + Collect
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => onSendToFlashcardDraft(hbDraft)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-semibold hover:bg-amber-700"
                              >
                                <PlusCircle className="w-3 h-3" />
                                Send to Flashcard Draft
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
            </div>
            ))}
        </section>

        {/* RIGHT PANEL: Bidirectional EN <-> VI Translation */}
        <section
          className={`${
            isDrawer ? "" : "lg:col-span-6"
          } bg-white rounded-2xl border border-sage-200 shadow-calm p-5 sm:p-6 space-y-4`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sage-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0">
                <Languages className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  EN ↔ VI Contextual Translator
                </h3>
                <p className="text-xs text-slate-500">
                  Translate words, polite phrases, or speaking responses
                </p>
              </div>
            </div>

            {/* Language Direction Swap */}
            <div className="flex items-center gap-1.5 bg-ivory-100 border border-sage-200 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-800">
              <span>{sourceLang === "en" ? "English" : "Tiếng Việt"}</span>
              <button
                type="button"
                onClick={handleSwapLanguages}
                className="p-1 rounded-lg bg-white border border-sage-200 text-sage-700 hover:bg-sage-50"
                title="Swap languages"
                aria-label="Swap translation direction"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
              </button>
              <span>{targetLang === "vi" ? "Tiếng Việt" : "English"}</span>
            </div>
          </div>

          <div className="space-y-3">
            <textarea
              rows={4}
              value={translateInput}
              onChange={(e) => setTranslateInput(e.target.value)}
              placeholder={
                sourceLang === "en"
                  ? "Enter an English phrase, IELTS sentence, or feedback to translate to Vietnamese..."
                  : "Nhập từ, cụm từ hoặc câu tiếng Việt cần dịch sang tiếng Anh..."
              }
              className="w-full rounded-xl border border-sage-200 bg-ivory-100/70 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sage-400"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              {translateInput.trim() && sourceLang === "en" && (
                <button
                  type="button"
                  onClick={() => speakWithAccent(translateInput)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50"
                >
                  <Volume2 className="w-3.5 h-3.5 text-sage-600" />
                  Listen (EN)
                </button>
              )}

              <button
                type="button"
                onClick={() => void handleTranslate()}
                disabled={!translateInput.trim() || isTranslating}
                className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 text-white text-xs sm:text-sm font-semibold hover:bg-slate-900 disabled:opacity-50"
              >
                {isTranslating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                Translate
              </button>
            </div>
          </div>

          {translateError && (
            <div className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{translateError}</span>
            </div>
          )}

          {translateResult && (
            <div className="rounded-2xl bg-sage-50/70 border border-sage-200 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-sage-700">
                  {translateResult.targetLang === "vi"
                    ? "Vietnamese Translation"
                    : "English Translation"}
                </span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white border border-sage-200 text-slate-500">
                  {translateResult.source}
                </span>
              </div>

              {translateResult.translatedText && (
                <>
                  <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed bg-white rounded-xl p-3.5 border border-sage-200">
                    {translateResult.translatedText}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleCopyTranslation}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-sage-600" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy
                          </>
                        )}
                      </button>

                      {translateResult.targetLang === "en" && (
                        <button
                          type="button"
                          onClick={() =>
                            speakWithAccent(translateResult.translatedText)
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-sage-600" />
                          Listen (EN)
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleSendTranslationToFlashcard(translateResult)
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-semibold hover:bg-amber-700"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      Send to Flashcard Draft
                    </button>
                  </div>
                </>
              )}

              {translateResult.note && (
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3">
                  {translateResult.note}
                </p>
              )}

              {translateResult.matchedIdiom && (
                <div className="rounded-xl bg-white border border-amber-200 p-3.5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-amber-900">
                        Matched Idiom:
                      </span>
                      <code className="text-xs font-bold text-slate-900 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        {translateResult.matchedIdiom.canonicalForm}
                      </code>
                    </div>
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-sage-100 text-sage-800 capitalize">
                      {translateResult.matchedIdiom.register} •{" "}
                      {translateResult.matchedIdiom.cefr}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-amber-900">
                    VN: {translateResult.matchedIdiom.meaningVi}
                  </p>
                  <p className="text-[11px] text-slate-700">
                    {translateResult.matchedIdiom.meaningEn}
                  </p>
                  <p className="text-[11px] text-slate-600 italic">
                    “{translateResult.matchedIdiom.exampleEn}”
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    {onCollectToBatch && (
                      <button
                        type="button"
                        onClick={() =>
                          onCollectToBatch({
                            front: translateResult.matchedIdiom!.canonicalForm,
                            ipa: translateResult.matchedIdiom!.ipa,
                            back: `${translateResult.matchedIdiom!.meaningVi} (${translateResult.matchedIdiom!.meaningEn})`,
                            wordFormation:
                              translateResult.matchedIdiom!.patternOrSlotNote ??
                              translateResult.matchedIdiom!.usageNote,
                            exampleOrNote:
                              translateResult.matchedIdiom!.exampleEn,
                            registerOrCategory: `Idiom • ${translateResult.matchedIdiom!.cefr} • ${translateResult.matchedIdiom!.register}`,
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sage-600 text-white text-[11px] font-semibold hover:bg-sage-700"
                      >
                        <PlusCircle className="w-3 h-3" />
                        + Collect Canonical Form
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        onSendToFlashcardDraft({
                          front: translateResult.matchedIdiom!.canonicalForm,
                          ipa: translateResult.matchedIdiom!.ipa,
                          back: `${translateResult.matchedIdiom!.meaningVi} (${translateResult.matchedIdiom!.meaningEn})`,
                          wordFormation:
                            translateResult.matchedIdiom!.patternOrSlotNote ??
                            translateResult.matchedIdiom!.usageNote,
                          exampleOrNote:
                            translateResult.matchedIdiom!.exampleEn,
                          registerOrCategory: `Idiom • ${translateResult.matchedIdiom!.cefr} • ${translateResult.matchedIdiom!.register}`,
                        })
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-semibold hover:bg-amber-700"
                    >
                      <PlusCircle className="w-3 h-3" />
                      Send Canonical Form to Flashcard
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
