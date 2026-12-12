"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  RotateCcw,
  Shuffle,
  BookOpen,
  ArrowRight,
  Check,
  Wind,
} from "lucide-react";
import { EBOOK_CHAPTERS, SPEAKING_PROMPTS } from "@/data/content";
import { ScenarioId } from "@/types";

interface PauseTimerEbookProps {
  onLaunchPractice: (scenarioId: ScenarioId, strategyPrompt: string) => void;
  onCompletePauseSession: () => void;
}

export default function PauseTimerEbook({
  onLaunchPractice,
  onCompletePauseSession,
}: PauseTimerEbookProps) {
  // 5-second breathing & thinking countdown
  const [secondsLeft, setSecondsLeft] = useState(5);
  const [isRunning, setIsRunning] = useState(false);
  const [hasCompletedCycle, setHasCompletedCycle] = useState(false);
  const [promptIndex, setPromptIndex] = useState(0);

  // E-book state
  const [activeChapterId, setActiveChapterId] = useState(EBOOK_CHAPTERS[0].id);

  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft <= 0) {
      setIsRunning(false);
      setHasCompletedCycle(true);
      onCompletePauseSession();
      return;
    }

    const timer = setTimeout(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isRunning, secondsLeft, onCompletePauseSession]);

  const startPause = () => {
    setHasCompletedCycle(false);
    setSecondsLeft(5);
    setIsRunning(true);
  };

  const resetPause = () => {
    setIsRunning(false);
    setHasCompletedCycle(false);
    setSecondsLeft(5);
  };

  const nextPrompt = () => {
    setPromptIndex((i) => (i + 1) % SPEAKING_PROMPTS.length);
    resetPause();
  };

  const activeChapter =
    EBOOK_CHAPTERS.find((c) => c.id === activeChapterId) ?? EBOOK_CHAPTERS[0];

  const breathPhase =
    secondsLeft >= 4
      ? "Inhale gently..."
      : secondsLeft >= 2
      ? "Hold & organize one thought..."
      : secondsLeft === 1
      ? "Exhale & begin calmly..."
      : "Ready to speak";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900">
          Mindful Pause Timer & E-book
        </h2>
        <p className="text-sm text-slate-600">
          Train yourself to embrace a calm 5-second pause before speaking, then apply strategies from the reader.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: 5-Second Pause Trainer */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-sage-200 shadow-calm p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Wind className="w-4 h-4 text-sage-600" />
              5-Second Pause Trainer
            </h3>
            <button
              onClick={nextPrompt}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-ivory-100 border border-sage-200 text-slate-700 hover:bg-sage-50 transition"
            >
              <Shuffle className="w-3.5 h-3.5" />
              New Prompt
            </button>
          </div>

          {/* Speaking Prompt */}
          <div className="bg-sage-50 border border-sage-200 rounded-xl p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-sage-700">
              Speaking Prompt
            </p>
            <p className="text-sm font-medium text-slate-800 mt-1 leading-relaxed">
              “{SPEAKING_PROMPTS[promptIndex]}”
            </p>
          </div>

          {/* Breathing Circle */}
          <div className="py-4 flex flex-col items-center justify-center">
            <motion.div
              animate={{
                scale: isRunning ? [1, 1.14, 1.04] : 1,
              }}
              transition={{
                duration: 2.5,
                repeat: isRunning ? Infinity : 0,
                ease: "easeInOut",
              }}
              className={`w-36 h-36 rounded-full flex flex-col items-center justify-center border-4 transition-colors ${
                hasCompletedCycle
                  ? "bg-sage-100 border-sage-500 text-sage-800"
                  : isRunning
                  ? "bg-sage-50 border-sage-400 text-sage-700"
                  : "bg-ivory-100 border-sage-200 text-slate-700"
              }`}
            >
              <span className="text-4xl font-bold tabular-nums">
                {secondsLeft}s
              </span>
              <span className="text-[11px] font-medium mt-1 px-3 text-center">
                {breathPhase}
              </span>
            </motion.div>

            {hasCompletedCycle && (
              <p className="text-xs font-medium text-sage-700 mt-3 bg-sage-50 px-3 py-1.5 rounded-full border border-sage-200">
                Calm pause complete — now deliver your first sentence slowly.
              </p>
            )}
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={startPause}
              disabled={isRunning}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sage-600 text-white text-sm font-medium hover:bg-sage-700 disabled:opacity-50 transition"
            >
              <Play className="w-4 h-4" />
              {isRunning ? "Breathing..." : "Start 5s Pause"}
            </button>
            <button
              onClick={resetPause}
              className="px-4 py-2.5 rounded-xl bg-white border border-sage-200 text-slate-700 text-sm font-medium hover:bg-sage-50 transition"
              aria-label="Reset timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* RIGHT: Interactive E-book Reader */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-sage-200 shadow-calm overflow-hidden">
          {/* Chapter Tabs */}
          <div className="bg-sage-100/60 border-b border-sage-200 p-3 flex flex-wrap gap-2">
            {EBOOK_CHAPTERS.map((ch) => {
              const active = ch.id === activeChapter.id;
              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveChapterId(ch.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition border ${
                    active
                      ? "bg-white text-sage-800 border-sage-300 shadow-soft"
                      : "bg-transparent text-slate-600 border-transparent hover:bg-white/60"
                  }`}
                >
                  Ch. {ch.number}: {ch.title}
                </button>
              );
            })}
          </div>

          {/* Reader Body */}
          <div className="p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-sage-100 pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-sage-700 uppercase tracking-wider">
                  <BookOpen className="w-3.5 h-3.5" />
                  Chapter {activeChapter.number} • {activeChapter.readTime}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mt-1 font-serif">
                  {activeChapter.title}
                </h3>
                <p className="text-sm text-slate-600 mt-0.5">
                  {activeChapter.subtitle}
                </p>
              </div>

              <button
                onClick={() =>
                  onLaunchPractice(
                    activeChapter.linkedScenario,
                    activeChapter.linkedStrategyPrompt
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 text-white text-xs sm:text-sm font-semibold hover:bg-amber-700 shadow-soft transition shrink-0"
              >
                Practice Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Sections */}
            <div className="space-y-5 font-serif">
              {activeChapter.sections.map((sec, idx) => (
                <div key={idx} className="space-y-2.5">
                  <h4 className="font-sans text-sm font-bold text-slate-900">
                    {sec.heading}
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {sec.body}
                  </p>
                  {sec.examplePair && (
                    <div className="font-sans grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200">
                        <p className="text-[11px] font-semibold uppercase text-amber-800">
                          Too Direct
                        </p>
                        <p className="text-xs text-slate-800 mt-1">
                          “{sec.examplePair.blunt}”
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-sage-50 border border-sage-200">
                        <p className="text-[11px] font-semibold uppercase text-sage-700">
                          Mindful Alternative
                        </p>
                        <p className="text-xs text-slate-800 mt-1">
                          “{sec.examplePair.mindful}”
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Key Takeaways */}
            <div className="bg-ivory-100 border border-sage-200 rounded-xl p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-700">
                Key Takeaways
              </p>
              <ul className="space-y-1.5">
                {activeChapter.keyTakeaways.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs text-slate-700"
                  >
                    <Check className="w-3.5 h-3.5 text-sage-600 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
