import { FlashcardCategory, PolitenessAnalysis, ScenarioId } from "@/types";

interface BluntPattern {
  regex: RegExp;
  flag: string;
  speechActCategory: FlashcardCategory;
  nuance: string;
  casual: { phrase: string; softeningWords: string[] };
  neutral: { phrase: string; softeningWords: string[] };
  formal: { phrase: string; softeningWords: string[] };
}

const BLUNT_PATTERNS: BluntPattern[] = [
  {
    regex: /\b(give me|send me|hand me|show me|help me)\b/i,
    flag: "Direct imperative command",
    speechActCategory: "Making Requests",
    nuance:
      "Starting with a bare imperative ('Give me / Help me') can sound demanding in English. Adding an indirect modal ('Could you possibly', 'Would you mind', or 'I was wondering if') preserves the listener's autonomy.",
    casual: {
      phrase: "Could you possibly give me a hand with this when you're free?",
      softeningWords: ["Could you possibly", "give me a hand"],
    },
    neutral: {
      phrase: "Would you mind walking me through that part whenever you have a moment?",
      softeningWords: ["Would you mind", "walking me through"],
    },
    formal: {
      phrase: "I was wondering if you could spare a few minutes to share that with me?",
      softeningWords: ["I was wondering if", "spare a few minutes"],
    },
  },
  {
    regex: /\b(you're wrong|that's wrong|no,|disagree|bad idea|terrible idea|makes no sense|won't work)\b/i,
    flag: "Unbuffered disagreement",
    speechActCategory: "Disagreeing Politely",
    nuance:
      "Flatly rejecting someone's point ('You're wrong' / 'Won't work') is a face-threatening act. Validating their perspective first ('I see where you're coming from, though...') keeps the conversation collaborative.",
    casual: {
      phrase: "I see where you're coming from, though I look at it a bit differently...",
      softeningWords: ["I see where you're coming from", "though", "a bit differently"],
    },
    neutral: {
      phrase: "That's a fair point; however, we might also want to consider another angle.",
      softeningWords: ["fair point", "however", "might also"],
    },
    formal: {
      phrase: "Respectfully, I have a slightly different take on this.",
      softeningWords: ["Respectfully", "slightly different take"],
    },
  },
  {
    regex: /\b(stop talking|shut up|wait a minute|listen to me|hold on|off topic)\b/i,
    flag: "Abrupt interruption",
    speechActCategory: "Interrupting & Holding Floor",
    nuance:
      "Cutting someone off abruptly can feel jarring. Briefly acknowledging the interruption ('Sorry to jump in') and framing your entry as building on their point keeps group flow smooth.",
    casual: {
      phrase: "Sorry to jump in, but just to add onto that...",
      softeningWords: ["Sorry to jump in", "just to add onto"],
    },
    neutral: {
      phrase: "Before we move on, could I chime in for a second?",
      softeningWords: ["Before we move on", "could I chime in", "for a second"],
    },
    formal: {
      phrase: "Excuse me for interrupting—may I quickly clarify one thing?",
      softeningWords: ["Excuse me for interrupting", "may I quickly"],
    },
  },
  {
    regex: /\b(extend|deadline|more time|extra days|change the time|reschedule)\b/i,
    flag: "Direct schedule or deadline request",
    speechActCategory: "Making Requests",
    nuance:
      "When asking a teacher or lead for more time or a schedule change, pairing a low-imposition cushion ('If it's not too much trouble') with a tentative modal shows respect for their workload.",
    casual: {
      phrase: "Hey, could you possibly give me a hand with pushing this back a day?",
      softeningWords: ["could you possibly", "give me a hand"],
    },
    neutral: {
      phrase: "If it's not too much trouble, could we move our deadline to Friday?",
      softeningWords: ["If it's not too much trouble", "could we"],
    },
    formal: {
      phrase: "I was wondering if you could spare a few minutes to discuss a brief extension.",
      softeningWords: ["I was wondering if", "spare a few minutes", "brief"],
    },
  },
  {
    regex: /\b(don't understand|don't get it|speak slower|repeat that|what\?|confused)\b/i,
    flag: "Abrupt clarification request",
    speechActCategory: "Clarification & Silence Repair",
    nuance:
      "Saying 'Speak slower' or 'I don't get it' can sound like you're blaming the speaker. Owning the check-in ('Just to make sure I'm following you...') feels warm, attentive, and composed.",
    casual: {
      phrase: "Give me just a second to gather my thoughts on that — did you mean Friday?",
      softeningWords: ["just a second", "gather my thoughts"],
    },
    neutral: {
      phrase: "Just to make sure I'm following you, do you mean we should focus on part two?",
      softeningWords: ["Just to make sure", "following you"],
    },
    formal: {
      phrase: "Could you rephrase that part? I want to be certain I got it right.",
      softeningWords: ["Could you rephrase", "want to be certain"],
    },
  },
  {
    regex: /\b(can't|won't|busy|no time|didn't have time|pass|no thanks)\b/i,
    flag: "Unsoftened refusal or defense",
    speechActCategory: "Declining Gracefully",
    nuance:
      "A bare 'I can't' or 'I'm busy' can sound abrupt. Face-saving refusals express appreciation first ('I'd love to / I appreciate the offer'), then state capacity neutrally or offer an alternative.",
    casual: {
      phrase: "I'd love to help, though my schedule is completely packed right now.",
      softeningWords: ["I'd love to", "though", "right now"],
    },
    neutral: {
      phrase: "I appreciate the offer, but I think I'll have to pass this time.",
      softeningWords: ["appreciate the offer", "I think I'll have to pass", "this time"],
    },
    formal: {
      phrase: "Unfortunately, I won't be able to commit to that—how about we reschedule for next week?",
      softeningWords: ["Unfortunately", "won't be able to", "how about we"],
    },
  },
  {
    regex: /^(yes|yeah|ok|okay|true|right|i agree)\.?$/i,
    flag: "Minimal agreement (missed rapport opportunity)",
    speechActCategory: "Agreeing & Validating",
    nuance:
      "A one-word 'Yes' or 'Okay' is polite enough, but adding specific validation ('I couldn't agree more, especially regarding...') builds strong rapport and bridges smoothly into your own ideas.",
    casual: {
      phrase: "You hit the nail on the head — that's exactly what I noticed too!",
      softeningWords: ["hit the nail on the head"],
    },
    neutral: {
      phrase: "That aligns completely with what I was thinking — and to build on your point...",
      softeningWords: ["aligns completely", "to build on your point"],
    },
    formal: {
      phrase: "I couldn't agree more, especially regarding how we structure the evidence.",
      softeningWords: ["couldn't agree more", "especially regarding"],
    },
  },
];

const SOFTENER_MARKERS = [
  "could you",
  "could you possibly",
  "would you",
  "would you mind",
  "would it be",
  "i was wondering",
  "if it's not too much trouble",
  "might",
  "perhaps",
  "though",
  "however",
  "respectfully",
  "fair point",
  "not entirely sure",
  "thank you",
  "thanks",
  "please",
  "appreciate",
  "appreciate the offer",
  "just to make sure",
  "rephrase",
  "gather my thoughts",
  "let me",
  "sorry to jump in",
  "excuse me for interrupting",
  "chime in",
  "hold that thought",
  "hit the nail on the head",
  "aligns completely",
  "couldn't agree more",
  "build on your point",
  "interesting",
  "perspective",
  "mind",
  "possibly",
  "unfortunately",
];

export function analyzePragmaticsLocally(
  userText: string,
  scenarioId: ScenarioId
): PolitenessAnalysis {
  const trimmed = userText.trim();
  const lower = trimmed.toLowerCase();

  const matchedPattern = BLUNT_PATTERNS.find((p) => p.regex.test(trimmed));
  const softenerCount = SOFTENER_MARKERS.filter((m) => lower.includes(m)).length;

  const isVeryShortCommand = trimmed.split(/\s+/).length <= 5 && !softenerCount && !trimmed.endsWith("?");

  if (matchedPattern && softenerCount === 0) {
    return {
      originalText: trimmed,
      toneLabel: "Overly Blunt",
      toneScore: 42,
      isBlunt: true,
      speechActCategory: matchedPattern.speechActCategory,
      flaggedPhrases: [matchedPattern.flag],
      culturalNuance: matchedPattern.nuance,
      casualPeerAlternative: matchedPattern.casual,
      neutralAlternative: matchedPattern.neutral,
      formalTeacherAlternative: matchedPattern.formal,
      encouragement:
        "Great job getting your thought out! Try adding one softening opener next time to ease the tone.",
      source: "local-engine",
    };
  }

  if (softenerCount >= 2) {
    return {
      originalText: trimmed,
      toneLabel: "Mindful & Diplomatic",
      toneScore: Math.min(96, 82 + softenerCount * 4),
      isBlunt: false,
      speechActCategory: matchedPattern?.speechActCategory,
      flaggedPhrases: [],
      culturalNuance:
        "Your phrasing balances clarity with warmth. Using hedges and polite modals invites the listener to collaborate rather than defend.",
      casualPeerAlternative: matchedPattern?.casual ?? {
        phrase: "That aligns completely with what I was thinking — let's try it!",
        softeningWords: ["aligns completely", "let's try"],
      },
      neutralAlternative: matchedPattern?.neutral ?? {
        phrase: "Absolutely, and to build on your point, we could test one quick example.",
        softeningWords: ["Absolutely", "to build on your point"],
      },
      formalTeacherAlternative: matchedPattern?.formal ?? {
        phrase: "I couldn't agree more; thank you for sharing that perspective.",
        softeningWords: ["couldn't agree more", "thank you"],
      },
      encouragement:
        "Wonderful! Your tone is calm, respectful, and natural for this setting.",
      source: "local-engine",
    };
  }

  if (isVeryShortCommand) {
    return {
      originalText: trimmed,
      toneLabel: "Overly Blunt",
      toneScore: 48,
      isBlunt: true,
      flaggedPhrases: ["Short, unbuffered statement"],
      culturalNuance:
        "Very brief statements without a greeting or softener can feel abrupt in English conversation, even when you mean well.",
      casualPeerAlternative: {
        phrase: `Hey, could we maybe look at that together? (${trimmed})`,
        softeningWords: ["Hey", "could we", "maybe"],
      },
      formalTeacherAlternative: {
        phrase: "Excuse me, would you mind if I asked a quick question about this?",
        softeningWords: ["Excuse me", "would you mind", "quick"],
      },
      encouragement:
        "You're expressing yourself directly — adding just 2-3 softening words will make it feel effortless.",
      source: "local-engine",
    };
  }

  const scenarioDefaults: Record<
    ScenarioId,
    {
      casual: { phrase: string; softeningWords: string[] };
      formal: { phrase: string; softeningWords: string[] };
    }
  > = {
    "group-discussion": {
      casual: {
        phrase: "I like where this is going — though maybe we could also include one quick example?",
        softeningWords: ["like where this is going", "though", "maybe"],
      },
      formal: {
        phrase: "That's a strong point; if I may add, a brief example might reinforce our argument.",
        softeningWords: ["strong point", "if I may add", "might"],
      },
    },
    "talking-to-teacher": {
      casual: {
        phrase: "Hey, could I check in with you about one part of the assignment?",
        softeningWords: ["could I", "check in"],
      },
      formal: {
        phrase: "I was wondering if you might have a moment to clarify one aspect of the assignment?",
        softeningWords: ["I was wondering if", "might have a moment", "clarify"],
      },
    },
    "presentation-qa": {
      casual: {
        phrase: "Great question! Let me think for a second — here's how I see it.",
        softeningWords: ["Great question", "Let me think"],
      },
      formal: {
        phrase: "Thank you for that thoughtful question. Let me take a moment to address it clearly.",
        softeningWords: ["Thank you", "thoughtful", "take a moment"],
      },
    },
    "asking-clarification": {
      casual: {
        phrase: "Just to make sure I'm following, did you mean Thursday afternoon?",
        softeningWords: ["Just to make sure", "did you mean"],
      },
      formal: {
        phrase: "To ensure I'm aligned with the team, could you clarify what the Thursday deadline covers?",
        softeningWords: ["To ensure", "could you clarify"],
      },
    },
    "hs-deadline-extension": {
      casual: {
        phrase: "Hey, our file crashed — would it be okay if we sent the final slides by tomorrow morning?",
        softeningWords: ["would it be okay if", "tomorrow morning"],
      },
      formal: {
        phrase: "I was wondering if it might be possible to have until tomorrow morning to submit; we've rebuilt 80% of the slides.",
        softeningWords: ["I was wondering if", "might be possible", "rebuilt 80%"],
      },
    },
    "hs-grading-rubric": {
      casual: {
        phrase: "Thanks for the feedback — could you give me a quick tip on how to strengthen my transitions?",
        softeningWords: ["Thanks for", "could you give me", "quick tip"],
      },
      formal: {
        phrase: "I'd really appreciate a quick tip on what you meant by 'stronger transitions' so I can improve next time.",
        softeningWords: ["I'd really appreciate", "quick tip", "improve next time"],
      },
    },
    "hs-decline-idea": {
      casual: {
        phrase: "I love the energy, though with two days left, maybe we could try a shorter 1-minute clip instead?",
        softeningWords: ["love the energy", "though", "maybe we could"],
      },
      formal: {
        phrase: "That's a creative direction; however, given our timeline, perhaps we could focus on the core slides first.",
        softeningWords: ["creative direction", "however", "perhaps we could"],
      },
    },
    "hs-pacing-discussion": {
      casual: {
        phrase: "Sorry to jump in — we have 5 minutes left! Minh, would you like to share your thoughts?",
        softeningWords: ["Sorry to jump in", "would you like to"],
      },
      formal: {
        phrase: "Excuse me for interrupting, just to keep us on track with our time, shall we hear from everyone first?",
        softeningWords: ["Excuse me", "just to keep us on track", "shall we"],
      },
    },
    "hs-tough-qa": {
      casual: {
        phrase: "That's a really fair point. Let me take a moment to think — here's what our survey showed.",
        softeningWords: ["fair point", "Let me take a moment"],
      },
      formal: {
        phrase: "Thank you for raising that question. From what we've researched so far, we'd love to expand the sample size.",
        softeningWords: ["Thank you for raising", "From what we've researched"],
      },
    },
    "hs-clarify-repair": {
      casual: {
        phrase: "Sorry, could you repeat that part a bit slower? Also, let me rephrase what I just said.",
        softeningWords: ["Sorry", "could you repeat", "let me rephrase"],
      },
      formal: {
        phrase: "Just to be sure I heard you right, would you mind repeating step 3 once more?",
        softeningWords: ["Just to be sure", "would you mind", "once more"],
      },
    },
    "hs-turn-down-invite": {
      casual: {
        phrase: "I'd love to, really, but I'm swamped with homework today — count me in next time!",
        softeningWords: ["I'd love to", "really", "count me in next time"],
      },
      formal: {
        phrase: "Thank you so much for inviting me; unfortunately I need to catch up on studying tonight, though I'd love to join next time.",
        softeningWords: ["Thank you so much", "unfortunately", "next time"],
      },
    },
    "hs-borrow-notes": {
      casual: {
        phrase: "If you're not too busy, could you share a photo of today's notes? No rush at all!",
        softeningWords: ["If you're not too busy", "could you share", "No rush at all"],
      },
      formal: {
        phrase: "Whenever you have a free moment, would you mind sharing the notes from the last section?",
        softeningWords: ["Whenever you have", "would you mind"],
      },
    },
    "rw-interview": {
      casual: {
        phrase: "One strength I bring is calm teamwork — here's a quick example from my club.",
        softeningWords: ["One strength", "quick example"],
      },
      formal: {
        phrase: "Thank you for having me; one key strength I bring is organized leadership under tight timelines.",
        softeningWords: ["Thank you for having me", "one key strength"],
      },
    },
    "rw-directions": {
      casual: {
        phrase: "Excuse me, could you point me toward the Central Library? Just to confirm, is it left at the light?",
        softeningWords: ["Excuse me", "could you point me", "Just to confirm"],
      },
      formal: {
        phrase: "Pardon me, would you mind letting me know which bus goes to the Central Library?",
        softeningWords: ["Pardon me", "would you mind"],
      },
    },
    "rw-ordering-shopping": {
      casual: {
        phrase: "Hi! Could I please get an iced matcha latte? Also, how much is the croissant?",
        softeningWords: ["Hi", "Could I please get"],
      },
      formal: {
        phrase: "Excuse me, would it be possible to exchange this item for a medium size? Thank you!",
        softeningWords: ["Excuse me", "would it be possible", "Thank you"],
      },
    },
    "rw-small-talk": {
      casual: {
        phrase: "Hey! Yeah, that talk was super interesting — by the way, what brought you to this event?",
        softeningWords: ["super interesting", "by the way"],
      },
      formal: {
        phrase: "It's lovely to meet you! I really enjoyed that session — how are you finding the program so far?",
        softeningWords: ["lovely to meet you", "really enjoyed"],
      },
    },
    "rw-unexpected": {
      casual: {
        phrase: "Thank you so much for waiting — my train stalled, and I'm 5 minutes away!",
        softeningWords: ["Thank you so much", "for waiting"],
      },
      formal: {
        phrase: "I really appreciate your patience; I apologize for the delay and here is how I can catch up right away.",
        softeningWords: ["I really appreciate", "I apologize for"],
      },
    },
  };

  return {
    originalText: trimmed,
    toneLabel: "Neutral / Direct",
    toneScore: 72,
    isBlunt: false,
    flaggedPhrases: [],
    culturalNuance:
      "Your message is clear and polite enough for everyday conversation. Adding one gentle softener can elevate it further in formal or sensitive moments.",
    casualPeerAlternative: scenarioDefaults[scenarioId].casual,
    formalTeacherAlternative: scenarioDefaults[scenarioId].formal,
    encouragement: "Clear and steady! Notice how small softening words add extra warmth.",
    source: "local-engine",
  };
}

export function generateLocalCoachReply(
  userText: string,
  scenarioId: ScenarioId,
  analysis: PolitenessAnalysis
): string {
  const lower = userText.toLowerCase();

  if (scenarioId === "group-discussion") {
    if (lower.includes("data") || lower.includes("chart") || lower.includes("slide")) {
      return analysis.isBlunt
        ? "Whoa, okay — I hear you on the data! Maybe if we pair one clean chart with the story, both sides win. Which metric feels clearest to you?"
        : "Ooh, I really like that balance! Keeping one key chart alongside the story keeps it engaging without overwhelming people. Which stat should we highlight?";
    }
    return "That makes a lot of sense. How should we divide the opening two minutes so we both feel comfortable presenting?";
  }

  if (scenarioId === "talking-to-teacher") {
    if (lower.includes("extension") || lower.includes("extra") || lower.includes("friday") || lower.includes("day")) {
      return analysis.isBlunt
        ? "I appreciate you coming by. I can consider a short extension, though it helps if you let me know what part you're refining. What's left on your draft?"
        : "Of course — thank you for asking ahead of time! Taking two extra days to strengthen your analysis sounds very reasonable. Which section are you focusing on?";
    }
    return "I'm glad you brought that up. Walk me through what feels most challenging in your draft right now, and we'll break it down together.";
  }

  if (scenarioId === "presentation-qa") {
    if (lower.includes("moment") || lower.includes("think") || lower.includes("question") || lower.includes("clarify")) {
      return "Take your time! Yes, I was specifically curious about the Q2 dip on that chart — was that seasonal or related to the rollout?";
    }
    return "Thanks for addressing that. Follow-up question: if you had one more month on this project, what would you test next?";
  }

  if (scenarioId === "hs-deadline-extension") {
    return analysis.isBlunt
      ? "I hear that you ran into trouble, though a bare demand doesn't tell me your plan. Show me what's finished so far and propose a realistic check-in time."
      : "Thank you for being upfront and sharing your progress. Since you've rebuilt most of it, submitting by 8:30 AM tomorrow works — just send me a quick update tonight.";
  }

  if (scenarioId === "hs-grading-rubric") {
    return analysis.isBlunt
      ? "I understand grades can feel frustrating, though let's look at the rubric calmly together. Which specific criterion would you like to review first?"
      : "I'm really glad you asked! Stronger transitions just mean connecting your topic sentences back to your thesis. Want to try revising one paragraph together?";
  }

  if (scenarioId === "hs-decline-idea") {
    return analysis.isBlunt
      ? "Whoa, okay — I put a lot of excitement into that idea! What part feels too big for our timeline, and how could we scale it down?"
      : "Haha fair enough, a full movie plus a website is pretty ambitious for Monday! A 1-minute intro clip sounds way more doable — want to draft the script?";
  }

  if (scenarioId === "hs-pacing-discussion") {
    return analysis.isBlunt
      ? "Oh—sorry, I didn't realize I was rambling! Go ahead, what should we focus on next?"
      : "Oh, good call on the time! Thanks for keeping us on track — Minh, what do you think we should put on the main poster?";
  }

  if (scenarioId === "hs-tough-qa") {
    return analysis.isBlunt
      ? "Hmm, even if it seems obvious, the rubric asks for evidence. Take a breath — how would you test this with a larger group next time?"
      : "Great answer — acknowledging the sample size honestly shows real maturity. Would you pair it with teacher interviews in a follow-up study?";
  }

  if (scenarioId === "hs-clarify-repair") {
    return analysis.isBlunt
      ? "No worries, I'll slow down a bit. So step 3 is logging the baseline pH — did you want to double-check step 4 too?"
      : "Got it, thanks for clarifying! Yes, we log the baseline pH first, add buffer B, and only skip step 4 if it stays clear. Ready to start?";
  }

  if (scenarioId === "hs-turn-down-invite") {
    return analysis.isBlunt
      ? "Oh, alright... maybe another time then. Good luck with whatever you've got going on!"
      : "Aw, totally get it — bio review is no joke! We'll definitely grab bubble tea next Friday after the quiz. Good luck tonight!";
  }

  if (scenarioId === "hs-borrow-notes") {
    return analysis.isBlunt
      ? "Sure, I guess I can send them later tonight. Hope everything's okay!"
      : "Of course! Glad you're feeling better — I'll snap a clear photo of the last two pages right after lunch and text it over.";
  }

  if (scenarioId === "rw-interview") {
    return analysis.isBlunt
      ? "I appreciate your honesty! Tell me a specific story though — when did you show that quality in a team or class?"
      : "That's a really compelling example! Follow-up question: how do you handle a moment when a teammate disagrees with your plan?";
  }

  if (scenarioId === "rw-directions") {
    return analysis.isBlunt
      ? "Sure—walk two blocks down Elm Street and turn left. Want me to repeat the bus number?"
      : "Happy to help! Yes, take the 24 bus two stops, or walk straight past the park and turn left at the clock tower. Does that make sense?";
  }

  if (scenarioId === "rw-ordering-shopping") {
    return analysis.isBlunt
      ? "Got it. Coming right up — anything else?"
      : "You got it! One iced matcha with oat milk, and the almond croissant is $3.75. Would you like it warmed up?";
  }

  if (scenarioId === "rw-small-talk") {
    return analysis.isBlunt
      ? "Oh, gotcha. Well, let me know if you want to compare notes later!"
      : "Haha yeah, I'm actually in the robotics club! We meet on Thursdays — what kind of projects are you into?";
  }

  if (scenarioId === "rw-unexpected") {
    return analysis.isBlunt
      ? "Alright, thanks for letting me know. Come to the front desk when you get here and we'll sort it out."
      : "No worries at all — thank you for letting us know! Take your time getting here safely, and we'll have a fresh badge ready at check-in.";
  }

  // asking-clarification
  if (lower.includes("eod") || lower.includes("okr") || lower.includes("mean") || lower.includes("clarify") || lower.includes("follow")) {
    return "Oh, good catch! 'EOD' just means End of Day — so 5 PM Thursday, and OKRs are our quarterly goals. Does that timeline feel doable for your section?";
  }
  return "Got it — happy to break that down. Basically, we're prioritizing the user feedback summary before Thursday afternoon. How is your bandwidth looking?";
}
