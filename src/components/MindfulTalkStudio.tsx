"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Feather,
  RotateCcw,
  VolumeX,
  Globe,
  Gauge,
  BookOpenCheck,
  HeartHandshake,
  History,
  Languages,
  Timer,
} from "lucide-react";
import {
  ACCENT_PRESETS,
  SCENARIOS,
  SILENCE_FILLER_PHRASES,
} from "@/data/content";
import { getScenarioDrillPack } from "@/data/drills";
import {
  speakText,
  stopSpeaking,
} from "@/lib/speech";
import { useEnhancedSpeechInput } from "@/lib/useEnhancedSpeechInput";
import {
  AccentPresetId,
  ChatMessage,
  FlashcardDraftPrefill,
  PolitenessAnalysis,
  ScenarioCategory,
  ScenarioId,
} from "@/types";

interface MindfulTalkStudioProps {
  scenarioId: ScenarioId;
  accentId: AccentPresetId;
  speechRate: 0.85 | 1.0;
  strategyBanner?: string | null;
  initialOpener?: string | null;
  onClearInitialOpener?: () => void;
  onScenarioChange: (id: ScenarioId) => void;
  onAccentChange: (id: AccentPresetId) => void;
  onSpeechRateChange: (rate: 0.85 | 1.0) => void;
  onPoliteExpressionPracticed: () => void;
  onReflectInConfidenceCoach?: (text: string) => void;
  onOpenHistory?: () => void;
  onQuickLookup?: (term?: string) => void;
  onCollectVocab?: (draft: FlashcardDraftPrefill) => void;
  onLogMindfulTurn?: (entry: {
    scenarioId: ScenarioId;
    scenarioTitle: string;
    userText: string;
    assistantText: string;
    toneLabel: string;
    toneScore: number;
  }) => void;
}

function HighlightedSentence({
  phrase,
  softeningWords,
}: {
  phrase: string;
  softeningWords: string[];
}) {
  if (!softeningWords.length) return <span>{phrase}</span>;

  const escaped = softeningWords
    .filter(Boolean)
    .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!escaped.length) return <span>{phrase}</span>;

  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = phrase.split(regex);

  return (
    <span>
      {parts.map((part, idx) => {
        const isMatch = softeningWords.some(
          (w) => w.toLowerCase() === part.toLowerCase()
        );
        return isMatch ? (
          <mark
            key={idx}
            className="bg-amber-100 text-amber-700 font-semibold px-1 py-0.5 rounded-md"
          >
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        );
      })}
    </span>
  );
}

