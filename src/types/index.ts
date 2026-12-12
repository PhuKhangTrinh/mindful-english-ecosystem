export type NavTab =
  | "confidence-coach"
  | "studio"
  | "flashcards"
  | "pause-ebook"
  | "tracker";

export type ScenarioId =
  | "group-discussion"
  | "talking-to-teacher"
  | "presentation-qa"
  | "asking-clarification"
  | "hs-deadline-extension"
  | "hs-grading-rubric"
  | "hs-decline-idea"
  | "hs-pacing-discussion"
  | "hs-tough-qa"
  | "hs-clarify-repair"
  | "hs-turn-down-invite"
  | "hs-borrow-notes"
  | "rw-interview"
  | "rw-directions"
  | "rw-ordering-shopping"
  | "rw-small-talk"
  | "rw-unexpected";

export type ScenarioCategory =
  | "Real-World & Everyday"
  | "Teacher / Academic"
  | "Group Work / Peer"
  | "High Pressure"
  | "Social / School Life"
  | "Core Scenarios";

export interface ScenarioVocabItem {
  phrase: string;
  meaning: string;
}

export interface ScenarioDrillPack {
  keyVocabulary: ScenarioVocabItem[];
  sentenceFrames: string[];
  step1RepeatPhrase: string;
  step2FillFrame: string;
  step3TimedPrompt: string;
}

export interface ConfidenceReflection {
  originalText: string;
  confidentStrengths: string[];
  gentleToneTips: string[];
  mindsetReframe: string;
  detectedCues: string[];
  source: "gemini" | "openai" | "local-engine";
}

export interface Scenario {
  id: ScenarioId;
  category?: ScenarioCategory;
  title: string;
  subtitle: string;
  partnerRole: string;
  partnerName: string;
  openingMessage: string;
  focusStrategy: string;
  mindfulPauses?: string[];
  suggestedStarters: string[];
}

export interface PragmaticWordHighlight {
  phrase: string;
  softeningWords: string[];
}

export interface PolitenessAnalysis {
  originalText: string;
  toneLabel: "Mindful & Diplomatic" | "Neutral / Direct" | "Overly Blunt";
  toneScore: number; // 1-100
  isBlunt: boolean;
  flaggedPhrases: string[];
  culturalNuance: string;
  casualPeerAlternative: PragmaticWordHighlight;
  formalTeacherAlternative: PragmaticWordHighlight;
  encouragement: string;
  source: "gemini" | "openai" | "local-engine";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
  analysis?: PolitenessAnalysis;
}

export type FlashcardCategory =
  | "Disagreeing"
  | "Requesting"
  | "Interrupting"
  | "Refusing";

export interface Flashcard {
  id: string;
  category: FlashcardCategory;
  directBlunt: string;
  mindfulPeer: string;
  mindfulFormal: string;
  culturalNote: string;
  quizSentence: string; // e.g., "I see your point, ___ I wonder if we could also consider..."
  quizBlankAnswer: string;
  quizOptions: string[];
}

export interface EbookChapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  readTime: string;
  linkedScenario: ScenarioId;
  linkedStrategyPrompt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    body: string;
    examplePair?: {
      blunt: string;
      mindful: string;
    };
  }[];
}

export interface ConfidenceLogEntry {
  id: string;
  date: string; // ISO date string YYYY-MM-DD
  label: string; // e.g., "Mon", "Session 1"
  preConfidence: number; // 1-10
  postConfidence: number; // 1-10
  scenarioId?: ScenarioId;
  note?: string;
}

export type AccentPresetId =
  | "us-warm"
  | "us-academic"
  | "uk-polite"
  | "uk-formal"
  | "au-casual"
  | "global-clear";

export interface AccentPreset {
  id: AccentPresetId;
  label: string;
  badge: "US Accent" | "UK Accent" | "AU Accent" | "Global Accent";
  styleTag: string;
  locale: string;
  fallbackLocales: string[];
  voiceHints: string[];
  pitch: number;
  culturalTip: string;
}

export interface MindfulEcosystemState {
  masteredFlashcardIds: string[];
  confidenceLogs: ConfidenceLogEntry[];
  totalPoliteExpressionsUsed: number;
  pauseSessionsCompleted: number;
  lastScenarioId: ScenarioId;
  selectedAccentId?: AccentPresetId;
  speechRate?: 0.85 | 1.0;
}
