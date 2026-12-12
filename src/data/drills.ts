import { Scenario, ScenarioDrillPack, ScenarioId } from "@/types";

export const SCENARIO_DRILLS: Partial<Record<ScenarioId, ScenarioDrillPack>> = {
  "rw-interview": {
    keyVocabulary: [
      { phrase: "One strength I bring is...", meaning: "Confident way to introduce a key skill" },
      { phrase: "A concrete example of this is...", meaning: "Smoothly transition into a STAR story" },
      { phrase: "What draws me to this role is...", meaning: "Show genuine motivation" },
      { phrase: "I'm still growing in..., and I'm actively working on it.", meaning: "Handle weakness questions calmly" },
    ],
    sentenceFrames: [
      "One strength I bring to this team is ___, which I demonstrated when ___.",
      "Thank you for asking — from my experience with ___, I learned how to ___.",
      "I'm especially excited about ___ because it aligns with my goal to ___.",
    ],
    step1RepeatPhrase:
      "Thank you for having me! One strength I bring is calm teamwork, especially under tight deadlines.",
    step2FillFrame:
      "You should pick me because I bring ___ (skill), which helped my team ___ (result).",
    step3TimedPrompt:
      "Answer in 15 seconds: Why should we pick you for this club, job, or scholarship?",
  },
  "rw-directions": {
    keyVocabulary: [
      { phrase: "Excuse me, could you point me toward...?", meaning: "Polite street opener" },
      { phrase: "Just to make sure I follow...", meaning: "Confirming directions without sounding lost" },
      { phrase: "Is it within walking distance?", meaning: "Checking if you need a bus/train" },
      { phrase: "So I take a left at the traffic light?", meaning: "Echo-confirming the route" },
    ],
    sentenceFrames: [
      "Excuse me, would you mind telling me how to get to ___?",
      "Just to confirm, do I take the ___ bus or walk straight past ___?",
      "Thank you so much — so it's about ___ minutes on foot?",
    ],
    step1RepeatPhrase:
      "Excuse me, could you tell me if the 24 bus stops near the Central Library?",
    step2FillFrame:
      "Just to make sure I heard you right, I walk straight past ___ and turn ___ at ___?",
    step3TimedPrompt:
      "Ask a local how to reach the nearest train station and confirm one landmark.",
  },
  "rw-ordering-shopping": {
    keyVocabulary: [
      { phrase: "Could I please get...?", meaning: "Warm, polite cafe/restaurant order" },
      { phrase: "Does this come with...?", meaning: "Asking about options or ingredients" },
      { phrase: "Would it be possible to exchange this?", meaning: "Polite service/return request" },
      { phrase: "I was wondering if you have this in a medium?", meaning: "Softened shopping question" },
    ],
    sentenceFrames: [
      "Hi! Could I please have ___, and could you make it ___?",
      "Excuse me, I noticed ___ — would it be possible to swap it for ___?",
      "Thank you! How much would that be altogether?",
    ],
    step1RepeatPhrase:
      "Hi there! Could I please get a medium iced tea with less ice, whenever you're ready?",
    step2FillFrame:
      "Excuse me, would it be possible to exchange this ___ because ___?",
    step3TimedPrompt:
      "Order a drink with one customization and politely ask the price of a snack.",
  },
  "rw-small-talk": {
    keyVocabulary: [
      { phrase: "By the way, how did you get into...?", meaning: "Natural topic bridge" },
      { phrase: "That's so true! Speaking of which...", meaning: "Validating and pivoting topics" },
      { phrase: "How's your week going so far?", meaning: "Easy, friendly conversation starter" },
      { phrase: "It was really nice chatting with you!", meaning: "Warmly closing small talk" },
    ],
    sentenceFrames: [
      "Hey! I noticed ___ — how are you finding ___ so far?",
      "That's awesome! Speaking of ___, have you ever tried ___?",
      "By the way, what do you usually like to do after ___?",
    ],
    step1RepeatPhrase:
      "Hey! Is this seat free? By the way, how did you find the workshop so far?",
    step2FillFrame:
      "I totally agree! Speaking of ___, have you checked out ___ yet?",
    step3TimedPrompt:
      "Keep a small talk chat going: react to a classmate's comment and ask one open follow-up question.",
  },
  "rw-unexpected": {
    keyVocabulary: [
      { phrase: "I really appreciate your patience.", meaning: "De-escalate tension when delayed" },
      { phrase: "I apologize for the mix-up.", meaning: "Take calm ownership without panic" },
      { phrase: "Here's what we can do right now...", meaning: "Shift focus to solutions" },
      { phrase: "Could you help me double-check...?", meaning: "Ask for support calmly" },
    ],
    sentenceFrames: [
      "I'm so sorry for the delay — ___ happened, and I'll be there by ___.",
      "Excuse me, I seem to have misplaced ___. Could you point me to ___?",
      "Thank you for bearing with me while I fix ___.",
    ],
    step1RepeatPhrase:
      "I really appreciate your patience — my bus was delayed, and I'm five minutes away.",
    step2FillFrame:
      "I apologize for the hiccup with ___. Would it be okay if we ___ instead?",
    step3TimedPrompt:
      "Explain calmly that you accidentally lost your event badge and ask how to get a replacement.",
  },
};

export function getScenarioDrillPack(scenario: Scenario): ScenarioDrillPack {
  const curated = SCENARIO_DRILLS[scenario.id];
  if (curated) return curated;

  const firstStarter =
    scenario.suggestedStarters[0] ??
    "Thank you for your time — let me share my thought calmly.";
  const pausePhrase =
    scenario.mindfulPauses?.[0] ?? "Let me take a moment to organize my point...";

  return {
    keyVocabulary: [
      {
        phrase: pausePhrase,
        meaning: "Calm bridge phrase to buy thinking time",
      },
      {
        phrase: "I was wondering if...",
        meaning: "Gentle modal opener for requests",
      },
      {
        phrase: "I see where you're coming from, though...",
        meaning: "Validate before sharing a different view",
      },
      {
        phrase: "Just to make sure I'm following...",
        meaning: "Polite clarification without blaming",
      },
    ],
    sentenceFrames: [
      "I appreciate ___ — would it be possible to ___?",
      "That's a great point; however, what if we also considered ___?",
      "Just to make sure we're aligned, did you mean ___?",
    ],
    step1RepeatPhrase: firstStarter,
    step2FillFrame: `In this ${scenario.title} situation, I'd like to say: "___, could we ___?"`,
    step3TimedPrompt: `Respond calmly to ${scenario.partnerName} using "${scenario.focusStrategy}".`,
  };
}
