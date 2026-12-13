import { DEFAULT_CONFIDENCE_LOGS } from "@/data/content";
import { MindfulEcosystemState } from "@/types";

const STORAGE_KEY = "mindful_english_ecosystem_v1";

export const DEFAULT_ECOSYSTEM_STATE: MindfulEcosystemState = {
  masteredFlashcardIds: ["fc-request-1", "fc-disagree-1"],
  favoriteQuoteIds: ["quote-mandela-1", "quote-nguyen-hien-le-1"],
  customDecks: [
    {
      id: "deck-starter-1",
      name: "My Everyday Phrases",
      description: "Personal expressions I want to remember for class and work.",
      tag: "Everyday",
      createdAt: "2026-12-12T00:00:00.000Z",
    },
  ],
  customFlashcards: [
    {
      id: "custom-card-1",
      deckId: "deck-starter-1",
      front: "Could you possibly spare a minute to look over this?",
      back: "Polite, low-pressure way to ask a teacher or teammate for quick feedback.",
      exampleOrNote: "Great opener after class or in a quick message.",
      registerOrCategory: "Formal-Diplomatic",
      mastered: false,
      createdAt: "2026-12-12T00:00:00.000Z",
    },
  ],
  studyStreak: {
    completedDates: [],
    longestStreak: 0,
  },
  studyHistory: [],
  confidenceLogs: DEFAULT_CONFIDENCE_LOGS,
  totalPoliteExpressionsUsed: 12,
  pauseSessionsCompleted: 4,
  lastScenarioId: "group-discussion",
  selectedAccentId: "us-warm",
  speechRate: 1.0,
};

export function loadEcosystemState(): MindfulEcosystemState {
  if (typeof window === "undefined") return DEFAULT_ECOSYSTEM_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ECOSYSTEM_STATE;
    const parsed = JSON.parse(raw) as Partial<MindfulEcosystemState>;
    return {
      masteredFlashcardIds: Array.isArray(parsed.masteredFlashcardIds)
        ? parsed.masteredFlashcardIds
        : DEFAULT_ECOSYSTEM_STATE.masteredFlashcardIds,
      favoriteQuoteIds: Array.isArray(parsed.favoriteQuoteIds)
        ? parsed.favoriteQuoteIds
        : DEFAULT_ECOSYSTEM_STATE.favoriteQuoteIds,
      customDecks: Array.isArray(parsed.customDecks)
        ? parsed.customDecks
        : DEFAULT_ECOSYSTEM_STATE.customDecks,
      customFlashcards: Array.isArray(parsed.customFlashcards)
        ? parsed.customFlashcards
        : DEFAULT_ECOSYSTEM_STATE.customFlashcards,
      studyStreak:
        parsed.studyStreak && Array.isArray(parsed.studyStreak.completedDates)
          ? parsed.studyStreak
          : DEFAULT_ECOSYSTEM_STATE.studyStreak,
      studyHistory: Array.isArray(parsed.studyHistory)
        ? parsed.studyHistory
        : DEFAULT_ECOSYSTEM_STATE.studyHistory,
      confidenceLogs: Array.isArray(parsed.confidenceLogs)
        ? parsed.confidenceLogs
        : DEFAULT_ECOSYSTEM_STATE.confidenceLogs,
      totalPoliteExpressionsUsed:
        typeof parsed.totalPoliteExpressionsUsed === "number"
          ? parsed.totalPoliteExpressionsUsed
          : DEFAULT_ECOSYSTEM_STATE.totalPoliteExpressionsUsed,
      pauseSessionsCompleted:
        typeof parsed.pauseSessionsCompleted === "number"
          ? parsed.pauseSessionsCompleted
          : DEFAULT_ECOSYSTEM_STATE.pauseSessionsCompleted,
      lastScenarioId: parsed.lastScenarioId ?? DEFAULT_ECOSYSTEM_STATE.lastScenarioId,
      selectedAccentId:
        parsed.selectedAccentId ?? DEFAULT_ECOSYSTEM_STATE.selectedAccentId,
      speechRate:
        parsed.speechRate === 0.85 || parsed.speechRate === 1.0
          ? parsed.speechRate
          : DEFAULT_ECOSYSTEM_STATE.speechRate,
    };
  } catch {
    return DEFAULT_ECOSYSTEM_STATE;
  }
}

export function saveEcosystemState(state: MindfulEcosystemState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function exportStateAsJson(state: MindfulEcosystemState): string {
  return JSON.stringify(
    {
      app: "Mindful English Ecosystem",
      exportedAt: new Date().toISOString(),
      version: 1,
      data: state,
    },
    null,
    2
  );
}

export function parseImportedState(jsonText: string): MindfulEcosystemState | null {
  try {
    const parsed = JSON.parse(jsonText);
    const candidate = parsed?.data ?? parsed;
    if (!candidate || typeof candidate !== "object") return null;
    if (!Array.isArray(candidate.confidenceLogs)) return null;
    return {
      masteredFlashcardIds: Array.isArray(candidate.masteredFlashcardIds)
        ? candidate.masteredFlashcardIds
        : [],
      favoriteQuoteIds: Array.isArray(candidate.favoriteQuoteIds)
        ? candidate.favoriteQuoteIds
        : [],
      customDecks: Array.isArray(candidate.customDecks)
        ? candidate.customDecks
        : DEFAULT_ECOSYSTEM_STATE.customDecks,
      customFlashcards: Array.isArray(candidate.customFlashcards)
        ? candidate.customFlashcards
        : DEFAULT_ECOSYSTEM_STATE.customFlashcards,
      studyStreak:
        candidate.studyStreak &&
        Array.isArray(candidate.studyStreak.completedDates)
          ? candidate.studyStreak
          : DEFAULT_ECOSYSTEM_STATE.studyStreak,
      studyHistory: Array.isArray(candidate.studyHistory)
        ? candidate.studyHistory
        : [],
      confidenceLogs: candidate.confidenceLogs,
      totalPoliteExpressionsUsed: Number(candidate.totalPoliteExpressionsUsed) || 0,
      pauseSessionsCompleted: Number(candidate.pauseSessionsCompleted) || 0,
      lastScenarioId: candidate.lastScenarioId || "group-discussion",
    };
  } catch {
    return null;
  }
}
