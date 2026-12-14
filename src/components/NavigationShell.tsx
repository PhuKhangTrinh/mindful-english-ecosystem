"use client";

import React, { useRef } from "react";
import {
  HeartHandshake,
  MessageSquareHeart,
  Layers,
  Quote,
  TrendingUp,
  BookText,
  Languages,
  Download,
  Upload,
  Sparkles,
  Flame,
} from "lucide-react";
import { ComputedStreakSummary } from "@/lib/streak";
import { NavTab } from "@/types";

interface NavigationShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  politeCount: number;
  streakSummary: ComputedStreakSummary;
  children: React.ReactNode;
}

const NAV_ITEMS: {
  id: NavTab;
  label: string;
  shortLabel: string;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "confidence-coach",
    label: "Confidence Coach AI",
    shortLabel: "Coach",
    icon: HeartHandshake,
  },
  {
    id: "studio",
    label: "Speaking & Pragmatics AI",
    shortLabel: "Practice",
    icon: MessageSquareHeart,
  },
  {
    id: "flashcards",
    label: "Cultural Flashcards",
    shortLabel: "Cards",
    icon: Layers,
  },
  {
    id: "quotes",
    label: "Quotes & Mindset",
    shortLabel: "Quotes",
    icon: Quote,
  },
  {
    id: "tracker",
    label: "Confidence Tracker",
    shortLabel: "Tracker",
    icon: TrendingUp,
  },
  {
    id: "vocab-structures",
    label: "Vocabulary & Structures",
    shortLabel: "Vocab",
    subtitle: "IELTS banks & patterns",
    icon: BookText,
  },
  {
    id: "dictionary",
    label: "Dictionary & Translate",
    shortLabel: "Dict",
    subtitle: "EN ↔ VI & IPA lookup",
    icon: Languages,
  },
];

export default function NavigationShell({
  activeTab,
  onSelectTab,
  onExportJson,
  onImportJson,
  politeCount,
  streakSummary,
  children,
}: NavigationShellProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJson(file);
      e.target.value = "";
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-ivory-100 text-slate-800">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 lg:w-72 flex-col justify-between bg-sage-100/70 border-r border-sage-200 p-5 shrink-0">
        <div>
          {/* Brand */}
          <div className="flex items-center gap-3 px-2 py-2 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-sage-500 text-white flex items-center justify-center shadow-soft">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-base leading-tight text-slate-900">
                Mindful English
              </h1>
              <p className="text-xs text-sage-700 font-medium">
                Calm Communication Studio
              </p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1.5" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-white text-sage-700 shadow-soft border border-sage-200"
                      : "text-slate-700 hover:bg-white/60 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-sage-600" : "text-slate-500"
                    }`}
                  />
                  <div className="text-left">
                    <span className="block leading-tight">{item.label}</span>
                    {item.subtitle && (
                      <span className="block text-[11px] font-normal text-slate-500 mt-0.5">
                        {item.subtitle}
                      </span>
                    )}
                  </div>
                  {item.id === "studio" && isActive && (
                    <span className="ml-auto w-2 h-2 rounded-full bg-amber-600" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Progress Pill + Daily Streak + JSON Export/Import */}
        <div className="space-y-3 pt-4 border-t border-sage-200/80">
          {/* Daily Study Streak Badge */}
          <button
            onClick={() => onSelectTab("tracker")}
            className={`w-full text-left rounded-xl p-3 border transition ${
              streakSummary.todayCompleted
                ? "bg-amber-50/90 border-amber-200"
                : "bg-white/90 border-sage-200 hover:bg-amber-50/40"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Flame
                  className={`w-4 h-4 ${
                    streakSummary.todayCompleted
                      ? "text-amber-600 fill-amber-500"
                      : "text-slate-400"
                  }`}
                />
                {streakSummary.currentStreak}-Day Streak
              </span>
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  streakSummary.todayCompleted
                    ? "bg-sage-600 text-white"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {streakSummary.todayCompleted ? "Today Done" : "1 Goal Left"}
              </span>
            </div>
            {!streakSummary.todayCompleted && (
              <p className="text-[11px] text-slate-500 mt-1">
                Complete any practice or flashcard today to keep your streak.
              </p>
            )}
          </button>

          <div className="bg-white/80 rounded-xl p-3.5 border border-sage-200/70">
            <p className="text-xs text-slate-500 font-medium">
              Polite Expressions Practiced
            </p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold text-sage-700">
                {politeCount}
              </span>
              <span className="text-xs text-amber-600 font-medium">
                mindful moments
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onExportJson}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white border border-sage-200 text-slate-700 hover:bg-sage-50 transition"
              title="Export progress as JSON"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white border border-sage-200 text-slate-700 hover:bg-sage-50 transition"
              title="Import progress JSON"
            >
              <Upload className="w-3.5 h-3.5" />
              Import
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-sage-100/80 border-b border-sage-200 sticky top-0 z-20 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-sage-500 text-white flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-bold text-sm text-slate-900">
              Mindful English
            </h1>
            <p className="text-[11px] text-sage-700">MindfulTalk AI</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onSelectTab("tracker")}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold ${
              streakSummary.todayCompleted
                ? "bg-amber-50 border-amber-300 text-amber-800"
                : "bg-white border-sage-200 text-slate-700"
            }`}
            aria-label="Daily Study Streak"
          >
            <Flame
              className={`w-3.5 h-3.5 ${
                streakSummary.todayCompleted
                  ? "text-amber-600 fill-amber-500"
                  : "text-slate-400"
              }`}
            />
            {streakSummary.currentStreak}d
          </button>
          <button
            onClick={onExportJson}
            className="p-2 rounded-lg bg-white border border-sage-200 text-slate-700"
            aria-label="Export JSON"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 rounded-lg bg-white border border-sage-200 text-slate-700"
            aria-label="Import JSON"
          >
            <Upload className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 min-w-0 pb-20 md:pb-6 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-sage-200 flex justify-around py-2 px-2 z-30"
        aria-label="Mobile Navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl text-[11px] font-medium transition ${
                isActive ? "text-sage-700" : "text-slate-500"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  isActive ? "text-sage-600" : "text-slate-400"
                }`}
              />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
