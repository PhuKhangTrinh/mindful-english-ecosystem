"use client";

import React, { useEffect, useState } from "react";
import NavigationShell from "@/components/NavigationShell";
import QuickStartHero from "@/components/QuickStartHero";
import MindfulConfidenceCoach from "@/components/MindfulConfidenceCoach";
import MindfulTalkStudio from "@/components/MindfulTalkStudio";
import CulturalFlashcards from "@/components/CulturalFlashcards";
import InspirationalQuotes from "@/components/InspirationalQuotes";
import ConfidenceTracker from "@/components/ConfidenceTracker";
import VocabularyStructuresLibrary from "@/components/VocabularyStructuresLibrary";
import DictionaryTranslateHub from "@/components/DictionaryTranslateHub";
import { IELTS_SPEAKING_SETS } from "@/data/ielts-speaking-sets";
import { computeStreakSummary, markTodayStudied } from "@/lib/streak";
import {
  DEFAULT_ECOSYSTEM_STATE,
  exportStateAsJson,
  loadEcosystemState,
  parseImportedState,
  saveEcosystemState,
} from "@/lib/storage";
import {
  AccentPresetId,
  ConfidenceLogEntry,
  CustomFlashcard,
  FlashcardDraftPrefill,
  IeltsSpeakingTopicSet,
  MindfulEcosystemState,
  NavTab,
  ScenarioId,
  StudyDeck,
  StudyHistoryEntry,
} from "@/types";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<NavTab>("studio");
  const [state, setState] = useState<MindfulEcosystemState>(
    DEFAULT_ECOSYSTEM_STATE
  );
  const [hydrated, setHydrated] = useState(false);
  const [strategyBanner, setStrategyBanner] = useState<string | null>(null);
  const [practiceOpener, setPracticeOpener] = useState<string | null>(null);
  const [coachIncomingText, setCoachIncomingText] = useState<string | null>(
    null
  );
  const [examinerTopicSet, setExaminerTopicSet] =
    useState<IeltsSpeakingTopicSet | null>(null);
  const [flashcardDraftPrefill, setFlashcardDraftPrefill] =
    useState<FlashcardDraftPrefill | null>(null);
  const [collectedVocabQueue, setCollectedVocabQueue] = useState<
    FlashcardDraftPrefill[]
  >([]);
  const [quickLookupOpen, setQuickLookupOpen] = useState(false);
  const [quickLookupQuery, setQuickLookupQuery] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setState(loadEcosystemState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveEcosystemState(state);
    }
  }, [state, hydrated]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const handleExportJson = () => {
    const json = exportStateAsJson(state);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mindful-english-progress-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported your Mindful English progress as JSON.");
  };

  const handleImportJson = async (file: File) => {
    try {
      const text = await file.text();
      const imported = parseImportedState(text);
      if (!imported) {
        showToast("Invalid JSON backup file.");
        return;
      }
      setState(imported);
      showToast("Imported your progress successfully.");
    } catch {
      showToast("Could not read that JSON file.");
    }
  };

  const handleScenarioChange = (id: ScenarioId) => {
    setStrategyBanner(null);
    setState((prev) => ({ ...prev, lastScenarioId: id }));
  };

  const handlePolitePracticed = () => {
    setState((prev) => ({
      ...prev,
      totalPoliteExpressionsUsed: prev.totalPoliteExpressionsUsed + 1,
      studyStreak: markTodayStudied(prev.studyStreak),
    }));
  };

  const handleMarkStudyActivity = () => {
    setState((prev) => ({
      ...prev,
      studyStreak: markTodayStudied(prev.studyStreak),
    }));
  };

  const handleAppendHistory = (
    entry: Omit<StudyHistoryEntry, "id" | "timestamp">
  ) => {
    const fullEntry: StudyHistoryEntry = {
      id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      ...entry,
    };
    setState((prev) => ({
      ...prev,
      studyStreak: markTodayStudied(prev.studyStreak),
      studyHistory: [fullEntry, ...(prev.studyHistory ?? [])],
    }));
  };

  const handleToggleMastered = (id: string) => {
    setState((prev) => {
      const exists = prev.masteredFlashcardIds.includes(id);
      const nextMastered = exists
        ? prev.masteredFlashcardIds.filter((item) => item !== id)
        : [...prev.masteredFlashcardIds, id];
      const nextHistory = !exists
        ? [
            {
              id: `hist-${Date.now()}`,
              timestamp: new Date().toISOString(),
              type: "flashcards-vocab" as const,
              title: "Cultural Flashcard Mastered",
              topic: id,
              deckName: "Built-in Pragmatics",
              cardsReviewed: 1,
              masteredCount: nextMastered.length,
            },
            ...(prev.studyHistory ?? []),
          ]
        : prev.studyHistory ?? [];
      return {
        ...prev,
        masteredFlashcardIds: nextMastered,
        studyStreak: markTodayStudied(prev.studyStreak),
        studyHistory: nextHistory,
      };
    });
  };

  const handleToggleFavoriteQuote = (id: string) => {
    setState((prev) => {
      const current = prev.favoriteQuoteIds ?? [];
      const exists = current.includes(id);
      return {
        ...prev,
        favoriteQuoteIds: exists
          ? current.filter((item) => item !== id)
          : [...current, id],
      };
    });
  };

  const handleLaunchFromConfidenceCoach = (
    scenarioId: ScenarioId,
    goal: string,
    opener: string
  ) => {
    setState((prev) => ({ ...prev, lastScenarioId: scenarioId }));
    setStrategyBanner(`Calm Goal: ${goal}`);
    setPracticeOpener(opener);
    setActiveTab("studio");
  };

  const handleReflectInConfidenceCoach = (text: string) => {
    setCoachIncomingText(text);
    setActiveTab("confidence-coach");
  };

  const handleAddDeck = (
    deck: Omit<StudyDeck, "id" | "createdAt">
  ): StudyDeck => {
    const newDeck: StudyDeck = {
      id: `deck-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...deck,
    };
    setState((prev) => ({
      ...prev,
      customDecks: [...(prev.customDecks ?? []), newDeck],
    }));
    showToast(`Created library "${newDeck.name}".`);
    return newDeck;
  };

  const handleRenameDeck = (deckId: string, name: string) => {
    setState((prev) => ({
      ...prev,
      customDecks: (prev.customDecks ?? []).map((d) =>
        d.id === deckId ? { ...d, name } : d
      ),
    }));
  };

  const handleDeleteDeck = (deckId: string) => {
    setState((prev) => ({
      ...prev,
      customDecks: (prev.customDecks ?? []).filter((d) => d.id !== deckId),
      customFlashcards: (prev.customFlashcards ?? []).filter(
        (c) => c.deckId !== deckId
      ),
    }));
    showToast("Deleted study library.");
  };

  const handleAddCustomCard = (
    card: Omit<CustomFlashcard, "id" | "createdAt" | "mastered">
  ) => {
    const newCard: CustomFlashcard = {
      id: `custom-${Date.now()}`,
      mastered: false,
      createdAt: new Date().toISOString(),
      ...card,
    };
    setState((prev) => {
      const deckName =
        prev.customDecks?.find((d) => d.id === card.deckId)?.name ??
        "Personal Library";
      const histEntry: StudyHistoryEntry = {
        id: `hist-${Date.now()}`,
        timestamp: new Date().toISOString(),
        type: "flashcards-vocab",
        title: `Saved Vocab / Card: ${card.front}`,
        topic: card.registerOrCategory,
        deckName,
        savedItemTerm: card.front,
        cardsReviewed: 1,
      };
      return {
        ...prev,
        customFlashcards: [newCard, ...(prev.customFlashcards ?? [])],
        studyStreak: markTodayStudied(prev.studyStreak),
        studyHistory: [histEntry, ...(prev.studyHistory ?? [])],
      };
    });
    showToast("Added custom flashcard.");
  };

  const handleImportCustomCards = (
    cards: Omit<CustomFlashcard, "id" | "createdAt" | "mastered">[]
  ) => {
    const now = Date.now();
    const newCards: CustomFlashcard[] = cards.map((card, idx) => ({
      id: `custom-${now}-${idx}`,
      mastered: false,
      createdAt: new Date().toISOString(),
      ...card,
    }));
    setState((prev) => ({
      ...prev,
      customFlashcards: [...newCards, ...(prev.customFlashcards ?? [])],
      studyStreak: markTodayStudied(prev.studyStreak),
      studyHistory: [
        {
          id: `hist-${now}`,
          timestamp: new Date().toISOString(),
          type: "flashcards-vocab",
          title: `Imported ${newCards.length} Flashcards`,
          topic: `${newCards.length} imported terms`,
          cardsReviewed: newCards.length,
        },
        ...(prev.studyHistory ?? []),
      ],
    }));
    showToast(`Imported ${newCards.length} flashcards.`);
  };

  const handleUpdateCustomCard = (
    cardId: string,
    updates: Partial<Omit<CustomFlashcard, "id" | "createdAt">>
  ) => {
    setState((prev) => ({
      ...prev,
      customFlashcards: (prev.customFlashcards ?? []).map((c) =>
        c.id === cardId ? { ...c, ...updates } : c
      ),
    }));
    showToast("Updated flashcard.");
  };

  const handleDeleteCustomCard = (cardId: string) => {
    setState((prev) => ({
      ...prev,
      customFlashcards: (prev.customFlashcards ?? []).filter(
        (c) => c.id !== cardId
      ),
    }));
  };

  const handleToggleCustomCardMastered = (cardId: string) => {
    setState((prev) => {
      const target = prev.customFlashcards?.find((c) => c.id === cardId);
      const nextCards = (prev.customFlashcards ?? []).map((c) =>
        c.id === cardId ? { ...c, mastered: !c.mastered } : c
      );
      const becomingMastered = target && !target.mastered;
      return {
        ...prev,
        customFlashcards: nextCards,
        studyStreak: markTodayStudied(prev.studyStreak),
        studyHistory: becomingMastered
          ? [
              {
                id: `hist-${Date.now()}`,
                timestamp: new Date().toISOString(),
                type: "flashcards-vocab" as const,
                title: `Mastered Custom Card: ${target.front}`,
                topic: target.registerOrCategory,
                cardsReviewed: 1,
                masteredCount: nextCards.filter((c) => c.mastered).length,
              },
              ...(prev.studyHistory ?? []),
            ]
          : prev.studyHistory ?? [],
      };
    });
  };

  const handleAddConfidenceLog = (
    entry: Omit<ConfidenceLogEntry, "id" | "date" | "label">
  ) => {
    const now = new Date();
    const dayLabel = now.toLocaleDateString("en-US", { weekday: "short" });
    const newEntry: ConfidenceLogEntry = {
      id: `log-${Date.now()}`,
      date: now.toISOString().slice(0, 10),
      label: dayLabel,
      ...entry,
    };
    setState((prev) => ({
      ...prev,
      confidenceLogs: [...prev.confidenceLogs, newEntry],
    }));
  };

  const handleDeleteHistoryEntry = (id: string) => {
    setState((prev) => ({
      ...prev,
      studyHistory: (prev.studyHistory ?? []).filter((h) => h.id !== id),
    }));
  };

  const handleClearAllHistory = () => {
    setState((prev) => ({
      ...prev,
      studyHistory: [],
    }));
    showToast("Cleared practice & study history.");
  };

  const handleRepracticeHistory = (entry: StudyHistoryEntry) => {
    if (entry.type === "ielts-speaking") {
      const matched = entry.topicSetId
        ? IELTS_SPEAKING_SETS.find((s) => s.id === entry.topicSetId)
        : IELTS_SPEAKING_SETS.find(
            (s) => s.topic.toLowerCase() === entry.topic.toLowerCase()
          );
      if (matched) {
        setExaminerTopicSet(matched);
      }
      setActiveTab("quotes");
      return;
    }
    if (entry.type === "mindful-talk" && entry.scenarioId) {
      setState((prev) => ({ ...prev, lastScenarioId: entry.scenarioId! }));
      setActiveTab("studio");
      return;
    }
    setActiveTab("flashcards");
  };

  const handleOpenQuickLookup = (term?: string) => {
    setQuickLookupQuery(term ?? null);
    setQuickLookupOpen(true);
  };

  const handleSendToFlashcardDraft = (draft: FlashcardDraftPrefill) => {
    setFlashcardDraftPrefill(draft);
    setQuickLookupOpen(false);
    setActiveTab("flashcards");
    showToast(`Sent "${draft.front}" to Flashcard Draft.`);
  };

  const handleCollectVocabToBatch = (draft: FlashcardDraftPrefill) => {
    setCollectedVocabQueue((prev) => {
      if (
        prev.some(
          (item) => item.front.toLowerCase() === draft.front.toLowerCase()
        )
      ) {
        return prev;
      }
      const next = [...prev, draft];
      showToast(`Collected "${draft.front}" (${next.length} in batch).`);
      return next;
    });
    handleMarkStudyActivity();
  };

  const handleOpenBatchQueue = () => {
    setQuickLookupOpen(false);
    setActiveTab("flashcards");
  };

  const streakSummary = computeStreakSummary(state.studyStreak);

  return (
    <NavigationShell
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onExportJson={handleExportJson}
      onImportJson={handleImportJson}
      politeCount={
        state.totalPoliteExpressionsUsed + state.masteredFlashcardIds.length
      }
      streakSummary={streakSummary}
    >
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-xl shadow-calm">
          {toast}
        </div>
      )}

      <QuickStartHero activeTab={activeTab} onSelectTab={setActiveTab} />

      {activeTab === "confidence-coach" && (
        <MindfulConfidenceCoach
          scenarioId={state.lastScenarioId}
          accentId={state.selectedAccentId ?? "us-warm"}
          speechRate={state.speechRate ?? 1.0}
          incomingText={coachIncomingText}
          onClearIncomingText={() => setCoachIncomingText(null)}
          onLaunchPractice={handleLaunchFromConfidenceCoach}
        />
      )}

      {activeTab === "studio" && (
        <MindfulTalkStudio
          scenarioId={state.lastScenarioId}
          accentId={state.selectedAccentId ?? "us-warm"}
          speechRate={state.speechRate ?? 1.0}
          strategyBanner={strategyBanner}
          initialOpener={practiceOpener}
          onClearInitialOpener={() => setPracticeOpener(null)}
          onScenarioChange={handleScenarioChange}
          onAccentChange={(accentId: AccentPresetId) =>
            setState((prev) => ({ ...prev, selectedAccentId: accentId }))
          }
          onSpeechRateChange={(rate: 0.85 | 1.0) =>
            setState((prev) => ({ ...prev, speechRate: rate }))
          }
          onPoliteExpressionPracticed={handlePolitePracticed}
          onReflectInConfidenceCoach={handleReflectInConfidenceCoach}
          onOpenHistory={() => setActiveTab("tracker")}
          onQuickLookup={handleOpenQuickLookup}
          onCollectVocab={handleCollectVocabToBatch}
          onLogMindfulTurn={(turn) => {
            handleMarkStudyActivity();
            handleAppendHistory({
              type: "mindful-talk",
              title: `MindfulTalk • ${turn.scenarioTitle}`,
              topic: turn.userText,
              scenarioId: turn.scenarioId,
              mindfulTranscript: [
                {
                  role: "user",
                  text: turn.userText,
                  toneLabel: turn.toneLabel,
                  toneScore: turn.toneScore,
                },
                {
                  role: "assistant",
                  text: turn.assistantText,
                },
              ],
            });
          }}
        />
      )}

      {activeTab === "flashcards" && (
        <CulturalFlashcards
          masteredIds={state.masteredFlashcardIds}
          customDecks={state.customDecks ?? []}
          customFlashcards={state.customFlashcards ?? []}
          draftPrefill={flashcardDraftPrefill}
          onClearDraftPrefill={() => setFlashcardDraftPrefill(null)}
          collectedBatchItems={collectedVocabQueue}
          onConsumeCollectedBatch={() => setCollectedVocabQueue([])}
          accentId={state.selectedAccentId ?? "us-warm"}
          speechRate={state.speechRate ?? 1.0}
          onToggleMastered={handleToggleMastered}
          onAddDeck={handleAddDeck}
          onRenameDeck={handleRenameDeck}
          onDeleteDeck={handleDeleteDeck}
          onAddCustomCard={handleAddCustomCard}
          onImportCustomCards={handleImportCustomCards}
          onUpdateCustomCard={handleUpdateCustomCard}
          onDeleteCustomCard={handleDeleteCustomCard}
          onToggleCustomCardMastered={handleToggleCustomCardMastered}
          onPracticeInStudio={(scenarioId, opener, strategyLabel) => {
            setState((prev) => ({ ...prev, lastScenarioId: scenarioId }));
            setStrategyBanner(`Pragmatic Focus: ${strategyLabel}`);
            setPracticeOpener(opener);
            setActiveTab("studio");
          }}
        />
      )}

      {activeTab === "quotes" && (
        <InspirationalQuotes
          favoriteQuoteIds={state.favoriteQuoteIds ?? []}
          decks={state.customDecks ?? []}
          initialTopicSet={examinerTopicSet}
          onClearInitialTopicSet={() => setExaminerTopicSet(null)}
          accentId={state.selectedAccentId ?? "us-warm"}
          speechRate={state.speechRate ?? 1.0}
          onToggleFavorite={handleToggleFavoriteQuote}
          onSaveToFlashcards={handleAddCustomCard}
          onAddDeck={handleAddDeck}
          onOpenVocabLibrary={() => setActiveTab("vocab-structures")}
          onOpenHistory={() => setActiveTab("tracker")}
          onQuickLookup={handleOpenQuickLookup}
          onCollectVocab={handleCollectVocabToBatch}
          onMarkStudyActivity={handleMarkStudyActivity}
          onLogIeltsSession={handleAppendHistory}
        />
      )}

      {activeTab === "tracker" && (
        <ConfidenceTracker
          logs={state.confidenceLogs}
          totalPoliteExpressions={state.totalPoliteExpressionsUsed}
          masteredFlashcardsCount={state.masteredFlashcardIds.length}
          pauseSessionsCompleted={state.pauseSessionsCompleted}
          streakSummary={streakSummary}
          studyHistory={state.studyHistory ?? []}
          onAddLog={handleAddConfidenceLog}
          onDeleteHistoryEntry={handleDeleteHistoryEntry}
          onClearAllHistory={handleClearAllHistory}
          onRepracticeHistory={handleRepracticeHistory}
        />
      )}

      {activeTab === "vocab-structures" && (
        <VocabularyStructuresLibrary
          decks={state.customDecks ?? []}
          accentId={state.selectedAccentId ?? "us-warm"}
          speechRate={state.speechRate ?? 1.0}
          onAddDeck={handleAddDeck}
          onSaveToFlashcards={handleAddCustomCard}
          onSendToFlashcardDraft={handleSendToFlashcardDraft}
          onCollectToBatch={handleCollectVocabToBatch}
          onQuickLookup={handleOpenQuickLookup}
          onPracticeTopicInExaminer={(topicSet) => {
            setExaminerTopicSet(topicSet);
            setActiveTab("quotes");
          }}
        />
      )}

      {activeTab === "dictionary" && (
        <DictionaryTranslateHub
          accentId={state.selectedAccentId ?? "us-warm"}
          speechRate={state.speechRate ?? 1.0}
          collectedCount={collectedVocabQueue.length}
          onSendToFlashcardDraft={handleSendToFlashcardDraft}
          onCollectToBatch={handleCollectVocabToBatch}
          onOpenBatchQueue={handleOpenBatchQueue}
          onLightStudyActivity={handleMarkStudyActivity}
        />
      )}

      {quickLookupOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Dictionary & Translator"
        >
          <div className="bg-ivory-100 w-full max-w-2xl h-full overflow-y-auto p-5 sm:p-6 border-l border-sage-200 shadow-calm">
            <DictionaryTranslateHub
              accentId={state.selectedAccentId ?? "us-warm"}
              speechRate={state.speechRate ?? 1.0}
              initialQuery={quickLookupQuery}
              isDrawer
              collectedCount={collectedVocabQueue.length}
              onCloseDrawer={() => setQuickLookupOpen(false)}
              onSendToFlashcardDraft={handleSendToFlashcardDraft}
              onCollectToBatch={handleCollectVocabToBatch}
              onOpenBatchQueue={handleOpenBatchQueue}
              onLightStudyActivity={handleMarkStudyActivity}
            />
          </div>
        </div>
      )}
    </NavigationShell>
  );
}
