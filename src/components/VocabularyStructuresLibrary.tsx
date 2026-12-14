"use client";

import React, { useMemo, useState } from "react";
import {
  BookmarkPlus,
  BookText,
  Check,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Languages,
  Search,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { ACCENT_PRESETS } from "@/data/content";
import { IELTS_SPEAKING_SETS } from "@/data/ielts-speaking-sets";
import { IELTS_SPEAKING_TEMPLATES } from "@/data/ielts-speaking-templates";
import { speakText } from "@/lib/speech";
import {
  AccentPresetId,
  CustomFlashcard,
  IeltsSpeakingTemplateEntry,
  IeltsSpeakingTopicSet,
  SpeakingStructureFunction,
  StudyDeck,
} from "@/types";

interface VocabularyStructuresLibraryProps {
  decks: StudyDeck[];
  accentId?: AccentPresetId;
  speechRate?: 0.85 | 1.0;
  onAddDeck: (deck: Omit<StudyDeck, "id" | "createdAt">) => StudyDeck;
  onSaveToFlashcards: (
    card: Omit<CustomFlashcard, "id" | "createdAt" | "mastered">
  ) => void;
  onPracticeTopicInExaminer: (topicSet: IeltsSpeakingTopicSet) => void;
  onQuickLookup?: (term?: string) => void;
}

const TOPICS_PER_PAGE = 4;
const TEMPLATES_PER_PAGE = 4;

const TEMPLATE_FUNCTIONS: ("All" | SpeakingStructureFunction)[] = [
  "All",
  "Opening & Hedging",
  "Depends & Conditionals",
  "Linking & Pointing",
  "Contrast & Concession",
  "Overall, Specifics & Reasons",
  "Liking & Disliking",
  "Ending & Wrapping Up",
];

export default function VocabularyStructuresLibrary({
  decks,
  accentId = "us-warm",
  speechRate = 1.0,
  onAddDeck,
  onSaveToFlashcards,
  onPracticeTopicInExaminer,
  onQuickLookup,
}: VocabularyStructuresLibraryProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>("all");
  const [itemKindFilter, setItemKindFilter] = useState<
    "all" | "vocab" | "structures" | "templates"
  >("all");
  const [functionFilter, setFunctionFilter] = useState<
    "All" | SpeakingStructureFunction
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [templatePage, setTemplatePage] = useState(1);
  const [targetDeckId, setTargetDeckId] = useState<string>(
    decks[0]?.id ?? ""
  );
  const [savedItemIds, setSavedItemIds] = useState<string[]>([]);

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

  const ensureTargetDeckId = (): string => {
    if (targetDeckId && decks.some((d) => d.id === targetDeckId)) {
      return targetDeckId;
    }
    if (decks[0]) return decks[0].id;
    const created = onAddDeck({
      name: "IELTS Speaking Bank",
      description: "Saved vocabulary and sentence structures from IELTS sets.",
      tag: "IELTS",
    });
    setTargetDeckId(created.id);
    return created.id;
  };

  const handleSaveVocab = (
    topic: string,
    item: IeltsSpeakingTopicSet["vocabularyBank"][number]
  ) => {
    const deckId = ensureTargetDeckId();
    onSaveToFlashcards({
      deckId,
      front: item.term,
      back: item.meaning,
      exampleOrNote: item.example,
      registerOrCategory: `${topic} • ${item.type}`,
    });
    setSavedItemIds((prev) => [...prev, item.id]);
  };

  const handleSaveStructure = (
    topic: string,
    item: IeltsSpeakingTopicSet["structuresBank"][number]
  ) => {
    const deckId = ensureTargetDeckId();
    onSaveToFlashcards({
      deckId,
      front: item.pattern,
      back: item.meaning,
      exampleOrNote: item.example,
      registerOrCategory: `${topic} • ${item.category}`,
    });
    setSavedItemIds((prev) => [...prev, item.id]);
  };

  const handleSaveTemplate = (tpl: IeltsSpeakingTemplateEntry) => {
    const deckId = ensureTargetDeckId();
    onSaveToFlashcards({
      deckId,
      front: tpl.patterns[0] ?? tpl.title,
      back: tpl.vietnameseExplanation,
      exampleOrNote: `${tpl.sampleQuestion} → ${tpl.sampleAnswer}`,
      registerOrCategory: tpl.functionCategory,
    });
    setSavedItemIds((prev) => [...prev, tpl.id]);
  };

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return IELTS_SPEAKING_TEMPLATES.filter((tpl) => {
      const fnOk =
        functionFilter === "All" || tpl.functionCategory === functionFilter;
      const searchOk =
        !q ||
        tpl.title.toLowerCase().includes(q) ||
        tpl.functionCategory.toLowerCase().includes(q) ||
        tpl.vietnameseExplanation.toLowerCase().includes(q) ||
        tpl.sampleQuestion.toLowerCase().includes(q) ||
        tpl.sampleAnswer.toLowerCase().includes(q) ||
        tpl.patterns.some((p) => p.toLowerCase().includes(q));
      return fnOk && searchOk;
    });
  }, [functionFilter, searchQuery]);

  const totalTemplatePages = Math.max(
    1,
    Math.ceil(filteredTemplates.length / TEMPLATES_PER_PAGE)
  );
  const safeTemplatePage = Math.min(templatePage, totalTemplatePages);
  const paginatedTemplates = filteredTemplates.slice(
    (safeTemplatePage - 1) * TEMPLATES_PER_PAGE,
    safeTemplatePage * TEMPLATES_PER_PAGE
  );

  const filteredSets = useMemo(() => {
    if (itemKindFilter === "templates") return [];
    const q = searchQuery.trim().toLowerCase();
    return IELTS_SPEAKING_SETS.filter(
      (s) => selectedTopicId === "all" || s.id === selectedTopicId
    )
      .map((set) => {
        const vocab =
          itemKindFilter === "structures"
            ? []
            : set.vocabularyBank.filter(
                (v) =>
                  !q ||
                  v.term.toLowerCase().includes(q) ||
                  v.meaning.toLowerCase().includes(q) ||
                  v.example.toLowerCase().includes(q) ||
                  set.topic.toLowerCase().includes(q)
              );

        const structures =
          itemKindFilter === "vocab"
            ? []
            : set.structuresBank.filter(
                (st) =>
                  !q ||
                  st.pattern.toLowerCase().includes(q) ||
                  st.meaning.toLowerCase().includes(q) ||
                  st.example.toLowerCase().includes(q) ||
                  set.topic.toLowerCase().includes(q)
              );

        return { set, vocab, structures };
      })
      .filter((entry) => entry.vocab.length > 0 || entry.structures.length > 0);
  }, [selectedTopicId, itemKindFilter, searchQuery]);

  const totalVocabCount = filteredSets.reduce(
    (sum, e) => sum + e.vocab.length,
    0
  );
  const totalStructureCount = filteredSets.reduce(
    (sum, e) => sum + e.structures.length,
    0
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredSets.length / TOPICS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedSets = filteredSets.slice(
    (safePage - 1) * TOPICS_PER_PAGE,
    safePage * TOPICS_PER_PAGE
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
            Vocabulary &amp; Structures Library
          </h2>
          <p className="text-sm text-slate-600">
            Curated IELTS Speaking collocations, idioms &amp; Band 8.0+ sentence structures compiled from Ngoc Bach (2021).
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onQuickLookup && (
            <button
              onClick={() => onQuickLookup(searchQuery.trim() || undefined)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-sage-200 text-slate-700 hover:bg-sage-50 text-xs font-medium transition"
            >
              <Languages className="w-3.5 h-3.5 text-amber-600" />
              Dictionary / Translate
            </button>
          )}
          <span className="px-3 py-1.5 rounded-full bg-sage-100 text-sage-800 text-xs font-semibold">
            {filteredSets.length} {filteredSets.length === 1 ? "topic" : "topics"} • {totalVocabCount} Vocab • {totalStructureCount} Structures • {filteredTemplates.length} Templates
          </span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="bg-white rounded-2xl border border-sage-200 shadow-soft p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          {/* Search */}
          <div className="md:col-span-5">
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Search terms, patterns, or meanings
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                  setTemplatePage(1);
                }}
                placeholder="Search topic (e.g. Holiday), term, or structure..."
                className="w-full rounded-xl border border-sage-200 bg-ivory-100 pl-9 pr-9 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                    setTemplatePage(1);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-white"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Topic Dropdown */}
          <div className="md:col-span-4">
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Filter by Topic ({IELTS_SPEAKING_SETS.length} Ngoc Bach topics)
            </label>
            <select
              value={selectedTopicId}
              onChange={(e) => {
                setSelectedTopicId(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border border-sage-200 bg-ivory-100 px-3 py-2 text-xs sm:text-sm text-slate-800"
            >
              <option value="all">All 20 Topics</option>
              {IELTS_SPEAKING_SETS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.topic}
                </option>
              ))}
            </select>
          </div>

          {/* Target Personal Deck */}
          <div className="md:col-span-3">
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Save to Flashcard Deck
            </label>
            <select
              value={targetDeckId}
              onChange={(e) => setTargetDeckId(e.target.value)}
              className="w-full rounded-xl border border-sage-200 bg-ivory-100 px-3 py-2 text-xs sm:text-sm text-slate-800"
            >
              {decks.length === 0 ? (
                <option value="">Auto-create IELTS Deck</option>
              ) : (
                decks.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        {/* Kind Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: "All Items" },
              { id: "vocab", label: "Vocabulary Bank" },
              { id: "structures", label: "Sentence Structures" },
              {
                id: "templates",
                label: `Speaking Templates & Patterns (${IELTS_SPEAKING_TEMPLATES.length})`,
              },
            ] as const
          ).map((k) => (
            <button
              key={k.id}
              onClick={() => {
                setItemKindFilter(k.id);
                setCurrentPage(1);
                setTemplatePage(1);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                itemKindFilter === k.id
                  ? "bg-slate-800 text-white border-slate-800"
                  : "bg-ivory-100 text-slate-700 border-sage-200 hover:bg-sage-50"
              }`}
            >
              {k.label}
            </button>
          ))}
        </div>

        {/* Function Filter Pills for Speaking Templates */}
        {(itemKindFilter === "templates" || itemKindFilter === "all") && (
          <div className="flex flex-wrap gap-1.5 pt-1 border-t border-sage-100">
            {TEMPLATE_FUNCTIONS.map((fn) => (
              <button
                key={fn}
                onClick={() => {
                  setFunctionFilter(fn);
                  setTemplatePage(1);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition ${
                  functionFilter === fn
                    ? "bg-amber-600 text-white border-amber-600"
                    : "bg-white text-slate-600 border-sage-200 hover:bg-amber-50"
                }`}
              >
                {fn === "All" ? "All Template Functions" : fn}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Speaking Templates & Model Answer Patterns Section */}
      {(itemKindFilter === "templates" || itemKindFilter === "all") &&
        filteredTemplates.length > 0 && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  IELTS Speaking Templates &amp; Functional Patterns ({filteredTemplates.length})
                </h3>
                <p className="text-xs text-slate-600">
                  Opening hedges, &ldquo;it depends&rdquo; conditionals, linking/pointing phrases, liking/disliking alternatives &amp; wrap-ups.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {paginatedTemplates.map((tpl) => {
                const isSaved = savedItemIds.includes(tpl.id);
                const linkedSet = IELTS_SPEAKING_SETS.find(
                  (s) => s.id === tpl.linkedTopicId
                );
                return (
                  <article
                    key={tpl.id}
                    className="bg-white rounded-2xl border border-sage-200 shadow-calm p-5 space-y-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sage-100 pb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                          {tpl.functionCategory}
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-slate-900">
                          {tpl.title}
                        </h4>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          onClick={() => handleSaveTemplate(tpl)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                            isSaved
                              ? "bg-sage-600 text-white border-sage-600"
                              : "bg-white text-sage-700 border-sage-200 hover:bg-sage-50"
                          }`}
                        >
                          {isSaved ? (
                            <>
                              <Check className="w-3 h-3" />
                              Saved to Deck
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="w-3 h-3" />
                              Save to Deck
                            </>
                          )}
                        </button>

                        {linkedSet && (
                          <button
                            onClick={() => onPracticeTopicInExaminer(linkedSet)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sage-600 text-white text-[11px] font-semibold hover:bg-sage-700"
                          >
                            <GraduationCap className="w-3.5 h-3.5" />
                            Practice ({linkedSet.topic})
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Template Pattern Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {tpl.patterns.map((p, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => speakWithAccent(p)}
                          title="Click to hear pronunciation"
                          className="text-left text-xs px-2.5 py-1 rounded-lg bg-ivory-100 border border-sage-200 text-slate-800 hover:bg-sage-50 transition"
                        >
                          {p}
                        </button>
                      ))}
                    </div>

                    {/* Vietnamese Explanation */}
                    <p className="text-xs text-amber-900 bg-amber-50/70 border border-amber-200/70 rounded-xl px-3.5 py-2">
                      <strong>Giải thích:</strong> {tpl.vietnameseExplanation}
                    </p>

                    {/* Realistic Model Answer */}
                    <div className="bg-sage-50/70 border border-sage-200 rounded-xl p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-bold text-slate-800">
                          Model Q: “{tpl.sampleQuestion}”
                        </p>
                        <button
                          type="button"
                          onClick={() => speakWithAccent(tpl.sampleAnswer)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-sage-200 text-[11px] font-medium text-slate-700 hover:bg-sage-50 shrink-0"
                        >
                          <Volume2 className="w-3 h-3 text-sage-600" />
                          Listen
                        </button>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-800 italic leading-relaxed">
                        “{tpl.sampleAnswer}”
                      </p>
                      <p className="text-[11px] text-sage-800">
                        <strong>Examiner Tip:</strong> {tpl.usageTip}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {totalTemplatePages > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-sage-200 shadow-soft px-4 py-3">
                <span className="text-xs font-medium text-slate-600">
                  Templates Page {safeTemplatePage} of {totalTemplatePages}
                </span>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    disabled={safeTemplatePage <= 1}
                    onClick={() => setTemplatePage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Previous
                  </button>

                  {Array.from(
                    { length: totalTemplatePages },
                    (_, idx) => idx + 1
                  ).map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => setTemplatePage(pageNum)}
                      className={`w-8 h-8 rounded-xl text-xs font-semibold border transition ${
                        pageNum === safeTemplatePage
                          ? "bg-amber-600 text-white border-amber-600 shadow-soft"
                          : "bg-white text-slate-700 border-sage-200 hover:bg-amber-50"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}

                  <button
                    disabled={safeTemplatePage >= totalTemplatePages}
                    onClick={() =>
                      setTemplatePage((p) =>
                        Math.min(totalTemplatePages, p + 1)
                      )
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50 disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

      {/* Topic Sections */}
      {itemKindFilter !== "templates" &&
        (filteredSets.length === 0 ? (
        <div className="bg-white rounded-2xl border border-sage-200 p-8 text-center space-y-1.5">
          <p className="text-sm font-semibold text-slate-800">
            No vocabulary or structures match your search.
          </p>
          <p className="text-xs text-slate-500">
            Try clearing the search query or selecting All 20 Topics.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {paginatedSets.map(({ set, vocab, structures }) => (
            <section
              key={set.id}
              className="bg-white rounded-2xl border border-sage-200 shadow-calm p-5 sm:p-6 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sage-100 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-sage-100 text-sage-700 flex items-center justify-center shrink-0">
                    <BookText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900">
                        {set.topic}
                      </h3>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                        {set.sourceTag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">{set.summary}</p>
                  </div>
                </div>

                <button
                  onClick={() => onPracticeTopicInExaminer(set)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sage-600 text-white text-xs font-semibold hover:bg-sage-700 transition"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  Practice in IELTS Examiner
                </button>
              </div>

              {/* Vocabulary Bank */}
              {vocab.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-sage-700 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Ready-Made Vocabulary Bank
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {vocab.map((item) => {
                      const isSaved = savedItemIds.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          className="rounded-xl border border-sage-200 bg-ivory-100/70 p-3.5 flex flex-col justify-between gap-2.5"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold text-slate-900">
                                {item.term}
                              </span>
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-sage-200 text-sage-700 shrink-0">
                                {item.type}
                              </span>
                            </div>
                            <p className="text-xs text-slate-700">
                              {item.meaning}
                            </p>
                            <p className="text-xs text-slate-600 italic bg-white/80 rounded-lg px-2.5 py-1.5 border border-sage-100">
                              “{item.example}”
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-sage-200/60">
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() =>
                                  speakWithAccent(`${item.term}. ${item.example}`)
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-sage-200 text-[11px] font-medium text-slate-700 hover:bg-sage-50"
                              >
                                <Volume2 className="w-3 h-3 text-sage-600" />
                                Listen
                              </button>
                              {onQuickLookup && (
                                <button
                                  onClick={() => onQuickLookup(item.term)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-sage-200 text-[11px] font-medium text-amber-800 hover:bg-amber-50"
                                >
                                  <Languages className="w-3 h-3" />
                                  Look up
                                </button>
                              )}
                            </div>

                            <button
                              onClick={() => handleSaveVocab(set.topic, item)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                                isSaved
                                  ? "bg-sage-600 text-white border-sage-600"
                                  : "bg-white text-sage-700 border-sage-200 hover:bg-sage-50"
                              }`}
                            >
                              {isSaved ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  Saved to Deck
                                </>
                              ) : (
                                <>
                                  <BookmarkPlus className="w-3 h-3" />
                                  Save to Deck
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Sentence Structures Bank */}
              {structures.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-amber-700">
                    Ready-Made Sentence Structures
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    {structures.map((st) => {
                      const isSaved = savedItemIds.includes(st.id);
                      return (
                        <div
                          key={st.id}
                          className="rounded-xl border border-sage-200 bg-sage-50/50 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                                {st.category}
                              </span>
                              <span className="text-xs sm:text-sm font-bold text-slate-900">
                                {st.pattern}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600">
                              {st.meaning}
                            </p>
                            <p className="text-xs text-slate-700 italic">
                              Example: “{st.example}”
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => speakWithAccent(st.example)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-sage-200 text-[11px] font-medium text-slate-700 hover:bg-sage-50"
                            >
                              <Volume2 className="w-3 h-3 text-sage-600" />
                              Listen
                            </button>

                            <button
                              onClick={() =>
                                handleSaveStructure(set.topic, st)
                              }
                              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                                isSaved
                                  ? "bg-sage-600 text-white border-sage-600"
                                  : "bg-white text-sage-700 border-sage-200 hover:bg-sage-50"
                              }`}
                            >
                              {isSaved ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  Saved
                                </>
                              ) : (
                                <>
                                  <BookmarkPlus className="w-3 h-3" />
                                  Save to Deck
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          ))}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-sage-200 shadow-soft px-4 py-3">
              <span className="text-xs font-medium text-slate-600">
                Page {safePage} of {totalPages}
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50 disabled:opacity-40"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded-xl text-xs font-semibold border transition ${
                        pageNum === safePage
                          ? "bg-sage-600 text-white border-sage-600 shadow-soft"
                          : "bg-white text-slate-700 border-sage-200 hover:bg-sage-50"
                      }`}
                    >
                      {pageNum}
                    </button>
                  )
                )}

                <button
                  disabled={safePage >= totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50 disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
