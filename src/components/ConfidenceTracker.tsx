"use client";

import React, { useState } from "react";
import {
  TrendingUp,
  HeartHandshake,
  Sparkles,
  Plus,
  Flame,
  Check,
  Trophy,
} from "lucide-react";
import PracticeHistoryArchive from "@/components/PracticeHistoryArchive";
import { ComputedStreakSummary } from "@/lib/streak";
import { ConfidenceLogEntry, StudyHistoryEntry } from "@/types";

interface ConfidenceTrackerProps {
  logs: ConfidenceLogEntry[];
  totalPoliteExpressions: number;
  masteredFlashcardsCount: number;
  pauseSessionsCompleted: number;
  streakSummary: ComputedStreakSummary;
  studyHistory: StudyHistoryEntry[];
  onAddLog: (entry: Omit<ConfidenceLogEntry, "id" | "date" | "label">) => void;
  onDeleteHistoryEntry: (id: string) => void;
  onClearAllHistory: () => void;
  onRepracticeHistory: (entry: StudyHistoryEntry) => void;
}

export default function ConfidenceTracker({
  logs,
  totalPoliteExpressions,
  masteredFlashcardsCount,
  pauseSessionsCompleted,
  streakSummary,
  studyHistory,
  onAddLog,
  onDeleteHistoryEntry,
  onClearAllHistory,
  onRepracticeHistory,
}: ConfidenceTrackerProps) {
  const [preConfidence, setPreConfidence] = useState(4);
  const [postConfidence, setPostConfidence] = useState(7);
  const [note, setNote] = useState("");
  const [savedBanner, setSavedBanner] = useState(false);

  const avgDelta =
    logs.length > 0
      ? (
          logs.reduce(
            (acc, item) => acc + (item.postConfidence - item.preConfidence),
            0
          ) / logs.length
        ).toFixed(1)
      : "0.0";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLog({
      preConfidence,
      postConfidence,
      note: note.trim() || undefined,
    });
    setNote("");
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const recentLogs = logs.slice(-7);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900">
          Anxiety & Confidence Tracker
        </h2>
        <p className="text-sm text-slate-600">
          Notice how your speaking confidence grows before and after mindful practice.
        </p>
      </div>

      {/* Daily Study Streak Card + 7-Day Mini Calendar */}
      <section className="bg-gradient-to-br from-amber-50/70 via-white to-sage-50/70 rounded-2xl border border-sage-200 shadow-calm p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                streakSummary.todayCompleted
                  ? "bg-amber-500 text-white shadow-soft"
                  : "bg-white border border-sage-200 text-slate-400"
              }`}
            >
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Daily Study Streak: {streakSummary.currentStreak}{" "}
                  {streakSummary.currentStreak === 1 ? "day" : "days"}
                </h3>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                    streakSummary.todayCompleted
                      ? "bg-sage-600 text-white"
                      : "bg-amber-100 text-amber-800 border border-amber-200"
                  }`}
                >
                  {streakSummary.todayCompleted
                    ? "Today's Goal Completed"
                    : "Today's Session Pending"}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 font-medium text-amber-800">
                  <Trophy className="w-3.5 h-3.5" />
                  Longest Streak: {streakSummary.longestStreak} days
                </span>
                {!streakSummary.todayCompleted && (
                  <span>
                    • Complete any speaking turn, flashcard review, or vocab save to mark today.
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* 7-Day Mon -> Sun Mini Calendar */}
          <div className="flex items-center gap-2">
            {streakSummary.weekDays.map((day) => (
              <div
                key={day.date}
                className="flex flex-col items-center gap-1"
                title={day.date}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center border text-xs font-bold transition ${
                    day.completed
                      ? "bg-sage-600 border-sage-600 text-white"
                      : day.isToday
                        ? "bg-amber-50 border-amber-400 text-amber-800"
                        : "bg-white border-sage-200 text-slate-400"
                  }`}
                >
                  {day.completed ? <Check className="w-4 h-4" /> : day.label[0]}
                </div>
                <span
                  className={`text-[10px] font-medium ${
                    day.isToday ? "text-amber-800 font-bold" : "text-slate-500"
                  }`}
                >
                  {day.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-sage-200 shadow-soft p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase">
              Avg Confidence Boost
            </span>
            <TrendingUp className="w-4 h-4 text-sage-600" />
          </div>
          <p className="text-3xl font-bold text-sage-700 mt-2">+{avgDelta}</p>
          <p className="text-xs text-slate-500 mt-1">
            points per practice session
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-sage-200 shadow-soft p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase">
              Polite Expressions
            </span>
            <Sparkles className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900 mt-2">
            {totalPoliteExpressions + masteredFlashcardsCount}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {totalPoliteExpressions} spoken • {masteredFlashcardsCount} cards mastered
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-sage-200 shadow-soft p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase">
              Mindful Pauses
            </span>
            <HeartHandshake className="w-4 h-4 text-sage-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900 mt-2">
            {pauseSessionsCompleted}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            5-second breathing cycles completed
          </p>
        </div>
      </div>

      {/* Sliders + Weekly Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Check-in Sliders */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white rounded-2xl border border-sage-200 shadow-calm p-6 space-y-5"
        >
          <h3 className="text-base font-bold text-slate-900">
            Log a Practice Check-in
          </h3>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-slate-600">Pre-Session Confidence</span>
              <span className="font-bold text-amber-700">
                {preConfidence} / 10
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={preConfidence}
              onChange={(e) => setPreConfidence(Number(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-slate-600">Post-Session Confidence</span>
              <span className="font-bold text-sage-700">
                {postConfidence} / 10
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={postConfidence}
              onChange={(e) => setPostConfidence(Number(e.target.value))}
              className="w-full accent-sage-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-600 block">
              Mindful Reflection (optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., Paused 3 seconds before answering Q&A..."
              className="w-full bg-ivory-100 border border-sage-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-400"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sage-600 text-white text-sm font-semibold hover:bg-sage-700 transition"
          >
            <Plus className="w-4 h-4" />
            Save Confidence Log
          </button>

          {savedBanner && (
            <p className="text-xs text-center font-medium text-sage-700 bg-sage-50 py-2 rounded-lg border border-sage-200">
              Saved! Your confidence progress has been updated.
            </p>
          )}
        </form>

        {/* Weekly Progress Chart */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-sage-200 shadow-calm p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Weekly Confidence Progress
              </h3>
              <p className="text-xs text-slate-500">
                Comparing pre-session nervousness vs. post-session calm
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-300 inline-block" />
                Pre-Session
              </span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-sm bg-sage-500 inline-block" />
                Post-Session
              </span>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="h-56 flex items-end justify-between gap-3 pt-6 pb-2 px-2 bg-ivory-100/70 rounded-xl border border-sage-100">
            {recentLogs.map((entry) => (
              <div
                key={entry.id}
                className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
              >
                <div className="w-full max-w-[44px] flex items-end justify-center gap-1 h-40">
                  <div
                    className="w-4 bg-amber-300 rounded-t-md transition-all duration-300"
                    style={{ height: `${entry.preConfidence * 10}%` }}
                    title={`Pre: ${entry.preConfidence}/10`}
                  />
                  <div
                    className="w-4 bg-sage-500 rounded-t-md transition-all duration-300"
                    style={{ height: `${entry.postConfidence * 10}%` }}
                    title={`Post: ${entry.postConfidence}/10`}
                  />
                </div>
                <span className="text-[11px] font-medium text-slate-600">
                  {entry.label}
                </span>
              </div>
            ))}
          </div>

          {/* Recent Notes */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Recent Reflections
            </p>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {logs
                .slice()
                .reverse()
                .slice(0, 4)
                .map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between gap-3 text-xs bg-ivory-100 px-3.5 py-2.5 rounded-xl border border-sage-200/70"
                  >
                    <div className="min-w-0">
                      <span className="font-semibold text-slate-800">
                        {log.label} ({log.date})
                      </span>
                      {log.note && (
                        <p className="text-slate-600 truncate mt-0.5">
                          {log.note}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 font-bold text-sage-700 bg-white px-2.5 py-1 rounded-lg border border-sage-200">
                      {log.preConfidence} → {log.postConfidence}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </section>
      </div>

      {/* Persistent Practice & Study History Archive */}
      <PracticeHistoryArchive
        history={studyHistory}
        currentStreak={streakSummary.currentStreak}
        onDeleteEntry={onDeleteHistoryEntry}
        onClearAll={onClearAllHistory}
        onRepractice={onRepracticeHistory}
      />
    </div>
  );
}
