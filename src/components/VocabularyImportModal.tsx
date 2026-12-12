"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Upload,
  X,
} from "lucide-react";
import {
  buildSampleCsvContent,
  ColumnMapping,
  ParsedVocabResult,
  parseVocabularyFile,
} from "@/lib/vocabImporter";
import { CustomFlashcard, StudyDeck } from "@/types";

interface VocabularyImportModalProps {
  decks: StudyDeck[];
  onClose: () => void;
  onAddDeck: (deck: Omit<StudyDeck, "id" | "createdAt">) => StudyDeck;
  onImportCards: (
    cards: Omit<CustomFlashcard, "id" | "createdAt" | "mastered">[]
  ) => void;
}

export default function VocabularyImportModal({
  decks,
  onClose,
  onAddDeck,
  onImportCards,
}: VocabularyImportModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [parsed, setParsed] = useState<ParsedVocabResult | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [mapping, setMapping] = useState<ColumnMapping>({
    frontCol: 0,
    backCol: 1,
    noteCol: null,
    tagCol: null,
  });

  const [deckMode, setDeckMode] = useState<"new" | "existing">(
    decks.length > 0 ? "new" : "new"
  );
  const [newDeckName, setNewDeckName] = useState("");
  const [existingDeckId, setExistingDeckId] = useState<string>(
    decks[0]?.id ?? ""
  );

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);

    try {
      const result = await parseVocabularyFile(file);
      if (result.rows.length === 0) {
        setError(
          "No vocabulary rows were found in that file. Check that it has at least one row with Front and Back text."
        );
        setParsed(null);
        return;
      }
      setParsed(result);
      setFileName(file.name);
      setMapping(result.suggestedMapping);
      setNewDeckName(result.suggestedDeckName);
    } catch {
      setError(
        "Could not read that file. Please ensure it is a valid .xlsx, .xls, .csv, or .txt file."
      );
      setParsed(null);
    }
  };

  const handleDownloadSampleCsv = () => {
    const csv = buildSampleCsvContent();
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mindful-english-vocab-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const previewCards = useMemo(() => {
    if (!parsed) return [];
    return parsed.rows
      .map((row) => {
        const front = (row[mapping.frontCol] ?? "").trim();
        const back = (row[mapping.backCol] ?? "").trim();
        const exampleOrNote =
          mapping.noteCol !== null ? (row[mapping.noteCol] ?? "").trim() : "";
        const registerOrCategory =
          mapping.tagCol !== null && (row[mapping.tagCol] ?? "").trim()
            ? (row[mapping.tagCol] ?? "").trim()
            : "Imported";
        return {
          front,
          back,
          exampleOrNote: exampleOrNote || undefined,
          registerOrCategory,
        };
      })
      .filter((c) => c.front !== "" && c.back !== "");
  }, [parsed, mapping]);

  const handleConfirmImport = () => {
    if (previewCards.length === 0) return;

    let targetDeckId = existingDeckId;
    if (deckMode === "new" || !targetDeckId) {
      const created = onAddDeck({
        name: newDeckName.trim() || "Imported Vocabulary",
        description: `Imported from ${fileName || "file"} (${previewCards.length} cards).`,
        tag: "Imported",
      });
      targetDeckId = created.id;
    }

    onImportCards(
      previewCards.map((c) => ({
        deckId: targetDeckId,
        front: c.front,
        back: c.back,
        exampleOrNote: c.exampleOrNote,
        registerOrCategory: c.registerOrCategory,
      }))
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Import Vocabulary from File"
    >
      <div className="bg-white rounded-2xl border border-sage-200 shadow-calm w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-sage-100 bg-sage-50/60">
          <div className="flex items-center gap-2.5">
            <FileSpreadsheet className="w-5 h-5 text-sage-600" />
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Import Vocabulary to Flashcards
              </h3>
              <p className="text-xs text-slate-600">
                Supports Excel (.xlsx, .xls), UTF-8 CSV (.csv), and plain text (.txt).
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-white"
            aria-label="Close import modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-5 overflow-y-auto">
          {/* Upload + Sample Template Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-ivory-100 rounded-xl border border-sage-200 p-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-800">
                Choose a vocabulary file (.xlsx, .xls, .csv, .txt)
              </p>
              <p className="text-[11px] text-slate-500">
                TXT supports <code className="bg-white px-1 rounded">term - meaning</code> or{" "}
                <code className="bg-white px-1 rounded">term | meaning | example</code> per line.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadSampleCsv}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50"
              >
                <Download className="w-3.5 h-3.5 text-sage-600" />
                Download Sample CSV Template
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sage-600 text-white text-xs font-semibold hover:bg-sage-700"
              >
                <Upload className="w-3.5 h-3.5" />
                {fileName ? "Choose Another File" : "Select File"}
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls,.csv,.txt"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {parsed && (
            <>
              {/* Target Study Library Selection */}
              <div className="rounded-xl border border-sage-200 p-4 space-y-3">
                <p className="text-xs font-bold text-slate-800">
                  1. Destination Study Library
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`cursor-pointer rounded-xl border p-3 space-y-2 ${
                      deckMode === "new"
                        ? "bg-sage-50 border-sage-400"
                        : "bg-white border-sage-200"
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                      <input
                        type="radio"
                        name="deckMode"
                        checked={deckMode === "new"}
                        onChange={() => setDeckMode("new")}
                      />
                      Create new library from file
                    </div>
                    <input
                      type="text"
                      value={newDeckName}
                      onChange={(e) => {
                        setDeckMode("new");
                        setNewDeckName(e.target.value);
                      }}
                      placeholder="Library name..."
                      className="w-full rounded-lg border border-sage-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
                    />
                  </label>

                  <label
                    className={`cursor-pointer rounded-xl border p-3 space-y-2 ${
                      deckMode === "existing"
                        ? "bg-sage-50 border-sage-400"
                        : "bg-white border-sage-200"
                    } ${decks.length === 0 ? "opacity-50" : ""}`}
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                      <input
                        type="radio"
                        name="deckMode"
                        disabled={decks.length === 0}
                        checked={deckMode === "existing"}
                        onChange={() => setDeckMode("existing")}
                      />
                      Add to existing library
                    </div>
                    <select
                      disabled={decks.length === 0}
                      value={existingDeckId}
                      onChange={(e) => {
                        setDeckMode("existing");
                        setExistingDeckId(e.target.value);
                      }}
                      className="w-full rounded-lg border border-sage-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
                    >
                      {decks.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              {/* Column Mapping */}
              <div className="rounded-xl border border-sage-200 p-4 space-y-3">
                <p className="text-xs font-bold text-slate-800">
                  2. Column Mapping ({fileName} • {parsed.detectedFormat.toUpperCase()})
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Front / Term *
                    </label>
                    <select
                      value={mapping.frontCol}
                      onChange={(e) =>
                        setMapping((m) => ({
                          ...m,
                          frontCol: Number(e.target.value),
                        }))
                      }
                      className="w-full rounded-lg border border-sage-200 bg-ivory-100 px-2.5 py-1.5 text-xs text-slate-800"
                    >
                      {parsed.columns.map((col, idx) => (
                        <option key={idx} value={idx}>
                          {col}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Back / Meaning *
                    </label>
                    <select
                      value={mapping.backCol}
                      onChange={(e) =>
                        setMapping((m) => ({
                          ...m,
                          backCol: Number(e.target.value),
                        }))
                      }
                      className="w-full rounded-lg border border-sage-200 bg-ivory-100 px-2.5 py-1.5 text-xs text-slate-800"
                    >
                      {parsed.columns.map((col, idx) => (
                        <option key={idx} value={idx}>
                          {col}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Example / Note
                    </label>
                    <select
                      value={mapping.noteCol ?? ""}
                      onChange={(e) =>
                        setMapping((m) => ({
                          ...m,
                          noteCol:
                            e.target.value === ""
                              ? null
                              : Number(e.target.value),
                        }))
                      }
                      className="w-full rounded-lg border border-sage-200 bg-ivory-100 px-2.5 py-1.5 text-xs text-slate-800"
                    >
                      <option value="">(None)</option>
                      {parsed.columns.map((col, idx) => (
                        <option key={idx} value={idx}>
                          {col}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Category / Tag
                    </label>
                    <select
                      value={mapping.tagCol ?? ""}
                      onChange={(e) =>
                        setMapping((m) => ({
                          ...m,
                          tagCol:
                            e.target.value === ""
                              ? null
                              : Number(e.target.value),
                        }))
                      }
                      className="w-full rounded-lg border border-sage-200 bg-ivory-100 px-2.5 py-1.5 text-xs text-slate-800"
                    >
                      <option value="">(Default: Imported)</option>
                      {parsed.columns.map((col, idx) => (
                        <option key={idx} value={idx}>
                          {col}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Live Preview Table */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-sage-600" />
                    3. Live Preview ({previewCards.length} valid cards)
                  </p>
                </div>

                <div className="border border-sage-200 rounded-xl overflow-x-auto max-h-56 overflow-y-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-sage-50 text-slate-700 border-b border-sage-200 sticky top-0">
                      <tr>
                        <th className="px-3 py-2 font-semibold">#</th>
                        <th className="px-3 py-2 font-semibold">Front</th>
                        <th className="px-3 py-2 font-semibold">Back (UTF-8)</th>
                        <th className="px-3 py-2 font-semibold">Note</th>
                        <th className="px-3 py-2 font-semibold">Tag</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sage-100">
                      {previewCards.map((c, idx) => (
                        <tr key={idx} className="hover:bg-ivory-100/70">
                          <td className="px-3 py-2 text-slate-400">{idx + 1}</td>
                          <td className="px-3 py-2 font-medium text-slate-900">
                            {c.front}
                          </td>
                          <td className="px-3 py-2 text-slate-700">{c.back}</td>
                          <td className="px-3 py-2 text-slate-500">
                            {c.exampleOrNote ?? "—"}
                          </td>
                          <td className="px-3 py-2">
                            <span className="px-2 py-0.5 rounded-full bg-sage-100 text-sage-800 text-[10px] font-semibold">
                              {c.registerOrCategory}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-2 px-5 py-3.5 border-t border-sage-100 bg-ivory-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={previewCards.length === 0}
            onClick={handleConfirmImport}
            className="px-4 py-2 rounded-xl bg-sage-600 text-white text-xs font-semibold hover:bg-sage-700 disabled:opacity-40"
          >
            Import {previewCards.length > 0 ? `${previewCards.length} ` : ""}
            Flashcards
          </button>
        </div>
      </div>
    </div>
  );
}
