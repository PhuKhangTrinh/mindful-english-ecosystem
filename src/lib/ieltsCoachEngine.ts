import { IELTS_SPEAKING_SETS } from "@/data/ielts-speaking-sets";
import { detectCanonicalIdiomsInText } from "@/lib/idiomMatcher";
import { disambiguateTranscript } from "@/lib/transcriptDisambiguation";
import {
  IeltsErrorPinpoint,
  IeltsEvaluation,
  IeltsPart,
  IeltsSpeakingTopicSet,
} from "@/types";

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

export function findTopicSet(
  topicSetId?: string,
  topicText?: string
): IeltsSpeakingTopicSet | undefined {
  if (topicSetId) {
    const byId = IELTS_SPEAKING_SETS.find((s) => s.id === topicSetId);
    if (byId) return byId;
  }
  if (topicText) {
    const lower = topicText.trim().toLowerCase();
    return IELTS_SPEAKING_SETS.find(
      (s) => s.topic.toLowerCase() === lower || lower.includes(s.topic.toLowerCase())
    );
  }
  return undefined;
}

export function generateLocalExaminerTurn(
  topic: string,
  part: IeltsPart,
  history: HistoryTurn[],
  topicSetId?: string
): {
  examinerQuestion: string;
  nextPart: IeltsPart;
  cueCardBullets?: string[];
} {
  const shortTopic = cleanTopicPhrase(topic);
  const curated = findTopicSet(topicSetId, topic);
  const userTurns = history.filter((h) => h.role === "user");
  const turnCount = userTurns.length;
  const lastUserText = userTurns[userTurns.length - 1]?.text ?? "";

  // Determine effective stage for Full Mock vs specific part
  const effectivePart: IeltsPart =
    part === "Full Mock"
      ? turnCount === 0
        ? "Part 1"
        : turnCount === 1
          ? "Part 2"
          : "Part 3"
      : part;

  if (curated) {
    if (effectivePart === "Part 1" || effectivePart === "Free Practice") {
      const q =
        curated.part1Questions[turnCount % curated.part1Questions.length];
      const prefix =
        turnCount === 0
          ? `Welcome! Let's start Part 1 on "${curated.topic}". `
          : "Thank you. ";
      return {
        examinerQuestion: `${prefix}${q}`,
        nextPart: effectivePart,
      };
    }

    if (effectivePart === "Part 2") {
      if (turnCount === 0 || (part === "Full Mock" && turnCount === 1)) {
        return {
          examinerQuestion: `Now let's move to Part 2. Take a moment to gather your thoughts, and speak for 1–2 minutes on this cue card: "${curated.part2CueCard.prompt}"`,
          nextPart: "Part 2",
          cueCardBullets: curated.part2CueCard.bullets,
        };
      }
      return {
        examinerQuestion: `Thank you for sharing that story. Let's round off with a related Part 3 question: ${curated.part3Questions[0]}`,
        nextPart: "Part 3",
      };
    }

    // Part 3
    const p3Index =
      part === "Full Mock"
        ? Math.max(0, turnCount - 2) % curated.part3Questions.length
        : turnCount % curated.part3Questions.length;
    const ack = turnCount > 0 ? "That's an insightful point. " : "";
    return {
      examinerQuestion: `${ack}${curated.part3Questions[p3Index]}`,
      nextPart: "Part 3",
    };
  }

  // Custom Topic generation aligned with authentic IELTS Speaking parts
  if (effectivePart === "Part 2") {
    if (turnCount === 0 || (part === "Full Mock" && turnCount === 1)) {
      return {
        examinerQuestion: `Let's begin Part 2. Please take a brief moment to organize your ideas, and speak for 1–2 minutes: Describe a real experience, habit, or situation connected to "${shortTopic}".`,
        nextPart: "Part 2",
        cueCardBullets: [
          "What the situation or habit involves",
          "When and where you experienced or noticed it",
          "How you responded or felt about it",
          "And explain why it has been meaningful or memorable for you",
        ],
      };
    }
    return {
      examinerQuestion: `Thank you—that was a clear description. Let's follow up with a Part 3 question: how has "${shortTopic}" changed for people in your generation compared with the past?`,
      nextPart: "Part 3",
    };
  }

  if (effectivePart === "Part 3") {
    const p3Prompts = [
      `Let's explore Part 3 abstract discussion on "${shortTopic}". From a broader societal or educational perspective, why do you think this issue matters so much today?`,
      `That raises a great point. Comparing different age groups or cultures, how differently do people approach "${shortTopic}"?`,
      `Looking ahead over the next decade, how might technology or changing lifestyles reshape "${shortTopic}"?`,
    ];
    return {
      examinerQuestion: p3Prompts[turnCount % p3Prompts.length],
      nextPart: "Part 3",
    };
  }

  // Part 1 / Free Practice for Custom Topic
  const p1Prompts = [
    `Welcome! Let's begin Part 1 on "${shortTopic}". How often does this come up in your daily routine or studies right now?`,
    `${lastUserText.length > 20 ? "Thanks, that's clear." : "Thank you."} Do you prefer handling "${shortTopic}" on your own or with other people, and why?`,
    `Interesting! Has your preference or habit around "${shortTopic}" changed much since you were younger?`,
  ];
  return {
    examinerQuestion: p1Prompts[turnCount % p1Prompts.length],
    nextPart: effectivePart,
  };
}

