import { Scenario, ScenarioDrillPack, ScenarioId } from "@/types";

export const SCENARIO_DRILLS: Partial<Record<ScenarioId, ScenarioDrillPack>> = {
  "group-discussion": {
    keyVocabulary: [
      { phrase: "I see where you're coming from, though I look at it a bit differently...", meaning: "Casual: Mitigate disagreement while validating a peer" },
      { phrase: "That's a fair point; however, we might also want to consider...", meaning: "Neutral-Polite: Introduce an alternative option calmly" },
      { phrase: "I couldn't agree more, especially regarding...", meaning: "Formal-Diplomatic: Validate and specify agreement" },
      { phrase: "Hold that thought—that actually reminds me of...", meaning: "Casual: Bridge smoothly without breaking momentum" },
    ],
    sentenceFrames: [
      "I see where you're coming from, though I look at it a bit differently because ___.",
      "That's a fair point; however, we might also want to consider ___.",
      "Absolutely, and to build on your point, we could ___.",
    ],
    step1RepeatPhrase:
      "I see where you're coming from, though I look at it a bit differently — what if we test a short example first?",
    step2FillFrame:
      "That aligns completely with what I was thinking; however, we might also want to consider ___.",
    step3TimedPrompt:
      "Validate Maya's idea in 1 sentence, then politely propose a different structure for the slides.",
  },
  "talking-to-teacher": {
    keyVocabulary: [
      { phrase: "I was wondering if you could spare a few minutes to...", meaning: "Formal-Diplomatic: Respectful opener for office hours" },
      { phrase: "If it's not too much trouble, could we...?", meaning: "Formal-Diplomatic: Low-imposition request cushion" },
      { phrase: "Would you mind walking me through...?", meaning: "Neutral-Polite: Collaborative request for explanation" },
      { phrase: "Could you rephrase that part? I want to be certain I got it right.", meaning: "Formal-Diplomatic: Diligent clarification request" },
    ],
    sentenceFrames: [
      "I was wondering if you could spare a few minutes to look over ___.",
      "If it's not too much trouble, could we review ___ before Friday?",
      "Would you mind walking me through ___ so I can improve my draft?",
    ],
    step1RepeatPhrase:
      "Excuse me, Professor — I was wondering if you could spare a few minutes to clarify the rubric?",
    step2FillFrame:
      "If it's not too much trouble, could we ___ so I want to be certain I got ___ right?",
    step3TimedPrompt:
      "Ask Dr. Evans for 5 minutes of feedback on your outline using an indirect modal opener.",
  },
  "presentation-qa": {
    keyVocabulary: [
      { phrase: "Respectfully, I have a slightly different take on this.", meaning: "Formal-Diplomatic: Calm disagreement during Q&A" },
      { phrase: "Give me just a second to gather my thoughts on that.", meaning: "Casual / Composed: Claim thinking time without panic" },
      { phrase: "Absolutely, and to build on your point...", meaning: "Neutral-Polite: Affirm audience insight and expand" },
      { phrase: "Just to make sure I'm following you, do you mean...?", meaning: "Neutral-Polite: Confirm a complex audience question" },
    ],
    sentenceFrames: [
      "Give me just a second to gather my thoughts on that — I think ___.",
      "Just to make sure I'm following you, do you mean ___?",
      "Respectfully, I have a slightly different take on this because ___.",
    ],
    step1RepeatPhrase:
      "Thank you for that question. Give me just a second to gather my thoughts on that.",
    step2FillFrame:
      "That's a fair point; however, we might also want to consider ___ in this case.",
    step3TimedPrompt:
      "Pause calmly for 3 seconds, confirm the audience member's question, and share your perspective.",
  },
  "asking-clarification": {
    keyVocabulary: [
      { phrase: "Just to make sure I'm following you, do you mean...?", meaning: "Neutral-Polite: Check understanding without blaming" },
      { phrase: "Could you rephrase that part? I want to be certain I got it right.", meaning: "Formal-Diplomatic: Polite repetition request" },
      { phrase: "Excuse me for interrupting—may I quickly clarify one thing?", meaning: "Formal-Diplomatic: Respectful interruption to clarify" },
      { phrase: "Could you possibly give me a hand with...?", meaning: "Casual: Friendly request for quick help" },
    ],
    sentenceFrames: [
      "Excuse me for interrupting—may I quickly clarify ___?",
      "Just to make sure I'm following you, do you mean ___?",
      "Could you rephrase that part about ___? I want to be certain I got it right.",
    ],
    step1RepeatPhrase:
      "Excuse me for interrupting — may I quickly clarify one thing about Friday's deadline?",
    step2FillFrame:
      "Just to make sure I'm following you, do you mean we should submit ___ by ___?",
    step3TimedPrompt:
      "Politely interrupt a fast explanation and confirm one specific detail you need to get right.",
  },
  "hs-decline-idea": {
    keyVocabulary: [
      { phrase: "I'm not entirely sure that would work in this case because...", meaning: "Neutral-Polite: Hedged feasibility concern" },
      { phrase: "Unfortunately, I won't be able to commit to that—how about we...?", meaning: "Formal-Diplomatic: Face-saving refusal with alternative" },
      { phrase: "You hit the nail on the head.", meaning: "Casual: Validate a teammate's core concern first" },
    ],
    sentenceFrames: [
      "I see where you're coming from, though I'm not entirely sure ___ would work in this case because ___.",
      "Unfortunately, I won't be able to commit to ___ — how about we try ___?",
    ],
    step1RepeatPhrase:
      "I'm not entirely sure a 10-minute skit would work in this case because we only have two days left.",
    step2FillFrame:
      "That's a fair point; however, we might also want to consider ___ instead.",
    step3TimedPrompt:
      "Validate your teammate's creativity, then gracefully decline the risky idea and offer a simpler option.",
  },
  "hs-pacing-discussion": {
    keyVocabulary: [
      { phrase: "Sorry to jump in, but just to add onto that...", meaning: "Casual: Enter a fast peer discussion smoothly" },
      { phrase: "Before we move on, could I chime in for a second?", meaning: "Neutral-Polite: Hold the floor before a topic shift" },
      { phrase: "Hold that thought—that actually reminds me of...", meaning: "Casual: Connect an idea without cutting someone off" },
    ],
    sentenceFrames: [
      "Sorry to jump in, but just to add onto that, ___.",
      "Before we move on, could I chime in for a second about ___?",
    ],
    step1RepeatPhrase:
      "Before we move on, could I chime in for a second? I noticed one detail in the rubric.",
    step2FillFrame:
      "Sorry to jump in, but just to add onto that — ___.",
    step3TimedPrompt:
      "Enter a fast-moving group conversation politely and add one concise supporting point.",
  },
  "hs-turn-down-invite": {
    keyVocabulary: [
      { phrase: "I'd love to help, though my schedule is completely packed right now.", meaning: "Casual: Warm refusal protecting your bandwidth" },
      { phrase: "I appreciate the offer, but I think I'll have to pass this time.", meaning: "Neutral-Polite: Graceful, firm refusal" },
      { phrase: "Unfortunately, I won't be able to commit to that—how about we...?", meaning: "Formal-Diplomatic: Refusal with a future alternative" },
    ],
    sentenceFrames: [
      "I'd love to help, though my schedule is completely packed with ___ right now.",
      "I appreciate the offer, but I think I'll have to pass this time — how about we ___?",
    ],
    step1RepeatPhrase:
      "I appreciate the offer, but I think I'll have to pass this time — my schedule is completely packed right now.",
    step2FillFrame:
      "I'd love to join, though ___. How about we catch up ___?",
    step3TimedPrompt:
      "Say no warmly to an extra commitment without over-apologizing, and suggest another time to connect.",
  },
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
