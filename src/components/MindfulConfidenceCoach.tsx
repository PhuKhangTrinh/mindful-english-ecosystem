"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  HeartHandshake,
  Wind,
  Sparkles,
  ArrowRight,
  Mic,
  MicOff,
  Volume2,
  CheckCircle2,
  Feather,
  Sun,
} from "lucide-react";
import { ACCENT_PRESETS, SCENARIOS } from "@/data/content";
import {
  createSpeechRecognition,
  speakText,
  stopSpeaking,
  SpeechRecognitionLike,
} from "@/lib/speech";
import {
  AccentPresetId,
  ConfidenceReflection,
  ScenarioId,
} from "@/types";

interface MindfulConfidenceCoachProps {
  scenarioId: ScenarioId;
  accentId: AccentPresetId;
  speechRate: 0.85 | 1.0;
  incomingText?: string | null;
  onClearIncomingText?: () => void;
  onLaunchPractice: (
    scenarioId: ScenarioId,
    goal: string,
    opener: string
  ) => void;
}

const REALISTIC_GOALS = [
  "Speak slowly and pause 2 seconds before answering",
  "Focus on sharing my message, not grammar perfection",
  "Replace apologies with calm, warm ownership",
];

const COMFORTING_OPENERS = [
  "Thank you for asking — let me take a moment to organize my thoughts.",
  "I'd love to share my perspective on this calmly.",
  "That's a great question. Here is how I see it...",
];

