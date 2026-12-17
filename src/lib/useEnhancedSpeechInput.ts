"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  createMicLevelMonitor,
  createSpeechRecognition,
  requestCleanVoiceStream,
  resolveRecognitionLang,
  SpeechRecognitionLike,
} from "@/lib/speech";
import {
  disambiguateTranscript,
  selectBestHypothesis,
  TranscriptRepair,
} from "@/lib/transcriptDisambiguation";

interface UseEnhancedSpeechInputOptions {
  locale?: string;
  contextText?: string;
  onTranscriptUpdate: (text: string) => void;
  onSpeechDetected?: () => void;
  onNotice?: (message: string | null) => void;
}

export function useEnhancedSpeechInput({
  locale = "en-US",
  contextText = "",
  onTranscriptUpdate,
  onSpeechDetected,
  onNotice,
}: UseEnhancedSpeechInputOptions) {
  const [isRecording, setIsRecording] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [repairs, setRepairs] = useState<TranscriptRepair[]>([]);
  const [lowConfidenceWords, setLowConfidenceWords] = useState<string[]>([]);

  const isRecordingRef = useRef(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const stopMonitorRef = useRef<(() => void) | null>(null);
  const accumulatedFinalRef = useRef<string>("");

  const stopCleanup = useCallback(() => {
    isRecordingRef.current = false;
    setIsRecording(false);
    setMicLevel(0);

    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore stop errors
    }
    recognitionRef.current = null;

    stopMonitorRef.current?.();
    stopMonitorRef.current = null;

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopCleanup();
    };
  }, [stopCleanup]);

  const startRecording = useCallback(
    async (initialExistingText = "") => {
      const resolvedLang = resolveRecognitionLang(locale);
      const rec = createSpeechRecognition(resolvedLang);
      if (!rec) {
        onNotice?.(
          "Voice recognition is not supported in this browser. Please type your response below."
        );
        return;
      }

      onNotice?.(null);
      accumulatedFinalRef.current = initialExistingText.trim();
      setRepairs([]);
      setLowConfidenceWords([]);

      // Request clean noise-suppressed audio stream for live level meter
      const stream = await requestCleanVoiceStream();
      if (stream) {
        streamRef.current = stream;
        stopMonitorRef.current = createMicLevelMonitor(stream, setMicLevel);
      }

      const attachAndStart = (instance: SpeechRecognitionLike) => {
        instance.onresult = (event) => {
          onSpeechDetected?.();
          let sessionFinal = "";
          let sessionInterim = "";
          const lowConf: string[] = [];

          for (let i = 0; i < event.results.length; i += 1) {
            const res = event.results[i];
            const alts: { transcript: string; confidence?: number }[] = [];
            const altCount = Math.min(res.length || 1, 5);
            for (let a = 0; a < altCount; a += 1) {
              if (res[a]?.transcript) {
                alts.push({
                  transcript: res[a].transcript,
                  confidence: res[a].confidence,
                });
              }
            }

            const chosen = selectBestHypothesis(alts, contextText);
            if (chosen.confidence < 0.72 && chosen.transcript) {
              chosen.transcript
                .split(/\s+/)
                .filter((w) => w.length > 2)
                .slice(0, 2)
                .forEach((w) => lowConf.push(w.replace(/[.,?!]/g, "")));
            }

            if (res.isFinal) {
              sessionFinal += `${chosen.transcript} `;
            } else {
              sessionInterim += `${chosen.transcript} `;
            }
          }

          const combinedRaw = [
            accumulatedFinalRef.current,
            sessionFinal.trim(),
            sessionInterim.trim(),
          ]
            .filter(Boolean)
            .join(" ")
            .trim();

          const disambiguated = disambiguateTranscript(
            combinedRaw,
            contextText,
            lowConf
          );

          setRepairs(disambiguated.repairs);
          setLowConfidenceWords(disambiguated.lowConfidenceWords);
          onTranscriptUpdate(disambiguated.cleanedText);
        };

        instance.onerror = (event) => {
          if (event.error === "no-speech" && isRecordingRef.current) {
            // Ignore temporary silence; onend will gracefully restart
            return;
          }
          if (event.error === "not-allowed") {
            onNotice?.(
              "Microphone permission was denied. You can still type your response below."
            );
          } else {
            onNotice?.(
              "Voice input had a brief interruption — feel free to continue speaking or type."
            );
          }
          stopCleanup();
        };

        instance.onend = () => {
          if (isRecordingRef.current) {
            // Graceful auto-restart on temporary silence so mid-sentence pauses don't clip words
            const nextRec = createSpeechRecognition(resolvedLang);
            if (nextRec) {
              recognitionRef.current = nextRec;
              try {
                attachAndStart(nextRec);
              } catch {
                stopCleanup();
              }
              return;
            }
          }
          stopCleanup();
        };

        instance.start();
      };

      isRecordingRef.current = true;
      setIsRecording(true);
      recognitionRef.current = rec;
      try {
        attachAndStart(rec);
      } catch {
        stopCleanup();
      }
    },
    [
      contextText,
      locale,
      onNotice,
      onSpeechDetected,
      onTranscriptUpdate,
      stopCleanup,
    ]
  );

  const toggleRecording = useCallback(
    async (currentText = "") => {
      if (isRecordingRef.current) {
        stopCleanup();
      } else {
        await startRecording(currentText);
      }
    },
    [startRecording, stopCleanup]
  );

  const clarityLabel =
    micLevel >= 75
      ? "Loud / Strong"
      : micLevel >= 18
        ? "Clear Input"
        : "Listening (Quiet)";

  return {
    isRecording,
    micLevel,
    clarityLabel,
    repairs,
    lowConfidenceWords,
    clearRepairs: () => {
      setRepairs([]);
      setLowConfidenceWords([]);
    },
    toggleRecording,
    stopRecording: stopCleanup,
  };
}
