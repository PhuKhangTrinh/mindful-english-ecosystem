"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  HeartHandshake,
  MessageSquareHeart,
  Sparkles,
} from "lucide-react";
import { NavTab } from "@/types";

interface QuickStartHeroProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const QUICK_LAUNCH_OPTIONS: {
  id: NavTab;
  title: string;
  description: string;
  cta: string;
  icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
}[] = [
  {
    id: "confidence-coach",
    title: "Mindful & Confidence Coach AI",
    description:
      "Share speaking worries, get calm mindset reframes, and build steady confidence.",
    cta: "Open Coach",
    icon: HeartHandshake,
    accentClass: "bg-sage-600 text-white",
  },
  {
    id: "studio",
    title: "Speaking & Pragmatics Practice AI",
    description:
      "Role-play real scenarios with 3-register Politeness X-Ray & Silence Detector.",
    cta: "Start Role-Play",
    icon: MessageSquareHeart,
    accentClass: "bg-slate-800 text-white",
  },
  {
    id: "quotes",
    title: "IELTS Free-Practice & Quotes",
    description:
      "Practice any topic with an IELTS Examiner alongside bilingual quotes.",
    cta: "Practice & Quotes",
    icon: GraduationCap,
    accentClass: "bg-amber-600 text-white",
  },
];

export default function QuickStartHero({
  activeTab,
  onSelectTab,
}: QuickStartHeroProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (isCollapsed) {
    return (
      <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl bg-sage-50/90 border border-sage-200 px-4 py-2.5 shadow-soft">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
          <Sparkles className="w-4 h-4 text-sage-600 shrink-0" />
          <span>
            <strong>MindfulTalk AI Quick-Start:</strong> Jump between Coach, Pragmatics Studio, or IELTS Examiner anytime.
          </span>
        </div>
        <button
          onClick={() => setIsCollapsed(false)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-sage-700 hover:text-sage-900 shrink-0"
        >
          Expand
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <section
      aria-label="Quick-Start Welcome"
      className="mb-6 rounded-2xl bg-gradient-to-br from-sage-100/80 via-white to-amber-50/60 border border-sage-200 shadow-calm p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-sage-200 text-[11px] font-semibold text-sage-700">
            <Sparkles className="w-3 h-3 text-amber-600" />
            Ready Out of the Box • No Setup Required
          </div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900">
            Welcome to Mindful English Ecosystem (MindfulTalk AI)
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Your calm, judgment-free space to overcome speaking anxiety, soften direct phrasing across registers, and practice IELTS-style speaking at your own pace.
          </p>
        </div>

        <button
          onClick={() => setIsCollapsed(true)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/80 border border-sage-200 text-xs font-medium text-slate-600 hover:text-slate-900 shrink-0"
        >
          Minimize
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {QUICK_LAUNCH_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const isActive = activeTab === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onSelectTab(opt.id)}
              className={`text-left rounded-xl p-3.5 border transition flex flex-col justify-between gap-2.5 ${
                isActive
                  ? "bg-white border-sage-500 ring-2 ring-sage-200 shadow-soft"
                  : "bg-white/85 border-sage-200 hover:bg-white hover:border-sage-300"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${opt.accentClass}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    {opt.title}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                    {opt.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-sage-100">
                <span className="text-[11px] font-semibold text-sage-700">
                  {isActive ? "Currently Active" : opt.cta}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-sage-600" />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
