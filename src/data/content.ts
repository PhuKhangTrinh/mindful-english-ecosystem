import {
  AccentPreset,
  ConfidenceLogEntry,
  EbookChapter,
  Flashcard,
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
  "Let me gather my thoughts for a second...",
  "That's an interesting perspective — let me think about how to phrase this.",
  "I want to make sure I answer this thoughtfully...",
  "Let me pause and organize my main point.",
  "Hmm, that's a great point to consider...",
];

export const FLASHCARDS: Flashcard[] = [
  {
    id: "fc-disagree-1",
    category: "Disagreeing",
    directBlunt: "Your idea won't work.",
    mindfulPeer: "I see where you're coming from, though I'm a bit concerned about the timeline.",
    mindfulFormal: "That's an intriguing approach; however, I wonder if we might face some constraints.",
    culturalNote:
      "In English academic and team settings, validating the other person's intent before offering a counterpoint preserves collaboration.",
    quizSentence: "I see where you're coming from, ___ I'm a bit concerned about the budget.",
    quizBlankAnswer: "though",
    quizOptions: ["though", "obviously", "wrong", "never"],
  },
  {
    id: "fc-disagree-2",
    category: "Disagreeing",
    directBlunt: "No, that's incorrect.",
    mindfulPeer: "Actually, I think I read something slightly different on that.",
    mindfulFormal: "If I may add another perspective, the recent study suggests a different trend.",
    culturalNote:
      "Framing a correction as 'another perspective' or 'what I read' avoids putting the speaker on the defensive.",
    quizSentence: "If I may ___ another perspective, the data points slightly differently.",
    quizBlankAnswer: "add",
    quizOptions: ["add", "force", "correct", "deny"],
  },
  {
    id: "fc-request-1",
    category: "Requesting",
    directBlunt: "Give me the file.",
    mindfulPeer: "Hey, could you send over the file when you get a chance?",
    mindfulFormal: "Would you mind sharing the file with me whenever it's convenient?",
    culturalNote:
      "Imperatives ('Give me...') sound like commands. Using 'could you' or 'would you mind' gives the listener psychological space.",
    quizSentence: "Would you ___ sharing the presentation slides after class?",
    quizBlankAnswer: "mind",
    quizOptions: ["mind", "must", "give", "want"],
  },
  {
    id: "fc-request-2",
    category: "Requesting",
    directBlunt: "Explain this again.",
    mindfulPeer: "Sorry, could you walk me through that part one more time?",
    mindfulFormal: "Would it be possible to clarify the second step once more?",
    culturalNote:
      "Phrases like 'walk me through' feel warm and collaborative rather than demanding.",
    quizSentence: "Would it be ___ to clarify that last point once more?",
    quizBlankAnswer: "possible",
    quizOptions: ["possible", "forced", "urgent", "told"],
  },
  {
    id: "fc-interrupt-1",
    category: "Interrupting",
    directBlunt: "Wait, stop talking. I have something to say.",
    mindfulPeer: "Sorry to jump in — can I quickly add onto what you just said?",
    mindfulFormal: "Excuse me for interrupting, may I briefly build on that point?",
    culturalNote:
      "Acknowledging the interruption ('Sorry to jump in') and framing it as 'building on' rather than replacing keeps group flow smooth.",
    quizSentence: "Sorry to ___ in, can I quickly add onto that thought?",
    quizBlankAnswer: "jump",
    quizOptions: ["jump", "push", "break", "stop"],
  },
  {
    id: "fc-interrupt-2",
    category: "Interrupting",
    directBlunt: "We're off topic.",
    mindfulPeer: "This is super interesting — should we circle back to our main question?",
    mindfulFormal: "I appreciate this discussion; perhaps we could gently steer back to the agenda.",
    culturalNote:
      "Using inclusive 'we' ('should we circle back') turns redirection into a shared goal.",
    quizSentence: "Perhaps we could gently ___ back to our main agenda item.",
    quizBlankAnswer: "steer",
    quizOptions: ["steer", "command", "cut", "end"],
  },
  {
    id: "fc-refuse-1",
    category: "Refusing",
    directBlunt: "I can't do that. I'm busy.",
    mindfulPeer: "I'd love to help, but my plate is pretty full right now.",
    mindfulFormal: "Thank you for thinking of me; unfortunately, I won't be able to take this on this week.",
    culturalNote:
      "Soft refusals express appreciation first, then state capacity neutrally ('my plate is full') without over-apologizing.",
    quizSentence: "Thank you for asking; ___, I won't be able to join this week.",
    quizBlankAnswer: "unfortunately",
    quizOptions: ["unfortunately", "never", "refuse", "impossible"],
  },
  {
    id: "fc-refuse-2",
    category: "Refusing",
    directBlunt: "No, I don't want to meet at 8 AM.",
    mindfulPeer: "8 AM is a little tough for me — could we aim for later in the morning?",
    mindfulFormal: "I have a conflict at 8 AM; would 10:30 AM work on your end?",
    culturalNote:
      "Pairing a 'no' with a constructive alternative keeps the conversation moving forward.",
    quizSentence: "8 AM is a bit ___ for me — could we try 10:30 AM instead?",
    quizBlankAnswer: "tough",
    quizOptions: ["tough", "hate", "bad", "wrong"],
  },
];

