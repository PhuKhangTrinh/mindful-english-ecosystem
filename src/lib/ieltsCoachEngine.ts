import { IeltsEvaluation, IeltsPart } from "@/types";

interface HistoryTurn {
  role: "examiner" | "user";
  text: string;
}

function cleanTopicPhrase(rawTopic: string): string {
  const cleaned = rawTopic.trim().replace(/[.?!]+$/, "");
  if (!cleaned) return "meaningful communication";
  return cleaned.length > 90 ? `${cleaned.slice(0, 87)}...` : cleaned;
}

function roundToHalfBand(score: number): number {
  const clamped = Math.max(4.5, Math.min(8.5, score));
  return Math.round(clamped * 2) / 2;
}

export function generateLocalExaminerTurn(
  topic: string,
  part: IeltsPart,
  history: HistoryTurn[]
): {
  examinerQuestion: string;
  nextPart: IeltsPart;
  cueCardBullets?: string[];
} {
  const shortTopic = cleanTopicPhrase(topic);
  const userTurns = history.filter((h) => h.role === "user");
  const turnCount = userTurns.length;
  const lastUserText = userTurns[userTurns.length - 1]?.text ?? "";

  if (turnCount === 0) {
    if (part === "Part 2") {
      return {
        examinerQuestion: `Let's begin Part 2. Please take a brief moment to organize your thoughts, and then speak for 1–2 minutes about: "${shortTopic}".`,
        nextPart: "Part 2",
        cueCardBullets: [
          "What the situation or topic involves",
          "Why it matters to you or people around you",
          "How you handled or would handle it calmly",
          "What lesson or insight you took away from it",
        ],
      };
    }

    if (part === "Part 3") {
      return {
        examinerQuestion: `Let's explore Part 3 abstract discussion on "${shortTopic}". From a broader societal or educational perspective, why do you think this topic is becoming increasingly important today?`,
        nextPart: "Part 3",
      };
    }

    return {
      examinerQuestion: `Welcome! Let's practice "${shortTopic}" together. To start with a warm Part 1 question: how does this topic show up in your daily life or studies right now?`,
      nextPart: part === "Free Practice" ? "Free Practice" : "Part 1",
    };
  }

  if (turnCount === 1) {
    const acknowledged =
      lastUserText.length > 20
        ? "Thank you, that's a clear start."
        : "Thanks for sharing that briefly.";
    return {
      examinerQuestion: `${acknowledged} Moving deeper into "${shortTopic}" (Part 2 Cue Card): could you describe a specific moment or example related to this, including what happened and how you felt?`,
      nextPart: "Part 2",
      cueCardBullets: [
        "When and where this happened",
        "Who was involved",
        "What you said or did",
        "Why it felt memorable or challenging",
      ],
    };
  }

  if (turnCount === 2) {
    return {
      examinerQuestion: `That's a very thoughtful example. Now for a Part 3 follow-up on "${shortTopic}": what challenges do people—especially learners or young professionals—usually face in this area, and how can they overcome them?`,
      nextPart: "Part 3",
    };
  }

  return {
    examinerQuestion: `Interesting perspective! Looking ahead, how might attitudes or practices around "${shortTopic}" evolve over the next few years? Feel free to share your view—or click "Evaluate / Score My Speaking" whenever you're ready for detailed band feedback.`,
    nextPart: "Part 3",
  };
}

