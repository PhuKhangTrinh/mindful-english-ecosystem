"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Languages,
  PlusCircle,
  Search,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import TopicEmblem, { getTopicVisualTheme } from "@/components/TopicEmblem";
import { ACCENT_PRESETS } from "@/data/content";
import { IELTS_SPEAKING_SETS } from "@/data/ielts-speaking-sets";
import { IELTS_SPEAKING_TEMPLATES } from "@/data/ielts-speaking-templates";
import { speakText } from "@/lib/speech";
import {
  AccentPresetId,
  CefrLevel,
  CustomFlashcard,
  FlashcardDraftPrefill,
  IeltsSpeakingTemplateEntry,
  IeltsSpeakingTopicSet,
  IeltsStructureItem,
  IeltsVocabItem,
  LexicalRegister,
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
  onSendToFlashcardDraft?: (draft: FlashcardDraftPrefill) => void;
  onCollectToBatch?: (draft: FlashcardDraftPrefill) => void;
  onPracticeTopicInExaminer: (topicSet: IeltsSpeakingTopicSet) => void;
  onQuickLookup?: (term?: string) => void;
}

type TopicDetailTab =
  | "all"
  | "vocab"
  | "idioms"
  | "collocations"
  | "phrasal_verbs"
  | "structures";

const TOPICS_PER_PAGE = 6;
const TEMPLATES_PER_PAGE = 4;
const DETAIL_ITEMS_PER_PAGE = 8;

type CefrFilterOption = "all" | CefrLevel | "A1-A2" | "C1-C2";

const CEFR_FILTER_OPTIONS: { id: CefrFilterOption; label: string }[] = [
  { id: "all", label: "All Levels" },
  { id: "A1", label: "A1" },
  { id: "A2", label: "A2" },
  { id: "B1", label: "B1" },
  { id: "B2", label: "B2" },
  { id: "C1", label: "C1" },
  { id: "C2", label: "C2" },
  { id: "A1-A2", label: "A1–A2" },
  { id: "C1-C2", label: "C1–C2" },
];

function matchesCefrFilter(
  itemCefr: CefrLevel | undefined,
  filter: CefrFilterOption
): boolean {
  if (filter === "all") return true;
  const lvl = itemCefr ?? "B2";
  if (filter === "A1-A2") return lvl === "A1" || lvl === "A2";
  if (filter === "C1-C2") return lvl === "C1" || lvl === "C2";
  return lvl === filter;
}

function getCefrBadgeClass(cefr: CefrLevel): string {
  if (cefr === "A1" || cefr === "A2") {
    return "bg-emerald-50 text-emerald-800 border-emerald-200";
  }
  if (cefr === "B1") {
    return "bg-sky-50 text-sky-800 border-sky-200";
  }
  if (cefr === "B2") {
    return "bg-indigo-50 text-indigo-800 border-indigo-200";
  }
  return "bg-amber-100 text-amber-900 border-amber-200";
}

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

function classifyVocabGroup(
  item: IeltsVocabItem
): "vocab" | "idioms" | "collocations" | "phrasal_verbs" {
  if (item.posOrType === "idiom" || item.type === "Idiom") return "idioms";
  if (item.posOrType === "collocation" || item.type === "Collocation")
    return "collocations";
  if (item.posOrType === "phrasal_verb" || item.type === "Phrasal Verb")
    return "phrasal_verbs";
  return "vocab";
}

