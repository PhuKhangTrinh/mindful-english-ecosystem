"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Volume2,
  RotateCw,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  BookMarked,
  Sparkles,
  ArrowRight,
  Globe,
  FolderHeart,
  Layers,
} from "lucide-react";
import PersonalStudyLibraries from "@/components/PersonalStudyLibraries";
import {
  ACCENT_PRESETS,
  FLASHCARDS,
  PRAGMATIC_PHRASE_BANK,
} from "@/data/content";
import { speakText } from "@/lib/speech";
import {
  AccentPresetId,
  CustomFlashcard,
  FlashcardCategory,
  FlashcardDraftPrefill,
  PolitenessRegister,
  ScenarioId,
  StudyDeck,
} from "@/types";

interface CulturalFlashcardsProps {
  masteredIds: string[];
  customDecks: StudyDeck[];
  customFlashcards: CustomFlashcard[];
  draftPrefill?: FlashcardDraftPrefill | null;
  onClearDraftPrefill?: () => void;
  collectedBatchItems?: FlashcardDraftPrefill[];
  onConsumeCollectedBatch?: () => void;
  accentId?: AccentPresetId;
  speechRate?: 0.85 | 1.0;
  onToggleMastered: (id: string) => void;
  onAddDeck: (deck: Omit<StudyDeck, "id" | "createdAt">) => StudyDeck;
  onRenameDeck: (deckId: string, name: string) => void;
  onDeleteDeck: (deckId: string) => void;
  onAddCustomCard: (
    card: Omit<CustomFlashcard, "id" | "createdAt" | "mastered">
  ) => void;
  onImportCustomCards: (
    cards: Omit<CustomFlashcard, "id" | "createdAt" | "mastered">[]
  ) => void;
  onUpdateCustomCard: (
    cardId: string,
    updates: Partial<Omit<CustomFlashcard, "id" | "createdAt">>
  ) => void;
  onDeleteCustomCard: (cardId: string) => void;
  onToggleCustomCardMastered: (cardId: string) => void;
  onPracticeInStudio?: (
    scenarioId: ScenarioId,
    opener: string,
    strategyLabel: string
  ) => void;
}

const CATEGORIES: ("All" | FlashcardCategory)[] = [
  "All",
  "Disagreeing Politely",
  "Making Requests",
  "Interrupting & Holding Floor",
  "Agreeing & Validating",
  "Declining Gracefully",
  "Clarification & Silence Repair",
];

const REGISTERS: ("All" | PolitenessRegister)[] = [
  "All",
  "Casual",
  "Neutral-Polite",
  "Formal-Diplomatic",
];

const REGISTER_BADGE_STYLE: Record<PolitenessRegister, string> = {
  Casual: "bg-sage-100 text-sage-800 border-sage-200",
  "Neutral-Polite": "bg-ivory-200 text-slate-800 border-sage-300",
  "Formal-Diplomatic": "bg-amber-50 text-amber-800 border-amber-200",
};