export function evaluateSpeakingLocally(
  topic: string,
  history: HistoryTurn[]
): IeltsEvaluation {
  const userResponses = history
    .filter((h) => h.role === "user")
    .map((h) => h.text.trim())
    .filter(Boolean);

  const combined = userResponses.join(" ");
  const words = combined.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const avgWordsPerTurn =
    userResponses.length > 0 ? wordCount / userResponses.length : 0;

  const lower = combined.toLowerCase();
  const discourseMarkers = [
    "however",
    "although",
    "though",
    "for example",
    "for instance",
    "because",
    "moreover",
    "in addition",
    "personally",
    "on the other hand",
    "therefore",
    "actually",
    "in my opinion",
  ].filter((m) => lower.includes(m));

  const complexStructures = [
    "which",
    "that",
    "if ",
    "when ",
    "while ",
    "would ",
    "could ",
    "might ",
  ].filter((s) => lower.includes(s));

  const fluencyScore = roundToHalfBand(
    5.5 +
      (avgWordsPerTurn >= 25 ? 1.0 : avgWordsPerTurn >= 12 ? 0.5 : 0) +
      Math.min(1.0, discourseMarkers.length * 0.35)
  );

  const lexicalScore = roundToHalfBand(
    5.5 +
      (wordCount >= 45 ? 0.5 : 0) +
      (new Set(words.map((w) => w.toLowerCase())).size >= 28 ? 0.5 : 0) +
      (discourseMarkers.length >= 2 ? 0.5 : 0)
  );

  const grammarScore = roundToHalfBand(
    5.5 +
      Math.min(1.0, complexStructures.length * 0.3) +
      (userResponses.length >= 2 ? 0.5 : 0)
  );

  const naturalnessScore = roundToHalfBand(
    6.0 +
      (discourseMarkers.length >= 1 ? 0.5 : 0) +
      (avgWordsPerTurn >= 15 ? 0.5 : 0)
  );

  const overallBand = roundToHalfBand(
    (fluencyScore + lexicalScore + grammarScore + naturalnessScore) / 4
  );

  const shortTopic = cleanTopicPhrase(topic);
  const firstUserSample = userResponses[0] || `I want to talk about ${shortTopic}.`;

  return {
    overallBand,
    criteria: [
      {
        criterion: "Fluency & Coherence",
        band: fluencyScore,
        feedback:
          avgWordsPerTurn >= 20
            ? "You developed your ideas with steady flow. Adding signposting phrases ('To illustrate...', 'That being said...') will make transitions even smoother."
            : "Try expanding each answer to 2–4 connected sentences using a brief example or reason so your ideas feel fuller.",
      },
      {
        criterion: "Lexical Resource",
        band: lexicalScore,
        feedback:
          "Your vocabulary communicates your meaning clearly. Weaving in 1–2 precise C1–C2 collocations will elevate your score.",
      },
      {
        criterion: "Grammatical Range & Accuracy",
        band: grammarScore,
        feedback:
          complexStructures.length >= 2
            ? "Good use of complex clauses and modals. Keep balancing simple clear statements with conditional or relative clauses."
            : "Try pairing a main idea with a 'which' clause or 'if/although' contrast to demonstrate wider grammatical range.",
      },
      {
        criterion: "Pronunciation & Pragmatic Naturalness",
        band: naturalnessScore,
        feedback:
          "Calm, respectful pacing. Pausing briefly before key points helps stress important words naturally.",
      },
    ],
    strengths: [
      `Stayed focused on "${shortTopic}" with clear personal engagement.`,
      discourseMarkers.length > 0
        ? `Used natural linking expressions (${discourseMarkers.slice(0, 3).join(", ")}).`
        : "Communicated your core point directly without overcomplicating.",
    ],
    c1c2Upgrades: [
      {
        originalOrTopicIdea: "Very important / big effect",
        upgradedExpression: "have a profound impact on / play a pivotal role in",
        meaning: "Strong C1 academic collocation for explaining significance",
      },
      {
        originalOrTopicIdea: "Think for a moment / explain clearly",
        upgradedExpression: "articulate my perspective / gather my thoughts",
        meaning: "Natural, composed phrasing for Part 2 & Part 3 answers",
      },
      {
        originalOrTopicIdea: "Good and bad sides",
        upgradedExpression: "strike a healthy balance between",
        meaning: "Idiomatic C1–C2 phrase for Part 3 balanced arguments",
      },
    ],
    sampleRewrite: `Personally, when it comes to ${shortTopic}, I believe it plays a pivotal role in how we grow. For instance, based on "${firstUserSample.slice(0, 70)}${firstUserSample.length > 70 ? "..." : ""}", taking a moment to articulate my perspective calmly has helped me strike a healthier balance between clarity and confidence.`,
    encouragement:
      "You're building real speaking momentum! Keep practicing 2–3 sentences per turn with one C1 collocation.",
    source: "local-engine",
  };
}
