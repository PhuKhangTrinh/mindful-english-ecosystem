"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Volume2,
  RotateCw,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
} from "lucide-react";
import { FLASHCARDS } from "@/data/content";
import { speakText } from "@/lib/speech";
import { FlashcardCategory } from "@/types";

interface CulturalFlashcardsProps {
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
}

const CATEGORIES: ("All" | FlashcardCategory)[] = [
  "All",
  "Disagreeing",
  "Requesting",
  "Interrupting",
  "Refusing",
];

export default function CulturalFlashcards({
  masteredIds,
  onToggleMastered,
}: CulturalFlashcardsProps) {
  const [category, setCategory] = useState<"All" | FlashcardCategory>("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(
    null
  );

  const filteredCards =
    category === "All"
      ? FLASHCARDS
      : FLASHCARDS.filter((c) => c.category === category);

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
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
            Politeness & Cultural Flashcards
          </h2>
          <p className="text-sm text-slate-600">
            Compare direct translations with warm, culturally natural English alternatives.
          </p>
        </div>
        <div className="px-3.5 py-1.5 rounded-full bg-sage-100 text-sage-700 text-xs font-semibold">
          {masteredIds.length} / {FLASHCARDS.length} Mastered
        </div>
      </div>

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
              className="relative w-full min-h-[320px] preserve-3d"
            >
              {/* FRONT: Direct / Blunt */}
              <div className="absolute inset-0 backface-hidden bg-white rounded-2xl border border-sage-200 shadow-calm p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                    {card.category} • Direct / Blunt
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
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
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-sage-100">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(card.directBlunt);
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

              {/* BACK: Mindful Alternatives */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-sage-50 rounded-2xl border border-sage-300 shadow-calm p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sage-600 text-white">
                    Mindful English Alternatives
                  </span>
                  <span className="text-xs text-sage-700 flex items-center gap-1">
                    <RotateCw className="w-3.5 h-3.5" />
                    Tap to flip back
                  </span>
                </div>

                <div className="space-y-3 my-auto py-3">
                  <div className="bg-white rounded-xl p-3.5 border border-sage-200 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase text-sage-700">
                        Casual Peer
                      </p>
                      <p className="text-sm sm:text-base font-medium text-slate-900 mt-0.5">
                        “{card.mindfulPeer}”
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakText(card.mindfulPeer);
                      }}
                      className="p-2 rounded-lg bg-sage-50 text-sage-700 hover:bg-sage-100 shrink-0"
                      aria-label="Listen to casual peer phrasing"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="bg-white rounded-xl p-3.5 border border-sage-200 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase text-slate-600">
                        Formal / Teacher
                      </p>
                      <p className="text-sm sm:text-base font-medium text-slate-900 mt-0.5">
                        “{card.mindfulFormal}”
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakText(card.mindfulFormal);
                      }}
                      className="p-2 rounded-lg bg-sage-50 text-sage-700 hover:bg-sage-100 shrink-0"
                      aria-label="Listen to formal phrasing"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed bg-white/70 rounded-lg px-3 py-2">
                    <strong>Cultural Note:</strong> {card.culturalNote}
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
    </div>
  );
}
