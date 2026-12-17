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
  maxAlternatives: number;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence?: number;
}

export interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      length: number;
      [altIndex: number]: SpeechRecognitionAlternativeLike;
    };
  };
}

export function resolveRecognitionLang(locale = "en-US"): "en-US" | "en-GB" {
  const norm = locale.replace("_", "-").toLowerCase();
  if (norm.startsWith("en-gb")) return "en-GB";
  return "en-US";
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
  recognition.maxAlternatives = 5;
  recognition.lang = resolveRecognitionLang(lang);
  return recognition;
}

export async function requestCleanVoiceStream(): Promise<MediaStream | null> {
  if (
    typeof navigator === "undefined" ||
    !navigator.mediaDevices ||
    !navigator.mediaDevices.getUserMedia
  ) {
    return null;
  }
  try {
    return await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
        channelCount: 1,
      },
    });
  } catch {
    try {
      return await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      return null;
    }
  }
}

export function createMicLevelMonitor(
  stream: MediaStream,
  onLevel: (level: number) => void
): () => void {
  if (typeof window === "undefined") return () => {};
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return () => {};

  const ctx = new AudioCtx();
  const source = ctx.createMediaStreamSource(stream);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 256;
  source.connect(analyser);

  const dataArray = new Uint8Array(analyser.frequencyBinCount);
  let rafId = 0;
  let stopped = false;

  const tick = () => {
    if (stopped) return;
    analyser.getByteFrequencyData(dataArray);
    let sum = 0;
    for (let i = 0; i < dataArray.length; i += 1) {
      sum += dataArray[i];
    }
    const avg = sum / dataArray.length;
    const normalized = Math.min(100, Math.round((avg / 90) * 100));
    onLevel(normalized);
    rafId = window.requestAnimationFrame(tick);
  };

  rafId = window.requestAnimationFrame(tick);

  return () => {
    stopped = true;
    window.cancelAnimationFrame(rafId);
    try {
      source.disconnect();
      analyser.disconnect();
      void ctx.close();
    } catch {
      // Ignore cleanup errors
    }
  };
}
