"use client";

import React from "react";

export interface TopicVisualTheme {
  displayTitle: string;
  bgClass: string;
  borderClass: string;
  iconBgClass: string;
  iconTextClass: string;
  badgeClass: string;
}

const DEFAULT_THEME: TopicVisualTheme = {
  displayTitle: "Topic",
  bgClass: "from-sage-50/90 to-ivory-100",
  borderClass: "border-sage-200",
  iconBgClass: "bg-sage-100",
  iconTextClass: "text-sage-700",
  badgeClass: "bg-sage-100 text-sage-800 border-sage-200",
};

export const TOPIC_VISUAL_THEMES: Record<string, TopicVisualTheme> = {
  holiday: {
    displayTitle: "Holiday & Travel",
    bgClass: "from-sky-50/80 to-ivory-100",
    borderClass: "border-sky-200/80",
    iconBgClass: "bg-sky-100",
    iconTextClass: "text-sky-700",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
  },
  relationships: {
    displayTitle: "Relationships",
    bgClass: "from-rose-50/80 to-ivory-100",
    borderClass: "border-rose-200/80",
    iconBgClass: "bg-rose-100",
    iconTextClass: "text-rose-700",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
  },
  technology: {
    displayTitle: "Technology & AI",
    bgClass: "from-indigo-50/80 to-ivory-100",
    borderClass: "border-indigo-200/80",
    iconBgClass: "bg-indigo-100",
    iconTextClass: "text-indigo-700",
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
  },
  sports: {
    displayTitle: "Sports & Fitness",
    bgClass: "from-amber-50/80 to-ivory-100",
    borderClass: "border-amber-200/80",
    iconBgClass: "bg-amber-100",
    iconTextClass: "text-amber-700",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
  },
  food: {
    displayTitle: "Food & Culinary",
    bgClass: "from-orange-50/80 to-ivory-100",
    borderClass: "border-orange-200/80",
    iconBgClass: "bg-orange-100",
    iconTextClass: "text-orange-700",
    badgeClass: "bg-orange-50 text-orange-800 border-orange-200",
  },
  education: {
    displayTitle: "School & Education",
    bgClass: "from-emerald-50/80 to-ivory-100",
    borderClass: "border-emerald-200/80",
    iconBgClass: "bg-emerald-100",
    iconTextClass: "text-emerald-700",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  work: {
    displayTitle: "Work & Career",
    bgClass: "from-slate-100/90 to-ivory-100",
    borderClass: "border-slate-200",
    iconBgClass: "bg-slate-200/80",
    iconTextClass: "text-slate-700",
    badgeClass: "bg-slate-100 text-slate-800 border-slate-200",
  },
  health: {
    displayTitle: "Health & Wellness",
    bgClass: "from-teal-50/80 to-ivory-100",
    borderClass: "border-teal-200/80",
    iconBgClass: "bg-teal-100",
    iconTextClass: "text-teal-700",
    badgeClass: "bg-teal-50 text-teal-800 border-teal-200",
  },
  "books-and-films": {
    displayTitle: "Books & Films",
    bgClass: "from-violet-50/80 to-ivory-100",
    borderClass: "border-violet-200/80",
    iconBgClass: "bg-violet-100",
    iconTextClass: "text-violet-700",
    badgeClass: "bg-violet-50 text-violet-800 border-violet-200",
  },
  accommodation: {
    displayTitle: "Accommodation",
    bgClass: "from-amber-50/70 to-ivory-100",
    borderClass: "border-amber-200/80",
    iconBgClass: "bg-amber-100",
    iconTextClass: "text-amber-800",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
  },
  "clothes-and-fashion": {
    displayTitle: "Clothes & Fashion",
    bgClass: "from-pink-50/80 to-ivory-100",
    borderClass: "border-pink-200/80",
    iconBgClass: "bg-pink-100",
    iconTextClass: "text-pink-700",
    badgeClass: "bg-pink-50 text-pink-800 border-pink-200",
  },
  personality: {
    displayTitle: "Personality",
    bgClass: "from-purple-50/80 to-ivory-100",
    borderClass: "border-purple-200/80",
    iconBgClass: "bg-purple-100",
    iconTextClass: "text-purple-700",
    badgeClass: "bg-purple-50 text-purple-800 border-purple-200",
  },
  business: {
    displayTitle: "Business & Economy",
    bgClass: "from-blue-50/80 to-ivory-100",
    borderClass: "border-blue-200/80",
    iconBgClass: "bg-blue-100",
    iconTextClass: "text-blue-700",
    badgeClass: "bg-blue-50 text-blue-800 border-blue-200",
  },
  "physical-appearance": {
    displayTitle: "Physical Appearance",
    bgClass: "from-fuchsia-50/70 to-ivory-100",
    borderClass: "border-fuchsia-200/80",
    iconBgClass: "bg-fuchsia-100",
    iconTextClass: "text-fuchsia-700",
    badgeClass: "bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200",
  },
  "town-and-city": {
    displayTitle: "Town & City",
    bgClass: "from-cyan-50/80 to-ivory-100",
    borderClass: "border-cyan-200/80",
    iconBgClass: "bg-cyan-100",
    iconTextClass: "text-cyan-700",
    badgeClass: "bg-cyan-50 text-cyan-800 border-cyan-200",
  },
  music: {
    displayTitle: "Music & Arts",
    bgClass: "from-indigo-50/80 to-ivory-100",
    borderClass: "border-indigo-200/80",
    iconBgClass: "bg-indigo-100",
    iconTextClass: "text-indigo-700",
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
  },
  weather: {
    displayTitle: "Weather & Climate",
    bgClass: "from-sky-50/80 to-ivory-100",
    borderClass: "border-sky-200/80",
    iconBgClass: "bg-sky-100",
    iconTextClass: "text-sky-700",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
  },
  shopping: {
    displayTitle: "Shopping & Consumer",
    bgClass: "from-amber-50/80 to-ivory-100",
    borderClass: "border-amber-200/80",
    iconBgClass: "bg-amber-100",
    iconTextClass: "text-amber-700",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
  },
  environment: {
    displayTitle: "Environment",
    bgClass: "from-sage-100/90 to-ivory-100",
    borderClass: "border-sage-300",
    iconBgClass: "bg-sage-200/80",
    iconTextClass: "text-sage-800",
    badgeClass: "bg-sage-100 text-sage-800 border-sage-200",
  },
  advertising: {
    displayTitle: "Advertising & Media",
    bgClass: "from-orange-50/80 to-ivory-100",
    borderClass: "border-orange-200/80",
    iconBgClass: "bg-orange-100",
    iconTextClass: "text-orange-700",
    badgeClass: "bg-orange-50 text-orange-800 border-orange-200",
  },
  history: {
    displayTitle: "Heritage & History",
    bgClass: "from-stone-100/90 to-ivory-100",
    borderClass: "border-amber-300/80",
    iconBgClass: "bg-amber-100",
    iconTextClass: "text-amber-800",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
  },
};

export function getTopicVisualTheme(
  topicId: string,
  fallbackTitle: string
): TopicVisualTheme {
  const found = TOPIC_VISUAL_THEMES[topicId];
  if (found) return found;
  return { ...DEFAULT_THEME, displayTitle: fallbackTitle };
}

interface TopicEmblemProps {
  topicId: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Bespoke thematic SVG emblem for each of the 20 IELTS Speaking topics.
 */
export default function TopicEmblem({ topicId, size = "md" }: TopicEmblemProps) {
  const sizeCls =
    size === "lg"
      ? "w-14 h-14 rounded-2xl"
      : size === "sm"
        ? "w-9 h-9 rounded-xl"
        : "w-12 h-12 rounded-2xl";
  const svgCls = size === "lg" ? "w-8 h-8" : size === "sm" ? "w-5 h-5" : "w-7 h-7";
  const theme = getTopicVisualTheme(topicId, topicId);

  const renderSvg = () => {
    switch (topicId) {
      case "education":
        // Schoolhouse / graduation cap & open book emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M16 4L3 10.5L16 17L29 10.5L16 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M8 13.5V21C8 23 11.6 25 16 25C20.4 25 24 23 24 21V13.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M27 12V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="27" cy="21.5" r="1.5" fill="currentColor" />
          </svg>
        );
      case "holiday":
        // Airplane & sun horizon emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <circle cx="22" cy="10" r="4" stroke="currentColor" strokeWidth="1.8" />
            <path d="M4 17L26 11L19 25L15 19L4 17Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M5 26C9 24.5 13 24.5 17 26C21 27.5 24 27.5 27 26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case "technology":
        // Circuit & AI spark emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <rect x="8" y="8" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="2" />
            <path d="M16 11.5L17.4 14.6L20.5 16L17.4 17.4L16 20.5L14.6 17.4L11.5 16L14.6 14.6L16 11.5Z" fill="currentColor" />
            <path d="M12 4V8M20 4V8M12 24V28M20 24V28M4 12H8M4 20H8M24 12H28M24 20H28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case "environment":
        // Leaf & earth / wind-turbine emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M7 25C7 14 15 6 26 6C26 17 18 25 7 25Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M7 25C11 21 16 16 21 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="9" cy="9" r="3" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        );
      case "work":
        // Briefcase & checklist emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <rect x="4" y="10" width="24" height="16" rx="3" stroke="currentColor" strokeWidth="2" />
            <path d="M11 10V7.5C11 6.4 11.9 5.5 13 5.5H19C20.1 5.5 21 6.4 21 7.5V10" stroke="currentColor" strokeWidth="2" />
            <path d="M4 16H28" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="16" cy="16" r="2" fill="currentColor" />
          </svg>
        );
      case "business":
        // Rising chart & pillars emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M5 25H27" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <rect x="7" y="17" width="4" height="8" rx="1" stroke="currentColor" strokeWidth="1.8" />
            <rect x="14" y="13" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="1.8" />
            <rect x="21" y="8" width="4" height="17" rx="1" stroke="currentColor" strokeWidth="1.8" />
            <path d="M6 12L14 7L20 10L26 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case "health":
        // Heart-pulse emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M16 26C16 26 5 19.5 5 11.8C5 8.5 7.6 6 10.8 6C12.8 6 14.7 7 16 8.7C17.3 7 19.2 6 21.2 6C24.4 6 27 8.5 27 11.8C27 19.5 16 26 16 26Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M9 15H12.5L14.5 11.5L17.5 18.5L19.5 15H23" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case "food":
        // Steaming bowl & chopsticks/utensils emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M6 16H26C26 21.5 21.5 25 16 25C10.5 25 6 21.5 6 16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M11 25L10 27H22L21 25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M11 11C11 9.5 12 8.5 12 7M16 11C16 9.5 17 8.5 17 7M21 11C21 9.5 22 8.5 22 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case "town-and-city":
        // Skyline & transit bridge emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <rect x="5" y="13" width="7" height="14" rx="1" stroke="currentColor" strokeWidth="1.9" />
            <rect x="12" y="6" width="8" height="21" rx="1" stroke="currentColor" strokeWidth="1.9" />
            <rect x="20" y="11" width="7" height="16" rx="1" stroke="currentColor" strokeWidth="1.9" />
            <path d="M15 11H17M15 15H17M15 19H17M7.5 17H9.5M22.5 16H24.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case "relationships":
        // Intertwined speech & heart emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <circle cx="11.5" cy="11" r="3.5" stroke="currentColor" strokeWidth="2" />
            <circle cx="20.5" cy="11" r="3.5" stroke="currentColor" strokeWidth="2" />
            <path d="M5 24C5 20.5 7.9 18 11.5 18C15.1 18 18 20.5 18 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M17.5 18.4C18.4 18.1 19.4 18 20.5 18C24.1 18 27 20.5 27 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case "sports":
        // Trophy cup emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M10 6H22V14C22 17.3 19.3 20 16 20C12.7 20 10 17.3 10 14V6Z" stroke="currentColor" strokeWidth="2" />
            <path d="M10 8H6V11.5C6 13.5 7.8 15 10 15M22 8H26V11.5C26 13.5 24.2 15 22 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M16 20V25M11 25H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case "books-and-films":
        // Open book & film frame emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M4 8.5C4 7.4 4.9 6.5 6 6.5H13.5C14.9 6.5 16 7.6 16 9V25C16 23.9 15.1 23 14 23H6C4.9 23 4 22.1 4 21V8.5Z" stroke="currentColor" strokeWidth="2" />
            <path d="M28 8.5C28 7.4 27.1 6.5 26 6.5H18.5C17.1 6.5 16 7.6 16 9V25C16 23.9 16.9 23 18 23H26C27.1 23 28 22.1 28 21V8.5Z" stroke="currentColor" strokeWidth="2" />
          </svg>
        );
      case "accommodation":
        // Cozy house & roof emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M4 15L16 5L28 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 13V26H25V13" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <rect x="13" y="18" width="6" height="8" rx="1" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        );
      case "clothes-and-fashion":
        // Coat hanger emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M13.5 9C13.5 7.3 14.6 6 16 6C17.4 6 18.5 7.1 18.5 8.5C18.5 10.2 16 11 16 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M16 13L4.5 21C3.8 21.5 4.1 23 5 23H27C27.9 23 28.2 21.5 27.5 21L16 13Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        );
      case "personality":
        // Compass & guiding star emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2" />
            <path d="M20.5 11.5L18 18L11.5 20.5L14 14L20.5 11.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="16" cy="16" r="1.5" fill="currentColor" />
          </svg>
        );
      case "physical-appearance":
        // Portrait frame emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <rect x="6" y="4" width="20" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
            <circle cx="16" cy="13" r="4" stroke="currentColor" strokeWidth="2" />
            <path d="M10.5 23.5C11.5 20.8 13.6 19.5 16 19.5C18.4 19.5 20.5 20.8 21.5 23.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case "music":
        // Music note & soundwave emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M12 22V8L25 6V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="9.5" cy="22.5" r="3" stroke="currentColor" strokeWidth="2" />
            <circle cx="22.5" cy="20.5" r="3" stroke="currentColor" strokeWidth="2" />
          </svg>
        );
      case "weather":
        // Sun & cloud emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <circle cx="11" cy="12" r="4" stroke="currentColor" strokeWidth="1.9" />
            <path d="M11 5V6M11 18V19M4 12H5M6.5 7.5L7.3 8.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M11 23H23.5C25.4 23 27 21.4 27 19.5C27 17.7 25.6 16.2 23.8 16C23.2 13.2 20.8 11 17.8 11C14.6 11 12 13.6 12 16.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case "shopping":
        // Shopping tote bag emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M6 11H26L24.5 26H7.5L6 11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M11.5 11V9C11.5 6.5 13.5 4.5 16 4.5C18.5 4.5 20.5 6.5 20.5 9V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case "advertising":
        // Megaphone emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M5 14H10L23 8V24L10 18H5V14Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M9 18L11.5 25H14.5L12 18" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M26 12.5C27.2 13.6 27.8 14.8 27.8 16C27.8 17.2 27.2 18.4 26 19.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case "history":
        // Classical heritage pillars & pediment emblem
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <path d="M4 11L16 5L28 11H4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M8 11V23M13.3 11V23M18.7 11V23M24 11V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M4 23H28M3 26.5H29" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 32 32" fill="none" className={svgCls} aria-hidden="true">
            <rect x="6" y="6" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2" />
            <path d="M11 13H21M11 18H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`${sizeCls} ${theme.iconBgClass} ${theme.iconTextClass} flex items-center justify-center shrink-0 shadow-xs border border-white/70`}
    >
      {renderSvg()}
    </div>
  );
}
