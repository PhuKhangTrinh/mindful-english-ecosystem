import { PolitenessAnalysis, ScenarioId } from "@/types";

interface BluntPattern {
  regex: RegExp;
  flag: string;
  nuance: string;
  casual: { phrase: string; softeningWords: string[] };
  formal: { phrase: string; softeningWords: string[] };
}

const BLUNT_PATTERNS: BluntPattern[] = [
  {
    regex: /\b(give me|send me|hand me|show me)\b/i,
    flag: "Direct imperative command",
    nuance:
      "Starting with a bare imperative ('Give me / Send me') can sound demanding in English. Adding a modal ('could you') or time cushion ('when you get a chance') signals respect.",
    casual: {
      phrase: "Hey, could you send that over when you get a chance?",
      softeningWords: ["could you", "when you get a chance"],
    },
    formal: {
      phrase: "Would you mind sharing that with me whenever it's convenient?",
      softeningWords: ["Would you mind", "whenever it's convenient"],
    },
  },
  {
    regex: /\b(you're wrong|that's wrong|no,|disagree|bad idea|terrible idea|makes no sense)\b/i,
    flag: "Unbuffered disagreement",
    nuance:
      "Flatly rejecting someone's point ('You're wrong' / 'No') can create defensiveness. Validating their perspective first ('I see your point, though...') keeps the conversation collaborative.",
    casual: {
      phrase: "I see where you're coming from, though I'm wondering if we could try another angle.",
      softeningWords: ["I see where you're coming from", "though", "I'm wondering if"],
    },
    formal: {
      phrase: "That's an interesting perspective; however, I wonder if we might also consider an alternative.",
      softeningWords: ["interesting perspective", "however", "I wonder if we might"],
    },
  },
  {
    regex: /\b(extend|deadline|more time|extra days)\b/i,
    flag: "Direct deadline request",
    nuance:
      "When asking a teacher or lead for more time, framing it as a tentative question ('I was wondering if it might be possible...') shows awareness of their schedule.",
    casual: {
      phrase: "Hey, would it be okay if I took an extra day or two to polish this?",
      softeningWords: ["would it be okay if", "polish this"],
    },
    formal: {
      phrase: "I was wondering if it might be possible to have a brief extension until Friday so I can submit my best work.",
      softeningWords: ["I was wondering if", "might be possible", "brief"],
    },
  },
  {
    regex: /\b(don't understand|don't get it|speak slower|repeat that|what\?)\b/i,
    flag: "Abrupt clarification request",
    nuance:
      "Saying 'Speak slower' or 'I don't get it' can sound like you're blaming the speaker. Owning the check-in ('Just to make sure I follow...') feels warm and confident.",
    casual: {
      phrase: "Sorry, could you quickly walk me through that last part again?",
      softeningWords: ["Sorry", "could you quickly", "walk me through"],
    },
    formal: {
      phrase: "Just to make sure I'm following completely, would you mind clarifying that point once more?",
      softeningWords: ["Just to make sure", "would you mind", "once more"],
    },
  },
  {
    regex: /\b(can't|won't|busy|no time|didn't have time)\b/i,
    flag: "Unsoftened refusal or defense",
    nuance:
      "A bare 'I can't' or 'I didn't have time' can sound abrupt. Pairing a brief appreciation or calm boundary ('My plate is quite full right now') maintains goodwill.",
    casual: {
      phrase: "I'd love to help, though my plate is pretty full right now — could we look at it tomorrow?",
      softeningWords: ["I'd love to", "though", "pretty full", "could we"],
    },
    formal: {
      phrase: "Thank you for raising that; I didn't cover it in this slide, and I'd be glad to follow up with the details.",
      softeningWords: ["Thank you for raising that", "I'd be glad to"],
    },
  },
];

const SOFTENER_MARKERS = [
  "could you",
  "would you",
  "would it be",
  "i was wondering",
  "might",
  "perhaps",
  "though",
  "however",
  "thank you",
  "thanks",
  "please",
  "appreciate",
  "just to make sure",
  "let me",
  "interesting",
  "perspective",
  "mind",
  "possibly",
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
      flaggedPhrases: [matchedPattern.flag],
      culturalNuance: matchedPattern.nuance,
      casualPeerAlternative: matchedPattern.casual,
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
      flaggedPhrases: [],
      culturalNuance:
        "Your phrasing balances clarity with warmth. Using hedges and polite modals invites the listener to collaborate rather than defend.",
      casualPeerAlternative: matchedPattern?.casual ?? {
        phrase: "That sounds great — let's try it that way and see how it feels!",
        softeningWords: ["sounds great", "let's try"],
      },
      formalTeacherAlternative: matchedPattern?.formal ?? {
        phrase: "Thank you for sharing that; I appreciate the opportunity to explore this together.",
        softeningWords: ["Thank you", "appreciate"],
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