function detectErrorsInTranscript(
  responses: string[],
  topic: string
): IeltsErrorPinpoint[] {
  const combined = responses.join(" ");
  const errors: IeltsErrorPinpoint[] = [];

  if (/\bi\b/.test(combined)) {
    errors.push({
      original: "lowercase 'i'",
      improved: "Always capitalize 'I'",
      reason: "Basic punctuation/orthography polish in written transcripts.",
    });
  }

  if (/\bvery (good|bad|important|nice|hard|big)\b/i.test(combined)) {
    const match = combined.match(/\bvery (good|bad|important|nice|hard|big)\b/i);
    const phrase = match?.[0] ?? "very good";
    errors.push({
      original: phrase,
      improved: "genuinely beneficial / pivotal / demanding",
      reason:
        "Replacing 'very + basic adjective' with precise C1 adjectives boosts Lexical Resource (LR).",
    });
  }

  if (responses.some((r) => r.split(/\s+/).length < 10)) {
    errors.push({
      original: "Short single-clause answer",
      improved: "Expand with 'because...' + 1 brief concrete example",
      reason:
        "Extending answers to 2–4 connected sentences demonstrates stronger Fluency & Coherence (FC).",
    });
  }

  if (errors.length === 0) {
    errors.push({
      original: `Simple framing around "${cleanTopicPhrase(topic)}"`,
      improved:
        "Add a concessive opener ('While...', 'Not only does...') for Band 8.0+ GRA",
      reason:
        "Your grammar is clean; adding one complex or inverted structure raises Grammatical Range.",
    });
  }

  return errors.slice(0, 3);
}