export default function MindfulTalkStudio({
  scenarioId,
  accentId,
  speechRate,
  strategyBanner,
  initialOpener,
  onClearInitialOpener,
  onScenarioChange,
  onAccentChange,
  onSpeechRateChange,
  onPoliteExpressionPracticed,
  onReflectInConfidenceCoach,
  onOpenHistory,
  onQuickLookup,
  onCollectVocab,
  onLogMindfulTurn,
}: MindfulTalkStudioProps) {
  const scenario =
    SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const activeAccent =
    ACCENT_PRESETS.find((a) => a.id === accentId) ?? ACCENT_PRESETS[0];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: `init-${scenario.id}`,
      role: "assistant",
      text: scenario.openingMessage,
      timestamp: "Now",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [selectedAnalysis, setSelectedAnalysis] =
    useState<PolitenessAnalysis | null>(null);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [voiceFallbackNote, setVoiceFallbackNote] = useState<string | null>(
    null
  );
  const [scenarioFilter, setScenarioFilter] = useState<
    "All" | ScenarioCategory
  >("All");
  const [rightPanelTab, setRightPanelTab] = useState<"xray" | "drills">("xray");
  const [drillTimerSeconds, setDrillTimerSeconds] = useState(15);
  const [isDrillTimerRunning, setIsDrillTimerRunning] = useState(false);

  const drillPack = getScenarioDrillPack(scenario);

  // Voice & Silence Detector state
  const [demoRecording, setDemoRecording] = useState(false);
  const [silenceSeconds, setSilenceSeconds] = useState(0);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [fillerIndex, setFillerIndex] = useState(0);

  const lastVoiceActivityRef = useRef<number>(Date.now());
  const chatEndRef = useRef<HTMLDivElement>(null);

  const lastAssistantMsg =
    messages.filter((m) => m.role === "assistant").slice(-1)[0]?.text ?? "";

  const {
    isRecording: isSpeechRecording,
    micLevel,
    clarityLabel,
    repairs: asrRepairs,
    toggleRecording: toggleEnhancedRecording,
    stopRecording: stopEnhancedRecording,
  } = useEnhancedSpeechInput({
    locale: activeAccent.locale,
    contextText: `${scenario.title} ${lastAssistantMsg}`,
    onTranscriptUpdate: setInputText,
    onSpeechDetected: () => {
      lastVoiceActivityRef.current = Date.now();
      setSilenceSeconds(0);
    },
    onNotice: (msg) => {
      if (msg && msg.includes("not supported")) {
        setDemoRecording(true);
        setSpeechNotice(
          "Voice demo mode active (Web SpeechRecognition unavailable in this browser) — Silence Detector is running."
        );
      } else {
        setSpeechNotice(msg);
      }
    },
  });

  const isRecording = isSpeechRecording || demoRecording;

  const speakWithActiveAccent = (text: string) => {
    if (isRecording) {
      stopRecording();
    }
    const result = speakText(text, {
      rate: speechRate,
      pitch: activeAccent.pitch,
      locale: activeAccent.locale,
      fallbackLocales: activeAccent.fallbackLocales,
      voiceHints: activeAccent.voiceHints,
    });
    if (result.isFallback && result.voiceName) {
      setVoiceFallbackNote(
        `Using closest available system voice (${result.usedLocale}) for ${activeAccent.badge}.`
      );
    } else {
      setVoiceFallbackNote(null);
    }
  };

  // Reset conversation when scenario changes
  useEffect(() => {
    setMessages([
      {
        id: `init-${scenario.id}-${Date.now()}`,
        role: "assistant",
        text: scenario.openingMessage,
        timestamp: "Now",
      },
    ]);
    setSelectedAnalysis(null);
    setInputText("");
    setIsDrillTimerRunning(false);
    setDrillTimerSeconds(15);
  }, [scenario.id, scenario.openingMessage]);

  useEffect(() => {
    if (initialOpener) {
      setInputText(initialOpener);
      onClearInitialOpener?.();
    }
  }, [initialOpener, onClearInitialOpener]);

  useEffect(() => {
    if (!isDrillTimerRunning) return;
    if (drillTimerSeconds <= 0) {
      setIsDrillTimerRunning(false);
      return;
    }
    const t = setTimeout(() => setDrillTimerSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [isDrillTimerRunning, drillTimerSeconds]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Silence Detector: triggers > 3.5 seconds while recording
  useEffect(() => {
    if (!isRecording) {
      setSilenceSeconds(0);
      return;
    }

    lastVoiceActivityRef.current = Date.now();
    const interval = setInterval(() => {
      const elapsed = (Date.now() - lastVoiceActivityRef.current) / 1000;
      setSilenceSeconds(elapsed);
    }, 250);

    return () => clearInterval(interval);
  }, [isRecording]);

  const stopRecording = () => {
    stopEnhancedRecording();
    setDemoRecording(false);
    setSilenceSeconds(0);
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
      return;
    }

    // Prevent TTS audio from bleeding into microphone recording
    stopSpeaking();
    setSpeechNotice(null);
    void toggleEnhancedRecording(inputText);
  };

  const handleSend = async (overrideText?: string) => {
    const textToSend = (overrideText ?? inputText).trim();
    if (!textToSend || isSending) return;

    if (isRecording) stopRecording();

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!overrideText) setInputText("");
    setIsSending(true);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          scenarioId,
          accentId,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await res.json();
      const analysis: PolitenessAnalysis | undefined = data.analysis;

      if (analysis) {
        setSelectedAnalysis(analysis);
        if (!analysis.isBlunt) {
          onPoliteExpressionPracticed();
        }
      }

      const aiReplyText: string =
        data.reply ?? "Thank you for sharing that. Could you tell me a bit more?";

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: aiReplyText,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) =>
        prev.map((m) => (m.id === userMsg.id ? { ...m, analysis } : m)).concat(assistantMsg)
      );

      onLogMindfulTurn?.({
        scenarioId,
        scenarioTitle: scenario.title,
        userText: textToSend,
        assistantText: aiReplyText,
        toneLabel: analysis?.toneLabel ?? "Neutral / Direct",
        toneScore: analysis?.toneScore ?? 70,
      });

      if (autoSpeak && !isRecording) {
        speakWithActiveAccent(aiReplyText);
      }
    } catch {
      const fallbackMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: "assistant",
        text: "I'm still here with you — let's take a breath and try sending that again.",
        timestamp: "Now",
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsSending(false);
    }
  };

  const showMindfulPauseCard = isRecording && silenceSeconds >= 3.5;
  const fillerPool =
    scenario.mindfulPauses && scenario.mindfulPauses.length > 0
      ? scenario.mindfulPauses
      : SILENCE_FILLER_PHRASES;
  const activeFiller = fillerPool[fillerIndex % fillerPool.length];

  const visibleScenarios =
    scenarioFilter === "All"
      ? SCENARIOS
      : SCENARIOS.filter((s) => s.category === scenarioFilter);

  return (
    <div className="space-y-4">
      {/* Header & Scenario Presets */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900">
              MindfulTalk AI Studio
            </h2>
            <p className="text-sm text-slate-600">
              Practice real-world conversations with gentle, real-time pragmatic X-Ray feedback.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {onQuickLookup && (
              <button
                onClick={() => onQuickLookup(inputText.trim() || undefined)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white text-slate-700 border border-sage-200 hover:bg-sage-50 transition"
              >
                <Languages className="w-3.5 h-3.5 text-amber-600" />
                Dictionary / Translate
              </button>
            )}
            {onOpenHistory && (
              <button
                onClick={onOpenHistory}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white text-slate-700 border border-sage-200 hover:bg-sage-50 transition"
              >
                <History className="w-3.5 h-3.5 text-sage-600" />
                History
              </button>
            )}
            {/* Active Accent Badge */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-sage-100 text-sage-800 border border-sage-200">
              <Globe className="w-3.5 h-3.5 text-sage-600" />
              {activeAccent.badge}
            </span>

            {/* Voice & Accent Selector */}
            <select
              value={accentId}
              onChange={(e) => {
                setVoiceFallbackNote(null);
                onAccentChange(e.target.value as AccentPresetId);
              }}
              aria-label="Select AI voice and English accent"
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-white text-slate-700 border border-sage-200 hover:bg-sage-50 focus:outline-none focus:ring-2 focus:ring-sage-400 cursor-pointer"
            >
              {ACCENT_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </select>

            {/* Speech Rate Control */}
            <button
              onClick={() =>
                onSpeechRateChange(speechRate === 1.0 ? 0.85 : 1.0)
              }
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white text-slate-700 border border-sage-200 hover:bg-sage-50 transition"
              title="Toggle speech playback speed"
            >
              <Gauge className="w-3.5 h-3.5 text-amber-600" />
              {speechRate === 0.85 ? "0.85x Slow" : "1.0x Normal"}
            </button>

            {/* Auto-Voice Toggle */}
            <button
              onClick={() => {
                const next = !autoSpeak;
                if (!next) stopSpeaking();
                setAutoSpeak(next);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                autoSpeak
                  ? "bg-sage-500 text-white border-sage-500"
                  : "bg-white text-slate-700 border-sage-200 hover:bg-sage-50"
              }`}
            >
              {autoSpeak ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              {autoSpeak ? "Auto-Voice On" : "Auto-Voice Off"}
            </button>
          </div>
        </div>

        {voiceFallbackNote && (
          <p className="text-[11px] text-slate-500">
            {voiceFallbackNote}
          </p>
        )}

        {/* Scenario Category Filter + Scenario Pills */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                "All",
                "Real-World & Everyday",
                "Teacher / Academic",
                "Group Work / Peer",
                "High Pressure",
                "Social / School Life",
                "Core Scenarios",
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                onClick={() => setScenarioFilter(cat)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition border ${
                  scenarioFilter === cat
                    ? "bg-slate-800 text-white border-slate-800"
                    : "bg-ivory-100 text-slate-600 border-sage-200 hover:bg-sage-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {visibleScenarios.map((s) => {
              const active = s.id === scenarioId;
              return (
                <button
                  key={s.id}
                  onClick={() => onScenarioChange(s.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition border ${
                    active
                      ? "bg-sage-600 text-white border-sage-600 shadow-soft"
                      : "bg-white text-slate-700 border-sage-200 hover:bg-sage-50"
                  }`}
                >
                  {s.title}
                </button>
              );
            })}
          </div>
        </div>

        {strategyBanner && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Active E-book Strategy:</strong> {strategyBanner}
            </span>
          </div>
        )}
      </div>

      {/* Split-Screen Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT PANEL: Role-play Chat */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-sage-200 shadow-calm flex flex-col h-[600px] overflow-hidden">
          {/* Scenario Context Bar */}
          <div className="px-5 py-3.5 bg-sage-100/60 border-b border-sage-200 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-700">
                Role-Play Partner: {scenario.partnerRole}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Focus: {scenario.focusStrategy}
              </p>
            </div>
            <button
              onClick={() =>
                setMessages([
                  {
                    id: `reset-${Date.now()}`,
                    role: "assistant",
                    text: scenario.openingMessage,
                    timestamp: "Now",
                  },
                ])
              }
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-white/70 transition"
              title="Restart scenario"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-ivory-100/40">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col ${
                    isUser ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-soft ${
                      isUser
                        ? "bg-sage-600 text-white rounded-br-sm"
                        : "bg-white text-slate-800 border border-sage-200 rounded-bl-sm"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div
                      className={`flex items-center gap-2 mt-1.5 text-[11px] ${
                        isUser ? "text-sage-100" : "text-slate-400"
                      }`}
                    >
                      <span>{msg.timestamp}</span>
                      <button
                        onClick={() => speakWithActiveAccent(msg.text)}
                        className="hover:underline inline-flex items-center gap-1"
                        title={
                          isUser
                            ? "Listen to your message"
                            : `Replay in ${activeAccent.badge}`
                        }
                      >
                        <Volume2 className="w-3 h-3" />
                        {isUser ? "Listen" : "Replay"}
                      </button>
                      {isUser && msg.analysis && (
                        <button
                          onClick={() => setSelectedAnalysis(msg.analysis!)}
                          className="ml-1 underline decoration-dotted font-medium"
                        >
                          Inspect X-Ray
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
            {isSending && (
              <div className="flex items-center gap-2 text-xs text-slate-500 pl-2">
                <span className="w-2 h-2 rounded-full bg-sage-400 animate-pulse" />
                {scenario.partnerName} is thinking calmly...
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Starter Chips */}
          <div className="px-4 py-2 bg-ivory-100 border-t border-sage-200/70 flex items-center gap-2 overflow-x-auto">
            <span className="text-[11px] font-medium text-slate-500 shrink-0">
              Try saying:
            </span>
            {scenario.suggestedStarters.map((starter, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(starter)}
                className="shrink-0 text-xs px-2.5 py-1 rounded-full bg-white border border-sage-200 text-slate-700 hover:bg-sage-50 transition"
              >
                “{starter.length > 42 ? starter.slice(0, 42) + "..." : starter}”
              </button>
            ))}
          </div>

          {/* Gentle Mindful Pause Card (Silence Detector > 3.5s) */}
          <AnimatePresence>
            {showMindfulPauseCard && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mx-4 mb-2 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-2.5">
                  <Feather className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-amber-800">
                      Mindful Pause ({silenceSeconds.toFixed(1)}s) — No rush at all
                    </p>
                    <p className="text-xs text-slate-700 mt-0.5">
                      Try a gentle bridge: <span className="font-medium">“{activeFiller}”</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => {
                      setInputText((prev) =>
                        prev ? `${prev} ${activeFiller}` : activeFiller
                      );
                      lastVoiceActivityRef.current = Date.now();
                      setSilenceSeconds(0);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-xs font-medium hover:bg-amber-700 transition"
                  >
                    Use Phrase
                  </button>
                  <button
                    onClick={() => setFillerIndex((i) => i + 1)}
                    className="px-2 py-1 rounded-lg bg-white border border-amber-200 text-xs text-amber-700 hover:bg-amber-100/50 transition"
                  >
                    Next
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {isSpeechRecording && (
            <div className="mx-4 mb-2 rounded-lg bg-sage-50 border border-sage-200 px-3 py-1.5 space-y-1">
              <div className="flex items-center justify-between text-[11px] font-semibold text-sage-800">
                <span>Mic Active ({activeAccent.locale})</span>
                <span>{clarityLabel}</span>
              </div>
              <div className="w-full h-1.5 bg-white rounded-full overflow-hidden border border-sage-200">
                <div
                  className="h-full bg-sage-600 transition-all duration-100"
                  style={{ width: `${Math.max(6, micLevel)}%` }}
                />
              </div>
            </div>
          )}

          {asrRepairs.length > 0 && (
            <div className="mx-4 mb-2 text-[11px] text-slate-700 bg-ivory-100 border border-sage-200 rounded-lg px-3 py-1.5">
              <strong className="text-sage-800">Context-Clarified Speech:</strong>{" "}
              {asrRepairs.map((r) => `“${r.from}” → “${r.to}”`).join(", ")}
            </div>
          )}

          {speechNotice && (
            <div className="mx-4 mb-2 text-[11px] text-slate-600 bg-sage-50 border border-sage-200 rounded-lg px-3 py-1.5">
              {speechNotice}
            </div>
          )}

          {/* Input Bar */}
          <div className="p-3 sm:p-4 bg-white border-t border-sage-200 flex items-center gap-2">
            <button
              onClick={toggleRecording}
              className={`p-3 rounded-xl border transition shrink-0 ${
                isRecording
                  ? "bg-amber-600 text-white border-amber-600 animate-pulse"
                  : "bg-sage-50 text-sage-700 border-sage-200 hover:bg-sage-100"
              }`}
              title={
                isRecording
                  ? "Stop recording"
                  : "Start voice input (with 3.5s Silence Detector)"
              }
              aria-label="Toggle microphone"
            >
              {isRecording ? (
                <MicOff className="w-5 h-5" />
              ) : (
                <Mic className="w-5 h-5" />
              )}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                if (isRecording) {
                  lastVoiceActivityRef.current = Date.now();
                  setSilenceSeconds(0);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder={
                isRecording
                  ? "Listening... pause >3.5s anytime for a Mindful Pause prompt"
                  : "Type or speak your response..."
              }
              className="flex-1 bg-ivory-100 border border-sage-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sage-400"
            />

            <button
              onClick={() => handleSend()}
              disabled={!inputText.trim() || isSending}
              className="p-3 rounded-xl bg-sage-600 text-white hover:bg-sage-700 disabled:opacity-40 transition shrink-0"
              aria-label="Send message"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* RIGHT PANEL: Politeness X-Ray OR Vocab, Frames & Drills */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-sage-200 shadow-calm p-5 space-y-4">
          {/* Panel Tab Switcher */}
          <div className="flex items-center gap-1.5 bg-ivory-100 p-1 rounded-xl border border-sage-200">
            <button
              onClick={() => setRightPanelTab("xray")}
              className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                rightPanelTab === "xray"
                  ? "bg-white text-sage-800 shadow-soft"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Politeness X-Ray
            </button>
            <button
              onClick={() => setRightPanelTab("drills")}
              className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                rightPanelTab === "drills"
                  ? "bg-white text-sage-800 shadow-soft"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BookOpenCheck className="w-3.5 h-3.5 text-sage-600" />
              Vocab, Frames & Drills
            </button>
          </div>

          {rightPanelTab === "xray" ? (
            <>
              <div className="flex items-center justify-between border-b border-sage-100 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    Politeness Analyzer (X-Ray)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Pragmatic tone, cultural nuance & softening upgrades
                  </p>
                </div>
                {selectedAnalysis && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-ivory-200 text-slate-600 font-medium">
                    {selectedAnalysis.source === "local-engine"
                      ? "Local Coach"
                      : selectedAnalysis.source.toUpperCase()}
                  </span>
                )}
              </div>

              {!selectedAnalysis ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sage-100 text-sage-600 flex items-center justify-center mx-auto">
                <Feather className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium text-slate-700">
                Send a message or click a starter phrase
              </p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                Try a blunt phrase like <span className="font-semibold">“Give me the file”</span> or{" "}
                <span className="font-semibold">“You’re wrong”</span> to see the X-Ray breakdown in action.
              </p>
            </div>
          ) : (
            <motion.div
              key={selectedAnalysis.originalText}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Tone Status Card */}
              <div
                className={`p-4 rounded-xl border ${
                  selectedAnalysis.isBlunt
                    ? "bg-amber-50/70 border-amber-200"
                    : "bg-sage-50 border-sage-200"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {selectedAnalysis.isBlunt ? (
                      <AlertCircle className="w-4 h-4 text-amber-600" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-sage-600" />
                    )}
                    <span className="text-sm font-bold text-slate-900">
                      {selectedAnalysis.toneLabel}
                    </span>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white border border-sage-200 text-slate-700">
                    Warmth: {selectedAnalysis.toneScore}/100
                  </span>
                </div>

                {selectedAnalysis.speechActCategory && (
                  <p className="text-[11px] font-semibold text-sage-700 mt-1">
                    Speech Act: {selectedAnalysis.speechActCategory}
                  </p>
                )}

                {selectedAnalysis.flaggedPhrases.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {selectedAnalysis.flaggedPhrases.map((flag, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-amber-100 text-amber-800"
                      >
                        Flagged: {flag}
                      </span>
                    ))}
                  </div>
                )}

                <p className="text-xs text-slate-700 mt-2.5 leading-relaxed">
                  {selectedAnalysis.culturalNuance}
                </p>
              </div>

              {/* Casual Peer Alternative */}
              <div className="p-4 rounded-xl bg-ivory-100 border border-sage-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-sage-700">
                    Casual Register (Peer)
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() =>
                        speakWithActiveAccent(
                          selectedAnalysis.casualPeerAlternative.phrase
                        )
                      }
                      className="p-1.5 rounded-lg bg-white border border-sage-200 text-slate-600 hover:text-sage-700"
                      title={`Listen in ${activeAccent.badge}`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() =>
                        setInputText(
                          selectedAnalysis.casualPeerAlternative.phrase
                        )
                      }
                      className="text-[11px] font-medium px-2 py-1 rounded-lg bg-white border border-sage-200 text-sage-700 hover:bg-sage-50"
                    >
                      Reuse
                    </button>
                    {onCollectVocab && (
                      <button
                        onClick={() =>
                          onCollectVocab({
                            front: selectedAnalysis.casualPeerAlternative.phrase,
                            back: selectedAnalysis.culturalNuance,
                            registerOrCategory: "Casual",
                          })
                        }
                        className="text-[11px] font-semibold px-2 py-1 rounded-lg bg-sage-50 border border-sage-200 text-sage-800 hover:bg-sage-100"
                      >
                        + Collect
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">
                  <HighlightedSentence
                    phrase={selectedAnalysis.casualPeerAlternative.phrase}
                    softeningWords={
                      selectedAnalysis.casualPeerAlternative.softeningWords
                    }
                  />
                </p>
              </div>

              {/* Neutral-Polite Alternative */}
              {selectedAnalysis.neutralAlternative && (
                <div className="p-4 rounded-xl bg-sage-50/60 border border-sage-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wide text-sage-700">
                      Neutral-Polite Register
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() =>
                          speakWithActiveAccent(
                            selectedAnalysis.neutralAlternative!.phrase
                          )
                        }
                        className="p-1.5 rounded-lg bg-white border border-sage-200 text-slate-600 hover:text-sage-700"
                        title={`Listen in ${activeAccent.badge}`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() =>
                          setInputText(
                            selectedAnalysis.neutralAlternative!.phrase
                          )
                        }
                        className="text-[11px] font-medium px-2 py-1 rounded-lg bg-white border border-sage-200 text-sage-700 hover:bg-sage-50"
                      >
                        Reuse
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    <HighlightedSentence
                      phrase={selectedAnalysis.neutralAlternative.phrase}
                      softeningWords={
                        selectedAnalysis.neutralAlternative.softeningWords
                      }
                    />
                  </p>
                </div>
              )}

              {/* Formal / Teacher Alternative */}
              <div className="p-4 rounded-xl bg-ivory-100 border border-sage-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                    Formal-Diplomatic Register
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() =>
                        speakWithActiveAccent(
                          selectedAnalysis.formalTeacherAlternative.phrase
                        )
                      }
                      className="p-1.5 rounded-lg bg-white border border-sage-200 text-slate-600 hover:text-sage-700"
                      title={`Listen in ${activeAccent.badge}`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() =>
                        setInputText(
                          selectedAnalysis.formalTeacherAlternative.phrase
                        )
                      }
                      className="text-[11px] font-medium px-2 py-1 rounded-lg bg-white border border-sage-200 text-sage-700 hover:bg-sage-50"
                    >
                      Reuse
                    </button>
                    {onCollectVocab && (
                      <button
                        onClick={() =>
                          onCollectVocab({
                            front: selectedAnalysis.formalTeacherAlternative.phrase,
                            back: selectedAnalysis.culturalNuance,
                            registerOrCategory: "Formal-Diplomatic",
                          })
                        }
                        className="text-[11px] font-semibold px-2 py-1 rounded-lg bg-sage-50 border border-sage-200 text-sage-800 hover:bg-sage-100"
                      >
                        + Collect
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">
                  <HighlightedSentence
                    phrase={selectedAnalysis.formalTeacherAlternative.phrase}
                    softeningWords={
                      selectedAnalysis.formalTeacherAlternative.softeningWords
                    }
                  />
                </p>
              </div>

              <p className="text-xs text-sage-700 italic bg-sage-50/70 px-3 py-2 rounded-lg">
                “{selectedAnalysis.encouragement}”
              </p>

              <p className="text-[11px] text-slate-500 bg-ivory-100 border border-sage-200/70 px-3 py-2 rounded-lg">
                <strong>{activeAccent.badge} Register Tip:</strong>{" "}
                {activeAccent.culturalTip}
              </p>

              {onReflectInConfidenceCoach && (
                <button
                  onClick={() =>
                    onReflectInConfidenceCoach(selectedAnalysis.originalText)
                  }
                  className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-sage-50 border border-sage-200 text-sage-800 text-xs font-semibold hover:bg-sage-100 transition"
                >
                  <HeartHandshake className="w-4 h-4 text-sage-600" />
                  Reflect on Tone & Confidence in Coach AI →
                </button>
              )}
            </motion.div>
          )}
            </>
          ) : (
            <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
              {/* Key Vocabulary */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wide text-sage-700">
                  Key Vocabulary & Phrases
                </h4>
                <div className="space-y-2">
                  {drillPack.keyVocabulary.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-ivory-100 border border-sage-200 flex items-start justify-between gap-2"
                    >
                      <div>
                        <p className="text-xs font-semibold text-slate-900">
                          “{item.phrase}”
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {item.meaning}
                        </p>
                      </div>
                      <button
                        onClick={() => speakWithActiveAccent(item.phrase)}
                        className="p-1.5 rounded-lg bg-white border border-sage-200 text-slate-600 hover:text-sage-700 shrink-0"
                        title={`Listen in ${activeAccent.badge}`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reusable Sentence Frames */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wide text-slate-700">
                  Reusable Sentence Frames
                </h4>
                <div className="space-y-1.5">
                  {drillPack.sentenceFrames.map((frame, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-sage-50/70 border border-sage-200 flex items-center justify-between gap-2"
                    >
                      <p className="text-xs text-slate-800">{frame}</p>
                      <button
                        onClick={() => setInputText(frame)}
                        className="text-[11px] font-medium px-2 py-1 rounded-lg bg-white border border-sage-200 text-sage-700 hover:bg-sage-100 shrink-0"
                      >
                        Use
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3-Step Guided Speaking Drills */}
              <div className="space-y-2.5 pt-2 border-t border-sage-100">
                <h4 className="text-xs font-bold uppercase tracking-wide text-amber-700">
                  3-Step Guided Speaking Drill
                </h4>

                {/* Step 1 */}
                <div className="p-3 rounded-xl bg-ivory-100 border border-sage-200 space-y-1.5">
                  <p className="text-[11px] font-bold text-slate-800">
                    Step 1: Guided Phrase Practice (Listen & Repeat)
                  </p>
                  <p className="text-xs text-slate-700 italic">
                    “{drillPack.step1RepeatPhrase}”
                  </p>
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() =>
                        speakWithActiveAccent(drillPack.step1RepeatPhrase)
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-sage-200 text-[11px] font-medium text-slate-700 hover:bg-sage-50"
                    >
                      <Volume2 className="w-3 h-3" />
                      Listen
                    </button>
                    <button
                      onClick={() =>
                        setInputText(drillPack.step1RepeatPhrase)
                      }
                      className="px-2.5 py-1 rounded-lg bg-sage-600 text-white text-[11px] font-medium hover:bg-sage-700"
                    >
                      Load into Chat
                    </button>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-3 rounded-xl bg-ivory-100 border border-sage-200 space-y-1.5">
                  <p className="text-[11px] font-bold text-slate-800">
                    Step 2: Fill-in-Structure Speaking
                  </p>
                  <p className="text-xs text-slate-700">
                    {drillPack.step2FillFrame}
                  </p>
                  <button
                    onClick={() => setInputText(drillPack.step2FillFrame)}
                    className="px-2.5 py-1 rounded-lg bg-white border border-sage-200 text-[11px] font-medium text-sage-700 hover:bg-sage-50"
                  >
                    Fill in Chat
                  </button>
                </div>

                {/* Step 3 */}
                <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-bold text-amber-800">
                      Step 3: Timed Spontaneous Response
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold tabular-nums text-amber-800 bg-white px-2 py-0.5 rounded-full border border-amber-200">
                      <Timer className="w-3 h-3" />
                      {drillTimerSeconds}s
                    </span>
                  </div>
                  <p className="text-xs text-slate-800">
                    {drillPack.step3TimedPrompt}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setDrillTimerSeconds(15);
                        setIsDrillTimerRunning((r) => !r);
                      }}
                      className="px-3 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-semibold hover:bg-amber-700"
                    >
                      {isDrillTimerRunning ? "Pause Timer" : "Start 15s Drill"}
                    </button>
                    <button
                      onClick={() => {
                        setIsDrillTimerRunning(false);
                        setDrillTimerSeconds(15);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-[11px] font-medium text-amber-800"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
