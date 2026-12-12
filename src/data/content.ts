import {
  AccentPreset,
  ConfidenceLogEntry,
  Flashcard,
  InspirationalQuote,
  PragmaticPhraseEntry,
  Scenario,
} from "@/types";

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: "us-warm",
    label: "American English — Warm & Friendly",
    badge: "US Accent",
    styleTag: "Warm / Friendly",
    locale: "en-US",
    fallbackLocales: ["en-CA", "en-GB"],
    voiceHints: ["Samantha", "Aria", "Jenny", "Google US English", "Natural"],
    pitch: 1.02,
    culturalTip:
      "US conversational style values upbeat warmth ('I'd love to...', 'Hey, quick question').",
  },
  {
    id: "us-academic",
    label: "American English — Clear & Academic",
    badge: "US Accent",
    styleTag: "Clear / Academic",
    locale: "en-US",
    fallbackLocales: ["en-CA", "en-GB"],
    voiceHints: ["Guy", "Davis", "Alex", "Microsoft David", "Google US English"],
    pitch: 0.98,
    culturalTip:
      "US academic style pairs clear, direct structure with polite hedging ('I'm wondering if...').",
  },
  {
    id: "uk-polite",
    label: "British English — Polite & Measured",
    badge: "UK Accent",
    styleTag: "Polite / Measured",
    locale: "en-GB",
    fallbackLocales: ["en-AU", "en-US"],
    voiceHints: ["Sonia", "Libby", "Kate", "Google UK English Female"],
    pitch: 1.0,
    culturalTip:
      "UK style often softens requests with understatement ('Could you possibly...', 'a bit').",
  },
  {
    id: "uk-formal",
    label: "British English — Crisp & Formal",
    badge: "UK Accent",
    styleTag: "Crisp / Formal",
    locale: "en-GB",
    fallbackLocales: ["en-AU", "en-US"],
    voiceHints: ["Ryan", "Daniel", "George", "Google UK English Male"],
    pitch: 0.97,
    culturalTip:
      "Formal UK registers favor modal distance ('Would you mind...', 'Perhaps we might...').",
  },
  {
    id: "au-casual",
    label: "Australian English — Casual & Approachable",
    badge: "AU Accent",
    styleTag: "Casual / Approachable",
    locale: "en-AU",
    fallbackLocales: ["en-NZ", "en-GB", "en-US"],
    voiceHints: ["Natasha", "William", "Karen", "Catherine", "Australia"],
    pitch: 1.0,
    culturalTip:
      "Australian style is relaxed and egalitarian — friendly openers go a long way.",
  },
  {
    id: "global-clear",
    label: "International English — Clear Global",
    badge: "Global Accent",
    styleTag: "Clear / Global",
    locale: "en-IN",
    fallbackLocales: ["en-SG", "en-GB", "en-US"],
    voiceHints: ["Neerja", "Prabhat", "Heera", "Rishi", "Luna", "India", "Singapore"],
    pitch: 1.0,
    culturalTip:
      "Global English prioritizes clarity, steady pacing, and mutual respect across cultures.",
  },
];

