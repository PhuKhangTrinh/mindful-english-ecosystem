import { ConfidenceReflection } from "@/types";

export function analyzeConfidenceLocally(text: string): ConfidenceReflection {
  const trimmed = text.trim();
  const lower = trimmed.toLowerCase();

  const detectedCues: string[] = [];
  const confidentStrengths: string[] = [];
  const gentleToneTips: string[] = [];

  const hasSelfDeprecation =
    /\b(sorry my english|my english is bad|i'?m bad at|terrible at|i'?m stupid|sorry i'?m slow|excuse my english)\b/i.test(
      trimmed
    );

  const hasHesitationFillers =
    /\b(um+|uh+|er+|like,|sort of|kind of|maybe i guess|i don'?t know)\b/i.test(
      trimmed
    );

  const hasFragmentedDashes =
    (trimmed.match(/\.\.\.|--/g)?.length ?? 0) >= 2 ||
    trimmed.split(/\s+/).length <= 4;

  const hasWarmOwnership =
    /\b(thank you|appreciate|one strength|i'?d love to|let me think|in my view|i believe|from my experience)\b/i.test(
      trimmed
    );

  if (hasSelfDeprecation) {
    detectedCues.push("Self-deprecating apology");
    gentleToneTips.push(
      "Skip apologizing for your English — listeners respect your ideas far more than accent perfection. Try replacing 'Sorry my English is bad' with 'Let me share my point clearly.'"
    );
  }

  if (hasHesitationFillers) {
    detectedCues.push("Hesitation markers");
    gentleToneTips.push(
      "Notice filler words ('um', 'uh', 'I don't know'). Next time, take a silent 2-second breath instead — silence sounds calm and intentional."
    );
  }

  if (hasFragmentedDashes) {
    detectedCues.push("Rushed or brief phrasing");
    gentleToneTips.push(
      "Your thought came out quickly. Try anchoring with one steady opening phrase ('First, I'd like to share...') to give yourself breathing room."
    );
  }

  if (hasWarmOwnership) {
    confidentStrengths.push(
      "You used warm, grounded ownership ('thank you' / 'from my experience' / 'let me think'), which projects calm self-assurance."
    );
  }

  if (trimmed.split(/\s+/).length >= 8 && !hasSelfDeprecation) {
    confidentStrengths.push(
      "You expressed a complete thought without shrinking or over-apologizing — that takes real speaking courage."
    );
  }

  if (confidentStrengths.length === 0) {
    confidentStrengths.push(
      "You put your voice out there and communicated your core message directly, which is the hardest step in overcoming speaking anxiety."
    );
  }

  if (gentleToneTips.length === 0) {
    gentleToneTips.push(
      "Your tone already feels steady and composed! Keep pacing yourself with a gentle exhale before your key sentence."
    );
  }

  const mindsetReframe = hasSelfDeprecation
    ? "Speaking a second language is a sign of capability, not a flaw. Your ideas deserve space even when your phrasing is still growing."
    : hasHesitationFillers
    ? "Pausing to search for a word doesn't mean you're failing — it means you're thinking carefully. Let silence work for you."
    : "You sounded clear, human, and present. Confidence isn't about zero nerves; it's about speaking kindly to yourself while you share your voice.";

  return {
    originalText: trimmed,
    confidentStrengths,
    gentleToneTips,
    mindsetReframe,
    detectedCues,
    source: "local-engine",
  };
}
