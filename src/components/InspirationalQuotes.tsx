"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Award,
  Bookmark,
  BookmarkPlus,
  BookOpen,
  Globe,
  GraduationCap,
  History,
  Languages,
  Mic,
  MicOff,
  Quote,
  RotateCcw,
  Send,
  Shuffle,
  Sparkles,
  Volume2,
} from "lucide-react";
import { ACCENT_PRESETS, INSPIRATIONAL_QUOTES } from "@/data/content";
import { IELTS_SPEAKING_SETS } from "@/data/ielts-speaking-sets";
import {
  speakText,
} from "@/lib/speech";
import { useEnhancedSpeechInput } from "@/lib/useEnhancedSpeechInput";
import {
  AccentPresetId,
  CustomFlashcard,
  FlashcardDraftPrefill,
  IeltsEvaluation,
  IeltsExaminerMessage,
  IeltsPart,
  IeltsSpeakingTopicSet,
  InspirationalQuote,
  QuoteCategory,
  QuoteLanguage,
  StudyDeck,
  StudyHistoryEntry,
} from "@/types";

interface InspirationalQuotesProps {
  favoriteQuoteIds: string[];
  decks?: StudyDeck[];
  initialTopicSet?: IeltsSpeakingTopicSet | null;
  onClearInitialTopicSet?: () => void;
  accentId?: AccentPresetId;
  speechRate?: 0.85 | 1.0;
  onToggleFavorite: (id: string) => void;
  onSaveToFlashcards?: (
    card: Omit<CustomFlashcard, "id" | "createdAt" | "mastered">
  ) => void;
  onAddDeck?: (deck: Omit<StudyDeck, "id" | "createdAt">) => StudyDeck;
  onOpenVocabLibrary?: () => void;
  onOpenHistory?: () => void;
  onQuickLookup?: (term?: string) => void;
  onCollectVocab?: (draft: FlashcardDraftPrefill) => void;
  onMarkStudyActivity?: () => void;
  onLogIeltsSession?: (
    entry: Omit<StudyHistoryEntry, "id" | "timestamp">
  ) => void;
}

const CATEGORIES: ("All" | QuoteCategory)[] = [
  "All",
  "Learning",
  "Confidence",
  "Motivation",
  "Communication",
];

const LANGUAGES: { id: "All" | QuoteLanguage; label: string }[] = [
  { id: "All", label: "All" },
  { id: "en", label: "English" },
  { id: "vi", label: "Vietnamese" },
];

const IELTS_PARTS: IeltsPart[] = [
  "Part 1",
  "Part 2",
  "Part 3",
  "Full Mock",
  "Free Practice",
];

const QUICK_TOPICS = [
  "Overcoming anxiety when speaking English in meetings",
  "Describe a teacher or mentor who inspired your learning",
  "Should schools teach communication & emotional intelligence?",
];

const CATEGORY_BADGE: Record<QuoteCategory, string> = {
  Learning: "bg-sage-100 text-sage-800 border-sage-200",
  Confidence: "bg-amber-50 text-amber-800 border-amber-200",
  Motivation: "bg-ivory-200 text-slate-800 border-sage-300",
  Communication: "bg-sage-50 text-sage-700 border-sage-200",
};

function getEnglishText(quote: InspirationalQuote): string {
  return quote.originalLanguage === "en"
    ? quote.originalQuote
    : quote.translatedQuote;
}

function getDailyQuoteIndex(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return dayOfYear % INSPIRATIONAL_QUOTES.length;
}