export default function CulturalFlashcards({
  masteredIds,
  customDecks,
  customFlashcards,
  draftPrefill = null,
  onClearDraftPrefill,
  collectedBatchItems = [],
  onConsumeCollectedBatch,
  accentId = "us-warm",
  speechRate = 1.0,
  onToggleMastered,
  onAddDeck,
  onRenameDeck,
  onDeleteDeck,
  onAddCustomCard,
  onImportCustomCards,
  onUpdateCustomCard,
  onDeleteCustomCard,
  onToggleCustomCardMastered,
  onPracticeInStudio,
}: CulturalFlashcardsProps) {
  const [studyMode, setStudyMode] = useState<"built-in" | "personal">(
    draftPrefill || collectedBatchItems.length > 0 ? "personal" : "built-in"
  );

  useEffect(() => {
    if (draftPrefill || collectedBatchItems.length > 0) {
      setStudyMode("personal");
    }
  }, [draftPrefill, collectedBatchItems]);
  const [category, setCategory] = useState<"All" | FlashcardCategory>("All");
  const [registerFilter, setRegisterFilter] = useState<
    "All" | PolitenessRegister
  >("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(
    null
  );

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

  const filteredCards =
    category === "All"
      ? FLASHCARDS
      : FLASHCARDS.filter((c) => c.category === category);

  const filteredPhrases = PRAGMATIC_PHRASE_BANK.filter((entry) => {
    const catMatch = category === "All" || entry.category === category;
    const regMatch =
      registerFilter === "All" || entry.register === registerFilter;
    return catMatch && regMatch;
  });

  const safeIndex = currentIndex % Math.max(1, filteredCards.length);
  const card = filteredCards[safeIndex] ?? FLASHCARDS[0];
  const isMastered = masteredIds.includes(card.id);

  const handleCategoryChange = (next: "All" | FlashcardCategory) => {
    setCategory(next);
    setCurrentIndex(0);
    setIsFlipped(false);
    setSelectedQuizOption(null);
  };

  const goCard = (delta: number) => {
    setIsFlipped(false);
    setSelectedQuizOption(null);
    setCurrentIndex(
      (prev) => (prev + delta + filteredCards.length) % filteredCards.length
    );
  };

  const quizCorrect = selectedQuizOption === card.quizBlankAnswer;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
            Politeness & Cultural Flashcards
          </h2>
          <p className="text-sm text-slate-600">
            Master 6 core speech acts across Casual, Neutral-Polite, and Formal-Diplomatic registers.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-sage-200 text-slate-700 text-xs font-medium">
            <Globe className="w-3.5 h-3.5 text-sage-600" />
            {activeAccent.badge}
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-sage-100 text-sage-700 text-xs font-semibold">
            {masteredIds.length} / {FLASHCARDS.length} Mastered
          </span>
        </div>
      </div>

      {/* Mode Switcher: Built-in Pragmatics vs Personal Study Libraries */}
      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-sage-200 shadow-soft w-fit">
        <button
          onClick={() => setStudyMode("built-in")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            studyMode === "built-in"
              ? "bg-sage-600 text-white shadow-soft"
              : "text-slate-700 hover:bg-sage-50"
          }`}
        >
          <Layers className="w-4 h-4" />
          Built-in Pragmatics &amp; Phrase Bank
        </button>
        <button
          onClick={() => setStudyMode("personal")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            studyMode === "personal"
              ? "bg-sage-600 text-white shadow-soft"
              : "text-slate-700 hover:bg-sage-50"
          }`}
        >
          <FolderHeart className="w-4 h-4" />
          Personal Study Libraries ({customFlashcards.length})
        </button>
      </div>

      {studyMode === "personal" ? (
        <PersonalStudyLibraries
          decks={customDecks}
          cards={customFlashcards}
          draftPrefill={draftPrefill}
          onClearDraftPrefill={onClearDraftPrefill}
          collectedBatchItems={collectedBatchItems}
          onConsumeCollectedBatch={onConsumeCollectedBatch}
          accentId={accentId}
          speechRate={speechRate}
          onAddDeck={onAddDeck}
          onRenameDeck={onRenameDeck}
          onDeleteDeck={onDeleteDeck}
          onAddCard={onAddCustomCard}
          onImportCards={onImportCustomCards}
          onUpdateCard={onUpdateCustomCard}
          onDeleteCard={onDeleteCustomCard}
          onToggleMastered={onToggleCustomCardMastered}
        />
      ) : (
        <>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition ${
              category === cat
                ? "bg-sage-600 text-white border-sage-600 shadow-soft"
                : "bg-white text-slate-700 border-sage-200 hover:bg-sage-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Flip Card + Micro-Quiz Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Flip Card */}
        <div className="lg:col-span-7 space-y-4">
          <div
            className="perspective-1000 cursor-pointer"
            onClick={() => setIsFlipped((f) => !f)}
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="relative w-full min-h-[380px] preserve-3d"
            >
              {/* FRONT: Direct / Blunt */}
              <div className="absolute inset-0 backface-hidden bg-white rounded-2xl border border-sage-200 shadow-calm p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                    {card.category} • Direct / Blunt
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1 shrink-0">
                    <RotateCw className="w-3.5 h-3.5" />
                    Tap to flip
                  </span>
                </div>

                <div className="my-auto text-center space-y-3 py-4">
                  <p className="text-xs text-slate-500 uppercase tracking-wide">
                    Direct Translation
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-slate-900">
                    “{card.directBlunt}”
                  </p>
                  {card.usageContext && (
                    <p className="text-xs text-slate-500 max-w-md mx-auto">
                      Context: {card.usageContext}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-sage-100">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakWithAccent(card.directBlunt);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-sage-700 px-3 py-1.5 rounded-lg bg-ivory-100 border border-sage-200"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Hear Direct Tone
                  </button>
                  <span className="text-xs text-slate-500">
                    Card {safeIndex + 1} of {filteredCards.length}
                  </span>
                </div>
              </div>

              {/* BACK: Mindful Alternatives across 3 Registers */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-sage-50 rounded-2xl border border-sage-300 shadow-calm p-5 sm:p-6 flex flex-col justify-between overflow-y-auto">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sage-600 text-white">
                    Mindful English • 3 Registers
                  </span>
                  <span className="text-xs text-sage-700 flex items-center gap-1 shrink-0">
                    <RotateCw className="w-3.5 h-3.5" />
                    Tap to flip back
                  </span>
                </div>

                <div className="space-y-2 my-auto">
                  {/* Casual */}
                  <div className="bg-white rounded-xl p-3 border border-sage-200 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase text-sage-700">
                        Casual (Peer)
                      </p>
                      <p className="text-sm font-medium text-slate-900 mt-0.5">
                        “{card.mindfulPeer}”
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWithAccent(card.mindfulPeer);
                      }}
                      className="p-2 rounded-lg bg-sage-50 text-sage-700 hover:bg-sage-100 shrink-0"
                      aria-label="Listen to casual phrasing"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Neutral-Polite */}
                  {card.mindfulNeutral && (
                    <div className="bg-white rounded-xl p-3 border border-sage-200 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase text-slate-600">
                          Neutral-Polite
                        </p>
                        <p className="text-sm font-medium text-slate-900 mt-0.5">
                          “{card.mindfulNeutral}”
                        </p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWithAccent(card.mindfulNeutral!);
                        }}
                        className="p-2 rounded-lg bg-sage-50 text-sage-700 hover:bg-sage-100 shrink-0"
                        aria-label="Listen to neutral-polite phrasing"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Formal-Diplomatic */}
                  <div className="bg-white rounded-xl p-3 border border-sage-200 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase text-amber-700">
                        Formal-Diplomatic
                      </p>
                      <p className="text-sm font-medium text-slate-900 mt-0.5">
                        “{card.mindfulFormal}”
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWithAccent(card.mindfulFormal);
                      }}
                      className="p-2 rounded-lg bg-sage-50 text-sage-700 hover:bg-sage-100 shrink-0"
                      aria-label="Listen to formal phrasing"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed bg-white/80 rounded-lg px-3 py-2">
                    <strong>Face-Saving Note:</strong> {card.culturalNote}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Card Controls */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => goCard(-1)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-sage-200 text-sm font-medium text-slate-700 hover:bg-sage-50 transition"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <button
              onClick={() => onToggleMastered(card.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border transition ${
                isMastered
                  ? "bg-sage-600 text-white border-sage-600"
                  : "bg-white text-slate-700 border-sage-200 hover:bg-sage-50"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isMastered ? "Mastered" : "Mark Mastered"}
            </button>

            <button
              onClick={() => goCard(1)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-sage-200 text-sm font-medium text-slate-700 hover:bg-sage-50 transition"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Micro-Quiz Panel */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-sage-200 shadow-calm p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-sage-100 pb-3">
            <HelpCircle className="w-4 h-4 text-amber-600" />
            <h3 className="text-base font-bold text-slate-900">
              Quick Fill-in-the-Blank Micro-Quiz
            </h3>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed bg-ivory-100 p-4 rounded-xl border border-sage-200">
            {card.quizSentence.replace(
              "___",
              selectedQuizOption ? `[ ${selectedQuizOption} ]` : "______"
            )}
          </p>

          <div className="grid grid-cols-2 gap-2.5">
            {card.quizOptions.map((opt) => {
              const isSelected = selectedQuizOption === opt;
              const isAnswer = opt === card.quizBlankAnswer;
              let btnClass =
                "bg-white border-sage-200 text-slate-700 hover:bg-sage-50";
              if (selectedQuizOption) {
                if (isSelected && isAnswer) {
                  btnClass = "bg-sage-600 border-sage-600 text-white";
                } else if (isSelected && !isAnswer) {
                  btnClass = "bg-amber-100 border-amber-400 text-amber-900";
                } else if (isAnswer) {
                  btnClass = "bg-sage-100 border-sage-400 text-sage-800";
                }
              }

              return (
                <button
                  key={opt}
                  onClick={() => setSelectedQuizOption(opt)}
                  className={`px-3 py-2.5 rounded-xl border text-sm font-medium transition ${btnClass}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selectedQuizOption && (
            <div
              className={`text-xs rounded-xl p-3 border ${
                quizCorrect
                  ? "bg-sage-50 border-sage-200 text-sage-800"
                  : "bg-amber-50 border-amber-200 text-amber-800"
              }`}
            >
              {quizCorrect
                ? "Spot on! That softening word keeps the tone warm and respectful."
                : `Almost — "${card.quizBlankAnswer}" fits best here to soften the message.`}
            </div>
          )}
        </div>
      </div>

      {/* 3-Register Pragmatic Phrase Bank */}
      <section className="bg-white rounded-2xl border border-sage-200 shadow-calm p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sage-100 pb-4">
          <div className="flex items-center gap-2.5">
            <BookMarked className="w-5 h-5 text-sage-600" />
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Pragmatic Phrase Bank ({filteredPhrases.length} expressions)
              </h3>
              <p className="text-xs text-slate-600">
                Filter by speech act and politeness register, listen with {activeAccent.badge}, or practice directly in MindfulTalk AI.
              </p>
            </div>
          </div>

          {/* Register Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {REGISTERS.map((reg) => (
              <button
                key={reg}
                onClick={() => setRegisterFilter(reg)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                  registerFilter === reg
                    ? "bg-slate-800 text-white border-slate-800"
                    : "bg-ivory-100 text-slate-700 border-sage-200 hover:bg-sage-50"
                }`}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredPhrases.map((entry) => (
            <div
              key={entry.id}
              className="rounded-xl border border-sage-200 bg-ivory-100/70 p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] font-semibold text-sage-700">
                    {entry.category}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                      REGISTER_BADGE_STYLE[entry.register]
                    }`}
                  >
                    {entry.register}
                  </span>
                </div>

                <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                  “{entry.phrase}”
                </p>

                <p className="text-xs text-slate-600">
                  <strong>When to use:</strong> {entry.usageContext}
                </p>
                <p className="text-xs text-slate-600">
                  <strong>Face-saving note:</strong> {entry.pragmaticNote}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-sage-200/70">
                <button
                  onClick={() => speakWithAccent(entry.phrase)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50"
                >
                  <Volume2 className="w-3.5 h-3.5 text-sage-600" />
                  Listen
                </button>

                {onPracticeInStudio && (
                  <button
                    onClick={() =>
                      onPracticeInStudio(
                        entry.linkedScenarioId,
                        entry.phrase,
                        `${entry.category} (${entry.register})`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sage-600 text-white text-xs font-medium hover:bg-sage-700"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Practice in Studio
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
        </>
      )}
    </div>
  );
}