export const SPEAKING_PROMPTS: string[] = [
  "Describe a book or movie that changed how you see the world, and why.",
  "Your teammate hasn't finished their slides two hours before the presentation. What do you say?",
  "Explain a complex hobby or skill you enjoy to someone who has never heard of it.",
  "Someone in a group discussion disagrees with your main point. Respond calmly.",
  "Ask a professor for feedback on an essay you felt nervous writing.",
  "Share one small habit that helps you stay calm under pressure.",
];

export const EBOOK_CHAPTERS: EbookChapter[] = [
  {
    id: "ch-1",
    number: 1,
    title: "The Art of Politeness Strategies",
    subtitle: "Why direct translations often feel sharper than we intend",
    readTime: "4 min read",
    linkedScenario: "talking-to-teacher",
    linkedStrategyPrompt:
      "Let's practice softening requests with modal verbs ('Would it be possible...', 'I was wondering if...').",
    keyTakeaways: [
      "Directness is not rudeness — it's often a word-for-word translation from another language.",
      "Softeners ('just', 'a bit', 'would you mind') create breathing room for the listener.",
      "Match your register: warm & casual with peers, modal & appreciative with teachers.",
    ],
    sections: [
      {
        heading: "1. Positive vs. Negative Politeness",
        body: "In linguistics, 'positive politeness' builds warmth and belonging ('Hey, I love that point!'), while 'negative politeness' respects the other person's time and autonomy ('Sorry to bother you, could I ask...'). Mastering both lets you sound natural instead of stiff or blunt.",
        examplePair: {
          blunt: "Check my essay now.",
          mindful: "I was wondering if you might have a moment to look over my thesis statement?",
        },
      },
      {
        heading: "2. The 3-Second Softener Upgrade",
        body: "You don't need complex vocabulary to sound diplomatic. Adding a simple opener ('I'm wondering if...', 'Just to check...') before a request immediately lowers tension and invites cooperation.",
        examplePair: {
          blunt: "Send me the notes.",
          mindful: "Could you possibly share the notes when you have a free minute?",
        },
      },
    ],
  },
  {
    id: "ch-2",
    number: 2,
    title: "Mindful Silence & Thinking Time",
    subtitle: "Replacing panic-induced rushing with calm, intentional pauses",
    readTime: "3 min read",
    linkedScenario: "presentation-qa",
    linkedStrategyPrompt:
      "Let's practice taking a 3-second pause and using a thoughtful bridge phrase during Q&A.",
    keyTakeaways: [
      "A 2-to-4 second pause feels long to the speaker, but sounds confident and thoughtful to listeners.",
      "Bridge phrases ('Let me gather my thoughts...') signal engagement while your brain retrieves vocabulary.",
      "Exhaling slowly before speaking steadies your vocal tone and reduces filler panic.",
    ],
    sections: [
      {
        heading: "1. Why Silence Triggers Anxiety",
        body: "Many second-language speakers feel that any silence equals failure. In reality, fluent speakers pause constantly to organize ideas. When you rush to fill every gap, grammar slips and anxiety spikes.",
        examplePair: {
          blunt: "Uh... I don't know... maybe yes?",
          mindful: "That's a really thoughtful question. Let me take a moment to organize my answer.",
        },
      },
      {
        heading: "2. The Breathe-Bridge-Speak Loop",
        body: "1) Inhale gently for 2 seconds when asked a question. 2) Use a calm bridge phrase if you need more time. 3) Deliver one clear sentence first rather than trying to say everything at once.",
      },
    ],
  },
  {
    id: "ch-3",
    number: 3,
    title: "Disagreeing Without Friction",
    subtitle: "Holding your ground in group discussions with warmth",
    readTime: "4 min read",
    linkedScenario: "group-discussion",
    linkedStrategyPrompt:
      "Let's practice validating a teammate's idea before introducing an alternative.",
    keyTakeaways: [
      "Validate first, pivot second ('I see your point, though...').",
      "Replace 'You are wrong' with 'I wonder if we might also consider...'.",
      "Use collaborative 'we' to keep everyone on the same side of the problem.",
    ],
    sections: [
      {
        heading: "1. The 'Yes, And / Yes, Though' Pivot",
        body: "In group projects, saying 'No, that's bad' shuts down dialogue. Acknowledging what works in your partner's idea first makes them far more receptive to your counterpoint.",
        examplePair: {
          blunt: "No, skipping the data is a terrible idea.",
          mindful: "I really like the storytelling angle — though I wonder if one quick chart would make our argument even stronger?",
        },
      },
    ],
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
