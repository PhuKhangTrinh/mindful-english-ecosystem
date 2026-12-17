export interface TranscriptRepair {
  from: string;
  to: string;
  reason: string;
  pronunciationTip: string;
}

export interface DisambiguationResult {
  cleanedText: string;
  repairs: TranscriptRepair[];
  lowConfidenceWords: string[];
}

interface HypothesisCandidate {
  transcript: string;
  confidence?: number;
}

interface AsrRule {
  regex: RegExp;
  replace: (match: string, prefix: string) => string;
  from: string;
  to: string;
  reason: string;
  pronunciationTip: string;
  skipIfContextMatches?: RegExp;
}

const CONTEXT_ASR_RULES: AsrRule[] = [
  {
    regex:
      /\b(think|believe|feel|know|say|said|hope|agree|guess|mean|suppose|imagine|maintain|point|fact|so|such|reason|idea)\s+math\b/gi,
    replace: (_m, prefix) => `${prefix} that`,
    from: "math",
    to: "that",
    reason: "Clause complementizer 'that' misheard as 'math'",
    pronunciationTip:
      "Voice the soft /ð/ in 'that' with the tongue lightly touching the upper teeth so it isn't heard as /m/.",
    skipIfContextMatches: /\b(math|mathematics|algebra|calculus|equation)\b/i,
  },
  {
    regex: /\b(i|you|we|they)\s+sink\b/gi,
    replace: (_m, prefix) => `${prefix} think`,
    from: "sink",
    to: "think",
    reason: "Mental-state verb 'think' misheard as 'sink'",
    pronunciationTip:
      "Release air gently between tongue and teeth for voiceless /θ/ in 'think' instead of /s/.",
  },
  {
    regex:
      /\b(in|for|about|over|last|next|all)\s+tree\s+(years?|months?|weeks?|days?|hours?|minutes?|times?|people|things?|reasons?|points?|ways?)\b/gi,
    replace: (match) => match.replace(/\btree\b/i, "three"),
    from: "tree",
    to: "three",
    reason: "Number 'three' before a plural noun misheard as 'tree'",
    pronunciationTip:
      "Keep the tongue tip slightly forward for /θr/ in 'three' rather than a hard /t/.",
  },
  {
    regex: /\btank\s+you\b/gi,
    replace: () => "thank you",
    from: "tank you",
    to: "thank you",
    reason: "'Thank you' misheard as 'tank you'",
    pronunciationTip:
      "Soften the initial /θ/ in 'thank' instead of a hard /t/ stop.",
  },
  {
    regex: /\b(like|about|after|before|with|that's|is)\s+(dat|bat)\b/gi,
    replace: (_m, prefix) => `${prefix} that`,
    from: "dat/bat",
    to: "that",
    reason: "Demonstrative 'that' misheard due to clipped /ð/",
    pronunciationTip:
      "Hold the voiced /ð/ in 'that' briefly so it stays distinct from /d/ or /b/.",
  },
];

export function selectBestHypothesis(
  alternatives: HypothesisCandidate[],
  contextText = ""
): {
  transcript: string;
  confidence: number;
  wasDisambiguated: boolean;
} {
  if (!alternatives.length) {
    return { transcript: "", confidence: 1, wasDisambiguated: false };
  }

  const contextWords = new Set(
    contextText
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 3)
  );

  let best = alternatives[0];
  let bestScore = -Infinity;

  for (let idx = 0; idx < alternatives.length; idx += 1) {
    const alt = alternatives[idx];
    const text = (alt.transcript ?? "").trim();
    if (!text) continue;

    let score = typeof alt.confidence === "number" ? alt.confidence * 10 : 8 - idx * 0.5;
    const lower = text.toLowerCase();

    // Penalize out-of-context ASR anomalies
    if (
      /\b(think|believe|feel|know|say|said|hope|guess|suppose)\s+math\b/i.test(
        lower
      ) &&
      !contextWords.has("math")
    ) {
      score -= 6;
    }
    if (/\b(i|you|we|they)\s+sink\b/i.test(lower)) {
      score -= 5;
    }
    if (/\btank you\b/i.test(lower)) {
      score -= 5;
    }

    // Reward overlap with question/topic vocabulary
    const words = lower.split(/\W+/).filter((w) => w.length > 3);
    for (const w of words) {
      if (contextWords.has(w)) score += 1.2;
    }

    if (score > bestScore) {
      bestScore = score;
      best = alt;
    }
  }

  return {
    transcript: (best.transcript ?? "").trim(),
    confidence: typeof best.confidence === "number" ? best.confidence : 0.9,
    wasDisambiguated: best !== alternatives[0],
  };
}

export function disambiguateTranscript(
  rawText: string,
  contextText = "",
  lowConfidenceWords: string[] = []
): DisambiguationResult {
  let cleanedText = rawText;
  const repairs: TranscriptRepair[] = [];

  for (const rule of CONTEXT_ASR_RULES) {
    if (rule.skipIfContextMatches && rule.skipIfContextMatches.test(contextText)) {
      continue;
    }
    if (rule.regex.test(cleanedText)) {
      cleanedText = cleanedText.replace(rule.regex, rule.replace);
      if (!repairs.some((r) => r.from === rule.from && r.to === rule.to)) {
        repairs.push({
          from: rule.from,
          to: rule.to,
          reason: rule.reason,
          pronunciationTip: rule.pronunciationTip,
        });
      }
    }
  }

  return {
    cleanedText,
    repairs,
    lowConfidenceWords: Array.from(new Set(lowConfidenceWords)),
  };
}