export default function VocabularyStructuresLibrary({
  decks,
  accentId = "us-warm",
  speechRate = 1.0,
  onAddDeck,
  onSaveToFlashcards,
  onSendToFlashcardDraft,
  onCollectToBatch,
  onPracticeTopicInExaminer,
  onQuickLookup,
}: VocabularyStructuresLibraryProps) {
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [landingMode, setLandingMode] = useState<"topics" | "templates">(
    "topics"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [topicPage, setTopicPage] = useState(1);
  const [templatePage, setTemplatePage] = useState(1);
  const [functionFilter, setFunctionFilter] = useState<
    "All" | SpeakingStructureFunction
  >("All");

  // Inside-topic state
  const [detailTab, setDetailTab] = useState<TopicDetailTab>("all");
  const [detailSearch, setDetailSearch] = useState("");
  const [registerFilter, setRegisterFilter] = useState<
    "all" | LexicalRegister
  >("all");
  const [cefrFilter, setCefrFilter] = useState<CefrFilterOption>("all");
  const [detailPage, setDetailPage] = useState(1);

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
      description:
        "Saved vocabulary, idioms, collocations, and sentence structures.",
      tag: "IELTS",
    });
    setTargetDeckId(created.id);
    return created.id;
  };

  const buildVocabDraft = (
    topic: string,
    item: IeltsVocabItem
  ): FlashcardDraftPrefill => ({
    front: item.term,
    ipa: item.ipa,
    back: item.meaningVi
      ? `${item.meaningVi} (${item.meaning})`
      : item.meaning,
    wordFormation: item.patternOrUsage,
    exampleOrNote: item.example,
    registerOrCategory: `${topic}${item.cefr ? ` • ${item.cefr}` : ""}${
      item.register ? ` • ${item.register}` : ""
    }`,
  });

  const handleSaveVocab = (topic: string, item: IeltsVocabItem) => {
    const deckId = ensureTargetDeckId();
    const draft = buildVocabDraft(topic, item);
    onSaveToFlashcards({
      deckId,
      front: draft.front,
      ipa: draft.ipa,
      back: draft.back ?? item.meaning,
      wordFormation: draft.wordFormation,
      exampleOrNote: draft.exampleOrNote,
      registerOrCategory: draft.registerOrCategory ?? topic,
    });
    setSavedItemIds((prev) => [...prev, item.id]);
  };

  const handleSaveStructure = (topic: string, item: IeltsStructureItem) => {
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

  const openTopic = (topicId: string) => {
    setActiveTopicId(topicId);
    setDetailTab("all");
    setDetailSearch("");
    setRegisterFilter("all");
    setDetailPage(1);
  };

  // Filtered Topic Cards on Landing View
  const filteredTopicCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return IELTS_SPEAKING_SETS.filter((set) => {
      const hasMatchingCefrVocab =
        cefrFilter === "all" ||
        set.vocabularyBank.some((v) => matchesCefrFilter(v.cefr, cefrFilter));
      if (!hasMatchingCefrVocab) return false;
      if (!q) return true;
      const theme = getTopicVisualTheme(set.id, set.topic);
      return (
        set.topic.toLowerCase().includes(q) ||
        theme.displayTitle.toLowerCase().includes(q) ||
        set.summary.toLowerCase().includes(q) ||
        set.vocabularyBank.some(
          (v) =>
            matchesCefrFilter(v.cefr, cefrFilter) &&
            (v.term.toLowerCase().includes(q) ||
              v.meaning.toLowerCase().includes(q) ||
              (v.meaningVi ?? "").toLowerCase().includes(q))
        ) ||
        set.structuresBank.some(
          (s) =>
            s.pattern.toLowerCase().includes(q) ||
            s.meaning.toLowerCase().includes(q)
        )
      );
    });
  }, [searchQuery, cefrFilter]);

  const totalTopicPages = Math.max(
    1,
    Math.ceil(filteredTopicCards.length / TOPICS_PER_PAGE)
  );
  const safeTopicPage = Math.min(topicPage, totalTopicPages);
  const paginatedTopicCards = filteredTopicCards.slice(
    (safeTopicPage - 1) * TOPICS_PER_PAGE,
    safeTopicPage * TOPICS_PER_PAGE
  );

  // Global Speaking Templates (when user switches to Templates tab on Landing)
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

  const activeTopicSet = useMemo(
    () => IELTS_SPEAKING_SETS.find((s) => s.id === activeTopicId) ?? null,
    [activeTopicId]
  );

  // Detail items inside the opened topic
  const topicDetailGroups = useMemo(() => {
    if (!activeTopicSet) {
      return {
        vocab: [] as IeltsVocabItem[],
        idioms: [] as IeltsVocabItem[],
        collocations: [] as IeltsVocabItem[],
        phrasalVerbs: [] as IeltsVocabItem[],
        structures: [] as IeltsStructureItem[],
        templates: [] as IeltsSpeakingTemplateEntry[],
      };
    }

    const q = detailSearch.trim().toLowerCase();
    const matchesVocabQuery = (v: IeltsVocabItem) => {
      const regOk =
        registerFilter === "all" ||
        (v.register ?? "neutral") === registerFilter;
      const cefrOk = matchesCefrFilter(v.cefr, cefrFilter);
      const textOk =
        !q ||
        v.term.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        (v.meaningVi ?? "").toLowerCase().includes(q) ||
        v.example.toLowerCase().includes(q) ||
        (v.exampleVi ?? "").toLowerCase().includes(q) ||
        (v.patternOrUsage ?? "").toLowerCase().includes(q) ||
        (v.commonPitfall ?? "").toLowerCase().includes(q);
      return regOk && cefrOk && textOk;
    };

    const vocab: IeltsVocabItem[] = [];
    const idioms: IeltsVocabItem[] = [];
    const collocations: IeltsVocabItem[] = [];
    const phrasalVerbs: IeltsVocabItem[] = [];

    for (const v of activeTopicSet.vocabularyBank) {
      if (!matchesVocabQuery(v)) continue;
      const grp = classifyVocabGroup(v);
      if (grp === "idioms") idioms.push(v);
      else if (grp === "collocations") collocations.push(v);
      else if (grp === "phrasal_verbs") phrasalVerbs.push(v);
      else vocab.push(v);
    }

    const structures = activeTopicSet.structuresBank.filter(
      (st) =>
        !q ||
        st.pattern.toLowerCase().includes(q) ||
        st.meaning.toLowerCase().includes(q) ||
        st.example.toLowerCase().includes(q) ||
        st.category.toLowerCase().includes(q)
    );

    const templates = IELTS_SPEAKING_TEMPLATES.filter(
      (t) =>
        t.linkedTopicId === activeTopicSet.id &&
        (!q ||
          t.title.toLowerCase().includes(q) ||
          t.vietnameseExplanation.toLowerCase().includes(q) ||
          t.sampleAnswer.toLowerCase().includes(q) ||
          t.patterns.some((p) => p.toLowerCase().includes(q)))
    );

    return {
      vocab,
      idioms,
      collocations,
      phrasalVerbs,
      structures,
      templates,
    };
  }, [activeTopicSet, detailSearch, registerFilter, cefrFilter]);

  const renderVocabCard = (topic: string, item: IeltsVocabItem) => {
    const isSaved = savedItemIds.includes(item.id);
    const draft = buildVocabDraft(topic, item);

    return (
      <div
        key={item.id}
        className="rounded-xl border border-sage-200 bg-ivory-100/70 p-3.5 flex flex-col justify-between gap-2.5"
      >
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-1.5">
              <span className="text-sm font-bold text-slate-900">
                {item.term}
              </span>
              {item.ipa && (
                <span className="text-[11px] font-mono text-slate-500">
                  {item.ipa}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1 shrink-0">
              {item.pos && (
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white text-slate-600 border border-sage-200 italic">
                  {item.pos}
                </span>
              )}
              {item.cefr && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${getCefrBadgeClass(
                    item.cefr
                  )}`}
                >
                  {item.cefr}
                </span>
              )}
              {item.register && (
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 capitalize">
                  {item.register}
                </span>
              )}
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-sage-200 text-sage-700">
                {item.type}
              </span>
            </div>
          </div>

          {item.wordForms && item.wordForms.length > 0 && (
            <div className="flex flex-wrap items-center gap-1 pt-0.5">
              <span className="text-[10px] font-semibold text-slate-500 mr-0.5">
                Forms:
              </span>
              {item.wordForms.map((wf) => {
                const lookupWord = wf.replace(/\s*\([^)]*\)$/, "").trim();
                return (
                  <button
                    key={wf}
                    type="button"
                    onClick={() => onQuickLookup?.(lookupWord)}
                    title={`Look up "${lookupWord}" in Dictionary`}
                    className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-white border border-sage-200 text-sage-800 hover:bg-sage-100 transition"
                  >
                    {wf}
                  </button>
                );
              })}
            </div>
          )}

          {item.patternOrUsage && !item.wordForms?.length && (
            <p className="text-[11px] font-medium text-sage-800">
              Pattern: {item.patternOrUsage}
            </p>
          )}

          <p className="text-xs text-slate-700">{item.meaning}</p>

          {item.meaningVi && (
            <p className="text-xs font-medium text-amber-800">
              VN: {item.meaningVi}
            </p>
          )}

          <p className="text-xs text-slate-600 italic bg-white/80 rounded-lg px-2.5 py-1.5 border border-sage-100">
            “{item.example}”
          </p>

          {item.exampleVi && (
            <p className="text-[11px] text-slate-500 px-1">
              VN (ví dụ): {item.exampleVi}
            </p>
          )}

          {item.commonPitfall && (
            <p className="flex items-start gap-1.5 text-[11px] text-amber-900 bg-amber-50/80 border border-amber-200/70 rounded-lg px-2.5 py-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Pitfall:</strong> {item.commonPitfall}
              </span>
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-sage-200/60">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => speakWithAccent(`${item.term}. ${item.example}`)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-sage-200 text-[11px] font-medium text-slate-700 hover:bg-sage-50"
            >
              <Volume2 className="w-3 h-3 text-sage-600" />
              Listen
            </button>
            {onQuickLookup && (
              <button
                type="button"
                onClick={() => onQuickLookup(item.term)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-sage-200 text-[11px] font-medium text-amber-800 hover:bg-amber-50"
              >
                <Languages className="w-3 h-3" />
                Look up
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {onCollectToBatch && (
              <button
                type="button"
                onClick={() => onCollectToBatch(draft)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-sage-600 text-white text-[11px] font-semibold hover:bg-sage-700"
              >
                <PlusCircle className="w-3 h-3" />
                + Collect
              </button>
            )}
            {onSendToFlashcardDraft && (
              <button
                type="button"
                onClick={() => onSendToFlashcardDraft(draft)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-semibold hover:bg-amber-700"
              >
                <PlusCircle className="w-3 h-3" />
                Send to Flashcard Draft
              </button>
            )}
            <button
              type="button"
              onClick={() => handleSaveVocab(topic, item)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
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
      </div>
    );
  };

  // ============================================================================
  // OPENED TOPIC DETAIL VIEW
  // ============================================================================
  if (activeTopicSet) {
    const theme = getTopicVisualTheme(activeTopicSet.id, activeTopicSet.topic);
    const showVocab = detailTab === "all" || detailTab === "vocab";
    const showIdioms = detailTab === "all" || detailTab === "idioms";
    const showCollocations =
      detailTab === "all" || detailTab === "collocations";
    const showPhrasal = detailTab === "all" || detailTab === "phrasal_verbs";
    const showStructures = detailTab === "all" || detailTab === "structures";

    // Paginate single-tab lists when a focused tab has > 8 items
    const singleTabList: IeltsVocabItem[] | null =
      detailTab === "vocab"
        ? topicDetailGroups.vocab
        : detailTab === "idioms"
          ? topicDetailGroups.idioms
          : detailTab === "collocations"
            ? topicDetailGroups.collocations
            : detailTab === "phrasal_verbs"
              ? topicDetailGroups.phrasalVerbs
              : null;

    const totalDetailPages = singleTabList
      ? Math.max(1, Math.ceil(singleTabList.length / DETAIL_ITEMS_PER_PAGE))
      : 1;
    const safeDetailPage = Math.min(detailPage, totalDetailPages);
    const pagedSingleTabList = singleTabList
      ? singleTabList.slice(
          (safeDetailPage - 1) * DETAIL_ITEMS_PER_PAGE,
          safeDetailPage * DETAIL_ITEMS_PER_PAGE
        )
      : null;

    const hasAnyDetailMatch =
      (showVocab && topicDetailGroups.vocab.length > 0) ||
      (showIdioms && topicDetailGroups.idioms.length > 0) ||
      (showCollocations && topicDetailGroups.collocations.length > 0) ||
      (showPhrasal && topicDetailGroups.phrasalVerbs.length > 0) ||
      (showStructures &&
        (topicDetailGroups.structures.length > 0 ||
          topicDetailGroups.templates.length > 0));

    return (
      <div className="space-y-5">
        {/* Top Back & Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTopicId(null)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-sage-200 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-sage-50 shadow-xs transition"
          >
            <ArrowLeft className="w-4 h-4 text-sage-700" />
            Back to All Topics
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {onQuickLookup && (
              <button
                type="button"
                onClick={() => onQuickLookup(detailSearch.trim() || undefined)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50"
              >
                <Languages className="w-3.5 h-3.5 text-amber-600" />
                Dictionary / Translate
              </button>
            )}
            <button
              type="button"
              onClick={() => onPracticeTopicInExaminer(activeTopicSet)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sage-600 text-white text-xs sm:text-sm font-semibold hover:bg-sage-700 transition"
            >
              <GraduationCap className="w-4 h-4" />
              Practice in IELTS Examiner
            </button>
          </div>
        </div>

        {/* Topic Banner Header */}
        <section
          className={`rounded-2xl border ${theme.borderClass} bg-gradient-to-br ${theme.bgClass} p-5 sm:p-6 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4`}
        >
          <div className="flex items-start sm:items-center gap-4">
            <TopicEmblem topicId={activeTopicSet.id} size="lg" />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {theme.displayTitle}
                </h2>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/90 text-amber-800 border border-amber-200">
                  {activeTopicSet.sourceTag}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                {activeTopicSet.summary}
              </p>
            </div>
          </div>

          <div className="min-w-[210px]">
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Target Study Library
            </label>
            <select
              value={targetDeckId}
              onChange={(e) => setTargetDeckId(e.target.value)}
              className="w-full rounded-xl border border-sage-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800"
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
        </section>

        {/* Within-Topic Filter Bar */}
        <div className="bg-white rounded-2xl border border-sage-200 shadow-soft p-4 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={detailSearch}
                onChange={(e) => {
                  setDetailSearch(e.target.value);
                  setDetailPage(1);
                }}
                placeholder={`Search inside ${theme.displayTitle}...`}
                className="w-full rounded-xl border border-sage-200 bg-ivory-100 pl-9 pr-9 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-400"
              />
              {detailSearch && (
                <button
                  type="button"
                  onClick={() => {
                    setDetailSearch("");
                    setDetailPage(1);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700"
                  aria-label="Clear topic search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="md:col-span-6 flex flex-wrap items-center gap-2 md:justify-end">
              <div className="flex flex-wrap items-center gap-1">
                <span className="text-[11px] font-semibold text-slate-500">
                  Register:
                </span>
                {(["all", "formal", "neutral", "informal"] as const).map(
                  (r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        setRegisterFilter(r);
                        setDetailPage(1);
                      }}
                      className={`px-2 py-1 rounded-lg text-[11px] font-medium border capitalize ${
                        registerFilter === r
                          ? "bg-slate-800 text-white border-slate-800"
                          : "bg-white text-slate-600 border-sage-200 hover:bg-sage-50"
                      }`}
                    >
                      {r}
                    </button>
                  )
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1">
                <span className="text-[11px] font-semibold text-slate-500">
                  CEFR:
                </span>
                {CEFR_FILTER_OPTIONS.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => {
                      setCefrFilter(lvl.id);
                      setDetailPage(1);
                    }}
                    className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                      cefrFilter === lvl.id
                        ? "bg-amber-600 text-white border-amber-600"
                        : "bg-white text-slate-600 border-sage-200 hover:bg-amber-50"
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-sage-100">
            {(
              [
                { id: "all", label: "All" },
                {
                  id: "vocab",
                  label: `Vocabulary (${topicDetailGroups.vocab.length})`,
                },
                {
                  id: "idioms",
                  label: `Idioms (${topicDetailGroups.idioms.length})`,
                },
                {
                  id: "collocations",
                  label: `Collocations (${topicDetailGroups.collocations.length})`,
                },
                {
                  id: "phrasal_verbs",
                  label: `Phrasal Verbs (${topicDetailGroups.phrasalVerbs.length})`,
                },
                {
                  id: "structures",
                  label: `Sentence Structures (${
                    topicDetailGroups.structures.length +
                    topicDetailGroups.templates.length
                  })`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setDetailTab(tab.id);
                  setDetailPage(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  detailTab === tab.id
                    ? "bg-sage-600 text-white border-sage-600 shadow-xs"
                    : "bg-ivory-100 text-slate-700 border-sage-200 hover:bg-sage-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grouped Sections inside Opened Topic */}
        {!hasAnyDetailMatch ? (
          <div className="bg-white rounded-2xl border border-sage-200 p-8 text-center space-y-1.5">
            <p className="text-sm font-semibold text-slate-800">
              No entries match your current filter inside {theme.displayTitle}.
            </p>
            <p className="text-xs text-slate-500">
              Try switching to the All tab or clearing your search/CEFR filters.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {showVocab && topicDetailGroups.vocab.length > 0 && (
              <section className="bg-white rounded-2xl border border-sage-200 shadow-calm p-5 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wide text-sage-800 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-sage-600" />
                  Core &amp; C1–C2 Vocabulary ({topicDetailGroups.vocab.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(pagedSingleTabList ?? topicDetailGroups.vocab).map((item) =>
                    renderVocabCard(activeTopicSet.topic, item)
                  )}
                </div>
              </section>
            )}

            {showIdioms && topicDetailGroups.idioms.length > 0 && (
              <section className="bg-white rounded-2xl border border-sage-200 shadow-calm p-5 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wide text-amber-800 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  Idioms ({topicDetailGroups.idioms.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(pagedSingleTabList ?? topicDetailGroups.idioms).map((item) =>
                    renderVocabCard(activeTopicSet.topic, item)
                  )}
                </div>
              </section>
            )}

            {showCollocations && topicDetailGroups.collocations.length > 0 && (
              <section className="bg-white rounded-2xl border border-sage-200 shadow-calm p-5 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wide text-sage-800 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-sage-600" />
                  Collocations ({topicDetailGroups.collocations.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(pagedSingleTabList ?? topicDetailGroups.collocations).map(
                    (item) => renderVocabCard(activeTopicSet.topic, item)
                  )}
                </div>
              </section>
            )}

            {showPhrasal && topicDetailGroups.phrasalVerbs.length > 0 && (
              <section className="bg-white rounded-2xl border border-sage-200 shadow-calm p-5 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-800 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-sage-600" />
                  Phrasal Verbs ({topicDetailGroups.phrasalVerbs.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(pagedSingleTabList ?? topicDetailGroups.phrasalVerbs).map(
                    (item) => renderVocabCard(activeTopicSet.topic, item)
                  )}
                </div>
              </section>
            )}

            {showStructures &&
              (topicDetailGroups.structures.length > 0 ||
                topicDetailGroups.templates.length > 0) && (
                <section className="bg-white rounded-2xl border border-sage-200 shadow-calm p-5 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-amber-800">
                    Sentence Structures &amp; Speaking Patterns (
                    {topicDetailGroups.structures.length +
                      topicDetailGroups.templates.length}
                    )
                  </h3>

                  <div className="space-y-2.5">
                    {topicDetailGroups.structures.map((st) => {
                      const isSaved = savedItemIds.includes(st.id);
                      const stDraft: FlashcardDraftPrefill = {
                        front: st.pattern,
                        back: st.meaning,
                        exampleOrNote: st.example,
                        registerOrCategory: `${activeTopicSet.topic} • ${st.category}`,
                      };
                      return (
                        <div
                          key={st.id}
                          className="rounded-xl border border-sage-200 bg-sage-50/50 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                                {st.category}
                              </span>
                              <span className="text-xs sm:text-sm font-semibold text-slate-900">
                                {st.pattern}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600">
                              {st.meaning}
                            </p>
                            <p className="text-xs text-slate-700 italic">
                              “{st.example}”
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => speakWithAccent(st.example)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-sage-200 text-[11px] font-medium text-slate-700 hover:bg-sage-50"
                            >
                              <Volume2 className="w-3 h-3 text-sage-600" />
                              Listen
                            </button>
                            {onSendToFlashcardDraft && (
                              <button
                                type="button"
                                onClick={() => onSendToFlashcardDraft(stDraft)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-600 text-white text-[11px] font-semibold hover:bg-amber-700"
                              >
                                <PlusCircle className="w-3 h-3" />
                                Send to Flashcard Draft
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                handleSaveStructure(activeTopicSet.topic, st)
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

                    {topicDetailGroups.templates.map((tpl) => {
                      const isSaved = savedItemIds.includes(tpl.id);
                      const tplDraft: FlashcardDraftPrefill = {
                        front: tpl.patterns[0] ?? tpl.title,
                        back: tpl.vietnameseExplanation,
                        exampleOrNote: `${tpl.sampleQuestion} → ${tpl.sampleAnswer}`,
                        registerOrCategory: tpl.functionCategory,
                      };
                      return (
                        <div
                          key={tpl.id}
                          className="rounded-xl border border-amber-200/80 bg-amber-50/40 p-3.5 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                                {tpl.functionCategory}
                              </span>
                              <span className="text-xs sm:text-sm font-bold text-slate-900">
                                {tpl.title}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {onSendToFlashcardDraft && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onSendToFlashcardDraft(tplDraft)
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-semibold hover:bg-amber-700"
                                >
                                  <PlusCircle className="w-3 h-3" />
                                  Send to Flashcard Draft
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleSaveTemplate(tpl)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                                  isSaved
                                    ? "bg-sage-600 text-white border-sage-600"
                                    : "bg-white text-sage-700 border-sage-200 hover:bg-sage-50"
                                }`}
                              >
                                {isSaved ? "Saved" : "Save to Deck"}
                              </button>
                            </div>
                          </div>
                          <p className="text-xs text-amber-900">
                            {tpl.vietnameseExplanation}
                          </p>
                          <p className="text-xs text-slate-700 italic">
                            Model Q: “{tpl.sampleQuestion}” → “
                            {tpl.sampleAnswer}”
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

            {totalDetailPages > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-sage-200 shadow-soft px-4 py-3">
                <span className="text-xs font-medium text-slate-600">
                  Page {safeDetailPage} of {totalDetailPages}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={safeDetailPage <= 1}
                    onClick={() => setDetailPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={safeDetailPage >= totalDetailPages}
                    onClick={() =>
                      setDetailPage((p) => Math.min(totalDetailPages, p + 1))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // TOPIC-FIRST LANDING GRID VIEW
  // ============================================================================
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
            Vocabulary &amp; Structures Library
          </h2>
          <p className="text-sm text-slate-600">
            Explore 20 IELTS Speaking topics with C1–C2 vocabulary, idioms,
            collocations, phrasal verbs, and Band 8.0+ sentence structures.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onQuickLookup && (
            <button
              type="button"
              onClick={() => onQuickLookup(searchQuery.trim() || undefined)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-sage-200 text-slate-700 hover:bg-sage-50 text-xs font-medium transition"
            >
              <Languages className="w-3.5 h-3.5 text-amber-600" />
              Dictionary / Translate
            </button>
          )}
          <span className="px-3 py-1.5 rounded-full bg-sage-100 text-sage-800 text-xs font-semibold">
            {filteredTopicCards.length} Topics • {IELTS_SPEAKING_TEMPLATES.length}{" "}
            Templates
          </span>
        </div>
      </div>

      {/* Search & Mode Bar */}
      <div className="bg-white rounded-2xl border border-sage-200 shadow-soft p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-8">
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Search topics, vocabulary, idioms, collocations, or structures
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setTopicPage(1);
                  setTemplatePage(1);
                }}
                placeholder="Search topic (e.g. School, Holiday, Environment) or expression..."
                className="w-full rounded-xl border border-sage-200 bg-ivory-100 pl-9 pr-9 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setTopicPage(1);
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

          <div className="md:col-span-4">
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Save to Study Library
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

        {/* Landing Mode Switch & CEFR Level Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-sage-100">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLandingMode("topics")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                landingMode === "topics"
                  ? "bg-slate-800 text-white border-slate-800"
                  : "bg-ivory-100 text-slate-700 border-sage-200 hover:bg-sage-50"
              }`}
            >
              Visual Topic Grid ({filteredTopicCards.length})
            </button>
            <button
              type="button"
              onClick={() => setLandingMode("templates")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                landingMode === "templates"
                  ? "bg-slate-800 text-white border-slate-800"
                  : "bg-ivory-100 text-slate-700 border-sage-200 hover:bg-sage-50"
              }`}
            >
              Speaking Templates &amp; Patterns ({filteredTemplates.length})
            </button>
          </div>
        </div>

        {landingMode === "topics" && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-sage-100">
            <span className="text-[11px] font-semibold text-slate-500 mr-1">
              CEFR Level:
            </span>
            {CEFR_FILTER_OPTIONS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => {
                  setCefrFilter(lvl.id);
                  setTopicPage(1);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                  cefrFilter === lvl.id
                    ? "bg-amber-600 text-white border-amber-600 shadow-xs"
                    : "bg-white text-slate-600 border-sage-200 hover:bg-amber-50"
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        )}

        {landingMode === "templates" && (
          <div className="flex flex-wrap gap-1.5 pt-1 border-t border-sage-100">
            {TEMPLATE_FUNCTIONS.map((fn) => (
              <button
                key={fn}
                type="button"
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

      {/* TOPIC CARDS GRID */}
      {landingMode === "topics" &&
        (filteredTopicCards.length === 0 ? (
          <div className="bg-white rounded-2xl border border-sage-200 p-8 text-center space-y-1.5">
            <p className="text-sm font-semibold text-slate-800">
              No topics match your search.
            </p>
            <p className="text-xs text-slate-500">
              Try clearing the search query to browse all 20 topics.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {paginatedTopicCards.map((set) => {
                const theme = getTopicVisualTheme(set.id, set.topic);
                let vocabCount = 0;
                let idiomCount = 0;
                let collocationCount = 0;
                let phrasalCount = 0;

                for (const v of set.vocabularyBank) {
                  if (!matchesCefrFilter(v.cefr, cefrFilter)) continue;
                  const grp = classifyVocabGroup(v);
                  if (grp === "idioms") idiomCount++;
                  else if (grp === "collocations") collocationCount++;
                  else if (grp === "phrasal_verbs") phrasalCount++;
                  else vocabCount++;
                }

                return (
                  <button
                    key={set.id}
                    type="button"
                    onClick={() => openTopic(set.id)}
                    className={`group text-left rounded-2xl border ${theme.borderClass} bg-white hover:shadow-calm transition-all duration-200 overflow-hidden flex flex-col justify-between`}
                  >
                    {/* Visual Emblem Header */}
                    <div
                      className={`bg-gradient-to-br ${theme.bgClass} p-4 sm:p-5 border-b border-sage-100/80 space-y-3`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <TopicEmblem topicId={set.id} size="md" />
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${theme.badgeClass}`}
                        >
                          {set.sourceTag}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-sage-800 transition-colors">
                          {theme.displayTitle}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2 mt-0.5">
                          {set.summary}
                        </p>
                      </div>
                    </div>

                    {/* Counts Breakdown & Explore CTA */}
                    <div className="p-4 space-y-3 bg-white">
                      <div className="flex flex-wrap gap-1.5 text-[11px] font-medium text-slate-700">
                        {vocabCount > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-ivory-100 border border-sage-200">
                            {vocabCount} Vocab
                          </span>
                        )}
                        {idiomCount > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-900">
                            {idiomCount} {idiomCount === 1 ? "Idiom" : "Idioms"}
                          </span>
                        )}
                        {collocationCount > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-sage-50 border border-sage-200 text-sage-800">
                            {collocationCount}{" "}
                            {collocationCount === 1
                              ? "Collocation"
                              : "Collocations"}
                          </span>
                        )}
                        {phrasalCount > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700">
                            {phrasalCount} Phrasal
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-md bg-ivory-100 border border-sage-200">
                          {set.structuresBank.length} Structures
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-sage-100 text-xs font-semibold text-sage-700 group-hover:text-amber-700 transition-colors">
                        <span>Explore Topic</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {totalTopicPages > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-sage-200 shadow-soft px-4 py-3">
                <span className="text-xs font-medium text-slate-600">
                  Page {safeTopicPage} of {totalTopicPages} (Showing{" "}
                  {paginatedTopicCards.length} of {filteredTopicCards.length}{" "}
                  topics)
                </span>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={safeTopicPage <= 1}
                    onClick={() => setTopicPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Previous
                  </button>

                  {Array.from(
                    { length: totalTopicPages },
                    (_, idx) => idx + 1
                  ).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setTopicPage(pageNum)}
                      className={`w-8 h-8 rounded-xl text-xs font-semibold border transition ${
                        pageNum === safeTopicPage
                          ? "bg-sage-600 text-white border-sage-600 shadow-soft"
                          : "bg-white text-slate-700 border-sage-200 hover:bg-sage-50"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={safeTopicPage >= totalTopicPages}
                    onClick={() =>
                      setTopicPage((p) => Math.min(totalTopicPages, p + 1))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50 disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </>
        ))}

      {/* GLOBAL SPEAKING TEMPLATES VIEW */}
      {landingMode === "templates" && (
        <section className="space-y-4">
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
                      {onSendToFlashcardDraft && (
                        <button
                          type="button"
                          onClick={() =>
                            onSendToFlashcardDraft({
                              front: tpl.patterns[0] ?? tpl.title,
                              back: tpl.vietnameseExplanation,
                              exampleOrNote: `${tpl.sampleQuestion} → ${tpl.sampleAnswer}`,
                              registerOrCategory: tpl.functionCategory,
                            })
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-600 text-white text-[11px] font-semibold hover:bg-amber-700"
                        >
                          <PlusCircle className="w-3 h-3" />
                          Send to Flashcard Draft
                        </button>
                      )}
                      <button
                        type="button"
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
                          type="button"
                          onClick={() => openTopic(linkedSet.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sage-600 text-white text-[11px] font-semibold hover:bg-sage-700"
                        >
                          Open {linkedSet.topic}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {tpl.patterns.map((p, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => speakWithAccent(p)}
                        className="text-left text-xs px-2.5 py-1 rounded-lg bg-ivory-100 border border-sage-200 text-slate-800 hover:bg-sage-50 transition"
                      >
                        {p}
                      </button>
                    ))}
                  </div>

                  <p className="text-xs text-amber-900 bg-amber-50/70 border border-amber-200/70 rounded-xl px-3.5 py-2">
                    <strong>Giải thích:</strong> {tpl.vietnameseExplanation}
                  </p>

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
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safeTemplatePage <= 1}
                  onClick={() => setTemplatePage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 disabled:opacity-40"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Previous
                </button>
                <button
                  type="button"
                  disabled={safeTemplatePage >= totalTemplatePages}
                  onClick={() =>
                    setTemplatePage((p) =>
                      Math.min(totalTemplatePages, p + 1)
                    )
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
