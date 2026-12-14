"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  BookPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Edit3,
  FolderOpen,
  Layers,
  Plus,
  RotateCw,
  Search,
  Trash2,
  Upload,
  Volume2,
} from "lucide-react";
import VocabularyImportModal from "@/components/VocabularyImportModal";
import { ACCENT_PRESETS } from "@/data/content";
import { speakText } from "@/lib/speech";
import {
  AccentPresetId,
  CustomFlashcard,
  FlashcardDraftPrefill,
  StudyDeck,
} from "@/types";

interface PersonalStudyLibrariesProps {
  decks: StudyDeck[];
  cards: CustomFlashcard[];
  draftPrefill?: FlashcardDraftPrefill | null;
  onClearDraftPrefill?: () => void;
  collectedBatchItems?: FlashcardDraftPrefill[];
  onConsumeCollectedBatch?: () => void;
  accentId?: AccentPresetId;
  speechRate?: 0.85 | 1.0;
  onAddDeck: (deck: Omit<StudyDeck, "id" | "createdAt">) => StudyDeck;
  onRenameDeck: (deckId: string, name: string) => void;
  onDeleteDeck: (deckId: string) => void;
  onAddCard: (
    card: Omit<CustomFlashcard, "id" | "createdAt" | "mastered">
  ) => void;
  onImportCards: (
    cards: Omit<CustomFlashcard, "id" | "createdAt" | "mastered">[]
  ) => void;
  onUpdateCard: (
    cardId: string,
    updates: Partial<Omit<CustomFlashcard, "id" | "createdAt">>
  ) => void;
  onDeleteCard: (cardId: string) => void;
  onToggleMastered: (cardId: string) => void;
}

const REGISTER_OPTIONS = [
  "Casual",
  "Neutral-Polite",
  "Formal-Diplomatic",
  "IELTS / Academic",
  "Everyday Vocabulary",
];

interface BatchDraftCard {
  tempId: string;
  front: string;
  ipa?: string;
  back: string;
  wordFormation?: string;
  exampleOrNote?: string;
  registerOrCategory: string;
}

