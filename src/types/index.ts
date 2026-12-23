export type NavTab =
  | "confidence-coach"
  | "studio"
  | "flashcards"
  | "quotes"
  | "tracker"
  | "vocab-structures"
  | "dictionary";

export type BgThemeId =
  | "default"
  | "blue"
  | "purple"
  | "yellow"
  | "red"
  | "pink";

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

export type PolitenessRegister =
  | "Casual"
  | "Neutral-Polite"
  | "Formal-Diplomatic";

export interface PragmaticWordHighlight {
  phrase: string;
  softeningWords: string[];
}

export interface PolitenessAnalysis {
  originalText: string;
  toneLabel: "Mindful & Diplomatic" | "Neutral / Direct" | "Overly Blunt";
  toneScore: number; // 1-100
  isBlunt: boolean;
  speechActCategory?: FlashcardCategory;
  flaggedPhrases: string[];
  culturalNuance: string;
  casualPeerAlternative: PragmaticWordHighlight;
  neutralAlternative?: PragmaticWordHighlight;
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
  | "Disagreeing Politely"
  | "Making Requests"
  | "Interrupting & Holding Floor"
  | "Agreeing & Validating"
  | "Declining Gracefully"
  | "Clarification & Silence Repair";

export interface Flashcard {
  id: string;
  category: FlashcardCategory;
  directBlunt: string;
  mindfulPeer: string;
  mindfulNeutral?: string;
  mindfulFormal: string;
  usageContext?: string;
  culturalNote: string;
  quizSentence: string; // e.g., "I see your point, ___ I wonder if we could also consider..."
  quizBlankAnswer: string;
  quizOptions: string[];
}

export interface PragmaticPhraseEntry {
  id: string;
  category: FlashcardCategory;
  register: PolitenessRegister;
  phrase: string;
  usageContext: string;
  pragmaticNote: string;
  softeningWords: string[];
  linkedScenarioId: ScenarioId;
}

export type QuoteCategory =
  | "Learning"
  | "Confidence"
  | "Motivation"
  | "Communication";

export type QuoteLanguage = "en" | "vi";

export interface InspirationalQuote {
  id: string;
  originalLanguage: QuoteLanguage;
  originalQuote: string;
  translatedQuote: string;
  author: string;
  authorContext: string;
  category: QuoteCategory;
  mindfulReflection: string;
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

export interface StudyDeck {
  id: string;
  name: string;
  description: string;
  tag: string;
  createdAt: string;
}

export interface CustomFlashcard {
  id: string;
  deckId: string;
  front: string;
  ipa?: string;
  back: string;
  wordFormation?: string;
  exampleOrNote?: string;
  registerOrCategory: string;
  mastered: boolean;
  createdAt: string;
}

export type HistoryEntryType =
  | "ielts-speaking"
  | "mindful-talk"
  | "flashcards-vocab";

export interface StudyHistoryEntry {
  id: string;
  timestamp: string;
  type: HistoryEntryType;
  title: string;
  topic: string;
  // IELTS Speaking fields
  examPart?: IeltsPart;
  topicSetId?: string;
  ieltsTranscript?: { role: "examiner" | "user"; text: string; part?: IeltsPart }[];
  ieltsEvaluation?: IeltsEvaluation;
  // MindfulTalk AI fields
  scenarioId?: ScenarioId;
  mindfulTranscript?: { role: "user" | "assistant"; text: string; toneLabel?: string; toneScore?: number }[];
  // Flashcards & Vocab fields
  deckName?: string;
  cardsReviewed?: number;
  masteredCount?: number;
  savedItemTerm?: string;
}

export interface WordFormationItem {
  word: string;
  pos: string; // e.g. "n", "v", "adj", "adv"
  label: string; // e.g. "informative (adj)"
}

export interface DictionaryMeaning {
  partOfSpeech: string;
  definitions: {
    definition: string;
    vietnameseDefinition?: string;
    example?: string;
    vietnameseExample?: string;
  }[];
  synonyms: string[];
  antonyms: string[];
}

export interface DictionaryCollocation {
  pattern: string; // e.g., "verb + noun", "adj + noun", "adv + adj", "prep + noun"
  phrase: string;
  vietnamese: string;
  example: string;
}

export type LexicalEntryType = "idiom" | "collocation" | "phrasal_verb";
export type LexicalRegister = "formal" | "neutral" | "informal";
export type CefrLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface TopicVocabEnrichmentItem {
  id: string;
  term: string;
  ipa: string;
  pos: "noun" | "verb" | "adjective" | "adverb";
  cefr: CefrLevel;
  meaningVi: string;
  meaningEn: string;
  wordForms?: string[];
  topic: string;
  exampleEn: string;
  exampleVi: string;
}

export interface HighBandLexicalEntry {
  id: string;
  term: string;
  ipa: string;
  posOrType: LexicalEntryType;
  register: LexicalRegister;
  cefr: CefrLevel;
  meaningVi: string;
  meaningEn: string;
  patternOrUsage: string;
  topic: string;
  exampleEn: string;
  exampleVi: string;
  commonPitfall: string;
}

export interface MatchedIdiomResult {
  canonicalForm: string;
  matchedSpan: string;
  ipa: string;
  register: "idiomatic" | "informal" | "neutral" | "formal";
  cefr: CefrLevel;
  meaningEn: string;
  meaningVi: string;
  usageNote: string;
  exampleEn: string;
  exampleVi: string;
  patternOrSlotNote?: string;
}

export interface DictionaryLookupResult {
  word: string;
  found?: boolean;
  phonetic?: string;
  ukPhonetic?: string;
  usPhonetic?: string;
  audioUrl?: string;
  vietnameseSummary?: string;
  grammarNote?: string;
  matchedIdiom?: MatchedIdiomResult;
  meanings: DictionaryMeaning[];
  collocations?: DictionaryCollocation[];
  relatedHighBandEntries?: HighBandLexicalEntry[];
  wordFormationItems?: WordFormationItem[];
  wordFormationChain?: string;
  wordFormationHint?: string;
  source: "free-dictionary-api" | "curated-fallback";
  fallbackNote?: string;
}

export interface TranslationResult {
  sourceText: string;
  translatedText: string;
  sourceLang: "en" | "vi";
  targetLang: "en" | "vi";
  source: "mymemory" | "gemini" | "openai" | "local-fallback";
  note?: string;
  matchedIdiom?: MatchedIdiomResult;
}

export interface FlashcardDraftPrefill {
  front: string;
  ipa?: string;
  back: string;
  wordFormation?: string;
  exampleOrNote?: string;
  registerOrCategory?: string;
}

export interface StudyStreakData {
  completedDates: string[]; // YYYY-MM-DD
  longestStreak: number;
}

export interface MindfulEcosystemState {
  masteredFlashcardIds: string[];
  favoriteQuoteIds?: string[];
  customDecks?: StudyDeck[];
  customFlashcards?: CustomFlashcard[];
  studyStreak?: StudyStreakData;
  studyHistory?: StudyHistoryEntry[];
  confidenceLogs: ConfidenceLogEntry[];
  totalPoliteExpressionsUsed: number;
  pauseSessionsCompleted: number;
  lastScenarioId: ScenarioId;
  selectedAccentId?: AccentPresetId;
  speechRate?: 0.85 | 1.0;
}

export type IeltsPart =
  | "Part 1"
  | "Part 2"
  | "Part 3"
  | "Full Mock"
  | "Free Practice";

export interface IeltsExaminerMessage {
  id: string;
  role: "examiner" | "user";
  part: IeltsPart;
  text: string;
  cueCardBullets?: string[];
  timestamp: string;
}

export interface IeltsCriterionScore {
  criterion:
    | "Fluency & Coherence (FC)"
    | "Lexical Resource (LR)"
    | "Grammatical Range & Accuracy (GRA)"
    | "Pronunciation (P)";
  band: number;
  feedback: string;
}

export interface IeltsErrorPinpoint {
  original: string;
  improved: string;
  reason: string;
}

export interface IeltsEvaluation {
  overallBand: number;
  criteria: IeltsCriterionScore[];
  cleanIntendedTranscript?: string;
  asrGlitchesDetected?: {
    heard: string;
    intended: string;
    pronunciationTip: string;
  }[];
  pronunciationTips?: string[];
  pronunciationNote?: string;
  strengths: string[];
  errors?: IeltsErrorPinpoint[];
  suggestedCollocations?: string[];
  c1c2Upgrades: {
    originalOrTopicIdea: string;
    upgradedExpression: string;
    meaning: string;
  }[];
  detectedIdioms?: {
    canonicalForm: string;
    matchedSpan: string;
    meaningEn: string;
    meaningVi: string;
  }[];
  sampleRewrite: string;
  encouragement: string;
  source: "gemini" | "openai" | "local-engine";
}

export interface IeltsVocabItem {
  id: string;
  term: string;
  type: "Collocation" | "Phrasal Verb" | "Idiom" | "Topic Vocab";
  meaning: string;
  example: string;
  ipa?: string;
  pos?: "noun" | "verb" | "adjective" | "adverb";
  wordForms?: string[];
  posOrType?: LexicalEntryType;
  register?: LexicalRegister;
  cefr?: CefrLevel;
  meaningVi?: string;
  patternOrUsage?: string;
  exampleVi?: string;
  commonPitfall?: string;
}

export interface IeltsStructureItem {
  id: string;
  pattern: string;
  category:
    | "Contrast"
    | "Cause-Effect"
    | "Hypothetical"
    | "Inversion"
    | "Complex";
  meaning: string;
  example: string;
}

export type SpeakingStructureFunction =
  | "Opening & Hedging"
  | "Depends & Conditionals"
  | "Linking & Pointing"
  | "Contrast & Concession"
  | "Overall, Specifics & Reasons"
  | "Liking & Disliking"
  | "Ending & Wrapping Up";

export interface IeltsSpeakingTemplateEntry {
  id: string;
  functionCategory: SpeakingStructureFunction;
  title: string;
  patterns: string[];
  vietnameseExplanation: string;
  sampleQuestion: string;
  sampleAnswer: string;
  usageTip: string;
  linkedTopicId: string;
}

export interface IeltsSpeakingTopicSet {
  id: string;
  topic: string;
  sourceTag: string;
  summary: string;
  part1Questions: string[];
  part2CueCard: {
    prompt: string;
    bullets: string[];
  };
  part3Questions: string[];
  vocabularyBank: IeltsVocabItem[];
  structuresBank: IeltsStructureItem[];
}