export const SCENARIOS: Scenario[] = [
  {
    id: "group-discussion",
    category: "Core Scenarios",
    title: "Group Discussion",
    subtitle: "Collaborate & disagree respectfully in a seminar or team project",
    partnerRole: "Classmate (Maya)",
    partnerName: "Maya",
    openingMessage:
      "Hey! For our sustainability presentation, I think we should skip the data slides and just tell a story. What do you think?",
    focusStrategy: "Softening disagreement with 'Yes, and...' or hedging",
    suggestedStarters: [
      "I like that idea, though I wonder if we could keep one key chart.",
      "You're wrong, we need data.",
      "Give me a second to think about that.",
    ],
  },
  {
    id: "talking-to-teacher",
    category: "Core Scenarios",
    title: "Talking to a Teacher",
    subtitle: "Ask for an extension, feedback, or office-hours support",
    partnerRole: "Professor Chen",
    partnerName: "Prof. Chen",
    openingMessage:
      "Come on in! Thanks for stopping by during office hours. How is your research draft coming along?",
    focusStrategy: "Modal verbs & indirect requests ('Would it be possible...')",
    suggestedStarters: [
      "I was wondering if it might be possible to have two extra days on the draft.",
      "Extend my deadline until Friday.",
      "I don't understand the rubric at all.",
    ],
  },
  {
    id: "presentation-qa",
    category: "Core Scenarios",
    title: "Presentation Q&A",
    subtitle: "Handle tough audience questions calmly without rushing",
    partnerRole: "Audience Member (Alex)",
    partnerName: "Alex",
    openingMessage:
      "Thanks for the talk. Your third slide showed a 15% drop, but didn't explain why. Why did you leave that out?",
    focusStrategy: "Buying thinking time & validating the question",
    suggestedStarters: [
      "That's a great question. Let me take a moment to address that.",
      "I didn't have time, okay?",
      "Could you clarify which metric you're referring to?",
    ],
  },
  {
    id: "asking-clarification",
    category: "Core Scenarios",
    title: "Asking for Clarification",
    subtitle: "Seek clarity when someone speaks fast or uses unfamiliar terms",
    partnerRole: "Project Lead (Sam)",
    partnerName: "Sam",
    openingMessage:
      "So we'll pivot the sprint deliverables to align with the Q3 OKRs before EOD Thursday. Sound good?",
    focusStrategy: "Owned confusion ('Just to make sure I follow...') vs. blaming",
    suggestedStarters: [
      "Just to make sure I'm on the same page, what does EOD Thursday mean for my part?",
      "Speak slower, I don't get it.",
      "What? Repeat that.",
    ],
  },
  {
    id: "hs-deadline-extension",
    category: "Teacher / Academic",
    title: "Requesting a Deadline Extension",
    subtitle: "Explain technical trouble or heavy exam load with accountability",
    partnerRole: "High-School Teacher (Ms. Carter)",
    partnerName: "Ms. Carter",
    openingMessage:
      "I noticed your group's presentation slides aren't uploaded yet, and the deadline is in two hours. What's going on?",
    focusStrategy: "Polite requests, hedging, and accountability instead of blunt excuses",
    mindfulPauses: [
      "I was wondering if it might be possible...",
      "Thank you for understanding.",
      "Let me explain where we are right now...",
    ],
    suggestedStarters: [
      "I was wondering if it might be possible to submit by tomorrow morning — our file crashed, and we've rebuilt 80% of it.",
      "My laptop broke so I need more time.",
      "Give us until Friday.",
    ],
  },
  {
    id: "hs-grading-rubric",
    category: "Teacher / Academic",
    title: "Clarifying Grading Criteria / Rubric",
    subtitle: "Understand feedback or a score without sounding defensive",
    partnerRole: "English Teacher (Mr. Patel)",
    partnerName: "Mr. Patel",
    openingMessage:
      "Hi! Thanks for staying after class. I handed back your essay earlier — did you want to go over the rubric together?",
    focusStrategy: "Constructive clarification and respectful questioning instead of 'Why did I get this score?'",
    mindfulPauses: [
      "Could you clarify what you meant by...?",
      "I'd really appreciate a quick tip on...",
      "Let me make sure I've got this right...",
    ],
    suggestedStarters: [
      "Could you clarify what you meant by 'stronger transitions' so I can improve my next essay?",
      "Why did I get such a low score?",
      "Your grading makes no sense.",
    ],
  },
  {
    id: "hs-decline-idea",
    category: "Group Work / Peer",
    title: "Politely Declining a Teammate's Idea",
    subtitle: "Redirect an off-topic or unrealistic timeline idea smoothly",
    partnerRole: "Enthusiastic Teammate (Leo)",
    partnerName: "Leo",
    openingMessage:
      "Ooh, I have an awesome idea! What if we film a 10-minute short movie AND build a live website before Monday?",
    focusStrategy: "Softening disagreement and co-creating alternatives instead of 'That won't work'",
    mindfulPauses: [
      "Let me see...",
      "I like the direction, though maybe we could...",
      "What if we also consider...?",
    ],
    suggestedStarters: [
      "I love the creativity, though with only two days left, maybe we could film a 1-minute intro clip instead?",
      "That won't work, it's way too unrealistic.",
      "Your idea is bad.",
    ],
  },
  {
    id: "hs-pacing-discussion",
    category: "Group Work / Peer",
    title: "Pacing Discussion & Inviting Teammates",
    subtitle: "Keep time on track and invite quiet peers into the conversation",
    partnerRole: "Talkative Teammate (Chloe)",
    partnerName: "Chloe",
    openingMessage:
      "And then for the poster color, I was thinking pastel blue—or maybe neon green? Oh, that reminds me of this video I saw yesterday...",
    focusStrategy: "Polite interruption, time-keeping, and inclusive turn-taking",
    mindfulPauses: [
      "Sorry to jump in here, just to keep us on track...",
      "Would you like to share your thoughts on this?",
      "Let's pause and check our time...",
    ],
    suggestedStarters: [
      "Sorry to jump in here, just to keep us on track — we have 5 minutes left. Minh, would you like to share your thoughts?",
      "Stop talking, we're off topic.",
      "We don't have time for your story.",
    ],
  },
  {
    id: "hs-tough-qa",
    category: "High Pressure",
    title: "Handling Tough Presentation Q&A",
    subtitle: "Respond to an unexpected follow-up question without panicking",
    partnerRole: "Peer Reviewer (Jordan)",
    partnerName: "Jordan",
    openingMessage:
      "Interesting presentation! Quick challenge: your survey only had 12 students, so how can you be sure your conclusion applies to the whole school?",
    focusStrategy: "Buying thinking time calmly instead of panicking or saying 'I don't know'",
    mindfulPauses: [
      "That's an interesting question.",
      "Let me take a moment to think...",
      "From what I've researched so far...",
    ],
    suggestedStarters: [
      "That's a really fair point. Let me take a moment to think — from what we've researched so far, it's a small sample we'd love to expand.",
      "I don't know, okay?",
      "Because it's obvious.",
    ],
  },
  {
    id: "hs-clarify-repair",
    category: "High Pressure",
    title: "Clarifying or Repairing a Slip",
    subtitle: "Ask for slower repetition or smoothly rephrase a slip of the tongue",
    partnerRole: "Science Lab Partner (Tessa)",
    partnerName: "Tessa",
    openingMessage:
      "Alright, so calibrate the pipette first, log the baseline pH before adding buffer B, and skip step 4 unless the solution turns cloudy. Wait—did you say we skip step 3?",
    focusStrategy: "Repair strategies, asking for repetition politely, and self-correction",
    mindfulPauses: [
      "Sorry, could you say that a bit slower for me?",
      "Let me rephrase that—what I meant was...",
      "Just to be sure I heard you right...",
    ],
    suggestedStarters: [
      "Let me rephrase that — what I meant was step 4! Also, could you repeat the buffer part a bit slower?",
      "Speak slower, I didn't hear you.",
      "No, listen to me.",
    ],
  },
  {
    id: "hs-turn-down-invite",
    category: "Social / School Life",
    title: "Turning Down an Invite Politely",
    subtitle: "Decline a hangout warmheartedly when you need rest or study time",
    partnerRole: "Friendly Classmate (Mia)",
    partnerName: "Mia",
    openingMessage:
      "Hey! A bunch of us are grabbing bubble tea and hitting the arcade right after school. You're coming with us, right?",
    focusStrategy: "Warm, natural refusal with appreciation instead of a cold 'No, I can't'",
    mindfulPauses: [
      "I'd love to, really, but...",
      "I'm swamped with homework today.",
      "Count me in next time!",
    ],
    suggestedStarters: [
      "I'd love to, really, but I'm swamped with bio review today — count me in next time!",
      "No, I can't. I'm busy.",
      "I don't want to go.",
    ],
  },
  {
    id: "hs-borrow-notes",
    category: "Social / School Life",
    title: "Asking a Favor or Borrowing Notes",
    subtitle: "Ask a classmate for missed notes without sounding demanding",
    partnerRole: "Classmate (Noah)",
    partnerName: "Noah",
    openingMessage:
      "Hey! Just packing up after history class. I saw you had to step out early for the nurse's office — feeling okay?",
    focusStrategy: "Non-demanding requests and casual politeness instead of 'Send me the notes'",
    mindfulPauses: [
      "If you're not too busy...",
      "Could you share your notes?",
      "No rush at all!",
    ],
    suggestedStarters: [
      "Thanks for asking, much better now! If you're not too busy, could you share a photo of the last page of notes? No rush at all!",
      "Send me the notes.",
      "Give me your notebook.",
    ],
  },
  {
    id: "rw-interview",
    category: "Real-World & Everyday",
    title: "Job / Club / Scholarship Interview",
    subtitle: "Introduce strengths, answer 'Why should we pick you?', and handle tough questions",
    partnerRole: "Interviewer (Elena)",
    partnerName: "Elena",
    openingMessage:
      "Welcome! Thanks for coming in today. To start us off, tell me a bit about yourself and why you're excited about this role.",
    focusStrategy: "Confident storytelling ('One strength I bring...') + calm pausing on tough questions",
    mindfulPauses: [
      "Thank you for asking that — let me organize my thoughts...",
      "That's a great question. One example that comes to mind is...",
      "I'd love to share how that experience shaped my skills...",
    ],
    suggestedStarters: [
      "Thank you for having me! One strength I bring is organizing team projects calmly, which I practiced as a club coordinator.",
      "I don't know, I just want this scholarship.",
      "Pick me because I'm hardworking.",
    ],
  },
  {
    id: "rw-directions",
    category: "Real-World & Everyday",
    title: "Asking for & Confirming Directions",
    subtitle: "Get to a place, check bus/walking routes, and confirm understanding",
    partnerRole: "Local Commuter (David)",
    partnerName: "David",
    openingMessage:
      "Sure, I know the area well! Which building or bus stop are you trying to reach?",
    focusStrategy: "Polite openers ('Excuse me, could you help me...') + confirming back ('So I turn left at...')",
    mindfulPauses: [
      "Just to make sure I heard you right...",
      "So if I walk two blocks straight, then...",
      "Thank you so much for your help!",
    ],
    suggestedStarters: [
      "Excuse me, could you tell me how to get to the Central Library? Just to confirm, is it the 24 bus?",
      "Tell me where the library is.",
      "Speak slower, I don't know this street.",
    ],
  },
  {
    id: "rw-ordering-shopping",
    category: "Real-World & Everyday",
    title: "Ordering Food, Shopping & Service",
    subtitle: "Order at a cafe, ask prices/options, or politely request an exchange",
    partnerRole: "Barista / Staff (Hannah)",
    partnerName: "Hannah",
    openingMessage:
      "Hi there! Welcome to Cedar Cafe. What can I get started for you today, or are you looking for something specific?",
    focusStrategy: "Softened requests ('Could I have...', 'Would it be possible to exchange...')",
    mindfulPauses: [
      "Could I take a quick look at...",
      "Would it be possible to swap this for...",
      "No problem at all, thank you!",
    ],
    suggestedStarters: [
      "Hi! Could I please get an iced matcha latte with oat milk? Also, how much is the almond croissant?",
      "Give me a coffee now.",
      "This shirt is wrong. Change it.",
    ],
  },
  {
    id: "rw-small-talk",
    category: "Real-World & Everyday",
    title: "Small Talk & Making Friends",
    subtitle: "Start a friendly chat, keep it flowing, and switch topics naturally",
    partnerRole: "New Classmate (Liam)",
    partnerName: "Liam",
    openingMessage:
      "Hey! Is this seat taken? That lecture on climate tech was pretty intense, huh?",
    focusStrategy: "Warm agreement + open follow-up questions ('By the way, how did you get into...')",
    mindfulPauses: [
      "That's so true! Speaking of that...",
      "By the way, what do you usually...",
      "It's really nice chatting with you!",
    ],
    suggestedStarters: [
      "Not at all, feel free! Yeah, it was super interesting — by the way, are you in the robotics club too?",
      "Yes. It was okay.",
      "I don't want to talk.",
    ],
  },
  {
    id: "rw-unexpected",
    category: "Real-World & Everyday",
    title: "Handling Unexpected Situations",
    subtitle: "Navigate running late, losing an item, or tech/communication hiccups",
    partnerRole: "Event Coordinator (Omar)",
    partnerName: "Omar",
    openingMessage:
      "Hey! We're just starting check-in for the workshop. Everything alright on your end?",
    focusStrategy: "Calm ownership + solution focus ('I apologize for the delay — here is what I can do...')",
    mindfulPauses: [
      "I really appreciate your patience...",
      "Here's what happened, and how we can fix it...",
      "Thank you so much for helping me sort this out.",
    ],
    suggestedStarters: [
      "Thank you for checking in! I'm running about 10 minutes late because my train stalled — I'll be right there.",
      "I'm late, wait for me.",
      "I lost my badge. Fix it.",
    ],
  },
];

