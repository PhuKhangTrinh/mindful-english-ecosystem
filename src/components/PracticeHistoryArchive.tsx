"use client";

import React, { useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  Flame,
  GraduationCap,
  History,
  MessageSquareHeart,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { HistoryEntryType, StudyHistoryEntry } from "@/types";

interface PracticeHistoryArchiveProps {
  history: StudyHistoryEntry[];
  currentStreak: number;
  onDeleteEntry: (id: string) => void;
  onClearAll: () => void;
  onRepractice: (entry: StudyHistoryEntry) => void;
}

const ITEMS_PER_PAGE = 6;

const TYPE_BADGE: Record<
  HistoryEntryType,
  { label: string; className: string }
> = {
  "ielts-speaking": {
    label: "IELTS Speaking",
    className: "bg-sage-100 text-sage-800 border-sage-200",
  },
  "mindful-talk": {
    label: "MindfulTalk AI",
    className: "bg-ivory-200 text-slate-800 border-sage-300",
  },
  "flashcards-vocab": {
    label: "Flashcards & Vocab",
    className: "bg-amber-50 text-amber-800 border-amber-200",
  },
};

export default function PracticeHistoryArchive({
  history,
  currentStreak,
  onDeleteEntry,
  onClearAll,
  onRepractice,
}: PracticeHistoryArchiveProps) {
  const [typeFilter, setTypeFilter] = useState<"all" | HistoryEntryType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEntry, setSelectedEntry] = useState<StudyHistoryEntry | null>(
    null
  );
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const stats = useMemo(() => {
    const totalSessions = history.length;
    const ieltsWithBand = history.filter(
      (h) => h.type === "ielts-speaking" && h.ieltsEvaluation?.overallBand
    );
    const avgBand =
      ieltsWithBand.length > 0
        ? (
            ieltsWithBand.reduce(
              (sum, h) => sum + (h.ieltsEvaluation?.overallBand ?? 0),
              0
            ) / ieltsWithBand.length
          ).toFixed(1)
        : "—";
    const totalCardsReviewed = history.reduce(
      (sum, h) => sum + (h.cardsReviewed ?? (h.savedItemTerm ? 1 : 0)),
      0
    );
    return { totalSessions, avgBand, totalCardsReviewed };
  }, [history]);

  const filteredHistory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return history.filter((entry) => {
      const typeOk = typeFilter === "all" || entry.type === typeFilter;
      const searchOk =
        !q ||
        entry.title.toLowerCase().includes(q) ||
        entry.topic.toLowerCase().includes(q) ||
        (entry.deckName ?? "").toLowerCase().includes(q) ||
        (entry.savedItemTerm ?? "").toLowerCase().includes(q);
      return typeOk && searchOk;
    });
  }, [history, typeFilter, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredHistory.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedEntries = filteredHistory.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(history, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mindful-study-history-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const header = [
      "Date",
      "Type",
      "Title",
      "Topic",
      "Part / Scenario",
      "Band / Score",
      "Details",
    ].join(",");
    const rows = history.map((h) => {
      const score = h.ieltsEvaluation
        ? `Band ${h.ieltsEvaluation.overallBand.toFixed(1)}`
        : h.mindfulTranscript?.[0]?.toneScore
          ? `Warmth ${h.mindfulTranscript[0].toneScore}/100`
          : h.cardsReviewed
            ? `${h.cardsReviewed} cards`
            : "";
      const detail =
        h.ieltsEvaluation?.sampleRewrite ??
        h.savedItemTerm ??
        h.deckName ??
        "";
      return [
        escape(new Date(h.timestamp).toLocaleString()),
        escape(TYPE_BADGE[h.type].label),
        escape(h.title),
        escape(h.topic),
        escape(h.examPart ?? h.scenarioId ?? h.deckName ?? ""),
        escape(score),
        escape(detail),
      ].join(",");
    });
    const csv = `\uFEFF${[header, ...rows].join("\r\n")}`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mindful-study-history-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="bg-white rounded-2xl border border-sage-200 shadow-calm p-5 sm:p-6 space-y-5">
      {/* Header + Export / Clear */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sage-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sage-100 text-sage-700 flex items-center justify-center shrink-0">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Practice &amp; Study History Archive
            </h3>
            <p className="text-xs text-slate-500">
              Review past IELTS evaluations, MindfulTalk transcripts, and flashcard sessions.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportJson}
            disabled={history.length === 0}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50 disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5" />
            JSON
          </button>
          <button
            onClick={handleExportCsv}
            disabled={history.length === 0}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-ivory-100 border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50 disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5" />
            CSV
          </button>
          {history.length > 0 &&
            (confirmClearAll ? (
              <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                <span className="text-[11px] font-semibold text-amber-900">
                  Clear all?
                </span>
                <button
                  onClick={() => {
                    onClearAll();
                    setConfirmClearAll(false);
                    setSelectedEntry(null);
                  }}
                  className="text-[11px] font-bold text-amber-800 underline"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setConfirmClearAll(false)}
                  className="text-[11px] text-slate-600"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmClearAll(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-xs font-medium text-amber-800 hover:bg-amber-100"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear All
              </button>
            ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl bg-ivory-100 border border-sage-200 p-3.5">
          <p className="text-[11px] font-medium text-slate-500">
            Total Sessions
          </p>
          <p className="text-xl font-bold text-slate-900 mt-0.5">
            {stats.totalSessions}
          </p>
        </div>
        <div className="rounded-xl bg-sage-50 border border-sage-200 p-3.5">
          <p className="text-[11px] font-medium text-sage-700">
            Avg IELTS Band
          </p>
          <p className="text-xl font-bold text-sage-800 mt-0.5">
            {stats.avgBand}
          </p>
        </div>
        <div className="rounded-xl bg-ivory-100 border border-sage-200 p-3.5">
          <p className="text-[11px] font-medium text-slate-500">
            Cards / Items Studied
          </p>
          <p className="text-xl font-bold text-slate-900 mt-0.5">
            {stats.totalCardsReviewed}
          </p>
        </div>
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5">
          <p className="text-[11px] font-medium text-amber-800 flex items-center gap-1">
            <Flame className="w-3.5 h-3.5" />
            Current Streak
          </p>
          <p className="text-xl font-bold text-amber-800 mt-0.5">
            {currentStreak} {currentStreak === 1 ? "day" : "days"}
          </p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "all", label: "All" },
              { id: "ielts-speaking", label: "IELTS Speaking" },
              { id: "mindful-talk", label: "MindfulTalk AI" },
              { id: "flashcards-vocab", label: "Flashcards & Vocab" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setTypeFilter(tab.id);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                typeFilter === tab.id
                  ? "bg-slate-800 text-white border-slate-800"
                  : "bg-ivory-100 text-slate-700 border-sage-200 hover:bg-sage-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[200px] flex-1 max-w-xs">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search history..."
            className="w-full rounded-xl border border-sage-200 bg-ivory-100 pl-8 pr-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-400"
          />
        </div>
      </div>

      {/* Entries List */}
      {paginatedEntries.length === 0 ? (
        <div className="rounded-xl border border-sage-200 bg-ivory-100/60 p-8 text-center space-y-1.5">
          <p className="text-sm font-semibold text-slate-800">
            No study history logged yet.
          </p>
          <p className="text-xs text-slate-500">
            Complete an IELTS evaluation, practice in MindfulTalk AI, or review flashcards to see your archive here.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {paginatedEntries.map((entry) => {
            const badge = TYPE_BADGE[entry.type];
            return (
              <div
                key={entry.id}
                onClick={() => setSelectedEntry(entry)}
                className="cursor-pointer rounded-xl border border-sage-200 bg-ivory-100/60 hover:bg-sage-50/60 p-3.5 transition flex flex-wrap items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(entry.timestamp).toLocaleString()}
                    </span>
                    {entry.ieltsEvaluation && (
                      <span className="text-[11px] font-bold text-sage-800 bg-white px-2 py-0.5 rounded-md border border-sage-200">
                        Band {entry.ieltsEvaluation.overallBand.toFixed(1)}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-slate-900 truncate">
                    {entry.title}
                  </p>
                  <p className="text-xs text-slate-600 truncate">
                    {entry.topic}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRepractice(entry);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-sage-200 text-xs font-medium text-sage-700 hover:bg-sage-50"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Re-practice
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteEntry(entry.id);
                      if (selectedEntry?.id === entry.id) {
                        setSelectedEntry(null);
                      }
                    }}
                    className="p-1.5 rounded-lg bg-white border border-amber-200 text-amber-700 hover:bg-amber-50"
                    title="Delete entry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {filteredHistory.length > ITEMS_PER_PAGE && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-sage-100 text-xs">
          <span className="text-slate-500">
            Page {safePage} of {totalPages} ({filteredHistory.length} entries)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-sage-200 text-slate-700 disabled:opacity-40"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev
            </button>
            <button
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-sage-200 text-slate-700 disabled:opacity-40"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Detail Modal Drawer */}
      {selectedEntry && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Session Detail"
        >
          <div className="bg-white rounded-2xl border border-sage-200 shadow-calm w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-sage-100 bg-sage-50/70">
              <div className="flex items-center gap-2">
                {selectedEntry.type === "ielts-speaking" ? (
                  <GraduationCap className="w-5 h-5 text-sage-600" />
                ) : selectedEntry.type === "mindful-talk" ? (
                  <MessageSquareHeart className="w-5 h-5 text-sage-600" />
                ) : (
                  <BookOpen className="w-5 h-5 text-amber-600" />
                )}
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {selectedEntry.title}
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {new Date(selectedEntry.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedEntry(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-white"
                aria-label="Close detail"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto text-xs sm:text-sm">
              <p className="text-slate-700">
                <strong>Topic / Focus:</strong> {selectedEntry.topic}
                {selectedEntry.examPart ? ` • ${selectedEntry.examPart}` : ""}
              </p>

              {/* IELTS Transcript & Evaluation */}
              {selectedEntry.ieltsTranscript &&
                selectedEntry.ieltsTranscript.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase text-slate-600">
                      Session Transcript
                    </p>
                    <div className="space-y-2 bg-ivory-100 rounded-xl p-3 border border-sage-200">
                      {selectedEntry.ieltsTranscript.map((m, idx) => (
                        <p key={idx} className="text-xs text-slate-800">
                          <strong
                            className={
                              m.role === "examiner"
                                ? "text-sage-700"
                                : "text-amber-800"
                            }
                          >
                            {m.role === "examiner" ? "Examiner:" : "You:"}
                          </strong>{" "}
                          {m.text}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

              {selectedEntry.ieltsEvaluation && (
                <div className="space-y-3 bg-sage-50/70 rounded-xl p-4 border border-sage-200">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-sage-700" />
                    <span className="text-sm font-bold text-slate-900">
                      Overall Band:{" "}
                      {selectedEntry.ieltsEvaluation.overallBand.toFixed(1)}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedEntry.ieltsEvaluation.criteria.map((c) => (
                      <div
                        key={c.criterion}
                        className="bg-white rounded-lg p-2.5 border border-sage-200 text-xs"
                      >
                        <div className="flex justify-between font-bold text-slate-800">
                          <span>{c.criterion}</span>
                          <span className="text-sage-700">
                            {c.band.toFixed(1)}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1">
                          {c.feedback}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-white rounded-lg p-3 border border-sage-200 text-xs">
                    <p className="font-bold text-slate-800 mb-1">
                      Band 8.0+ Upgraded Model Response
                    </p>
                    <p className="italic text-slate-700">
                      “{selectedEntry.ieltsEvaluation.sampleRewrite}”
                    </p>
                  </div>
                </div>
              )}

              {/* MindfulTalk AI Transcript */}
              {selectedEntry.mindfulTranscript &&
                selectedEntry.mindfulTranscript.length > 0 && (
                  <div className="space-y-2 bg-ivory-100 rounded-xl p-3 border border-sage-200">
                    {selectedEntry.mindfulTranscript.map((m, idx) => (
                      <p key={idx} className="text-xs text-slate-800">
                        <strong className="text-sage-700">
                          {m.role === "user" ? "You:" : "Partner:"}
                        </strong>{" "}
                        {m.text}{" "}
                        {m.toneLabel && (
                          <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded ml-1">
                            {m.toneLabel} ({m.toneScore}/100)
                          </span>
                        )}
                      </p>
                    ))}
                  </div>
                )}

              {/* Flashcard / Vocab Log */}
              {selectedEntry.type === "flashcards-vocab" && (
                <div className="bg-amber-50/70 rounded-xl p-3.5 border border-amber-200 text-xs text-slate-800 space-y-1">
                  {selectedEntry.deckName && (
                    <p>
                      <strong>Library / Deck:</strong> {selectedEntry.deckName}
                    </p>
                  )}
                  {selectedEntry.savedItemTerm && (
                    <p>
                      <strong>Saved Item:</strong> “{selectedEntry.savedItemTerm}”
                    </p>
                  )}
                  {typeof selectedEntry.cardsReviewed === "number" && (
                    <p>
                      <strong>Cards Reviewed:</strong>{" "}
                      {selectedEntry.cardsReviewed} •{" "}
                      <strong>Mastered:</strong>{" "}
                      {selectedEntry.masteredCount ?? 0}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 px-5 py-3.5 border-t border-sage-100 bg-ivory-100">
              <button
                onClick={() => setSelectedEntry(null)}
                className="px-3.5 py-2 rounded-xl bg-white border border-sage-200 text-xs font-medium text-slate-700"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onRepractice(selectedEntry);
                  setSelectedEntry(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sage-600 text-white text-xs font-semibold hover:bg-sage-700"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Re-practice This Topic
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
