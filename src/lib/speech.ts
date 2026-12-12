export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  locale?: string;
  fallbackLocales?: string[];
  voiceHints?: string[];
  onEnd?: () => void;
}

export interface SpeakResult {
  usedLocale: string;
  voiceName?: string;
  isFallback: boolean;
}

function normalizeLocale(loc: string): string {
  return loc.replace("_", "-").toLowerCase();
}

function findBestVoice(
  voices: SpeechSynthesisVoice[],
  locale: string,
  fallbackLocales: string[],
  voiceHints: string[]
): { voice?: SpeechSynthesisVoice; isFallback: boolean; usedLocale: string } {
  if (!voices.length) {
    return { isFallback: false, usedLocale: locale };
  }

  const target = normalizeLocale(locale);
  const hints = voiceHints.map((h) => h.toLowerCase());

  const exactLocaleVoices = voices.filter(
    (v) => normalizeLocale(v.lang) === target
  );

  if (exactLocaleVoices.length > 0) {
    const hinted = exactLocaleVoices.find((v) =>
      hints.some((h) => v.name.toLowerCase().includes(h))
    );
    const chosen = hinted ?? exactLocaleVoices[0];
    return { voice: chosen, isFallback: false, usedLocale: chosen.lang };
  }

  // Try fallback locales in priority order
  for (const fb of fallbackLocales) {
    const fbNorm = normalizeLocale(fb);
    const fbVoices = voices.filter((v) => normalizeLocale(v.lang) === fbNorm);
    if (fbVoices.length > 0) {
      const hinted = fbVoices.find((v) =>
        hints.some((h) => v.name.toLowerCase().includes(h))
      );
      const chosen = hinted ?? fbVoices[0];
      return { voice: chosen, isFallback: true, usedLocale: chosen.lang };
    }
  }

  // Last resort: any English voice
  const anyEnglish = voices.find((v) =>
    normalizeLocale(v.lang).startsWith("en")
  );
  if (anyEnglish) {
    return {
      voice: anyEnglish,
      isFallback: normalizeLocale(anyEnglish.lang) !== target,
      usedLocale: anyEnglish.lang,
    };
  }

  return { isFallback: true, usedLocale: locale };
}

export function speakText(
  text: string,
  rateOrOptions: number | SpeakOptions = 1.0
): SpeakResult {
  const opts: SpeakOptions =
    typeof rateOrOptions === "number"
      ? { rate: rateOrOptions }
      : rateOrOptions;

  const rate = opts.rate ?? 1.0;
  const pitch = opts.pitch ?? 1.0;
  const locale = opts.locale ?? "en-US";
  const fallbackLocales = opts.fallbackLocales ?? ["en-GB", "en-US"];
  const voiceHints = opts.voiceHints ?? [
    "Natural",
    "Samantha",
    "Google US English",
  ];

  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return { usedLocale: locale, isFallback: false };
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = rate;
    utterance.pitch = pitch;

    const voices = window.speechSynthesis.getVoices();
    const match = findBestVoice(voices, locale, fallbackLocales, voiceHints);

    if (match.voice) {
      utterance.voice = match.voice;
      utterance.lang = match.voice.lang;
    }

    if (opts.onEnd) {
      utterance.onend = opts.onEnd;
      utterance.onerror = opts.onEnd;
    }

    window.speechSynthesis.speak(utterance);

    return {
      usedLocale: match.usedLocale,
      voiceName: match.voice?.name,
      isFallback: match.isFallback,
    };
  } catch {
    return { usedLocale: locale, isFallback: false };
  }
}

export function stopSpeaking(): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
}

export interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [altIndex: number]: { transcript: string };
    };
  };
}

export function createSpeechRecognition(
  lang = "en-US"
): SpeechRecognitionLike | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
  if (!Ctor) return null;

  const recognition = new Ctor();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = lang;
  return recognition;
}