export function evaluateSpeakingLocally(
  topic: string,
  history: HistoryTurn[],
  topicSetId?: string
): IeltsEvaluation {
  const curated = findTopicSet(topicSetId, topic);
  const userResponses = history
    .filter((h) => h.role === "user")
    .map((h) => h.text.trim())
    .filter(Boolean);

  const rawCombined = userResponses.join(" ");
  const disambiguated = disambiguateTranscript(rawCombined, topic);
  const combined = disambiguated.cleanedText;
  const cleanedResponses = userResponses.map(
    (r) => disambiguateTranscript(r, topic).cleanedText
  );
  const words = combined.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const avgWordsPerTurn =
    cleanedResponses.length > 0 ? wordCount / cleanedResponses.length : 0;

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
    "rather than",
    "while",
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
    "not only",
  ].filter((s) => lower.includes(s));

  const fcBand = roundToHalfBand(
    5.5 +
      (avgWordsPerTurn >= 25 ? 1.0 : avgWordsPerTurn >= 12 ? 0.5 : 0) +
      Math.min(1.0, discourseMarkers.length * 0.35)
  );

  const lrBand = roundToHalfBand(
    5.5 +
      (wordCount >= 45 ? 0.5 : 0) +
      (new Set(words.map((w) => w.toLowerCase())).size >= 28 ? 0.5 : 0) +
      (discourseMarkers.length >= 2 ? 0.5 : 0) +
      (detectCanonicalIdiomsInText(combined).length >= 1 ? 0.5 : 0)
  );

  const graBand = roundToHalfBand(
    5.5 +
      Math.min(1.0, complexStructures.length * 0.3) +
      (userResponses.length >= 2 ? 0.5 : 0)
  );

  const pBand = roundToHalfBand(
    6.0 +
      (discourseMarkers.length >= 1 ? 0.5 : 0) +
      (avgWordsPerTurn >= 15 ? 0.5 : 0)
  );

  const overallBand = roundToHalfBand(
    (fcBand + lrBand + graBand + pBand) / 4
  );

  const shortTopic = cleanTopicPhrase(topic);
  const firstUserSample = userResponses[0] || `I want to talk about ${shortTopic}.`;

  const c1c2Upgrades = curated
    ? curated.vocabularyBank.slice(0, 3).map((v) => ({
        originalOrTopicIdea: v.type,
        upgradedExpression: v.term,
        meaning: v.meaning,
      }))
    : [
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
          originalOrTopicIdea: "Think from someone else's perspective",
          upgradedExpression: "put oneself in sb's shoes",
          meaning: "Natural canonical idiom for showing empathy in Part 2 & Part 3",
        },
        {
          originalOrTopicIdea: "Don't believe everything immediately",
          upgradedExpression: "take sth with a pinch of salt",
          meaning: "C2 idiomatic expression for evaluating claims critically",
        },
      ];

  const suggestedCollocations = curated
    ? [
        ...curated.vocabularyBank.map((v) => v.term),
        ...curated.structuresBank.slice(0, 2).map((s) => s.pattern),
      ]
    : [
        "play a pivotal role in",
        "strike a healthy balance",
        "Rather than..., I tend to opt for...",
      ];

  const sampleRewrite = curated
    ? `Personally, when it comes to ${curated.topic.toLowerCase()}, ${curated.structuresBank[0]?.example ?? `it plays a pivotal role in everyday life.`} For instance, drawing on "${firstUserSample.slice(0, 60)}${firstUserSample.length > 60 ? "..." : ""}", incorporating expressions like "${curated.vocabularyBank[0]?.term ?? "meaningful balance"}" makes your response sound effortless and Band 8.0+.`
    : `Personally, when it comes to ${shortTopic}, I believe it plays a pivotal role in how we grow. While it can feel challenging at first, taking a calm moment to articulate my perspective—rather than rushing—helps me strike a healthy balance between clarity and confidence.`;

  const asrGlitchesDetected = disambiguated.repairs.map((r) => ({
    heard: r.from,
    intended: r.to,
    pronunciationTip: r.pronunciationTip,
  }));

  const pronunciationTips =
    asrGlitchesDetected.length > 0
      ? asrGlitchesDetected.map((g) => g.pronunciationTip)
      : [
          "Pause briefly (0.5–1s) at clause boundaries so linking words and consonant endings stay crisp.",
          "Stress key content words (nouns, verbs, adjectives) to give your response natural IELTS rhythm.",
        ];

  const detectedIdiomsList = detectCanonicalIdiomsInText(combined);

  return {
    overallBand,
    criteria: [
      {
        criterion: "Fluency & Coherence (FC)",
        band: fcBand,
        feedback:
          avgWordsPerTurn >= 20
            ? "Steady idea development with clear progression. Adding signposting ('To illustrate...', 'That being said...') makes transitions even smoother."
            : "Try extending each response to 2–4 connected sentences with a brief reason and example.",
      },
      {
        criterion: "Lexical Resource (LR)",
        band: lrBand,
        feedback:
          detectedIdiomsList.length > 0
            ? `Strong idiomatic control—you naturally used ${detectedIdiomsList
                .map((d) => `"${d.canonicalForm}"`)
                .join(", ")}. Keep pairing canonical idioms with topic-specific collocations for Band 8.0+.`
            : "Clear, appropriate vocabulary for the topic. Weaving in 1–2 topic-specific collocations or canonical idioms (e.g. 'put oneself in sb's shoes', 'take sth with a pinch of salt') will raise this band.",
      },
      {
        criterion: "Grammatical Range & Accuracy (GRA)",
        band: graBand,
        feedback:
          complexStructures.length >= 2
            ? "Good mix of simple and complex clauses. Try adding one concessive or inverted structure ('Not only...') for Band 8.0+."
            : "Pair a main clause with a 'which' clause or 'although/while' contrast to demonstrate wider grammatical range.",
      },
      {
        criterion: "Pronunciation (P)",
        band: pBand,
        feedback:
          asrGlitchesDetected.length > 0
            ? `Estimated from transcript phrasing. A minor speech-to-text slip (${asrGlitchesDetected.map((g) => `'${g.heard}' vs '${g.intended}'`).join(", ")}) was recognized contextually without penalizing your grammar score.`
            : "Estimated from transcript phrasing and pacing cues. Stress key content words and pause briefly at clause boundaries for natural rhythm.",
      },
    ],
    cleanIntendedTranscript: combined,
    asrGlitchesDetected:
      asrGlitchesDetected.length > 0 ? asrGlitchesDetected : undefined,
    pronunciationTips,
    pronunciationNote:
      "Note: Pronunciation & intonation (P) are estimated from your text/transcript phrasing because live acoustic audio is not graded directly in text mode.",
    strengths: [
      `Stayed focused on "${shortTopic}" with genuine personal engagement.`,
      detectedIdiomsList.length > 0
        ? `Used natural idiomatic language: ${detectedIdiomsList
            .map((d) => d.canonicalForm)
            .join(", ")}.`
        : discourseMarkers.length > 0
          ? `Used natural linking expressions (${discourseMarkers.slice(0, 3).join(", ")}).`
          : "Communicated your core message clearly and directly.",
    ],
    errors: detectErrorsInTranscript(cleanedResponses, shortTopic),
    suggestedCollocations,
    c1c2Upgrades,
    detectedIdioms:
      detectedIdiomsList.length > 0
        ? detectedIdiomsList.map((d) => ({
            canonicalForm: d.canonicalForm,
            matchedSpan: d.matchedSpan,
            meaningEn: d.meaningEn,
            meaningVi: d.meaningVi,
          }))
        : undefined,
    sampleRewrite,
    encouragement:
      "Strong effort! Review the topic's Vocabulary & Structures panel and try one more turn using a new collocation.",
    source: "local-engine",
  };
}