export const SILENCE_FILLER_PHRASES = [
  "Give me just a second to gather my thoughts on that.",
  "Let me gather my thoughts for a second...",
  "That's an interesting perspective — let me think about how to phrase this.",
  "I want to make sure I answer this thoughtfully...",
  "Just to make sure I'm following you, do you mean...?",
  "Let me pause and organize my main point.",
];

export const FLASHCARDS: Flashcard[] = [
  // 1. Disagreeing Politely (Mitigating Face-Threatening Acts)
  {
    id: "fc-disagree-1",
    category: "Disagreeing Politely",
    directBlunt: "Your idea won't work.",
    mindfulPeer:
      "I see where you're coming from, though I look at it a bit differently...",
    mindfulNeutral:
      "That's a fair point; however, we might also want to consider the timeline.",
    mindfulFormal:
      "Respectfully, I have a slightly different take on this approach.",
    usageContext:
      "Group projects, team brainstorming, or seminar debates when you need to challenge an idea without shutting down a teammate.",
    culturalNote:
      "Mitigates face-threatening disagreement by validating the speaker's intent first before introducing a hedged counterpoint.",
    quizSentence:
      "I see where you're coming from, ___ I look at it a bit differently.",
    quizBlankAnswer: "though",
    quizOptions: ["though", "obviously", "wrong", "never"],
  },
  {
    id: "fc-disagree-2",
    category: "Disagreeing Politely",
    directBlunt: "No, that's incorrect.",
    mindfulPeer:
      "I'm not entirely sure that would work in this case because of the deadline.",
    mindfulNeutral:
      "That's a fair point; however, we might also want to consider the budget data.",
    mindfulFormal:
      "If I may offer another perspective, the recent findings suggest a different conclusion.",
    usageContext:
      "Correcting a factual point or feasibility assumption in class or a meeting.",
    culturalNote:
      "Phrases like 'not entirely sure' and 'however, we might also' lower defensiveness and invite collaborative problem-solving.",
    quizSentence:
      "That's a fair point; ___, we might also want to consider the cost.",
    quizBlankAnswer: "however",
    quizOptions: ["however", "wrongly", "force", "deny"],
  },

  // 2. Making Requests (Softening & Indirectness)
  {
    id: "fc-request-1",
    category: "Making Requests",
    directBlunt: "Help me with this.",
    mindfulPeer:
      "Could you possibly give me a hand with this section when you're free?",
    mindfulNeutral:
      "Would you mind walking me through how you structured this slide?",
    mindfulFormal:
      "I was wondering if you could spare a few minutes to review my draft.",
    usageContext:
      "Asking a classmate, colleague, or instructor for help, feedback, or shared resources.",
    culturalNote:
      "Indirect modals ('Could you possibly', 'I was wondering if') give the listener autonomy and reduce pressure.",
    quizSentence:
      "Would you ___ walking me through the second step once more?",
    quizBlankAnswer: "mind",
    quizOptions: ["mind", "must", "give", "want"],
  },
  {
    id: "fc-request-2",
    category: "Making Requests",
    directBlunt: "Change the meeting time.",
    mindfulPeer:
      "Hey, could we maybe push our check-in back by 30 minutes?",
    mindfulNeutral:
      "If it's not too much trouble, could we move our meeting to Thursday?",
    mindfulFormal:
      "I was wondering if you could spare a few minutes to discuss an alternative schedule.",
    usageContext:
      "Requesting a schedule adjustment, extension, or extra support without sounding demanding.",
    culturalNote:
      "Adding a low-imposition cushion ('If it's not too much trouble') signals awareness of the other person's time.",
    quizSentence:
      "If it's not too much ___, could we review the slides together tomorrow?",
    quizBlankAnswer: "trouble",
    quizOptions: ["trouble", "urgent", "forced", "told"],
  },

  // 3. Interrupting Politely & Holding the Floor
  {
    id: "fc-interrupt-1",
    category: "Interrupting & Holding Floor",
    directBlunt: "Wait, stop talking. I have something to say.",
    mindfulPeer:
      "Sorry to jump in, but just to add onto that — we saw the same trend!",
    mindfulNeutral:
      "Before we move on, could I chime in for a second with one quick example?",
    mindfulFormal:
      "Excuse me for interrupting—may I quickly clarify one thing?",
    usageContext:
      "Fast-paced group discussions or seminars where you need to enter the conversation or hold the floor smoothly.",
    culturalNote:
      "Naming the interruption briefly ('Sorry to jump in') and framing it as 'adding onto' preserves conversational flow.",
    quizSentence:
      "Sorry to ___ in, but just to add onto that point...",
    quizBlankAnswer: "jump",
    quizOptions: ["jump", "push", "break", "stop"],
  },
  {
    id: "fc-interrupt-2",
    category: "Interrupting & Holding Floor",
    directBlunt: "Don't change the topic yet.",
    mindfulPeer:
      "Hold that thought—that actually reminds me of our earlier survey result!",
    mindfulNeutral:
      "Before we move on, could I chime in for a second on the budget part?",
    mindfulFormal:
      "Excuse me for interrupting—may I quickly clarify one thing before we transition?",
    usageContext:
      "Holding the floor or connecting an emerging idea before the group moves to the next agenda item.",
    culturalNote:
      "'Hold that thought' validates the speaker's momentum while signaling an exciting, relevant connection.",
    quizSentence:
      "Before we move on, could I ___ in for a second?",
    quizBlankAnswer: "chime",
    quizOptions: ["chime", "command", "cut", "end"],
  },

  // 4. Agreeing & Validating
  {
    id: "fc-agree-1",
    category: "Agreeing & Validating",
    directBlunt: "Yes, okay.",
    mindfulPeer:
      "You hit the nail on the head — that's exactly what happened in our group.",
    mindfulNeutral:
      "That aligns completely with what I was thinking for the introduction.",
    mindfulFormal:
      "I couldn't agree more, especially regarding the need for clearer evidence.",
    usageContext:
      "Building rapport, affirming a teammate's insight, or bridging into your own supporting point.",
    culturalNote:
      "Specific validation ('especially regarding...') sounds far more engaged and credible than a bare 'Yes' or 'I agree'.",
    quizSentence:
      "I couldn't ___ more, especially regarding the timeline.",
    quizBlankAnswer: "agree",
    quizOptions: ["agree", "argue", "avoid", "doubt"],
  },
  {
    id: "fc-agree-2",
    category: "Agreeing & Validating",
    directBlunt: "That's right, and here is my point.",
    mindfulPeer:
      "Totally! And to build on your point, we could even add a quick visual.",
    mindfulNeutral:
      "Absolutely, and to build on your point, our survey data supports that too.",
    mindfulFormal:
      "That aligns completely with what I was thinking; if I may expand on that...",
    usageContext:
      "Transitioning smoothly from a partner's idea into your own contribution during discussions or Q&A.",
    culturalNote:
      "Using 'to build on your point' turns speaking into collaborative co-creation rather than competing for airtime.",
    quizSentence:
      "Absolutely, and to ___ on your point, we can include a chart.",
    quizBlankAnswer: "build",
    quizOptions: ["build", "break", "ignore", "replace"],
  },

  // 5. Declining / Refusing Gracefully (Face-Saving Refusals)
  {
    id: "fc-refuse-1",
    category: "Declining Gracefully",
    directBlunt: "I can't do that. I'm busy.",
    mindfulPeer:
      "I'd love to help, though my schedule is completely packed right now.",
    mindfulNeutral:
      "I appreciate the offer, but I think I'll have to pass this time.",
    mindfulFormal:
      "Thank you for thinking of me; unfortunately, I won't be able to commit to that this week.",
    usageContext:
      "Turning down extra tasks, club commitments, or invitations while preserving warmth and respect.",
    culturalNote:
      "Face-saving refusals pair appreciation ('I'd love to / I appreciate') with a neutral boundary ('schedule is packed') rather than blunt rejection.",
    quizSentence:
      "I appreciate the offer, but I think I'll have to ___ this time.",
    quizBlankAnswer: "pass",
    quizOptions: ["pass", "refuse", "hate", "reject"],
  },
  {
    id: "fc-refuse-2",
    category: "Declining Gracefully",
    directBlunt: "No, I won't join that meeting.",
    mindfulPeer:
      "I'd love to join, though my schedule is packed — could we catch up tomorrow?",
    mindfulNeutral:
      "Unfortunately, I won't be able to commit to that—how about we try Friday afternoon?",
    mindfulFormal:
      "Thank you for the invitation; unfortunately, I have a prior commitment—how about we reschedule for next week?",
    usageContext:
      "Declining a proposed time or request while offering a constructive next step.",
    culturalNote:
      "Offering a concrete alternative ('how about we...') softens the 'no' and keeps collaboration moving forward.",
    quizSentence:
      "Unfortunately, I won't be able to ___ to that—how about we try Friday?",
    quizBlankAnswer: "commit",
    quizOptions: ["commit", "deny", "quit", "stop"],
  },

  // 6. Asking for Clarification & Repairing Silence
  {
    id: "fc-clarify-1",
    category: "Clarification & Silence Repair",
    directBlunt: "I don't understand. Repeat that.",
    mindfulPeer:
      "Just to make sure I'm following you, do you mean the draft is due Friday?",
    mindfulNeutral:
      "Could you rephrase that part? I want to be certain I got it right.",
    mindfulFormal:
      "To ensure I've understood accurately, could you clarify the final criterion?",
    usageContext:
      "Checking instructions, confirming details in class or meetings, without sounding apologetic or confrontational.",
    culturalNote:
      "Framing clarification around shared understanding ('make sure I'm following you') sounds confident and attentive.",
    quizSentence:
      "Just to make sure I'm ___ you, do you mean we should submit both files?",
    quizBlankAnswer: "following",
    quizOptions: ["following", "blaming", "ignoring", "stopping"],
  },
  {
    id: "fc-clarify-2",
    category: "Clarification & Silence Repair",
    directBlunt: "Wait... um... *panicked silence*",
    mindfulPeer:
      "Give me just a second to gather my thoughts on that.",
    mindfulNeutral:
      "That's a great question — let me take a brief moment to organize my answer.",
    mindfulFormal:
      "Thank you for raising that; allow me a brief moment to structure my response clearly.",
    usageContext:
      "Buying 3–5 seconds of calm thinking time during Q&A, interviews, or sudden cold-calls.",
    culturalNote:
      "Explicitly claiming thinking time ('gather my thoughts') projects composure instead of panic during natural silence.",
    quizSentence:
      "Give me just a second to ___ my thoughts on that.",
    quizBlankAnswer: "gather",
    quizOptions: ["gather", "lose", "rush", "hide"],
  },
];