export default function MindfulConfidenceCoach({
  scenarioId,
  accentId,
  speechRate,
  incomingText,
  onClearIncomingText,
  onLaunchPractice,
}: MindfulConfidenceCoachProps) {
  const [targetScenarioId, setTargetScenarioId] =
    useState<ScenarioId>(scenarioId);
  const [selectedGoal, setSelectedGoal] = useState(REALISTIC_GOALS[0]);
  const [selectedOpener, setSelectedOpener] = useState(COMFORTING_OPENERS[0]);

  // Breathing cue state (4s inhale, 4s exhale)
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathSecond, setBreathSecond] = useState(0);

  // Reflection input & output
  const [draftText, setDraftText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [reflection, setReflection] = useState<ConfidenceReflection | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const activeAccent =
    ACCENT_PRESETS.find((a) => a.id === accentId) ?? ACCENT_PRESETS[0];

  useEffect(() => {
    setTargetScenarioId(scenarioId);
  }, [scenarioId]);

  useEffect(() => {
    if (!isBreathing) return;
    if (breathSecond >= 8) {
      setIsBreathing(false);
      setBreathSecond(0);
      return;
    }
    const t = setTimeout(() => setBreathSecond((s) => s + 1), 1000);
    return () => clearTimeout(t);
  }, [isBreathing, breathSecond]);

  const runReflection = async (textToAnalyze: string) => {
    const trimmed = textToAnalyze.trim();
    if (!trimmed || isAnalyzing) return;
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/confidence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, goal: selectedGoal }),
      });
      const data = await res.json();
      if (data.reflection) {
        setReflection(data.reflection);
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    if (incomingText && incomingText.trim()) {
      setDraftText(incomingText);
      runReflection(incomingText);
      onClearIncomingText?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [incomingText]);

  const stopMic = () => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
    recognitionRef.current = null;
    setIsRecording(false);
  };

  const toggleMic = () => {
    if (isRecording) {
      stopMic();
      return;
    }
    stopSpeaking();
    const recognition = createSpeechRecognition("en-US");
    if (!recognition) {
      setIsRecording(true);
      return;
    }
    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setDraftText(transcript);
    };
    recognition.onerror = () => stopMic();
    recognition.onend = () => setIsRecording(false);
    try {
      recognitionRef.current = recognition;
      recognition.start();
      setIsRecording(true);
    } catch {
      setIsRecording(false);
    }
  };

  const listenOpener = (text: string) => {
    if (isRecording) stopMic();
    speakText(text, {
      rate: speechRate,
      pitch: activeAccent.pitch,
      locale: activeAccent.locale,
      fallbackLocales: activeAccent.fallbackLocales,
      voiceHints: activeAccent.voiceHints,
    });
  };

  const breathPhaseLabel = !isBreathing
    ? "4s Inhale • 4s Exhale"
    : breathSecond < 4
    ? `Inhale gently (${4 - breathSecond}s)`
    : `Exhale slowly (${8 - breathSecond}s)`;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2">
          <HeartHandshake className="w-6 h-6 text-sage-600" />
          Mindful & Confidence Coach AI
        </h2>
        <p className="text-sm text-slate-600 mt-0.5">
          A calm, judgment-free space for pre-speaking grounding and tone/confidence reflection (no grammar grading).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT PANEL: Pre-Speaking Calm Routine */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-sage-200 shadow-calm p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-sage-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Pre-Speaking Calm Routine
              </h3>
              <p className="text-xs text-slate-500">
                Ground yourself before an interview, presentation, or chat
              </p>
            </div>
            <Wind className="w-4 h-4 text-sage-600" />
          </div>

          {/* Step 1: Breathing Cue */}
          <div className="bg-sage-50/80 border border-sage-200 rounded-xl p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{
                  scale: isBreathing
                    ? breathSecond < 4
                      ? 1.18
                      : 0.95
                    : 1,
                }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
                className="w-12 h-12 rounded-full bg-sage-200/80 border-2 border-sage-500 flex items-center justify-center text-xs font-bold text-sage-800 shrink-0"
              >
                {isBreathing ? `${breathSecond + 1}s` : "Calm"}
              </motion.div>
              <div>
                <p className="text-xs font-semibold text-sage-800">
                  1. Breathing Cue
                </p>
                <p className="text-xs text-slate-600">{breathPhaseLabel}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setBreathSecond(0);
                setIsBreathing((b) => !b);
              }}
              className="px-3 py-1.5 rounded-lg bg-white border border-sage-200 text-xs font-medium text-sage-700 hover:bg-sage-100 transition shrink-0"
            >
              {isBreathing ? "Stop" : "Breathe"}
            </button>
          </div>

          {/* Step 2: Realistic Goal */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 block">
              2. Set One Realistic Goal
            </label>
            <div className="space-y-1.5">
              {REALISTIC_GOALS.map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGoal(g)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs border transition ${
                    selectedGoal === g
                      ? "bg-sage-600 text-white border-sage-600"
                      : "bg-ivory-100 text-slate-700 border-sage-200 hover:bg-sage-50"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Comforting Opening Line */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 block">
              3. Pick a Comforting Opening Line
            </label>
            <div className="space-y-1.5">
              {COMFORTING_OPENERS.map((opener) => (
                <div
                  key={opener}
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs border transition ${
                    selectedOpener === opener
                      ? "bg-amber-50 border-amber-300 text-slate-900 font-medium"
                      : "bg-ivory-100 border-sage-200 text-slate-700"
                  }`}
                >
                  <button
                    onClick={() => setSelectedOpener(opener)}
                    className="text-left flex-1"
                  >
                    “{opener}”
                  </button>
                  <button
                    onClick={() => listenOpener(opener)}
                    className="p-1.5 rounded-lg bg-white border border-sage-200 text-slate-600 hover:text-sage-700 shrink-0"
                    title="Listen"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Scenario Jump */}
          <div className="pt-2 border-t border-sage-100 space-y-2.5">
            <label className="text-xs font-semibold text-slate-700 block">
              Ready to practice this in a real scenario?
            </label>
            <select
              value={targetScenarioId}
              onChange={(e) =>
                setTargetScenarioId(e.target.value as ScenarioId)
              }
              className="w-full px-3 py-2 rounded-xl text-xs bg-ivory-100 border border-sage-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-400"
            >
              {SCENARIOS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.category ? `${s.category}: ` : ""}
                  {s.title}
                </option>
              ))}
            </select>

            <button
              onClick={() =>
                onLaunchPractice(
                  targetScenarioId,
                  selectedGoal,
                  selectedOpener
                )
              }
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 text-white text-sm font-semibold hover:bg-amber-700 shadow-soft transition"
            >
              Launch Speaking Practice
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* RIGHT PANEL: Tone, Hesitation & Confidence Insights */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-sage-200 shadow-calm p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-sage-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" />
                Tone, Hesitation & Confidence Insights
              </h3>
              <p className="text-xs text-slate-500">
                Speak or paste what you said — get supportive mindset & delivery feedback
              </p>
            </div>
          </div>

          {/* Quick Test Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-slate-500">
              Try reflecting on:
            </span>
            <button
              onClick={() => {
                const sample =
                  "Sorry my English is bad, um... I guess I just want to join this club maybe.";
                setDraftText(sample);
                runReflection(sample);
              }}
              className="text-xs px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100/70 transition"
            >
              “Sorry my English is bad, um...”
            </button>
            <button
              onClick={() => {
                const sample =
                  "Thank you for asking! From my experience leading a small team, one strength I bring is staying calm.";
                setDraftText(sample);
                runReflection(sample);
              }}
              className="text-xs px-2.5 py-1 rounded-full bg-sage-50 border border-sage-200 text-sage-800 hover:bg-sage-100 transition"
            >
              “Thank you for asking! From my experience...”
            </button>
          </div>

          {/* Input Box */}
          <div className="space-y-2.5">
            <textarea
              rows={3}
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              placeholder="Speak or type what you want to say (or what you just said in practice)..."
              className="w-full bg-ivory-100 border border-sage-200 rounded-xl p-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sage-400"
            />
            <div className="flex items-center justify-between gap-2">
              <button
                onClick={toggleMic}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition ${
                  isRecording
                    ? "bg-amber-600 text-white border-amber-600 animate-pulse"
                    : "bg-sage-50 text-sage-700 border-sage-200 hover:bg-sage-100"
                }`}
              >
                {isRecording ? (
                  <MicOff className="w-4 h-4" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
                {isRecording ? "Stop Recording" : "Speak Response"}
              </button>

              <button
                onClick={() => runReflection(draftText)}
                disabled={!draftText.trim() || isAnalyzing}
                className="px-4 py-2 rounded-xl bg-sage-600 text-white text-xs sm:text-sm font-semibold hover:bg-sage-700 disabled:opacity-40 transition"
              >
                {isAnalyzing ? "Reflecting..." : "Reflect on Tone & Confidence"}
              </button>
            </div>
          </div>

          {/* Output Cards */}
          {!reflection ? (
            <div className="py-8 text-center bg-ivory-100/60 rounded-xl border border-sage-100 space-y-2">
              <Feather className="w-6 h-6 text-sage-600 mx-auto" />
              <p className="text-sm font-medium text-slate-700">
                Your confidence reflection will appear here
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                We look for self-assurance, pacing cues, and mindset — never judging your accent or minor grammar slips.
              </p>
            </div>
          ) : (
            <motion.div
              key={reflection.originalText}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3.5"
            >
              {reflection.detectedCues.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {reflection.detectedCues.map((cue, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800"
                    >
                      Cue noticed: {cue}
                    </span>
                  ))}
                </div>
              )}

              {/* 1. Confident Strengths */}
              <div className="p-4 rounded-xl bg-sage-50 border border-sage-200 space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wide text-sage-800 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sage-600" />
                  1. What Feels Confident or Natural
                </h4>
                <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
                  {reflection.confidentStrengths.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>

              {/* 2. Gentle Tone & Self-Assurance Tips */}
              <div className="p-4 rounded-xl bg-ivory-100 border border-sage-200 space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wide text-slate-700 flex items-center gap-1.5">
                  <Feather className="w-4 h-4 text-amber-600" />
                  2. Gentle Areas for Vocal & Expressive Assurance
                </h4>
                <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
                  {reflection.gentleToneTips.map((tip, i) => (
                    <li key={i}>• {tip}</li>
                  ))}
                </ul>
              </div>

              {/* 3. Supportive Mindset Reframe */}
              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wide text-amber-800 flex items-center gap-1.5">
                  <Sun className="w-4 h-4 text-amber-600" />
                  3. Supportive Mindset Reframe
                </h4>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                  {reflection.mindsetReframe}
                </p>
              </div>
            </motion.div>
          )}
        </section>
      </div>
    </div>
  );
}