export default function InspirationalQuotes({
  favoriteQuoteIds,
  decks = [],
  initialTopicSet = null,
  onClearInitialTopicSet,
  accentId = "us-warm",
  speechRate = 1.0,
  onToggleFavorite,
  onSaveToFlashcards,
  onAddDeck,
  onOpenVocabLibrary,
  onOpenHistory,
  onQuickLookup,
  onCollectVocab,
  onMarkStudyActivity,
  onLogIeltsSession,
}: InspirationalQuotesProps) {
  // Right column: Quotes Hub state
  const [categoryFilter, setCategoryFilter] = useState<"All" | QuoteCategory>(
    "All"
  );
  const [languageFilter, setLanguageFilter] = useState<"All" | QuoteLanguage>(
    "All"
  );
  const [savedOnly, setSavedOnly] = useState(false);
  const [featuredIndex, setFeaturedIndex] = useState<number>(() =>
    getDailyQuoteIndex()
  );

  // Left column: Free-Practice & Authentic IELTS Speaking Examiner AI state
  const [selectedSetId, setSelectedSetId] = useState<string>("custom");
  const [topicInput, setTopicInput] = useState("");
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [activeSetId, setActiveSetId] = useState<string | undefined>(undefined);
  const [selectedPart, setSelectedPart] = useState<IeltsPart>("Part 1");
  const [enableScoring, setEnableScoring] = useState(true);
  const [showTopicBankPanel, setShowTopicBankPanel] = useState(false);
  const [examinerMessages, setExaminerMessages] = useState<
    IeltsExaminerMessage[]
  >([]);
  const [answerInput, setAnswerInput] = useState("");
  const [isLoadingQuestion, setIsLoadingQuestion] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<IeltsEvaluation | null>(null);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  const activeAccent =
    ACCENT_PRESETS.find((a) => a.id === accentId) ?? ACCENT_PRESETS[0];

  const lastExaminerQuestion =
    examinerMessages
      .filter((m) => m.role === "examiner")
      .slice(-1)[0]?.text ?? "";

  const {
    isRecording,
    micLevel,
    clarityLabel,
    repairs: asrRepairs,
    lowConfidenceWords,
    clearRepairs,
    toggleRecording: toggleEnhancedRecording,
    stopRecording: stopEnhancedRecording,
  } = useEnhancedSpeechInput({
    locale: activeAccent.locale,
    contextText: `${activeTopic ?? ""} ${lastExaminerQuestion}`,
    onTranscriptUpdate: setAnswerInput,
    onNotice: setSpeechNotice,
  });

  const speakWithActiveAccent = (text: string) => {
    speakText(text, {
      rate: speechRate,
      pitch: activeAccent.pitch,
      locale: activeAccent.locale,
      fallbackLocales: activeAccent.fallbackLocales,
      voiceHints: activeAccent.voiceHints,
    });
  };

  const featuredQuote =
    INSPIRATIONAL_QUOTES[featuredIndex % INSPIRATIONAL_QUOTES.length] ??
    INSPIRATIONAL_QUOTES[0];
  const isFeaturedSaved = favoriteQuoteIds.includes(featuredQuote.id);

  const filteredQuotes = useMemo(() => {
    return INSPIRATIONAL_QUOTES.filter((q) => {
      const catOk = categoryFilter === "All" || q.category === categoryFilter;
      const langOk =
        languageFilter === "All" || q.originalLanguage === languageFilter;
      const savedOk = !savedOnly || favoriteQuoteIds.includes(q.id);
      return catOk && langOk && savedOk;
    });
  }, [categoryFilter, languageFilter, savedOnly, favoriteQuoteIds]);

  const activeCuratedSet = useMemo(() => {
    const id = activeSetId ?? (selectedSetId !== "custom" ? selectedSetId : undefined);
    if (!id) return undefined;
    return IELTS_SPEAKING_SETS.find((s) => s.id === id);
  }, [activeSetId, selectedSetId]);

  const startExaminerSession = async (
    customTopic?: string,
    overridePart?: IeltsPart,
    overrideSetId?: string
  ) => {
    const chosenSetId =
      overrideSetId ?? (selectedSetId !== "custom" ? selectedSetId : undefined);
    const curated = chosenSetId
      ? IELTS_SPEAKING_SETS.find((s) => s.id === chosenSetId)
      : undefined;
    const chosenTopic = (customTopic ?? curated?.topic ?? topicInput).trim();
    if (!chosenTopic) return;

    const partToUse = overridePart ?? selectedPart;
    setActiveTopic(chosenTopic);
    setActiveSetId(chosenSetId);
    setTopicInput(chosenTopic);
    setExaminerMessages([]);
    setEvaluation(null);
    setIsLoadingQuestion(true);

    try {
      const res = await fetch("/api/ielts-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "question",
          topic: chosenTopic,
          topicSetId: chosenSetId,
          part: partToUse,
          history: [],
        }),
      });
      const data = await res.json();
      const qText =
        data.examinerQuestion ??
        `Let's discuss "${chosenTopic}". How does this topic relate to your experience?`;
      setExaminerMessages([
        {
          id: `ex-${Date.now()}`,
          role: "examiner",
          part: data.nextPart ?? partToUse,
          text: qText,
          cueCardBullets: Array.isArray(data.cueCardBullets)
            ? data.cueCardBullets
            : undefined,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } catch {
      setExaminerMessages([
        {
          id: `ex-${Date.now()}`,
          role: "examiner",
          part: partToUse,
          text: `Let's explore "${chosenTopic}". Could you share your initial thoughts on why this matters to you?`,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } finally {
      setIsLoadingQuestion(false);
    }
  };

  useEffect(() => {
    if (initialTopicSet) {
      setSelectedSetId(initialTopicSet.id);
      setTopicInput(initialTopicSet.topic);
      setSelectedPart("Full Mock");
      setShowTopicBankPanel(true);
      void startExaminerSession(initialTopicSet.topic, "Full Mock", initialTopicSet.id);
      onClearInitialTopicSet?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTopicSet]);

  const handleSendAnswer = async () => {
    const trimmed = answerInput.trim();
    if (!trimmed || !activeTopic || isLoadingQuestion) return;

    const userMsg: IeltsExaminerMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      part: selectedPart,
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const nextMessages = [...examinerMessages, userMsg];
    setExaminerMessages(nextMessages);
    setAnswerInput("");
    setIsLoadingQuestion(true);
    onMarkStudyActivity?.();

    try {
      const res = await fetch("/api/ielts-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "question",
          topic: activeTopic,
          topicSetId: activeSetId,
          part: selectedPart,
          history: nextMessages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await res.json();
      const examinerMsg: IeltsExaminerMessage = {
        id: `ex-${Date.now() + 1}`,
        role: "examiner",
        part: data.nextPart ?? selectedPart,
        text: data.examinerQuestion,
        cueCardBullets: Array.isArray(data.cueCardBullets)
          ? data.cueCardBullets
          : undefined,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setExaminerMessages((prev) => [...prev, examinerMsg]);
    } catch {
      // Keep conversation intact even if network hiccups
    } finally {
      setIsLoadingQuestion(false);
    }
  };

  const handleEvaluateSpeaking = async () => {
    if (!activeTopic || isEvaluating || !enableScoring) return;
    const userTurns = examinerMessages.filter((m) => m.role === "user");
    if (userTurns.length === 0) return;

    setIsEvaluating(true);
    try {
      const res = await fetch("/api/ielts-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "evaluate",
          topic: activeTopic,
          topicSetId: activeSetId,
          part: selectedPart,
          history: examinerMessages.map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });
      const data = await res.json();
      if (data.evaluation) {
        setEvaluation(data.evaluation);
        onMarkStudyActivity?.();
        onLogIeltsSession?.({
          type: "ielts-speaking",
          title: `IELTS Speaking • ${activeTopic}`,
          topic: activeTopic,
          examPart: selectedPart,
          topicSetId: activeSetId,
          ieltsTranscript: examinerMessages.map((m) => ({
            role: m.role,
            text: m.text,
            part: m.part,
          })),
          ieltsEvaluation: data.evaluation,
        });
      }
    } finally {
      setIsEvaluating(false);
    }
  };

  const toggleRecording = () => {
    void toggleEnhancedRecording(answerInput);
  };

  const handleResetSession = () => {
    stopEnhancedRecording();
    clearRepairs();
    setActiveTopic(null);
    setActiveSetId(undefined);
    setExaminerMessages([]);
    setEvaluation(null);
    setAnswerInput("");
  };

  const handleSaveItemToDeck = (
    front: string,
    back: string,
    exampleOrNote: string,
    registerOrCategory: string
  ) => {
    if (!onSaveToFlashcards) return;
    let deckId = decks[0]?.id;
    if (!deckId && onAddDeck) {
      const created = onAddDeck({
        name: "IELTS Speaking Bank",
        description: "Saved vocabulary & sentence structures.",
        tag: "IELTS",
      });
      deckId = created.id;
    }
    if (!deckId) return;
    onSaveToFlashcards({
      deckId,
      front,
      back,
      exampleOrNote,
      registerOrCategory,
    });
  };

  const userTurnCount = examinerMessages.filter((m) => m.role === "user").length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
            Quotes &amp; Authentic IELTS Speaking Examiner
          </h2>
          <p className="text-sm text-slate-600">
            Practice curated IELTS Speaking topic sets or custom topics with official 4-criteria grading on the left, and bilingual quotes on the right.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onQuickLookup && (
            <button
              onClick={() => onQuickLookup(answerInput.trim() || undefined)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-sage-200 text-slate-700 hover:bg-sage-50 text-xs font-medium transition"
            >
              <Languages className="w-3.5 h-3.5 text-amber-600" />
              Dictionary / Translate
            </button>
          )}
          {onOpenHistory && (
            <button
              onClick={onOpenHistory}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-sage-200 text-slate-700 hover:bg-sage-50 text-xs font-medium transition"
            >
              <History className="w-3.5 h-3.5 text-sage-600" />
              History
            </button>
          )}
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-sage-200 text-slate-700 text-xs font-medium">
            <Globe className="w-3.5 h-3.5 text-sage-600" />
            {activeAccent.badge}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
            <Bookmark className="w-3.5 h-3.5" />
            {favoriteQuoteIds.length} Saved
          </span>
        </div>
      </div>

      {/* Split-Screen Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Authentic IELTS Speaking Examiner AI */}
        <section className="lg:col-span-6 bg-white rounded-2xl border border-sage-200 shadow-calm p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sage-100 pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-sage-600 text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  IELTS Speaking Examiner AI
                </h3>
                <p className="text-xs text-slate-500">
                  20-topic IELTS bank • Custom topics • FC / LR / GRA / P
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {activeCuratedSet && (
                <button
                  onClick={() => setShowTopicBankPanel((s) => !s)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    showTopicBankPanel
                      ? "bg-amber-50 border-amber-300 text-amber-800"
                      : "bg-sage-50 border-sage-200 text-sage-700 hover:bg-sage-100"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Topic Vocab &amp; Structures
                </button>
              )}

              {activeTopic && (
                <button
                  onClick={handleResetSession}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  New Topic
                </button>
              )}
            </div>
          </div>

          {/* Curated Topic Vocabulary & Structures Drawer (Synced with Sidebar Tab) */}
          {showTopicBankPanel && activeCuratedSet && (
            <div className="rounded-xl bg-sage-50/70 border border-sage-200 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-sage-800">
                  {activeCuratedSet.topic} — Ready-Made Vocab &amp; Structures
                </p>
                {onOpenVocabLibrary && (
                  <button
                    onClick={onOpenVocabLibrary}
                    className="text-[11px] font-semibold text-amber-700 hover:underline"
                  >
                    Open Full Library →
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeCuratedSet.vocabularyBank.map((v) => (
                  <div
                    key={v.id}
                    className="bg-white rounded-lg p-2.5 border border-sage-200 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-slate-900">{v.term}</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => speakWithActiveAccent(v.term)}
                          className="p-1 rounded text-slate-500 hover:text-sage-700"
                          title="Listen"
                        >
                          <Volume2 className="w-3 h-3" />
                        </button>
                        {onSaveToFlashcards && (
                          <button
                            onClick={() =>
                              handleSaveItemToDeck(
                                v.term,
                                v.meaning,
                                v.example,
                                `${activeCuratedSet.topic} • ${v.type}`
                              )
                            }
                            className="p-1 rounded text-sage-700 hover:bg-sage-50"
                            title="Save to Flashcard Deck"
                          >
                            <BookmarkPlus className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-600">{v.meaning}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                {activeCuratedSet.structuresBank.map((st) => (
                  <div
                    key={st.id}
                    className="bg-white rounded-lg p-2.5 border border-sage-200 text-xs flex items-start justify-between gap-2"
                  >
                    <div>
                      <span className="font-semibold text-amber-800">
                        [{st.category}]{" "}
                      </span>
                      <span className="font-medium text-slate-900">
                        {st.pattern}
                      </span>
                      <p className="text-[11px] text-slate-600 italic mt-0.5">
                        “{st.example}”
                      </p>
                    </div>
                    {onSaveToFlashcards && (
                      <button
                        onClick={() =>
                          handleSaveItemToDeck(
                            st.pattern,
                            st.meaning,
                            st.example,
                            `${activeCuratedSet.topic} • ${st.category}`
                          )
                        }
                        className="p-1 rounded text-sage-700 hover:bg-sage-50 shrink-0"
                        title="Save to Flashcard Deck"
                      >
                        <BookmarkPlus className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Topic Setup (when no active session) */}
          {!activeTopic ? (
            <div className="space-y-4">
              {/* Curated Topic Selector */}
              <div>
                <label
                  htmlFor="curated-topic-select"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Choose a Curated Topic Set or Enter Custom Topic
                </label>
                <select
                  id="curated-topic-select"
                  value={selectedSetId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedSetId(val);
                    if (val !== "custom") {
                      const found = IELTS_SPEAKING_SETS.find((s) => s.id === val);
                      if (found) setTopicInput(found.topic);
                    } else {
                      setTopicInput("");
                    }
                  }}
                  className="w-full rounded-xl border border-sage-200 bg-ivory-100 px-3.5 py-2 text-xs sm:text-sm text-slate-800"
                >
                  <option value="custom">Custom Topic (Type your own below)</option>
                  {IELTS_SPEAKING_SETS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.topic} — {s.summary}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="ielts-topic-input"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Topic, IELTS Prompt, or Real-Life Scenario
                </label>
                <textarea
                  id="ielts-topic-input"
                  rows={2}
                  value={topicInput}
                  onChange={(e) => {
                    setTopicInput(e.target.value);
                    if (selectedSetId !== "custom") setSelectedSetId("custom");
                  }}
                  placeholder="e.g., Describe a time you stayed calm under pressure, or pick a topic above..."
                  className="w-full rounded-xl border border-sage-200 bg-ivory-100/70 px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sage-400"
                />
              </div>

              {/* Part Selector + Examiner Scoring Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700">
                    Exam Part / Format
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {IELTS_PARTS.map((part) => (
                      <button
                        key={part}
                        onClick={() => setSelectedPart(part)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                          selectedPart === part
                            ? "bg-slate-800 text-white border-slate-800"
                            : "bg-ivory-100 text-slate-700 border-sage-200 hover:bg-sage-50"
                        }`}
                      >
                        {part}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer pt-4">
                  <input
                    type="checkbox"
                    checked={enableScoring}
                    onChange={(e) => setEnableScoring(e.target.checked)}
                    className="rounded border-sage-300 text-sage-600 focus:ring-sage-500"
                  />
                  Examiner Scoring &amp; Feedback
                </label>
              </div>

              {/* Quick Topic Starters */}
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-slate-600">
                  Or try a quick custom prompt:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_TOPICS.map((qt) => (
                    <button
                      key={qt}
                      onClick={() => startExaminerSession(qt, selectedPart, undefined)}
                      className="text-left text-xs px-3 py-1.5 rounded-xl bg-sage-50 border border-sage-200 text-sage-800 hover:bg-sage-100 transition"
                    >
                      {qt}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => startExaminerSession()}
                disabled={!topicInput.trim() || isLoadingQuestion}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sage-600 text-white text-sm font-semibold hover:bg-sage-700 disabled:opacity-50 transition"
              >
                <Sparkles className="w-4 h-4" />
                {isLoadingQuestion
                  ? "Starting Examiner..."
                  : "Start Examiner Session"}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Active Topic Pill */}
              <div className="px-3.5 py-2.5 rounded-xl bg-sage-50 border border-sage-200 flex items-center justify-between gap-2">
                <p className="text-xs text-slate-700">
                  <strong className="text-sage-800">Topic:</strong> {activeTopic}
                </p>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white border border-sage-200 text-sage-700 shrink-0">
                  {selectedPart}
                </span>
              </div>

              {/* Conversation Thread */}
              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                {examinerMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-2xl p-3.5 text-sm ${
                      msg.role === "examiner"
                        ? "bg-ivory-100 border border-sage-200 text-slate-800"
                        : "bg-sage-600 text-white ml-6"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wide ${
                          msg.role === "examiner"
                            ? "text-sage-700"
                            : "text-sage-100"
                        }`}
                      >
                        {msg.role === "examiner"
                          ? `IELTS Examiner • ${msg.part}`
                          : "Your Response"}
                      </span>
                      {msg.role === "examiner" && (
                        <button
                          onClick={() => speakWithActiveAccent(msg.text)}
                          className="p-1 rounded-lg bg-white border border-sage-200 text-slate-600 hover:text-sage-700"
                          title={`Listen in ${activeAccent.badge}`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <p className="leading-relaxed">{msg.text}</p>

                    {msg.cueCardBullets && msg.cueCardBullets.length > 0 && (
                      <ul className="mt-2.5 space-y-1 bg-white/90 rounded-xl p-3 border border-sage-200 text-xs text-slate-700 list-disc list-inside">
                        <li className="list-none font-semibold text-amber-800 mb-1">
                          You should say:
                        </li>
                        {msg.cueCardBullets.map((b, idx) => (
                          <li key={idx}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                {isLoadingQuestion && (
                  <div className="rounded-2xl p-3.5 bg-ivory-100 border border-sage-200 text-xs text-slate-500 italic">
                    Examiner is preparing the next question...
                  </div>
                )}
              </div>

              {speechNotice && (
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                  {speechNotice}
                </p>
              )}

              {/* Live Audio Level Meter & ASR Disambiguation Notice */}
              {isRecording && (
                <div className="rounded-xl bg-sage-50 border border-sage-200 px-3 py-2 space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-sage-800">
                    <span>Mic Active ({activeAccent.locale})</span>
                    <span>{clarityLabel}</span>
                  </div>
                  <div className="w-full h-1.5 bg-white rounded-full overflow-hidden border border-sage-200">
                    <div
                      className="h-full bg-sage-600 transition-all duration-100"
                      style={{ width: `${Math.max(6, micLevel)}%` }}
                    />
                  </div>
                </div>
              )}

              {(asrRepairs.length > 0 || lowConfidenceWords.length > 0) && (
                <div className="rounded-xl bg-ivory-100 border border-sage-200 px-3 py-2 text-[11px] text-slate-700 space-y-1">
                  {asrRepairs.length > 0 && (
                    <p>
                      <strong className="text-sage-800">
                        Context-Clarified Speech:
                      </strong>{" "}
                      {asrRepairs
                        .map((r) => `“${r.from}” → “${r.to}”`)
                        .join(", ")}{" "}
                      (edit below anytime before submitting).
                    </p>
                  )}
                  {lowConfidenceWords.length > 0 && (
                    <p className="text-amber-800">
                      <strong>Review uncertain words:</strong>{" "}
                      {lowConfidenceWords.join(", ")}
                    </p>
                  )}
                </div>
              )}

              {/* Answer Input + Voice + Send */}
              <div className="space-y-2.5">
                <div className="flex items-end gap-2">
                  <button
                    type="button"
                    onClick={toggleRecording}
                    className={`p-3 rounded-xl border transition shrink-0 ${
                      isRecording
                        ? "bg-amber-600 text-white border-amber-600 animate-pulse"
                        : "bg-ivory-100 text-slate-700 border-sage-200 hover:bg-sage-50"
                    }`}
                    title={isRecording ? "Stop voice input" : "Speak response"}
                  >
                    {isRecording ? (
                      <MicOff className="w-4 h-4" />
                    ) : (
                      <Mic className="w-4 h-4" />
                    )}
                  </button>

                  <textarea
                    rows={2}
                    value={answerInput}
                    onChange={(e) => setAnswerInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSendAnswer();
                      }
                    }}
                    placeholder="Speak or type your response here (2–4 sentences recommended)..."
                    className="flex-1 rounded-xl border border-sage-200 bg-ivory-100/70 px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sage-400"
                  />

                  <button
                    type="button"
                    onClick={handleSendAnswer}
                    disabled={!answerInput.trim() || isLoadingQuestion}
                    className="p-3 rounded-xl bg-sage-600 text-white hover:bg-sage-700 disabled:opacity-50 transition shrink-0"
                    aria-label="Send response"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>

                {/* Evaluate / Score My Speaking Button */}
                {enableScoring && (
                  <button
                    type="button"
                    onClick={handleEvaluateSpeaking}
                    disabled={userTurnCount === 0 || isEvaluating}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 text-white text-xs sm:text-sm font-semibold hover:bg-amber-700 disabled:opacity-40 transition"
                  >
                    <Award className="w-4 h-4" />
                    {isEvaluating
                      ? "Scoring Your Speaking..."
                      : "Evaluate / Score My Speaking"}
                  </button>
                )}
              </div>

              {/* IELTS Structured Evaluation Results */}
              {evaluation && (
                <div className="rounded-2xl bg-sage-50/70 border border-sage-300 p-4 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sage-200 pb-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-sage-700">
                        Official IELTS Speaking Assessment
                      </p>
                      <p className="text-lg font-bold text-slate-900">
                        Estimated Overall Band: {evaluation.overallBand.toFixed(1)}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-sage-200 text-slate-600">
                      {evaluation.source === "local-engine"
                        ? "Local Examiner"
                        : evaluation.source === "gemini"
                          ? "Gemini AI"
                          : "OpenAI"}
                    </span>
                  </div>

                  {/* Clean Intended Transcript & ASR/Pronunciation Tips */}
                  {evaluation.cleanIntendedTranscript && (
                    <div className="bg-white rounded-xl p-3 border border-sage-200 space-y-1">
                      <p className="text-xs font-bold text-sage-800">
                        Clean Intended Transcript
                      </p>
                      <p className="text-xs text-slate-700 italic leading-relaxed">
                        “{evaluation.cleanIntendedTranscript}”
                      </p>
                    </div>
                  )}

                  {((evaluation.asrGlitchesDetected &&
                    evaluation.asrGlitchesDetected.length > 0) ||
                    (evaluation.pronunciationTips &&
                      evaluation.pronunciationTips.length > 0)) && (
                    <div className="bg-white rounded-xl p-3 border border-sage-200 space-y-1.5">
                      <p className="text-xs font-bold text-amber-800">
                        Pronunciation &amp; Clarity Tips
                      </p>
                      {evaluation.asrGlitchesDetected?.map((g, idx) => (
                        <p key={idx} className="text-xs text-slate-700">
                          <span className="font-semibold text-sage-800">
                            ASR note (“{g.heard}” → “{g.intended}”):
                          </span>{" "}
                          {g.pronunciationTip}
                        </p>
                      ))}
                      {evaluation.pronunciationTips?.map((tip, idx) => (
                        <p key={`tip-${idx}`} className="text-[11px] text-slate-600">
                          • {tip}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* 4 Official Criteria */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {evaluation.criteria.map((c) => (
                      <div
                        key={c.criterion}
                        className="bg-white rounded-xl p-3 border border-sage-200 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-800">
                            {c.criterion}
                          </span>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-sage-100 text-sage-800 shrink-0">
                            {c.band.toFixed(1)}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-relaxed">
                          {c.feedback}
                        </p>
                      </div>
                    ))}
                  </div>

                  {evaluation.pronunciationNote && (
                    <p className="text-[11px] text-amber-800 bg-amber-50/80 border border-amber-200 rounded-xl px-3 py-2">
                      {evaluation.pronunciationNote}
                    </p>
                  )}

                  {/* Pinpointed Errors */}
                  {evaluation.errors && evaluation.errors.length > 0 && (
                    <div className="bg-white rounded-xl p-3 border border-sage-200 space-y-2">
                      <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        Specific Polish &amp; Error Pinpoints
                      </p>
                      <div className="space-y-1.5">
                        {evaluation.errors.map((err, i) => (
                          <div key={i} className="text-xs text-slate-700">
                            <span className="line-through text-slate-400">
                              {err.original}
                            </span>{" "}
                            →{" "}
                            <span className="font-semibold text-sage-800">
                              {err.improved}
                            </span>{" "}
                            <span className="text-slate-500">
                              ({err.reason})
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Canonical Idioms Recognized in Speech */}
                  {evaluation.detectedIdioms &&
                    evaluation.detectedIdioms.length > 0 && (
                      <div className="bg-amber-50/70 rounded-xl p-3 border border-amber-200 space-y-2">
                        <p className="text-xs font-bold text-amber-900">
                          Canonical Idioms Recognized in Your Speech
                        </p>
                        <div className="space-y-1.5">
                          {evaluation.detectedIdioms.map((idItem, i) => (
                            <div
                              key={i}
                              className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700"
                            >
                              <div>
                                <code className="font-bold text-slate-900 bg-white px-1.5 py-0.5 rounded border border-amber-200">
                                  {idItem.canonicalForm}
                                </code>{" "}
                                <span className="text-slate-500">
                                  (from “{idItem.matchedSpan}”) — {idItem.meaningVi}
                                </span>
                              </div>
                              {onCollectVocab && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onCollectVocab({
                                      front: idItem.canonicalForm,
                                      back: `${idItem.meaningVi} (${idItem.meaningEn})`,
                                      exampleOrNote: `Detected in IELTS Speaking: "${idItem.matchedSpan}"`,
                                      registerOrCategory: "IELTS Idiom",
                                    })
                                  }
                                  className="px-2 py-0.5 rounded-lg bg-amber-600 text-white text-[11px] font-semibold hover:bg-amber-700"
                                >
                                  + Collect
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  {/* C1-C2 Upgrades */}
                  {evaluation.c1c2Upgrades.length > 0 && (
                    <div className="bg-white rounded-xl p-3 border border-sage-200 space-y-2">
                      <p className="text-xs font-bold text-amber-800">
                        C1–C2 Collocations &amp; Vocabulary Upgrades
                      </p>
                      <div className="space-y-1.5">
                        {evaluation.c1c2Upgrades.map((up, i) => (
                          <div
                            key={i}
                            className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700"
                          >
                            <div>
                              <span className="font-semibold text-sage-800">
                                “{up.upgradedExpression}”
                              </span>{" "}
                              <span className="text-slate-500">
                                ({up.meaning})
                              </span>
                            </div>
                            {onCollectVocab && (
                              <button
                                type="button"
                                onClick={() =>
                                  onCollectVocab({
                                    front: up.upgradedExpression,
                                    back: up.meaning,
                                    exampleOrNote: `IELTS Topic: ${activeTopic}`,
                                    registerOrCategory: "IELTS / Academic",
                                  })
                                }
                                className="px-2 py-0.5 rounded-lg bg-sage-50 border border-sage-200 text-[11px] font-semibold text-sage-700 hover:bg-sage-100 shrink-0"
                              >
                                + Collect
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Band 8.0+ Upgraded Model Response */}
                  <div className="bg-white rounded-xl p-3 border border-sage-200 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-slate-800">
                        Band 8.0+ Upgraded Model Response
                      </p>
                      <button
                        onClick={() =>
                          speakWithActiveAccent(evaluation.sampleRewrite)
                        }
                        className="p-1.5 rounded-lg bg-sage-50 text-sage-700 hover:bg-sage-100"
                        title="Listen to Band 8.0+ model response"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed italic">
                      “{evaluation.sampleRewrite}”
                    </p>
                  </div>

                  <p className="text-xs text-sage-800 font-medium">
                    {evaluation.encouragement}
                  </p>
                </div>
              )}
            </div>
          )}
        </section>

        {/* RIGHT COLUMN: Bilingual Motivational & Learning Quotes Hub */}
        <section className="lg:col-span-6 space-y-4">
          {/* Quote of the Day Highlight Card */}
          <div className="bg-gradient-to-br from-sage-50 via-white to-amber-50/50 rounded-2xl border border-sage-200 shadow-calm p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-600 text-white text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Quote of the Day
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                    CATEGORY_BADGE[featuredQuote.category]
                  }`}
                >
                  {featuredQuote.category}
                </span>
                <button
                  onClick={() =>
                    setFeaturedIndex(
                      (prev) => (prev + 1) % INSPIRATIONAL_QUOTES.length
                    )
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50 transition"
                >
                  <Shuffle className="w-3.5 h-3.5 text-sage-600" />
                  Next Quote
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Quote className="w-6 h-6 text-sage-400 shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <p className="font-sans text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                  “{featuredQuote.originalQuote}”
                </p>
                <p className="font-sans text-xs sm:text-sm text-slate-600 italic leading-relaxed">
                  {featuredQuote.originalLanguage === "en"
                    ? "Tiếng Việt:"
                    : "English:"}{" "}
                  “{featuredQuote.translatedQuote}”
                </p>
              </div>
            </div>

            <div className="pl-8 space-y-2">
              <p className="text-xs font-semibold text-slate-900">
                — {featuredQuote.author}{" "}
                <span className="font-normal text-slate-500">
                  • {featuredQuote.authorContext}
                </span>
              </p>
              <div className="bg-white/90 border border-sage-200/80 rounded-xl px-3.5 py-2 text-xs text-slate-700">
                <strong className="text-sage-700">Mindful Reflection:</strong>{" "}
                {featuredQuote.mindfulReflection}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pl-8">
              <button
                onClick={() =>
                  speakWithActiveAccent(getEnglishText(featuredQuote))
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sage-600 text-white text-xs font-semibold hover:bg-sage-700 transition"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Listen (EN)
              </button>
              <button
                onClick={() => onToggleFavorite(featuredQuote.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  isFeaturedSaved
                    ? "bg-amber-50 border-amber-300 text-amber-800"
                    : "bg-white border-sage-200 text-slate-700 hover:bg-sage-50"
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${
                    isFeaturedSaved ? "fill-amber-500 text-amber-600" : ""
                  }`}
                />
                {isFeaturedSaved ? "Saved" : "Save Quote"}
              </button>
              <button
                onClick={() =>
                  startExaminerSession(
                    `Discuss this quote by ${featuredQuote.author}: "${getEnglishText(
                      featuredQuote
                    )}"`,
                    "Part 3",
                    undefined
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-sage-200 text-xs font-semibold text-sage-700 hover:bg-sage-50 transition"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                Discuss in Examiner
              </button>
            </div>
          </div>

          {/* Quote Filters */}
          <div className="bg-white rounded-2xl border border-sage-200 p-3.5 shadow-soft space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                    categoryFilter === cat
                      ? "bg-sage-600 text-white border-sage-600"
                      : "bg-ivory-100 text-slate-700 border-sage-200 hover:bg-sage-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => setLanguageFilter(lang.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                    languageFilter === lang.id
                      ? "bg-slate-800 text-white border-slate-800"
                      : "bg-white text-slate-700 border-sage-200 hover:bg-sage-50"
                  }`}
                >
                  {lang.label}
                </button>
              ))}

              <button
                onClick={() => setSavedOnly((s) => !s)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                  savedOnly
                    ? "bg-amber-600 text-white border-amber-600"
                    : "bg-white text-slate-700 border-sage-200 hover:bg-amber-50"
                }`}
              >
                <Bookmark className="w-3 h-3" />
                Saved Only
              </button>
            </div>
          </div>

          {/* Bilingual Quotes List */}
          {filteredQuotes.length === 0 ? (
            <div className="bg-white rounded-2xl border border-sage-200 p-6 text-center space-y-1.5">
              <p className="text-sm font-semibold text-slate-800">
                No quotes match the current filters.
              </p>
              <p className="text-xs text-slate-500">
                Try switching back to All or turning off Saved Only.
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1">
              {filteredQuotes.map((quote) => {
                const isSaved = favoriteQuoteIds.includes(quote.id);
                return (
                  <article
                    key={quote.id}
                    className="bg-white rounded-2xl border border-sage-200 shadow-soft p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                          CATEGORY_BADGE[quote.category]
                        }`}
                      >
                        {quote.category}
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-ivory-100 text-slate-600 border border-sage-200">
                        {quote.originalLanguage === "en"
                          ? "Original: English"
                          : "Original: Tiếng Việt"}
                      </span>
                    </div>

                    <p className="font-sans text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                      “{quote.originalQuote}”
                    </p>

                    <p className="font-sans text-xs text-slate-600 italic leading-relaxed bg-ivory-100/80 rounded-xl px-3 py-2 border border-sage-100">
                      {quote.originalLanguage === "en" ? "VN:" : "EN:"} “
                      {quote.translatedQuote}”
                    </p>

                    <p className="text-xs font-bold text-slate-800">
                      {quote.author}{" "}
                      <span className="font-normal text-[11px] text-slate-500">
                        • {quote.authorContext}
                      </span>
                    </p>

                    <p className="text-xs text-slate-700 leading-relaxed bg-sage-50/70 rounded-xl px-3 py-2 border border-sage-200/70">
                      <strong className="text-sage-700">
                        Mindful Takeaway:
                      </strong>{" "}
                      {quote.mindfulReflection}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-sage-100">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            speakWithActiveAccent(getEnglishText(quote))
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-sage-600" />
                          Listen (EN)
                        </button>
                        <button
                          onClick={() =>
                            startExaminerSession(
                              `Reflect on ${quote.author}'s quote: "${getEnglishText(
                                quote
                              )}"`,
                              "Part 3",
                              undefined
                            )
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sage-50 border border-sage-200 text-xs font-medium text-sage-700 hover:bg-sage-100"
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          Practice
                        </button>
                      </div>

                      <button
                        onClick={() => onToggleFavorite(quote.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                          isSaved
                            ? "bg-amber-50 border-amber-300 text-amber-800"
                            : "bg-white border-sage-200 text-slate-600 hover:bg-sage-50"
                        }`}
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${
                            isSaved ? "fill-amber-500 text-amber-600" : ""
                          }`}
                        />
                        {isSaved ? "Saved" : "Save"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