export const PRAGMATIC_PHRASE_BANK: PragmaticPhraseEntry[] = [
  // 1. Disagreeing Politely
  {
    id: "pb-dis-1",
    category: "Disagreeing Politely",
    register: "Casual",
    phrase: "I see where you're coming from, though I look at it a bit differently...",
    usageContext: "Peer brainstorming or casual group discussion.",
    pragmaticNote: "Validates the peer's perspective first, then softens contrast with 'though' and 'a bit'.",
    softeningWords: ["see where you're coming from", "though", "a bit differently"],
    linkedScenarioId: "group-discussion",
  },
  {
    id: "pb-dis-2",
    category: "Disagreeing Politely",
    register: "Neutral-Polite",
    phrase: "That's a fair point; however, we might also want to consider...",
    usageContext: "Study groups, team meetings, or class debates.",
    pragmaticNote: "Uses 'fair point' + 'might also want to consider' to frame disagreement as adding an option.",
    softeningWords: ["fair point", "however", "might also"],
    linkedScenarioId: "hs-decline-idea",
  },
  {
    id: "pb-dis-3",
    category: "Disagreeing Politely",
    register: "Neutral-Polite",
    phrase: "I'm not entirely sure that would work in this case because...",
    usageContext: "Giving practical feedback on a proposed plan.",
    pragmaticNote: "Hedges certainty ('not entirely sure') to avoid sounding dismissive.",
    softeningWords: ["not entirely sure", "in this case"],
    linkedScenarioId: "group-discussion",
  },
  {
    id: "pb-dis-4",
    category: "Disagreeing Politely",
    register: "Formal-Diplomatic",
    phrase: "Respectfully, I have a slightly different take on this.",
    usageContext: "Speaking with a teacher, panel, or senior lead.",
    pragmaticNote: "'Respectfully' + 'slightly different take' signals high deference while standing your ground.",
    softeningWords: ["Respectfully", "slightly different take"],
    linkedScenarioId: "presentation-qa",
  },

  // 2. Making Requests
  {
    id: "pb-req-1",
    category: "Making Requests",
    register: "Casual",
    phrase: "Could you possibly give me a hand with...?",
    usageContext: "Asking a classmate or friend for quick help.",
    pragmaticNote: "'Possibly' + idiomatic 'give me a hand' feels warm and low-pressure.",
    softeningWords: ["Could you possibly", "give me a hand"],
    linkedScenarioId: "hs-borrow-notes",
  },
  {
    id: "pb-req-2",
    category: "Making Requests",
    register: "Neutral-Polite",
    phrase: "Would you mind walking me through...?",
    usageContext: "Asking a teammate or tutor to explain a concept or file.",
    pragmaticNote: "'Would you mind + -ing' frames the request as checking comfort rather than issuing a demand.",
    softeningWords: ["Would you mind", "walking me through"],
    linkedScenarioId: "asking-clarification",
  },
  {
    id: "pb-req-3",
    category: "Making Requests",
    register: "Formal-Diplomatic",
    phrase: "I was wondering if you could spare a few minutes to...",
    usageContext: "Office hours, requesting a deadline extension, or emailing a professor.",
    pragmaticNote: "Past continuous ('I was wondering if') + 'spare a few minutes' maximizes politeness and respect for time.",
    softeningWords: ["I was wondering if", "spare a few minutes"],
    linkedScenarioId: "talking-to-teacher",
  },
  {
    id: "pb-req-4",
    category: "Making Requests",
    register: "Formal-Diplomatic",
    phrase: "If it's not too much trouble, could we...?",
    usageContext: "Requesting an accommodation, reschedule, or extra review.",
    pragmaticNote: "Explicitly acknowledges potential effort ('not too much trouble') to protect the listener's autonomy.",
    softeningWords: ["If it's not too much trouble", "could we"],
    linkedScenarioId: "hs-deadline-extension",
  },

  // 3. Interrupting Politely & Holding the Floor
  {
    id: "pb-int-1",
    category: "Interrupting & Holding Floor",
    register: "Casual",
    phrase: "Sorry to jump in, but just to add onto that...",
    usageContext: "Fast-paced peer discussion when you have a timely connection.",
    pragmaticNote: "'Jump in' + 'add onto' shows you are supporting, not overriding, the current speaker.",
    softeningWords: ["Sorry to jump in", "just to add onto"],
    linkedScenarioId: "hs-pacing-discussion",
  },
  {
    id: "pb-int-2",
    category: "Interrupting & Holding Floor",
    register: "Casual",
    phrase: "Hold that thought—that actually reminds me of...",
    usageContext: "Lively group chat or collaborative brainstorm.",
    pragmaticNote: "Signals enthusiasm and preserves the speaker's idea ('Hold that thought') while bridging.",
    softeningWords: ["Hold that thought", "actually reminds me"],
    linkedScenarioId: "group-discussion",
  },
  {
    id: "pb-int-3",
    category: "Interrupting & Holding Floor",
    register: "Neutral-Polite",
    phrase: "Before we move on, could I chime in for a second?",
    usageContext: "Group meeting or seminar right before a topic shift.",
    pragmaticNote: "Time-bounding ('for a second') reassures the group you won't derail the agenda.",
    softeningWords: ["Before we move on", "could I chime in", "for a second"],
    linkedScenarioId: "hs-pacing-discussion",
  },
  {
    id: "pb-int-4",
    category: "Interrupting & Holding Floor",
    register: "Formal-Diplomatic",
    phrase: "Excuse me for interrupting—may I quickly clarify one thing?",
    usageContext: "Classroom lecture, formal Q&A, or panel discussion.",
    pragmaticNote: "'Excuse me for interrupting' + 'may I quickly' is the gold standard for respectful floor-taking.",
    softeningWords: ["Excuse me for interrupting", "may I quickly"],
    linkedScenarioId: "asking-clarification",
  },

  // 4. Agreeing & Validating
  {
    id: "pb-agr-1",
    category: "Agreeing & Validating",
    register: "Casual",
    phrase: "You hit the nail on the head.",
    usageContext: "Affirming a classmate's sharp observation.",
    pragmaticNote: "Warm, natural idiom that gives the speaker strong social credit.",
    softeningWords: ["hit the nail on the head"],
    linkedScenarioId: "group-discussion",
  },
  {
    id: "pb-agr-2",
    category: "Agreeing & Validating",
    register: "Neutral-Polite",
    phrase: "That aligns completely with what I was thinking.",
    usageContext: "Team alignment or consensus building.",
    pragmaticNote: "Creates shared ownership without sounding overly informal.",
    softeningWords: ["aligns completely"],
    linkedScenarioId: "group-discussion",
  },
  {
    id: "pb-agr-3",
    category: "Agreeing & Validating",
    register: "Neutral-Polite",
    phrase: "Absolutely, and to build on your point...",
    usageContext: "Adding your voice right after a teammate speaks.",
    pragmaticNote: "Rewards the previous speaker before smoothly taking the floor.",
    softeningWords: ["Absolutely", "to build on your point"],
    linkedScenarioId: "presentation-qa",
  },
  {
    id: "pb-agr-4",
    category: "Agreeing & Validating",
    register: "Formal-Diplomatic",
    phrase: "I couldn't agree more, especially regarding...",
    usageContext: "Academic seminar, interview, or teacher feedback.",
    pragmaticNote: "Elevates agreement by pinpointing the exact reason ('especially regarding').",
    softeningWords: ["couldn't agree more", "especially regarding"],
    linkedScenarioId: "rw-interview",
  },

  // 5. Declining / Refusing Gracefully
  {
    id: "pb-ref-1",
    category: "Declining Gracefully",
    register: "Casual",
    phrase: "I'd love to help, though my schedule is completely packed right now.",
    usageContext: "Turning down a peer's request for extra help or hangout.",
    pragmaticNote: "Separates willingness ('I'd love to') from capacity ('schedule is packed').",
    softeningWords: ["I'd love to", "though", "right now"],
    linkedScenarioId: "hs-turn-down-invite",
  },
  {
    id: "pb-ref-2",
    category: "Declining Gracefully",
    register: "Neutral-Polite",
    phrase: "I appreciate the offer, but I think I'll have to pass this time.",
    usageContext: "Declining an optional club role, invite, or extra task.",
    pragmaticNote: "'I think I'll have to pass this time' leaves the door open for future collaboration.",
    softeningWords: ["appreciate the offer", "I think I'll have to pass", "this time"],
    linkedScenarioId: "hs-turn-down-invite",
  },
  {
    id: "pb-ref-3",
    category: "Declining Gracefully",
    register: "Formal-Diplomatic",
    phrase: "Unfortunately, I won't be able to commit to that—how about we...?",
    usageContext: "Declining a deadline, responsibility, or meeting time with a teacher or lead.",
    pragmaticNote: "Pairs a polite boundary ('Unfortunately, I won't be able to') with a constructive alternative.",
    softeningWords: ["Unfortunately", "won't be able to", "how about we"],
    linkedScenarioId: "hs-decline-idea",
  },

  // 6. Asking for Clarification & Repairing Silence
  {
    id: "pb-clr-1",
    category: "Clarification & Silence Repair",
    register: "Casual",
    phrase: "Give me just a second to gather my thoughts on that.",
    usageContext: "Pausing calmly when put on the spot in conversation or Q&A.",
    pragmaticNote: "Turns awkward silence into intentional, composed thinking time.",
    softeningWords: ["just a second", "gather my thoughts"],
    linkedScenarioId: "hs-tough-qa",
  },
  {
    id: "pb-clr-2",
    category: "Clarification & Silence Repair",
    register: "Neutral-Polite",
    phrase: "Just to make sure I'm following you, do you mean...?",
    usageContext: "Checking instructions or confirming a teammate's point.",
    pragmaticNote: "Frames the check-in as your attentiveness rather than blaming the speaker.",
    softeningWords: ["Just to make sure", "following you", "do you mean"],
    linkedScenarioId: "asking-clarification",
  },
  {
    id: "pb-clr-3",
    category: "Clarification & Silence Repair",
    register: "Formal-Diplomatic",
    phrase: "Could you rephrase that part? I want to be certain I got it right.",
    usageContext: "Asking a teacher, interviewer, or presenter to clarify a key detail.",
    pragmaticNote: "Explaining your motive ('want to be certain I got it right') signals diligence and respect.",
    softeningWords: ["Could you rephrase", "want to be certain"],
    linkedScenarioId: "hs-clarify-repair",
  },
];