export default function PersonalStudyLibraries({
  decks,
  cards,
  draftPrefill = null,
  onClearDraftPrefill,
  collectedBatchItems = [],
  onConsumeCollectedBatch,
  accentId = "us-warm",
  speechRate = 1.0,
  onAddDeck,
  onRenameDeck,
  onDeleteDeck,
  onAddCard,
  onImportCards,
  onUpdateCard,
  onDeleteCard,
  onToggleMastered,
}: PersonalStudyLibrariesProps) {
  const [selectedDeckId, setSelectedDeckId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "needs-review" | "mastered"
  >("all");

  // Study flip-card state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Deck form state
  const [showNewDeckForm, setShowNewDeckForm] = useState(false);
  const [newDeckName, setNewDeckName] = useState("");
  const [newDeckDesc, setNewDeckDesc] = useState("");
  const [newDeckTag, setNewDeckTag] = useState("Personal");
  const [renamingDeckId, setRenamingDeckId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");

  // Card form state
  const [showImportModal, setShowImportModal] = useState(false);
  const [showCardForm, setShowCardForm] = useState(false);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [cardDeckId, setCardDeckId] = useState<string>(
    decks[0]?.id ?? "deck-starter-1"
  );
  const [cardFront, setCardFront] = useState("");
  const [cardIpa, setCardIpa] = useState("");
  const [cardBack, setCardBack] = useState("");
  const [cardWordFormation, setCardWordFormation] = useState("");
  const [cardNote, setCardNote] = useState("");
  const [cardRegister, setCardRegister] = useState("Neutral-Polite");
  const vocabInputRef = useRef<HTMLInputElement>(null);

  // Sequential Batch Queue state
  const [batchQueue, setBatchQueue] = useState<BatchDraftCard[]>([]);
  const [batchDeckMode, setBatchDeckMode] = useState<"existing" | "new">(
    decks.length > 0 ? "existing" : "new"
  );
  const [batchNewDeckName, setBatchNewDeckName] = useState("");
  const [batchConfirmation, setBatchConfirmation] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (collectedBatchItems.length > 0) {
      setBatchQueue((prev) => {
        const existingFronts = new Set(prev.map((p) => p.front.toLowerCase()));
        const additions: BatchDraftCard[] = collectedBatchItems
          .filter((item) => !existingFronts.has(item.front.toLowerCase()))
          .map((item, idx) => ({
            tempId: `collected-${Date.now()}-${idx}`,
            front: item.front,
            ipa: item.ipa,
            back: item.back,
            wordFormation: item.wordFormation,
            exampleOrNote: item.exampleOrNote,
            registerOrCategory: item.registerOrCategory ?? "Everyday Vocabulary",
          }));
        return [...prev, ...additions];
      });
      setEditingCardId(null);
      setShowCardForm(true);
      onConsumeCollectedBatch?.();
    }
  }, [collectedBatchItems, onConsumeCollectedBatch]);

  useEffect(() => {
    if (draftPrefill) {
      setEditingCardId(null);
      setCardFront(draftPrefill.front ?? "");
      setCardIpa(draftPrefill.ipa ?? "");
      setCardBack(draftPrefill.back ?? "");
      setCardWordFormation(draftPrefill.wordFormation ?? "");
      setCardNote(draftPrefill.exampleOrNote ?? "");
      if (draftPrefill.registerOrCategory) {
        setCardRegister(draftPrefill.registerOrCategory);
      }
      setShowCardForm(true);
      onClearDraftPrefill?.();
      setTimeout(() => vocabInputRef.current?.focus(), 50);
    }
  }, [draftPrefill, onClearDraftPrefill]);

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

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cards.filter((c) => {
      const deckOk = selectedDeckId === "all" || c.deckId === selectedDeckId;
      const statusOk =
        statusFilter === "all" ||
        (statusFilter === "mastered" ? c.mastered : !c.mastered);
      const searchOk =
        !q ||
        c.front.toLowerCase().includes(q) ||
        (c.ipa ?? "").toLowerCase().includes(q) ||
        c.back.toLowerCase().includes(q) ||
        (c.wordFormation ?? "").toLowerCase().includes(q) ||
        (c.exampleOrNote ?? "").toLowerCase().includes(q) ||
        c.registerOrCategory.toLowerCase().includes(q);
      return deckOk && statusOk && searchOk;
    });
  }, [cards, selectedDeckId, statusFilter, searchQuery]);

  const safeIndex =
    filteredCards.length > 0 ? cardIndex % filteredCards.length : 0;
  const activeCard = filteredCards[safeIndex];
  const selectedDeck = decks.find((d) => d.id === selectedDeckId) ?? null;

  const handleCreateDeck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeckName.trim()) return;
    const created = onAddDeck({
      name: newDeckName.trim(),
      description: newDeckDesc.trim() || "Custom personal study deck.",
      tag: newDeckTag.trim() || "Personal",
    });
    setSelectedDeckId(created.id);
    setCardDeckId(created.id);
    setNewDeckName("");
    setNewDeckDesc("");
    setNewDeckTag("Personal");
    setShowNewDeckForm(false);
    setCardIndex(0);
    setIsFlipped(false);
  };

  const handleOpenNewCardForm = () => {
    setEditingCardId(null);
    setCardDeckId(
      selectedDeckId !== "all"
        ? selectedDeckId
        : (decks[0]?.id ?? "deck-starter-1")
    );
    setCardFront("");
    setCardIpa("");
    setCardBack("");
    setCardWordFormation("");
    setCardNote("");
    setCardRegister("Neutral-Polite");
    setShowCardForm(true);
  };

  const handleOpenEditCard = (card: CustomFlashcard) => {
    setEditingCardId(card.id);
    setCardDeckId(card.deckId);
    setCardFront(card.front);
    setCardIpa(card.ipa ?? "");
    setCardBack(card.back);
    setCardWordFormation(card.wordFormation ?? "");
    setCardNote(card.exampleOrNote ?? "");
    setCardRegister(card.registerOrCategory);
    setShowCardForm(true);
  };

  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardFront.trim() || !cardBack.trim()) return;
    const targetDeckId = cardDeckId || decks[0]?.id || "deck-starter-1";

    if (editingCardId) {
      onUpdateCard(editingCardId, {
        deckId: targetDeckId,
        front: cardFront.trim(),
        ipa: cardIpa.trim() || undefined,
        back: cardBack.trim(),
        wordFormation: cardWordFormation.trim() || undefined,
        exampleOrNote: cardNote.trim() || undefined,
        registerOrCategory: cardRegister,
      });
    } else {
      onAddCard({
        deckId: targetDeckId,
        front: cardFront.trim(),
        ipa: cardIpa.trim() || undefined,
        back: cardBack.trim(),
        wordFormation: cardWordFormation.trim() || undefined,
        exampleOrNote: cardNote.trim() || undefined,
        registerOrCategory: cardRegister,
      });
    }

    setShowCardForm(false);
    setEditingCardId(null);
    setCardFront("");
    setCardIpa("");
    setCardBack("");
    setCardWordFormation("");
    setCardNote("");
  };

  const handleAddToBatch = () => {
    if (!cardFront.trim() || !cardBack.trim()) return;
    const draft: BatchDraftCard = {
      tempId: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      front: cardFront.trim(),
      ipa: cardIpa.trim() || undefined,
      back: cardBack.trim(),
      wordFormation: cardWordFormation.trim() || undefined,
      exampleOrNote: cardNote.trim() || undefined,
      registerOrCategory: cardRegister,
    };
    setBatchQueue((prev) => [...prev, draft]);
    setBatchConfirmation(null);
    setCardFront("");
    setCardIpa("");
    setCardBack("");
    setCardWordFormation("");
    setCardNote("");
    setTimeout(() => vocabInputRef.current?.focus(), 0);
  };

  const handleMoveDraft = (index: number, delta: -1 | 1) => {
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= batchQueue.length) return;
    setBatchQueue((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(nextIdx, 0, item);
      return copy;
    });
  };

  const handleEditDraft = (draft: BatchDraftCard) => {
    setCardFront(draft.front);
    setCardIpa(draft.ipa ?? "");
    setCardBack(draft.back);
    setCardWordFormation(draft.wordFormation ?? "");
    setCardNote(draft.exampleOrNote ?? "");
    setCardRegister(draft.registerOrCategory);
    setBatchQueue((prev) => prev.filter((d) => d.tempId !== draft.tempId));
    setTimeout(() => vocabInputRef.current?.focus(), 0);
  };

  const handleRemoveDraft = (tempId: string) => {
    setBatchQueue((prev) => prev.filter((d) => d.tempId !== tempId));
  };

  const hasCurrentValidDraft = Boolean(cardFront.trim() && cardBack.trim());
  const totalBatchSaveCount = batchQueue.length + (hasCurrentValidDraft ? 1 : 0);

  const handleBatchSaveAll = () => {
    const cardsToSave: BatchDraftCard[] = [...batchQueue];
    if (hasCurrentValidDraft) {
      cardsToSave.push({
        tempId: `draft-current-${Date.now()}`,
        front: cardFront.trim(),
        ipa: cardIpa.trim() || undefined,
        back: cardBack.trim(),
        wordFormation: cardWordFormation.trim() || undefined,
        exampleOrNote: cardNote.trim() || undefined,
        registerOrCategory: cardRegister,
      });
    }
    if (cardsToSave.length === 0) return;

    let targetDeckId = cardDeckId || decks[0]?.id || "";
    let targetDeckName =
      decks.find((d) => d.id === targetDeckId)?.name ?? "Study Library";

    if (batchDeckMode === "new" || !targetDeckId) {
      const created = onAddDeck({
        name: batchNewDeckName.trim() || "New Study Library",
        description: `Created with ${cardsToSave.length} batch flashcards.`,
        tag: "Personal",
      });
      targetDeckId = created.id;
      targetDeckName = created.name;
      setCardDeckId(created.id);
      setBatchDeckMode("existing");
      setBatchNewDeckName("");
    }

    onImportCards(
      cardsToSave.map((c) => ({
        deckId: targetDeckId,
        front: c.front,
        ipa: c.ipa,
        back: c.back,
        wordFormation: c.wordFormation,
        exampleOrNote: c.exampleOrNote,
        registerOrCategory: c.registerOrCategory,
      }))
    );

    setSelectedDeckId(targetDeckId);
    setCardIndex(0);
    setIsFlipped(false);
    setBatchQueue([]);
    setCardFront("");
    setCardIpa("");
    setCardBack("");
    setCardWordFormation("");
    setCardNote("");
    setBatchConfirmation(
      `Saved ${cardsToSave.length} ${
        cardsToSave.length === 1 ? "flashcard" : "flashcards"
      } into "${targetDeckName}"!`
    );
  };

  const handleSaveRenameDeck = (deckId: string) => {
    if (renameValue.trim()) {
      onRenameDeck(deckId, renameValue.trim());
    }
    setRenamingDeckId(null);
    setRenameValue("");
  };

  const handleDeleteSelectedDeck = (deckId: string) => {
    onDeleteDeck(deckId);
    if (selectedDeckId === deckId) {
      setSelectedDeckId("all");
      setCardIndex(0);
    }
  };

  const deckNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    decks.forEach((d) => {
      map[d.id] = d.name;
    });
    return map;
  }, [decks]);

  return (
    <div className="space-y-6">
      {/* Library / Deck Selector Bar */}
      <div className="bg-white rounded-2xl border border-sage-200 shadow-soft p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-sage-600" />
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Personal Study Libraries ({decks.length})
              </h3>
              <p className="text-xs text-slate-500">
                Organize your own English phrases, IELTS vocabulary, and notes in localStorage.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowImportModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-800 hover:bg-amber-100 transition"
            >
              <Upload className="w-3.5 h-3.5" />
              Import from File
            </button>
            <button
              onClick={() => setShowNewDeckForm((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-ivory-100 border border-sage-200 text-xs font-semibold text-slate-700 hover:bg-sage-50 transition"
            >
              <BookPlus className="w-3.5 h-3.5 text-sage-600" />
              New Library
            </button>
            <button
              onClick={handleOpenNewCardForm}
              disabled={decks.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sage-600 text-white text-xs font-semibold hover:bg-sage-700 disabled:opacity-50 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Flashcard
            </button>
          </div>
        </div>

        {/* New Deck Inline Form */}
        {showNewDeckForm && (
          <form
            onSubmit={handleCreateDeck}
            className="bg-sage-50/70 border border-sage-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
          >
            <div className="sm:col-span-4">
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Library Name *
              </label>
              <input
                type="text"
                required
                value={newDeckName}
                onChange={(e) => setNewDeckName(e.target.value)}
                placeholder="e.g., IELTS Part 2 Idioms"
                className="w-full rounded-lg border border-sage-200 bg-white px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-400"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Description
              </label>
              <input
                type="text"
                value={newDeckDesc}
                onChange={(e) => setNewDeckDesc(e.target.value)}
                placeholder="Short goal for this deck..."
                className="w-full rounded-lg border border-sage-200 bg-white px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-400"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Tag
              </label>
              <input
                type="text"
                value={newDeckTag}
                onChange={(e) => setNewDeckTag(e.target.value)}
                placeholder="IELTS"
                className="w-full rounded-lg border border-sage-200 bg-white px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-400"
              />
            </div>
            <div className="sm:col-span-2 flex gap-1.5">
              <button
                type="submit"
                className="flex-1 px-3 py-2 rounded-lg bg-sage-600 text-white text-xs font-semibold hover:bg-sage-700"
              >
                Create
              </button>
              <button
                type="button"
                onClick={() => setShowNewDeckForm(false)}
                className="px-2.5 py-2 rounded-lg bg-white border border-sage-200 text-xs text-slate-600"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Deck Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setSelectedDeckId("all");
              setCardIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
              selectedDeckId === "all"
                ? "bg-slate-800 text-white border-slate-800"
                : "bg-ivory-100 text-slate-700 border-sage-200 hover:bg-sage-50"
            }`}
          >
            All Custom Cards ({cards.length})
          </button>

          {decks.map((deck) => {
            const count = cards.filter((c) => c.deckId === deck.id).length;
            const isActive = selectedDeckId === deck.id;
            return (
              <button
                key={deck.id}
                onClick={() => {
                  setSelectedDeckId(deck.id);
                  setCardIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition inline-flex items-center gap-1.5 ${
                  isActive
                    ? "bg-sage-600 text-white border-sage-600 shadow-soft"
                    : "bg-white text-slate-700 border-sage-200 hover:bg-sage-50"
                }`}
              >
                <span>{deck.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-sage-700 text-white"
                      : "bg-sage-100 text-sage-700"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Deck Actions (Rename / Delete) */}
        {selectedDeck && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-sage-100 text-xs">
            {renamingDeckId === selectedDeck.id ? (
              <div className="flex items-center gap-2 flex-1 max-w-md">
                <input
                  type="text"
                  value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  className="flex-1 rounded-lg border border-sage-300 px-2.5 py-1.5 text-xs text-slate-800"
                  placeholder="New library name..."
                />
                <button
                  onClick={() => handleSaveRenameDeck(selectedDeck.id)}
                  className="px-3 py-1.5 rounded-lg bg-sage-600 text-white font-semibold"
                >
                  Save
                </button>
                <button
                  onClick={() => setRenamingDeckId(null)}
                  className="px-2.5 py-1.5 rounded-lg bg-ivory-100 text-slate-600 border border-sage-200"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <p className="text-slate-600">
                <strong className="text-slate-800">{selectedDeck.name}</strong>{" "}
                <span className="text-slate-400">•</span>{" "}
                {selectedDeck.description}{" "}
                <span className="ml-1.5 px-2 py-0.5 rounded-full bg-sage-50 border border-sage-200 text-[10px] font-semibold text-sage-700">
                  {selectedDeck.tag}
                </span>
              </p>
            )}

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  setRenamingDeckId(selectedDeck.id);
                  setRenameValue(selectedDeck.name);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-ivory-100 border border-sage-200 text-slate-700 hover:bg-sage-50"
              >
                <Edit3 className="w-3 h-3" />
                Rename
              </button>
              <button
                onClick={() => handleDeleteSelectedDeck(selectedDeck.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100"
              >
                <Trash2 className="w-3 h-3" />
                Delete Library
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Flashcard Form + Sequential Batch Queue */}
      {showCardForm && (
        <form
          onSubmit={handleSaveCard}
          className="bg-white rounded-2xl border border-sage-300 shadow-calm p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sage-100 pb-2.5">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-slate-900">
                {editingCardId
                  ? "Edit Custom Flashcard"
                  : "Create Custom Flashcards (Batch Mode)"}
              </h4>
              {!editingCardId && (
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sage-100 text-sage-800 border border-sage-200">
                  Queued Cards: {batchQueue.length}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setShowCardForm(false);
                setEditingCardId(null);
              }}
              className="text-xs text-slate-500 hover:text-slate-800"
            >
              Close
            </button>
          </div>

          {batchConfirmation && (
            <div className="rounded-xl bg-sage-50 border border-sage-300 px-3.5 py-2.5 text-xs font-semibold text-sage-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0" />
              <span>{batchConfirmation}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Study Library *
              </label>
              {!editingCardId && batchDeckMode === "new" ? (
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={batchNewDeckName}
                    onChange={(e) => setBatchNewDeckName(e.target.value)}
                    placeholder="New Study Library name..."
                    className="flex-1 rounded-xl border border-sage-300 bg-ivory-100 px-3 py-2 text-xs text-slate-800"
                  />
                  {decks.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setBatchDeckMode("existing")}
                      className="px-2.5 py-2 rounded-xl bg-white border border-sage-200 text-[11px] font-medium text-slate-600 hover:bg-sage-50"
                    >
                      Existing
                    </button>
                  )}
                </div>
              ) : (
                <div className="flex gap-1.5">
                  <select
                    value={cardDeckId}
                    onChange={(e) => setCardDeckId(e.target.value)}
                    className="flex-1 rounded-xl border border-sage-200 bg-ivory-100 px-3 py-2 text-xs text-slate-800"
                  >
                    {decks.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                  {!editingCardId && (
                    <button
                      type="button"
                      onClick={() => setBatchDeckMode("new")}
                      className="px-2.5 py-2 rounded-xl bg-sage-50 border border-sage-200 text-[11px] font-semibold text-sage-700 hover:bg-sage-100 shrink-0"
                    >
                      + New
                    </button>
                  )}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Politeness / Category Tag
              </label>
              <select
                value={cardRegister}
                onChange={(e) => setCardRegister(e.target.value)}
                className="w-full rounded-xl border border-sage-200 bg-ivory-100 px-3 py-2 text-xs text-slate-800"
              >
                {REGISTER_OPTIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Vocab *
              </label>
              <input
                ref={vocabInputRef}
                type="text"
                required={batchQueue.length === 0}
                value={cardFront}
                onChange={(e) => setCardFront(e.target.value)}
                placeholder="e.g., persistence or I'd love to, though my plate is full."
                className="w-full rounded-xl border border-sage-200 bg-ivory-100 px-3 py-2 text-sm text-slate-800"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                IPA (Optional)
              </label>
              <input
                type="text"
                value={cardIpa}
                onChange={(e) => setCardIpa(e.target.value)}
                placeholder="e.g., /ˌpəˈsɪs.təns/"
                className="w-full rounded-xl border border-sage-200 bg-ivory-100 px-3 py-2 text-sm text-slate-800 font-mono"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Meaning *
              </label>
              <input
                type="text"
                required={batchQueue.length === 0}
                value={cardBack}
                onChange={(e) => setCardBack(e.target.value)}
                placeholder="e.g., Firm or obstinate continuance in a course of action."
                className="w-full rounded-xl border border-sage-200 bg-ivory-100 px-3 py-2 text-sm text-slate-800"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Word Formation (Optional)
              </label>
              <input
                type="text"
                value={cardWordFormation}
                onChange={(e) => setCardWordFormation(e.target.value)}
                placeholder="e.g., persist (v) - persistent (adj) - persistently (adv) - persistence (n)"
                className="w-full rounded-xl border border-sage-200 bg-ivory-100 px-3 py-2 text-xs sm:text-sm text-slate-800"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Example (Optional)
              </label>
              <input
                type="text"
                value={cardNote}
                onChange={(e) => setCardNote(e.target.value)}
                placeholder="e.g., Her persistence in practicing daily paid off."
                className="w-full rounded-xl border border-sage-200 bg-ivory-100 px-3 py-2 text-xs text-slate-800"
              />
            </div>
          </div>

          {/* Pending / Staged Cards Queue */}
          {!editingCardId && batchQueue.length > 0 && (
            <div className="rounded-xl bg-ivory-100 border border-sage-200 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-sage-600" />
                  Pending / Staged Cards ({batchQueue.length})
                </span>
                <button
                  type="button"
                  onClick={() => setBatchQueue([])}
                  className="text-[11px] font-medium text-amber-800 hover:underline"
                >
                  Clear Queue
                </button>
              </div>

              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {batchQueue.map((draft, idx) => (
                  <div
                    key={draft.tempId}
                    className="bg-white rounded-xl border border-sage-200 p-2.5 flex items-start justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        <span className="font-bold text-slate-400">
                          #{idx + 1}
                        </span>
                        <span className="font-bold text-slate-900">
                          {draft.front}
                        </span>
                        {draft.ipa && (
                          <span className="font-mono text-[11px] text-sage-700">
                            {draft.ipa}
                          </span>
                        )}
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-sage-50 border border-sage-200 text-sage-700">
                          {draft.registerOrCategory}
                        </span>
                      </div>
                      <p className="text-slate-700">{draft.back}</p>
                      {draft.wordFormation && (
                        <p className="text-[11px] text-sage-800">
                          <strong>Word Formation:</strong> {draft.wordFormation}
                        </p>
                      )}
                      {draft.exampleOrNote && (
                        <p className="text-[11px] text-slate-500 italic">
                          Example: {draft.exampleOrNote}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveDraft(idx, -1)}
                        className="p-1 rounded bg-ivory-100 border border-sage-200 text-slate-600 disabled:opacity-30"
                        title="Move up"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === batchQueue.length - 1}
                        onClick={() => handleMoveDraft(idx, 1)}
                        className="p-1 rounded bg-ivory-100 border border-sage-200 text-slate-600 disabled:opacity-30"
                        title="Move down"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEditDraft(draft)}
                        className="p-1 rounded bg-ivory-100 border border-sage-200 text-slate-600 hover:text-sage-700"
                        title="Edit draft"
                      >
                        <Edit3 className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveDraft(draft.tempId)}
                        className="p-1 rounded bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100"
                        title="Remove from queue"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowCardForm(false)}
              className="px-3.5 py-2 rounded-xl bg-white border border-sage-200 text-xs font-medium text-slate-700"
            >
              Cancel
            </button>

            {editingCardId ? (
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-sage-600 text-white text-xs font-semibold hover:bg-sage-700"
              >
                Save Changes
              </button>
            ) : (
              <>
                <button
                  type="button"
                  disabled={!hasCurrentValidDraft}
                  onClick={handleAddToBatch}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold hover:bg-amber-100 disabled:opacity-40 transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add to Batch &amp; Next
                </button>
                <button
                  type="button"
                  disabled={totalBatchSaveCount === 0}
                  onClick={handleBatchSaveAll}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sage-600 text-white text-xs font-semibold hover:bg-sage-700 disabled:opacity-40 transition"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Save All to Library ({totalBatchSaveCount})
                </button>
              </>
            )}
          </div>
        </form>
      )}

      {/* Search & Mastered Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCardIndex(0);
            }}
            placeholder="Search custom cards by phrase, meaning, or tag..."
            className="w-full rounded-xl border border-sage-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-400"
          />
        </div>

        <div className="flex items-center gap-1.5">
          {(
            [
              { id: "all", label: "All" },
              { id: "needs-review", label: "Needs Review" },
              { id: "mastered", label: "Mastered" },
            ] as const
          ).map((st) => (
            <button
              key={st.id}
              onClick={() => {
                setStatusFilter(st.id);
                setCardIndex(0);
                setIsFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                statusFilter === st.id
                  ? "bg-slate-800 text-white border-slate-800"
                  : "bg-white text-slate-700 border-sage-200 hover:bg-sage-50"
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Study Flip Card + Card List */}
      {filteredCards.length === 0 ? (
        <div className="bg-white rounded-2xl border border-sage-200 p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-800">
            No custom flashcards match your current filter.
          </p>
          <p className="text-xs text-slate-500">
            Click “Add Flashcard” above to create one in this study library.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Study Flip Card */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className="perspective-1000 cursor-pointer"
              onClick={() => setIsFlipped((f) => !f)}
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="relative w-full min-h-[290px] preserve-3d"
              >
                {/* FRONT */}
                <div className="absolute inset-0 backface-hidden bg-white rounded-2xl border border-sage-200 shadow-calm p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sage-100 text-sage-800 border border-sage-200">
                      {activeCard.registerOrCategory}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <RotateCw className="w-3.5 h-3.5" />
                      Tap to flip
                    </span>
                  </div>

                  <div className="my-auto text-center space-y-2 py-4">
                    <p className="text-[11px] uppercase tracking-wide text-slate-400">
                      {deckNameMap[activeCard.deckId] ?? "Personal Library"}
                    </p>
                    <p className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                      “{activeCard.front}”
                    </p>
                    {activeCard.ipa && (
                      <p className="text-xs sm:text-sm font-mono text-sage-700">
                        {activeCard.ipa}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-sage-100">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWithAccent(activeCard.front);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-sage-700 px-3 py-1.5 rounded-lg bg-ivory-100 border border-sage-200"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-sage-600" />
                      Listen ({activeAccent.badge})
                    </button>
                    <span className="text-xs text-slate-500">
                      Card {safeIndex + 1} of {filteredCards.length}
                    </span>
                  </div>
                </div>

                {/* BACK */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-sage-50 rounded-2xl border border-sage-300 shadow-calm p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sage-600 text-white">
                      Meaning &amp; Note
                    </span>
                    <span className="text-xs text-sage-700 flex items-center gap-1">
                      <RotateCw className="w-3.5 h-3.5" />
                      Tap to flip back
                    </span>
                  </div>

                  <div className="my-auto space-y-2.5 py-3">
                    <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                      {activeCard.back}
                    </p>
                    {activeCard.wordFormation && (
                      <p className="text-xs text-sage-800 bg-white/90 rounded-xl p-2.5 border border-sage-200">
                        <strong>Word Formation:</strong>{" "}
                        {activeCard.wordFormation}
                      </p>
                    )}
                    {activeCard.exampleOrNote && (
                      <p className="text-xs text-slate-700 bg-white/80 rounded-xl p-2.5 border border-sage-200">
                        <strong>Example:</strong>{" "}
                        {activeCard.exampleOrNote}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-sage-200/70">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWithAccent(activeCard.front);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-sage-800 px-3 py-1.5 rounded-lg bg-white border border-sage-200"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Pronounce Phrase
                    </button>
                    <span className="text-xs font-medium text-sage-700">
                      {activeCard.mastered ? "Mastered" : "Needs Review"}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Study Controls */}
            <div className="flex items-center justify-between gap-2">
              <button
                onClick={() => {
                  setIsFlipped(false);
                  setCardIndex(
                    (prev) =>
                      (prev - 1 + filteredCards.length) % filteredCards.length
                  );
                }}
                className="flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50"
              >
                <ChevronLeft className="w-4 h-4" />
                Prev
              </button>

              <button
                onClick={() => onToggleMastered(activeCard.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                  activeCard.mastered
                    ? "bg-sage-600 text-white border-sage-600"
                    : "bg-white text-slate-700 border-sage-200 hover:bg-sage-50"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {activeCard.mastered ? "Mastered" : "Mark Mastered"}
              </button>

              <button
                onClick={() => {
                  setIsFlipped(false);
                  setCardIndex((prev) => (prev + 1) % filteredCards.length);
                }}
                className="flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white border border-sage-200 text-xs font-medium text-slate-700 hover:bg-sage-50"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Deck Cards List */}
          <div className="lg:col-span-6 space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {filteredCards.map((c, idx) => (
              <div
                key={c.id}
                onClick={() => {
                  setCardIndex(idx);
                  setIsFlipped(false);
                }}
                className={`cursor-pointer rounded-xl border p-3.5 transition space-y-1.5 ${
                  idx === safeIndex
                    ? "bg-sage-50 border-sage-400 shadow-soft"
                    : "bg-white border-sage-200 hover:bg-ivory-100"
                }`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] font-semibold text-sage-700">
                    {deckNameMap[c.deckId] ?? "Library"} •{" "}
                    {c.registerOrCategory}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      c.mastered
                        ? "bg-sage-600 text-white"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {c.mastered ? "Mastered" : "Needs Review"}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    “{c.front}”
                  </p>
                  {c.ipa && (
                    <span className="text-xs font-mono text-sage-700">
                      {c.ipa}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600">{c.back}</p>
                {c.wordFormation && (
                  <p className="text-[11px] text-sage-800">
                    <strong>Word Formation:</strong> {c.wordFormation}
                  </p>
                )}
                {c.exampleOrNote && (
                  <p className="text-[11px] text-slate-500 italic">
                    Example: {c.exampleOrNote}
                  </p>
                )}

                <div className="flex items-center justify-end gap-1.5 pt-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakWithAccent(c.front);
                    }}
                    className="p-1.5 rounded-lg bg-white border border-sage-200 text-slate-600 hover:text-sage-700"
                    title="Pronounce"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenEditCard(c);
                    }}
                    className="p-1.5 rounded-lg bg-white border border-sage-200 text-slate-600 hover:text-sage-700"
                    title="Edit card"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteCard(c.id);
                    }}
                    className="p-1.5 rounded-lg bg-white border border-amber-200 text-amber-700 hover:bg-amber-50"
                    title="Delete card"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showImportModal && (
        <VocabularyImportModal
          decks={decks}
          onClose={() => setShowImportModal(false)}
          onAddDeck={(deck) => {
            const created = onAddDeck(deck);
            setSelectedDeckId(created.id);
            setCardIndex(0);
            setIsFlipped(false);
            return created;
          }}
          onImportCards={onImportCards}
        />
      )}
    </div>
  );
}