export const INSPIRATIONAL_QUOTES: InspirationalQuote[] = [
  {
    id: "quote-mandela-1",
    originalLanguage: "en",
    originalQuote:
      "Education is the most powerful weapon which you can use to change the world.",
    translatedQuote:
      "Giáo dục là vũ khí mạnh mẽ nhất mà bạn có thể dùng để thay đổi thế giới.",
    author: "Nelson Mandela",
    authorContext: "Anti-apartheid leader & former President of South Africa",
    category: "Learning",
    mindfulReflection:
      "Every new English phrase you practice is a quiet tool for connection, empathy, and opportunity.",
  },
  {
    id: "quote-mandela-2",
    originalLanguage: "en",
    originalQuote:
      "If you talk to a man in a language he understands, that goes to his head. If you talk to him in his language, that goes to his heart.",
    translatedQuote:
      "Nếu bạn nói với ai đó bằng ngôn ngữ họ hiểu, lời nói đi vào trí óc họ. Nếu bạn nói bằng ngôn ngữ của trái tim họ, lời nói chạm đến tâm hồn.",
    author: "Nelson Mandela",
    authorContext: "Anti-apartheid leader & Nobel Peace Prize laureate",
    category: "Communication",
    mindfulReflection:
      "Mindful tone and warmth matter more than flawless grammar—speaking with care reaches people's hearts.",
  },
  {
    id: "quote-einstein-1",
    originalLanguage: "en",
    originalQuote:
      "Anyone who has never made a mistake has never tried anything new.",
    translatedQuote:
      "Người chưa từng mắc sai lầm là người chưa từng thử bất cứ điều gì mới mẻ.",
    author: "Albert Einstein",
    authorContext: "Theoretical physicist & Nobel laureate",
    category: "Motivation",
    mindfulReflection:
      "Stumbling over a word or pausing mid-sentence means you are actively growing beyond your comfort zone.",
  },
  {
    id: "quote-angelou-1",
    originalLanguage: "en",
    originalQuote:
      "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.",
    translatedQuote:
      "Tôi nhận ra rằng mọi người có thể quên những gì bạn nói, quên những gì bạn làm, nhưng họ sẽ không bao giờ quên cảm giác bạn mang lại cho họ.",
    author: "Maya Angelou",
    authorContext: "Poet, memoirist & civil rights activist",
    category: "Communication",
    mindfulReflection:
      "Softening words like 'I see where you're coming from' or 'Would you mind...' leave listeners feeling respected and heard.",
  },
  {
    id: "quote-roosevelt-1",
    originalLanguage: "en",
    originalQuote:
      "You gain strength, courage, and confidence by every experience in which you really stop to look fear in the face.",
    translatedQuote:
      "Bạn có được sức mạnh, lòng can đảm và sự tự tin qua mỗi trải nghiệm mà bạn thực sự dừng lại và đối diện với nỗi sợ.",
    author: "Eleanor Roosevelt",
    authorContext: "Diplomat, activist & former First Lady of the United States",
    category: "Confidence",
    mindfulReflection:
      "Speaking up in class or a meeting—even with a gentle 3-second pause—builds lasting speaking courage.",
  },
  {
    id: "quote-brene-brown-1",
    originalLanguage: "en",
    originalQuote:
      "Vulnerability is not winning or losing; it's having the courage to show up and be seen when we have no control over the outcome.",
    translatedQuote:
      "Sự dễ tổn thương không phải là thắng hay thua; đó là lòng can đảm để hiện diện và cất tiếng ngay cả khi ta không kiểm soát được kết quả.",
    author: "Brené Brown",
    authorContext: "Research professor & author on courage and empathy",
    category: "Confidence",
    mindfulReflection:
      "Asking 'Could you rephrase that?' or admitting you need a moment to think is a sign of grounded confidence, not weakness.",
  },
  {
    id: "quote-seneca-1",
    originalLanguage: "en",
    originalQuote:
      "It is not because things are difficult that we do not dare; it is because we do not dare that things are difficult.",
    translatedQuote:
      "Không phải vì mọi việc khó khăn mà ta không dám làm; chính vì ta không dám thử nên mọi việc mới trở nên khó khăn.",
    author: "Seneca",
    authorContext: "Stoic philosopher & statesman",
    category: "Motivation",
    mindfulReflection:
      "Taking one small breath and saying your opening sentence breaks the silence barrier immediately.",
  },
  {
    id: "quote-confucius-1",
    originalLanguage: "en",
    originalQuote:
      "It does not matter how slowly you go as long as you do not stop.",
    translatedQuote:
      "Bạn đi chậm thế nào không quan trọng, miễn là bạn không dừng lại.",
    author: "Confucius (Khổng Tử)",
    authorContext: "Ancient philosopher & educator",
    category: "Learning",
    mindfulReflection:
      "Speaking at a calm, unhurried pace gives your mind space to choose thoughtful words.",
  },
  {
    id: "quote-ho-chi-minh-1",
    originalLanguage: "vi",
    originalQuote:
      "Không có việc gì khó, chỉ sợ lòng không bền.",
    translatedQuote:
      "Nothing is too difficult; the only fear is a heart that lacks perseverance.",
    author: "Hồ Chí Minh",
    authorContext: "Vietnamese revolutionary leader & statesman",
    category: "Motivation",
    mindfulReflection:
      "Steady daily practice—just one polite conversation or reflection a day—gradually turns speaking anxiety into ease.",
  },
  {
    id: "quote-nguyen-hien-le-1",
    originalLanguage: "vi",
    originalQuote:
      "Học vấn không có quê hương, người biết tự học là người nắm giữ chìa khóa của tương lai.",
    translatedQuote:
      "Knowledge knows no borders; those who master self-directed learning hold the key to the future.",
    author: "Nguyễn Hiến Lê",
    authorContext: "Renowned Vietnamese scholar, educator & translator",
    category: "Learning",
    mindfulReflection:
      "Curiosity and self-reflection empower you to learn any language at your own calm, intentional rhythm.",
  },
  {
    id: "quote-trinh-cong-son-1",
    originalLanguage: "vi",
    originalQuote:
      "Sống trong đời sống cần có một tấm lòng.",
    translatedQuote:
      "To live in this life, one needs a compassionate heart.",
    author: "Trịnh Công Sơn",
    authorContext: "Beloved Vietnamese composer, poet & songwriter",
    category: "Communication",
    mindfulReflection:
      "Sincerity and kindness shine through your voice—even when you pause to search for the right English word.",
  },
  {
    id: "quote-thich-nhat-hanh-1",
    originalLanguage: "en",
    originalQuote:
      "Smile, breathe, and go slowly.",
    translatedQuote:
      "Hãy mỉm cười, hít thở sâu và bước đi thật chậm rãi.",
    author: "Thích Nhất Hạnh",
    authorContext: "Vietnamese Zen master, poet & peace activist",
    category: "Confidence",
    mindfulReflection:
      "Before answering a tough question, a soft breath and a calm smile anchor your nervous system.",
  },
];

export const DEFAULT_CONFIDENCE_LOGS: ConfidenceLogEntry[] = [
  {
    id: "log-1",
    date: "2026-12-05",
    label: "Mon",
    preConfidence: 4,
    postConfidence: 6,
    scenarioId: "asking-clarification",
    note: "Practiced asking for clarification without apologizing too much.",
  },
  {
    id: "log-2",
    date: "2026-12-07",
    label: "Wed",
    preConfidence: 5,
    postConfidence: 7,
    scenarioId: "group-discussion",
    note: "Used 'I see your point, though...' in seminar.",
  },
  {
    id: "log-3",
    date: "2026-12-09",
    label: "Fri",
    preConfidence: 6,
    postConfidence: 8,
    scenarioId: "talking-to-teacher",
    note: "Felt calmer pausing for 3 seconds before answering.",
  },
];
