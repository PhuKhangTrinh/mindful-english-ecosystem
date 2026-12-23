import { IeltsSpeakingTopicSet, IeltsVocabItem } from "@/types";
import {
  HIGH_BAND_LEXICAL_BANK,
  toIeltsVocabItem,
} from "./high-band-lexical-bank";
import {
  TOPIC_VOCABULARY_ENRICHMENT,
  toEnrichedVocabItem,
} from "./topic-vocabulary-enrichment";
import {
  CURATED_TOPIC_COLLOCATIONS,
  toCuratedCollocationItem,
} from "./ielts-collocations-enrichment";

const BASE_IELTS_SPEAKING_SETS: IeltsSpeakingTopicSet[] = [
  {
    id: "holiday",
    topic: "Holiday",
    sourceTag: "Ngoc Bach 2021",
    summary: "Travel preferences, tourist attractions, and recharging.",
    part1Questions: [
      "What kind of holiday do you like best?",
      "Do you prefer travelling alone or with family and friends?",
      "What do you usually do to prepare for a holiday?",
    ],
    part2CueCard: {
      prompt: "Describe a memorable holiday you went on recently.",
      bullets: [
        "Where you went and who you travelled with",
        "What activities you did there",
        "How you felt during the trip",
        "And explain why this holiday was so memorable",
      ],
    },
    part3Questions: [
      "Why do people often feel less stressed after taking a short holiday?",
      "How has mass tourism changed popular destinations in your country?",
      "Do you think eco-tourism will replace traditional sightseeing in the future?",
    ],
    vocabularyBank: [
      {
        id: "hol-v1",
        term: "breathtaking scenery",
        type: "Collocation",
        meaning: "Extremely beautiful or impressive natural views",
        example: "We woke up early to admire the breathtaking scenery along the coast.",
      },
      {
        id: "hol-v2",
        term: "get away from it all",
        type: "Idiom",
        meaning: "Take a break from daily routine and stress",
        example: "A weekend in the mountains really helps me get away from it all.",
      },
      {
        id: "hol-v3",
        term: "off the beaten track",
        type: "Idiom",
        meaning: "In a quiet place far from crowded tourist spots",
        example: "I prefer visiting small villages off the beaten track rather than busy resorts.",
      },
      {
        id: "hol-v4",
        term: "recharge my batteries",
        type: "Idiom",
        meaning: "Rest and recover energy after working or studying hard",
        example: "Taking a short break after exams lets me recharge my batteries.",
      },
    ],
    structuresBank: [
      {
        id: "hol-s1",
        pattern: "Rather than [verb-ing A], I tend to opt for [noun/verb-ing B] because...",
        category: "Contrast",
        meaning: "Expresses a clear personal preference with a reason",
        example: "Rather than booking a packed tour, I tend to opt for slow travel because it feels far more relaxing.",
      },
      {
        id: "hol-s2",
        pattern: "Not only does [travel/activity] help me [verb], but it also [verb]...",
        category: "Inversion",
        meaning: "Emphasizes two positive benefits using negative inversion",
        example: "Not only does travelling broaden my perspective, but it also helps me appreciate my own culture.",
      },
      {
        id: "hol-s3",
        pattern: "If I had the chance to [do X], I would definitely...",
        category: "Hypothetical",
        meaning: "Second conditional for future or dream travel plans",
        example: "If I had the chance to visit Japan in autumn, I would definitely explore Kyoto's temples.",
      },
    ],
  },
  {
    id: "relationships",
    topic: "Relationships",
    sourceTag: "Ngoc Bach 2021",
    summary: "Friendships, family bonds, and staying connected.",
    part1Questions: [
      "Do you prefer having a few close friends or a large circle of acquaintances?",
      "How often do you catch up with your closest friends?",
      "What qualities do you value most in a friend?",
    ],
    part2CueCard: {
      prompt: "Describe a close friend or family member who has influenced you positively.",
      bullets: [
        "Who this person is and how you know them",
        "What kind of personality they have",
        "How they have supported or inspired you",
        "And explain why this relationship is important to you",
      ],
    },
    part3Questions: [
      "How has social media changed the way young people maintain friendships?",
      "Why do some childhood friendships fade while others last a lifetime?",
      "Do you think multi-generational households are becoming less common today?",
    ],
    vocabularyBank: [
      {
        id: "rel-v1",
        term: "see eye to eye",
        type: "Idiom",
        meaning: "Agree with someone or share the same perspective",
        example: "Even when we don't see eye to eye, we always listen respectfully.",
      },
      {
        id: "rel-v2",
        term: "drift apart",
        type: "Phrasal Verb",
        meaning: "Gradually become less close over time",
        example: "After graduating, some classmates naturally drifted apart due to busy schedules.",
      },
      {
        id: "rel-v3",
        term: "have a lot in common",
        type: "Collocation",
        meaning: "Share similar interests, values, or hobbies",
        example: "We became close quickly because we had a lot in common.",
      },
      {
        id: "rel-v4",
        term: "a shoulder to cry on",
        type: "Idiom",
        meaning: "Someone who listens empathetically during tough times",
        example: "Whenever I feel overwhelmed, my sister is always a shoulder to cry on.",
      },
    ],
    structuresBank: [
      {
        id: "rel-s1",
        pattern: "What I appreciate most about [person/relationship] is that...",
        category: "Complex",
        meaning: "Cleft sentence highlighting a key quality",
        example: "What I appreciate most about my best friend is that she never judges me when I make mistakes.",
      },
      {
        id: "rel-s2",
        pattern: "Even though [clause], we still manage to [verb]...",
        category: "Contrast",
        meaning: "Shows resilience in maintaining a bond",
        example: "Even though we live in different cities, we still manage to video-call every Sunday.",
      },
      {
        id: "rel-s3",
        pattern: "The more [clause], the closer [clause]...",
        category: "Cause-Effect",
        meaning: "Double comparative showing how shared effort deepens trust",
        example: "The more openly we communicate, the stronger our trust becomes.",
      },
    ],
  },
  {
    id: "technology",
    topic: "Technology",
    sourceTag: "Ngoc Bach 2021",
    summary: "Smartphones, AI tools, and digital balance.",
    part1Questions: [
      "What piece of technology do you use most in your daily life?",
      "Do you think you spend too much time looking at screens?",
      "How has technology made studying or working easier for you?",
    ],
    part2CueCard: {
      prompt: "Describe an app or piece of technology that you find genuinely useful.",
      bullets: [
        "What the app or device is",
        "When and how you started using it",
        "What specific problem it helps you solve",
        "And explain how your daily routine would differ without it",
      ],
    },
    part3Questions: [
      "What are the main drawbacks of relying heavily on artificial intelligence in education?",
      "How can societies ensure older generations are not left behind by rapid tech changes?",
      "Will face-to-face communication become less valued in the digital era?",
    ],
    vocabularyBank: [
      {
        id: "tech-v1",
        term: "cutting-edge technology",
        type: "Collocation",
        meaning: "The newest, most advanced stage of technology",
        example: "Universities are adopting cutting-edge technology to personalize learning.",
      },
      {
        id: "tech-v2",
        term: "a double-edged sword",
        type: "Idiom",
        meaning: "Something that brings both clear benefits and serious risks",
        example: "Constant connectivity is a double-edged sword because it blurs work-life boundaries.",
      },
      {
        id: "tech-v3",
        term: "keep up with",
        type: "Phrasal Verb",
        meaning: "Stay informed about or adapt to rapid changes",
        example: "It can be exhausting trying to keep up with every new software update.",
      },
      {
        id: "tech-v4",
        term: "digital detox",
        type: "Topic Vocab",
        meaning: "A planned period of disconnecting from phones and screens",
        example: "I try to do a short digital detox every Sunday morning.",
      },
    ],
    structuresBank: [
      {
        id: "tech-s1",
        pattern: "While [technology] undeniably [benefit], it can also lead to [drawback]...",
        category: "Contrast",
        meaning: "Balanced Part 3 concession structure",
        example: "While smartphones undeniably boost convenience, they can also lead to shorter attention spans.",
      },
      {
        id: "tech-s2",
        pattern: "Were it not for [noun], I would struggle to [verb]...",
        category: "Hypothetical",
        meaning: "Formal inverted conditional showing dependence or impact",
        example: "Were it not for translation apps, travelling abroad alone would be far more intimidating.",
      },
      {
        id: "tech-s3",
        pattern: "Owing to the rapid rise of [noun], [result clause]...",
        category: "Cause-Effect",
        meaning: "Formal cause-and-effect opener for Part 3",
        example: "Owing to the rapid rise of remote tools, companies can now collaborate across time zones.",
      },
    ],
  },
  {
    id: "sports",
    topic: "Sports",
    sourceTag: "Ngoc Bach 2021",
    summary: "Physical activity, team spirit, and fitness habits.",
    part1Questions: [
      "Do you enjoy playing or watching sports in your free time?",
      "What sports were popular at your school when you were younger?",
      "Do you prefer individual exercise or team sports?",
    ],
    part2CueCard: {
      prompt: "Describe a sport or physical activity you would like to try or improve at.",
      bullets: [
        "What the sport or activity is",
        "Where and how people usually do it",
        "What skills or equipment it requires",
        "And explain why you find it appealing",
      ],
    },
    part3Questions: [
      "Should governments invest more in public sports facilities or elite athletes?",
      "How does participating in team sports teach young people life skills?",
      "Why do some adults struggle to stay physically active?",
    ],
    vocabularyBank: [
      {
        id: "spo-v1",
        term: "keep fit / stay in shape",
        type: "Collocation",
        meaning: "Maintain good physical health through exercise",
        example: "I jog three times a week mainly to stay in shape and clear my mind.",
      },
      {
        id: "spo-v2",
        term: "team spirit",
        type: "Topic Vocab",
        meaning: "Willingness to cooperate and support teammates",
        example: "Playing badminton doubles builds great team spirit and communication.",
      },
      {
        id: "spo-v3",
        term: "take up a sport",
        type: "Phrasal Verb",
        meaning: "Start learning or practising a new sport",
        example: "I decided to take up swimming last summer to improve my stamina.",
      },
      {
        id: "spo-v4",
        term: "sedentary lifestyle",
        type: "Collocation",
        meaning: "A way of living with very little physical movement",
        example: "Office workers often suffer from a sedentary lifestyle unless they schedule walks.",
      },
    ],
    structuresBank: [
      {
        id: "spo-s1",
        pattern: "In order to [verb], it is essential that [subject] [verb]...",
        category: "Cause-Effect",
        meaning: "Purpose + recommendation structure for Part 3",
        example: "In order to combat sedentary habits, it is essential that cities build safe cycling lanes.",
      },
      {
        id: "spo-s2",
        pattern: "Compared to [sport A], [sport B] requires far more [noun]...",
        category: "Contrast",
        meaning: "Direct analytical comparison",
        example: "Compared to solo running, basketball requires far more split-second coordination.",
      },
      {
        id: "spo-s3",
        pattern: "Had I started [verb-ing] earlier, I would probably [verb]...",
        category: "Hypothetical",
        meaning: "Third conditional reflecting on past missed opportunities",
        example: "Had I started swimming earlier, I would probably feel much more confident in deep water.",
      },
    ],
  },
  {
    id: "food",
    topic: "Food",
    sourceTag: "Ngoc Bach 2021",
    summary: "Home-cooked meals, street food, and culinary culture.",
    part1Questions: [
      "What is your favourite meal to eat after a long day?",
      "Do you enjoy cooking at home or eating out more?",
      "Has your taste in food changed since you were a child?",
    ],
    part2CueCard: {
      prompt: "Describe a traditional dish from your country that you enjoy.",
      bullets: [
        "What the dish is called and what ingredients it uses",
        "When or where people usually eat it",
        "How it tastes and smells",
        "And explain why you would recommend it to a visitor",
      ],
    },
    part3Questions: [
      "Why do fast-food chains remain popular despite growing health awareness?",
      "How does sharing a meal bring families or colleagues closer together?",
      "Do you think traditional recipes are at risk of disappearing?",
    ],
    vocabularyBank: [
      {
        id: "foo-v1",
        term: "home-cooked meal",
        type: "Collocation",
        meaning: "Fresh food prepared in a home kitchen rather than bought ready-made",
        example: "Nothing beats a warm home-cooked meal after a tiring week.",
      },
      {
        id: "foo-v2",
        term: "mouth-watering",
        type: "Topic Vocab",
        meaning: "Looking or smelling so delicious that it makes you want to eat",
        example: "The street market was filled with mouth-watering aromas of grilled herbs.",
      },
      {
        id: "foo-v3",
        term: "cut down on",
        type: "Phrasal Verb",
        meaning: "Reduce the amount of something you consume",
        example: "I've been trying to cut down on sugary drinks lately.",
      },
      {
        id: "foo-v4",
        term: "a balanced diet",
        type: "Collocation",
        meaning: "Eating the right proportions of nutritious foods",
        example: "Maintaining a balanced diet keeps my energy steady throughout the day.",
      },
    ],
    structuresBank: [
      {
        id: "foo-s1",
        pattern: "Not only is [dish] [adjective], it is also deeply tied to [cultural aspect]...",
        category: "Inversion",
        meaning: "Emphasizes both sensory appeal and cultural meaning",
        example: "Not only is pho comforting and aromatic, it is also deeply tied to morning street culture.",
      },
      {
        id: "foo-s2",
        pattern: "Although [fast food] is convenient, [home cooking] offers...",
        category: "Contrast",
        meaning: "Concessive comparison for Part 3",
        example: "Although fast food is undeniably convenient, home cooking offers far better nutrition.",
      },
      {
        id: "foo-s3",
        pattern: "Because [cause], many young people tend to [effect]...",
        category: "Cause-Effect",
        meaning: "Explains modern eating habits clearly",
        example: "Because workdays have become longer, many young people tend to order delivery on weekdays.",
      },
    ],
  },
  {
    id: "education",
    topic: "Education",
    sourceTag: "Ngoc Bach 2021",
    summary: "Study habits, teachers, and lifelong learning.",
    part1Questions: [
      "What subject did you enjoy most at school?",
      "Do you prefer studying in a quiet library or a lively café?",
      "What makes a teacher memorable for you?",
    ],
    part2CueCard: {
      prompt: "Describe a teacher or mentor who had a positive impact on your learning.",
      bullets: [
        "Who this person was and what they taught you",
        "What their teaching style was like",
        "How they helped you overcome a difficulty",
        "And explain why you still remember them",
      ],
    },
    part3Questions: [
      "Should schools focus more on practical life skills than exam scores?",
      "How has online learning changed the role of traditional classrooms?",
      "Why is lifelong learning increasingly important in today's job market?",
    ],
    vocabularyBank: [
      {
        id: "edu-v1",
        term: "broaden one's horizons",
        type: "Idiom",
        meaning: "Expand your knowledge, experience, and worldview",
        example: "Learning a second language really helps broaden your horizons.",
      },
      {
        id: "edu-v2",
        term: "hands-on experience",
        type: "Collocation",
        meaning: "Practical learning gained by actually doing something",
        example: "Group projects give students valuable hands-on experience in teamwork.",
      },
      {
        id: "edu-v3",
        term: "fall behind",
        type: "Phrasal Verb",
        meaning: "Fail to keep pace with classmates or deadlines",
        example: "Whenever I miss a lecture, I review notes right away so I don't fall behind.",
      },
      {
        id: "edu-v4",
        term: "lifelong learning",
        type: "Topic Vocab",
        meaning: "Continuing to learn new skills throughout adult life",
        example: "Employers increasingly value a mindset of lifelong learning.",
      },
    ],
    structuresBank: [
      {
        id: "edu-s1",
        pattern: "Instead of merely [memorizing X], students should be encouraged to [verb Y]...",
        category: "Contrast",
        meaning: "Strong analytical recommendation for Part 3",
        example: "Instead of merely memorizing formulas, students should be encouraged to ask open questions.",
      },
      {
        id: "edu-s2",
        pattern: "Had it not been for [teacher/mentor], I would never have [verb]...",
        category: "Hypothetical",
        meaning: "Band 8.0+ inverted third conditional expressing gratitude",
        example: "Had it not been for my English teacher's patience, I would never have spoken up in class.",
      },
      {
        id: "edu-s3",
        pattern: "This not only fosters [noun A], but also equips learners with [noun B]...",
        category: "Complex",
        meaning: "Connects educational methods to outcomes",
        example: "This not only fosters curiosity, but also equips learners with critical thinking skills.",
      },
    ],
  },
  {
    id: "work",
    topic: "Work",
    sourceTag: "Ngoc Bach 2021",
    summary: "Career goals, teamwork, and work-life balance.",
    part1Questions: [
      "What kind of job or career are you interested in?",
      "Do you prefer working independently or as part of a team?",
      "What is the most important factor for you when choosing a workplace?",
    ],
    part2CueCard: {
      prompt: "Describe a project or task you worked on that required strong teamwork.",
      bullets: [
        "What the project or task was",
        "Who you worked with and what your role was",
        "What challenges came up along the way",
        "And explain what you learned from the experience",
      ],
    },
    part3Questions: [
      "Why do many professionals value flexible hours as much as a high salary?",
      "How can managers keep remote teams motivated and connected?",
      "Do you think people will change careers more frequently in the future?",
    ],
    vocabularyBank: [
      {
        id: "wrk-v1",
        term: "work-life balance",
        type: "Collocation",
        meaning: "Healthy equilibrium between career demands and personal rest",
        example: "Maintaining a healthy work-life balance prevents burnout.",
      },
      {
        id: "wrk-v2",
        term: "meet a tight deadline",
        type: "Collocation",
        meaning: "Finish a task on time when there is very little time available",
        example: "Our team communicated clearly so we could meet a tight deadline.",
      },
      {
        id: "wrk-v3",
        term: "take on responsibility",
        type: "Phrasal Verb",
        meaning: "Accept a new duty or leadership role",
        example: "Gradually taking on more responsibility boosted my confidence.",
      },
      {
        id: "wrk-v4",
        term: "job satisfaction",
        type: "Topic Vocab",
        meaning: "The sense of fulfillment you feel from your work",
        example: "Meaningful feedback contributes hugely to job satisfaction.",
      },
    ],
    structuresBank: [
      {
        id: "wrk-s1",
        pattern: "As long as [condition], employees are far more likely to [result]...",
        category: "Complex",
        meaning: "Conditional cause-effect for workplace policy discussions",
        example: "As long as expectations are transparent, employees are far more likely to stay engaged.",
      },
      {
        id: "wrk-s2",
        pattern: "Rarely do [people] feel motivated when [negative condition]...",
        category: "Inversion",
        meaning: "Band 8.0 inversion with 'Rarely'",
        example: "Rarely do teams perform well when communication feels rushed or judgmental.",
      },
      {
        id: "wrk-s3",
        pattern: "On the one hand, [point A]; on the other hand, [point B]...",
        category: "Contrast",
        meaning: "Balanced two-sided Part 3 framing",
        example: "On the one hand, remote work saves commuting time; on the other hand, it can feel isolating.",
      },
    ],
  },
  {
    id: "health",
    topic: "Health",
    sourceTag: "Ngoc Bach 2021",
    summary: "Mental wellbeing, sleep, and preventive habits.",
    part1Questions: [
      "What do you do to stay healthy every day?",
      "Do you usually get enough sleep during the week?",
      "How do you unwind when you feel stressed?",
    ],
    part2CueCard: {
      prompt: "Describe a healthy habit you adopted that made a difference in your life.",
      bullets: [
        "What the habit is and when you started it",
        "How often you practise it",
        "What difficulties you faced at first",
        "And explain how it improved your physical or mental wellbeing",
      ],
    },
    part3Questions: [
      "Why is mental health receiving more public attention now than in the past?",
      "Should companies offer wellness programs or shorter hours to reduce stress?",
      "How do urban environments affect people's physical and mental health?",
    ],
    vocabularyBank: [
      {
        id: "hea-v1",
        term: "mental wellbeing",
        type: "Collocation",
        meaning: "A state of emotional balance and psychological health",
        example: "Taking mindful pauses before speaking supports my mental wellbeing.",
      },
      {
        id: "hea-v2",
        term: "preventive healthcare",
        type: "Topic Vocab",
        meaning: "Measures taken to prevent illness rather than treat it later",
        example: "Regular check-ups and daily walks are key pillars of preventive healthcare.",
      },
      {
        id: "hea-v3",
        term: "burn out",
        type: "Phrasal Verb",
        meaning: "Become physically or emotionally exhausted from prolonged stress",
        example: "Without proper rest, even passionate students can burn out.",
      },
      {
        id: "hea-v4",
        term: "ease anxiety",
        type: "Collocation",
        meaning: "Calm nervous feelings gently",
        example: "Slow breathing for five seconds helps ease anxiety before presentations.",
      },
    ],
    structuresBank: [
      {
        id: "hea-s1",
        pattern: "Only when [clause] do people realize how vital [noun] is.",
        category: "Inversion",
        meaning: "Emphatic inversion highlighting delayed awareness",
        example: "Only when they feel exhausted do people realize how vital consistent sleep is.",
      },
      {
        id: "hea-s2",
        pattern: "By [verb-ing], individuals can significantly reduce [noun]...",
        category: "Cause-Effect",
        meaning: "Action-to-benefit explanation",
        example: "By setting aside 15 minutes for quiet walking, individuals can significantly reduce daily stress.",
      },
      {
        id: "hea-s3",
        pattern: "If governments prioritized [noun], healthcare costs would [verb]...",
        category: "Hypothetical",
        meaning: "Policy-level second conditional for Part 3",
        example: "If governments prioritized mental health education, young people would seek support earlier.",
      },
    ],
  },
  {
    id: "books-and-films",
    topic: "Books and Films",
    sourceTag: "Ngoc Bach 2021",
    summary: "Reading habits, cinema, and storytelling impact.",
    part1Questions: [
      "Do you prefer reading a novel or watching its film adaptation?",
      "What genre of books or movies do you enjoy most?",
      "How often do you read for pleasure?",
    ],
    part2CueCard: {
      prompt: "Describe a book or film that left a lasting impression on you.",
      bullets: [
        "What the title is and what it is about",
        "When and why you read or watched it",
        "Which character or scene stood out to you",
        "And explain why it had such a strong impact on you",
      ],
    },
    part3Questions: [
      "Why do some stories work better as books than as movies?",
      "How have streaming platforms changed people's cinema-going habits?",
      "Do you think reading fiction helps people develop greater empathy?",
    ],
    vocabularyBank: [
      {
        id: "bk-v1",
        term: "thought-provoking",
        type: "Topic Vocab",
        meaning: "Making you think seriously and deeply about an issue",
        example: "It was a thought-provoking documentary about how we communicate.",
      },
      {
        id: "bk-v2",
        term: "page-turner",
        type: "Idiom",
        meaning: "A book so engaging that you want to keep reading",
        example: "I finished the mystery novel in two days—it was a real page-turner.",
      },
      {
        id: "bk-v3",
        term: "immerse oneself in",
        type: "Phrasal Verb",
        meaning: "Become completely absorbed in a story or activity",
        example: "Reading before bed lets me immerse myself in another world.",
      },
      {
        id: "bk-v4",
        term: "film adaptation",
        type: "Collocation",
        meaning: "A movie based on a written book or play",
        example: "The film adaptation captured the atmosphere, though the book had richer detail.",
      },
    ],
    structuresBank: [
      {
        id: "bk-s1",
        pattern: "What struck me most about [the book/film] was how [clause]...",
        category: "Complex",
        meaning: "Natural Part 2 storytelling opener",
        example: "What struck me most about the film was how quietly it portrayed forgiveness.",
      },
      {
        id: "bk-s2",
        pattern: "Whereas [films] rely on [A], [books] allow readers to [B]...",
        category: "Contrast",
        meaning: "Formal medium comparison",
        example: "Whereas films rely on visual pacing, books allow readers to imagine each character's inner voice.",
      },
      {
        id: "bk-s3",
        pattern: "So [adjective] was [the story] that I couldn't help [verb-ing]...",
        category: "Inversion",
        meaning: "High-band inversion for strong emotional impression",
        example: "So moving was the ending that I couldn't help recommending it to all my friends.",
      },
    ],
  },
  {
    id: "accommodation",
    topic: "Accommodation",
    sourceTag: "Ngoc Bach 2021",
    summary: "Living spaces, neighborhoods, and ideal homes.",
    part1Questions: [
      "Do you live in a house or an apartment at the moment?",
      "What is your favourite room in your home, and why?",
      "What kind of neighbourhood would you like to live in?",
    ],
    part2CueCard: {
      prompt: "Describe your ideal home or apartment.",
      bullets: [
        "Where it would be located",
        "What size and layout it would have",
        "What special features you would include",
        "And explain why living there would suit your lifestyle",
      ],
    },
    part3Questions: [
      "Why are housing prices rising so quickly in major cities?",
      "What are the pros and cons of living in high-rise apartments versus detached houses?",
      "How might smart-home design change housing over the next 20 years?",
    ],
    vocabularyBank: [
      {
        id: "acc-v1",
        term: "cozy atmosphere",
        type: "Collocation",
        meaning: "A warm, comfortable, and welcoming indoor feeling",
        example: "Warm lamps and indoor plants give my study corner a cozy atmosphere.",
      },
      {
        id: "acc-v2",
        term: "within walking distance",
        type: "Collocation",
        meaning: "Close enough to reach easily on foot",
        example: "It's convenient having a quiet park within walking distance.",
      },
      {
        id: "acc-v3",
        term: "move into / settle in",
        type: "Phrasal Verb",
        meaning: "Start living in a new place and feel comfortable there",
        example: "It took a few weeks to settle in after moving to a new neighbourhood.",
      },
      {
        id: "acc-v4",
        term: "natural light",
        type: "Topic Vocab",
        meaning: "Sunlight entering a room through windows",
        example: "Having plenty of natural light makes a small apartment feel spacious.",
      },
    ],
    structuresBank: [
      {
        id: "acc-s1",
        pattern: "If I could design my own place, I'd prioritize [noun] over [noun]...",
        category: "Hypothetical",
        meaning: "Expresses lifestyle priorities in Part 2",
        example: "If I could design my own place, I'd prioritize natural light over extra square footage.",
      },
      {
        id: "acc-s2",
        pattern: "Due to [urbanization/cost], many young adults are forced to [verb]...",
        category: "Cause-Effect",
        meaning: "Explains housing trends objectively",
        example: "Due to soaring city rents, many young adults are forced to share apartments.",
      },
      {
        id: "acc-s3",
        pattern: "Even though [space] is compact, it feels [adjective] thanks to [noun]...",
        category: "Contrast",
        meaning: "Balances a limitation with a positive detail",
        example: "Even though my room is compact, it feels calm thanks to minimalist shelving.",
      },
    ],
  },
  {
    id: "clothes-and-fashion",
    topic: "Clothes & Fashion",
    sourceTag: "Ngoc Bach 2021",
    summary: "Personal style, dress codes, and fast fashion.",
    part1Questions: [
      "What kind of clothes do you feel most comfortable wearing?",
      "Do you follow fashion trends, or do you prefer timeless basics?",
      "Have your clothing preferences changed in recent years?",
    ],
    part2CueCard: {
      prompt: "Describe an item of clothing you own that you wear often.",
      bullets: [
        "What the item looks like and where you got it",
        "When and where you usually wear it",
        "How it makes you feel when you wear it",
        "And explain why it is one of your favourites",
      ],
    },
    part3Questions: [
      "Why does fast fashion appeal to consumers despite its environmental cost?",
      "Do you think school or workplace uniforms help create equality?",
      "What can clothing tell us about a person's culture or personality?",
    ],
    vocabularyBank: [
      {
        id: "clo-v1",
        term: "smart-casual",
        type: "Topic Vocab",
        meaning: "Neat and stylish without being overly formal",
        example: "I usually wear smart-casual outfits for university presentations.",
      },
      {
        id: "clo-v2",
        term: "go out of style",
        type: "Idiom",
        meaning: "Become unfashionable over time",
        example: "Simple neutral jackets rarely go out of style.",
      },
      {
        id: "clo-v3",
        term: "dress up / dress down",
        type: "Phrasal Verb",
        meaning: "Wear more formal clothes / wear more relaxed clothes",
        example: "You can easily dress up a plain white shirt with a blazer.",
      },
      {
        id: "clo-v4",
        term: "sustainable fashion",
        type: "Collocation",
        meaning: "Clothing produced ethically with minimal environmental harm",
        example: "More shoppers are supporting sustainable fashion by buying fewer, better pieces.",
      },
    ],
    structuresBank: [
      {
        id: "clo-s1",
        pattern: "Rather than chasing [fleeting trends], I'd much rather invest in [timeless items]...",
        category: "Contrast",
        meaning: "Shows thoughtful consumer preference",
        example: "Rather than chasing fleeting trends, I'd much rather invest in durable basics.",
      },
      {
        id: "clo-s2",
        pattern: "The main reason [people] choose [X] is that [clause]...",
        category: "Cause-Effect",
        meaning: "Clear Part 3 analytical reasoning",
        example: "The main reason people choose fast fashion is that it makes new styles affordable.",
      },
      {
        id: "clo-s3",
        pattern: "Whenever I have to [attend formal event], I tend to [verb]...",
        category: "Complex",
        meaning: "Adverbial time clause for habitual behavior",
        example: "Whenever I have to give a speech, I tend to wear breathable, comfortable fabrics.",
      },
    ],
  },
  {
    id: "personality",
    topic: "Personality",
    sourceTag: "Ngoc Bach 2021",
    summary: "Character traits, introversion, and emotional maturity.",
    part1Questions: [
      "How would your close friends describe your personality?",
      "Are you more of an introvert or an extrovert in group settings?",
      "Which personality trait has helped you most in your studies or work?",
    ],
    part2CueCard: {
      prompt: "Describe a personality trait you admire in someone you know.",
      bullets: [
        "Who has this trait and how you met them",
        "How they show this trait in daily life",
        "How others respond to them",
        "And explain why you admire or want to develop this quality",
      ],
    },
    part3Questions: [
      "Are personality traits mostly inherited, or are they shaped by experience?",
      "Why do workplaces need both quiet thinkers and outspoken communicators?",
      "Can people genuinely change their habits and personality as adults?",
    ],
    vocabularyBank: [
      {
        id: "per-v1",
        term: "calm under pressure",
        type: "Collocation",
        meaning: "Composed and steady in stressful situations",
        example: "My teammate stayed calm under pressure when our slides stopped loading.",
      },
      {
        id: "per-v2",
        term: "open-minded",
        type: "Topic Vocab",
        meaning: "Willing to consider new ideas and different viewpoints",
        example: "Being open-minded makes group discussions far more productive.",
      },
      {
        id: "per-v3",
        term: "come across as",
        type: "Phrasal Verb",
        meaning: "Give a particular impression to others",
        example: "Adding a brief greeting helps you come across as warm rather than abrupt.",
      },
      {
        id: "per-v4",
        term: "down-to-earth",
        type: "Idiom",
        meaning: "Practical, humble, and easy to talk to",
        example: "Despite his achievements, the professor is remarkably down-to-earth.",
      },
    ],
    structuresBank: [
      {
        id: "per-s1",
        pattern: "While I used to be [shy/anxious], I've gradually learned to [verb]...",
        category: "Contrast",
        meaning: "Shows personal growth over time",
        example: "While I used to be quite shy in seminars, I've gradually learned to share one concise point.",
      },
      {
        id: "per-s2",
        pattern: "It is [trait] rather than [trait] that enables someone to [verb]...",
        category: "Complex",
        meaning: "Cleft sentence contrasting two qualities",
        example: "It is empathy rather than loudness that enables someone to lead a team effectively.",
      },
      {
        id: "per-s3",
        pattern: "Without [quiet reflection], teams might overlook [important details]...",
        category: "Hypothetical",
        meaning: "Implied conditional for Part 3 balance",
        example: "Without thoughtful listeners, fast-paced meetings might overlook critical risks.",
      },
    ],
  },
  {
    id: "business",
    topic: "Business",
    sourceTag: "Ngoc Bach 2021",
    summary: "Small businesses, customer trust, and entrepreneurship.",
    part1Questions: [
      "Do you prefer supporting small local businesses or large chains?",
      "Would you ever like to run your own business one day?",
      "What makes a company trustworthy in your eyes?",
    ],
    part2CueCard: {
      prompt: "Describe a small local business you like visiting.",
      bullets: [
        "What the business is and what it sells or offers",
        "Where it is located and how you found it",
        "What makes its service stand out",
        "And explain why you enjoy supporting it",
      ],
    },
    part3Questions: [
      "What are the biggest challenges young entrepreneurs face when starting out?",
      "Why do some family-owned businesses succeed for decades while others fail?",
      "Should businesses prioritize social responsibility alongside profit?",
    ],
    vocabularyBank: [
      {
        id: "bus-v1",
        term: "customer loyalty",
        type: "Collocation",
        meaning: "Customers' willingness to return to a brand they trust",
        example: "Friendly, honest service builds long-term customer loyalty.",
      },
      {
        id: "bus-v2",
        term: "word of mouth",
        type: "Idiom",
        meaning: "Personal recommendations passed from one customer to another",
        example: "That neighborhood bakery grew almost entirely through word of mouth.",
      },
      {
        id: "bus-v3",
        term: "set up a business",
        type: "Phrasal Verb",
        meaning: "Start and establish a new company",
        example: "Setting up a small business requires both financial planning and patience.",
      },
      {
        id: "bus-v4",
        term: "competitive edge",
        type: "Collocation",
        meaning: "An advantage that helps a company outperform rivals",
        example: "Personalized care gives local shops a real competitive edge.",
      },
    ],
    structuresBank: [
      {
        id: "bus-s1",
        pattern: "Unless [company] adapts to [change], it risks [verb-ing]...",
        category: "Hypothetical",
        meaning: "Strong conditional warning for business analysis",
        example: "Unless a small shop adapts to digital payments, it risks losing younger customers.",
      },
      {
        id: "bus-s2",
        pattern: "Not only must entrepreneurs [verb A], they must also [verb B]...",
        category: "Inversion",
        meaning: "Formal inversion showing dual responsibilities",
        example: "Not only must entrepreneurs manage cash flow, they must also listen closely to feedback.",
      },
      {
        id: "bus-s3",
        pattern: "As a result of [transparent service], customers feel [adjective]...",
        category: "Cause-Effect",
        meaning: "Links business practice to customer trust",
        example: "As a result of transparent pricing, customers feel respected and return regularly.",
      },
    ],
  },
  {
    id: "physical-appearance",
    topic: "Physical Appearance",
    sourceTag: "Ngoc Bach 2021",
    summary: "First impressions, body language, and self-confidence.",
    part1Questions: [
      "Do you think first impressions depend mostly on appearance or attitude?",
      "What helps you feel confident before meeting new people?",
      "Do people in your country care a lot about grooming and neatness?",
    ],
    part2CueCard: {
      prompt: "Describe someone you know who always looks composed and approachable.",
      bullets: [
        "Who this person is",
        "How they carry themselves and dress",
        "How their posture or smile affects people around them",
        "And explain why you find their presence reassuring",
      ],
    },
    part3Questions: [
      "How do social media filters influence young people's self-image?",
      "Why do people often judge others too quickly based on appearance?",
      "In professional settings, how important is body language compared to appearance?",
    ],
    vocabularyBank: [
      {
        id: "phy-v1",
        term: "first impression",
        type: "Collocation",
        meaning: "The initial opinion you form when meeting someone",
        example: "A calm smile creates a far warmer first impression than rushing.",
      },
      {
        id: "phy-v2",
        term: "carry oneself",
        type: "Phrasal Verb",
        meaning: "Move and hold your posture in a certain way",
        example: "She carries herself with quiet confidence during presentations.",
      },
      {
        id: "phy-v3",
        term: "body language",
        type: "Topic Vocab",
        meaning: "Non-verbal signals such as posture, eye contact, and gestures",
        example: "Relaxed body language helps listeners feel at ease.",
      },
      {
        id: "phy-v4",
        term: "unrealistic beauty standards",
        type: "Collocation",
        meaning: "Edited or unattainable ideals of how people should look",
        example: "Social media can accidentally promote unrealistic beauty standards.",
      },
    ],
    structuresBank: [
      {
        id: "phy-s1",
        pattern: "Although [appearance] may catch attention initially, [kindness/tone] leaves...",
        category: "Contrast",
        meaning: "Contrasts surface impressions with lasting character",
        example: "Although neat attire catches attention initially, genuine warmth leaves a lasting impression.",
      },
      {
        id: "phy-s2",
        pattern: "Because [filters] alter reality, teenagers may start to [verb]...",
        category: "Cause-Effect",
        meaning: "Analyzes social media impact on self-esteem",
        example: "Because edited photos distort reality, teenagers may start to compare themselves unfairly.",
      },
      {
        id: "phy-s3",
        pattern: "What truly makes someone approachable is [noun/gerund]...",
        category: "Complex",
        meaning: "Cleft focus on non-verbal warmth",
        example: "What truly makes someone approachable is attentive eye contact and an unhurried tone.",
      },
    ],
  },
  {
    id: "town-and-city",
    topic: "Town and City",
    sourceTag: "Ngoc Bach 2021",
    summary: "Urban life, green spaces, and public transport.",
    part1Questions: [
      "What do you like most about the town or city where you live?",
      "Is there anything you would like to improve in your city?",
      "Do you prefer the pace of city life or countryside living?",
    ],
    part2CueCard: {
      prompt: "Describe a public place in your city where people like to relax.",
      bullets: [
        "Where this place is located",
        "What it looks like",
        "What people usually do there",
        "And explain why you enjoy spending time there",
      ],
    },
    part3Questions: [
      "What problems arise when cities grow too quickly without careful planning?",
      "How important are public parks and green spaces for urban residents?",
      "Can better public transport encourage people to leave their cars at home?",
    ],
    vocabularyBank: [
      {
        id: "cit-v1",
        term: "hustle and bustle",
        type: "Idiom",
        meaning: "Busy, noisy, energetic activity in a city",
        example: "Sometimes I escape the hustle and bustle of downtown for a lakeside walk.",
      },
      {
        id: "cit-v2",
        term: "public amenities",
        type: "Topic Vocab",
        meaning: "Shared community facilities like parks, libraries, and transit",
        example: "Well-maintained public amenities dramatically improve quality of life.",
      },
      {
        id: "cit-v3",
        term: "get around",
        type: "Phrasal Verb",
        meaning: "Travel from place to place within a city",
        example: "Metro lines make it much easier to get around during rush hour.",
      },
      {
        id: "cit-v4",
        term: "traffic congestion",
        type: "Collocation",
        meaning: "Heavy road crowding that slows vehicles down",
        example: "Expanding bus lanes is one practical way to ease traffic congestion.",
      },
    ],
    structuresBank: [
      {
        id: "cit-s1",
        pattern: "Despite [traffic/noise], [city] remains attractive because of [noun]...",
        category: "Contrast",
        meaning: "Balances urban drawbacks with strengths",
        example: "Despite occasional traffic congestion, the city remains vibrant because of its street cafes.",
      },
      {
        id: "cit-s2",
        pattern: "If urban planners invested more in [green spaces], residents would [verb]...",
        category: "Hypothetical",
        meaning: "Second conditional for city planning Part 3",
        example: "If urban planners invested more in shaded walkways, residents would walk far more often.",
      },
      {
        id: "cit-s3",
        pattern: "The faster [cities expand], the more urgent [noun] becomes.",
        category: "Cause-Effect",
        meaning: "Double comparative linking growth to infrastructure",
        example: "The faster cities expand, the more urgent affordable public transit becomes.",
      },
    ],
  },
  {
    id: "music",
    topic: "Music",
    sourceTag: "Ngoc Bach 2021",
    summary: "Listening habits, live concerts, and emotional focus.",
    part1Questions: [
      "What kind of music do you usually listen to when studying or relaxing?",
      "Have you ever learned to play a musical instrument?",
      "Do you prefer listening to music alone with headphones or at live events?",
    ],
    part2CueCard: {
      prompt: "Describe a song or piece of music that helps you feel calm or motivated.",
      bullets: [
        "What the song or piece is and who performs it",
        "When you first heard it",
        "What mood or memories it brings back",
        "And explain why you like listening to it",
      ],
    },
    part3Questions: [
      "Why does music seem to affect human emotions so powerfully?",
      "Should music education be compulsory in primary schools?",
      "How has digital streaming changed the way artists earn a living?",
    ],
    vocabularyBank: [
      {
        id: "mus-v1",
        term: "catchy melody",
        type: "Collocation",
        meaning: "A tune that is pleasant and easy to remember",
        example: "That acoustic track has such a gentle, catchy melody.",
      },
      {
        id: "mus-v2",
        term: "unwind to",
        type: "Phrasal Verb",
        meaning: "Relax while listening to something soothing",
        example: "I love to unwind to soft piano music after a busy day.",
      },
      {
        id: "mus-v3",
        term: "live performance",
        type: "Collocation",
        meaning: "Music played in front of an audience in real time",
        example: "The energy of a live performance is impossible to replicate on a screen.",
      },
      {
        id: "mus-v4",
        term: "universal language",
        type: "Idiom",
        meaning: "Something understood and felt across all cultures",
        example: "People often call music a universal language because it bridges borders.",
      },
    ],
    structuresBank: [
      {
        id: "mus-s1",
        pattern: "Whenever I feel [stressed/distracted], listening to [music] helps me [verb]...",
        category: "Complex",
        meaning: "Links emotional trigger to coping habit",
        example: "Whenever I feel anxious before a test, listening to instrumental music helps me steady my breath.",
      },
      {
        id: "mus-s2",
        pattern: "Not only can music [calm listeners], it can also [preserve culture]...",
        category: "Inversion",
        meaning: "Highlights personal and cultural roles of music",
        example: "Not only can music lift our mood, it can also preserve traditional folk stories.",
      },
      {
        id: "mus-s3",
        pattern: "While streaming offers [convenience], it often [reduces revenue]...",
        category: "Contrast",
        meaning: "Balanced Part 3 critique of streaming",
        example: "While streaming offers instant access to millions of songs, it often pays small artists very little.",
      },
    ],
  },
  {
    id: "weather",
    topic: "Weather",
    sourceTag: "Ngoc Bach 2021",
    summary: "Seasons, climate patterns, and daily mood.",
    part1Questions: [
      "What kind of weather do you enjoy most?",
      "Does the weather affect your mood or productivity?",
      "What is the weather usually like in your hometown at this time of year?",
    ],
    part2CueCard: {
      prompt: "Describe your favourite season of the year.",
      bullets: [
        "Which season it is and what the weather is like",
        "How the streets or nature look during this time",
        "What activities you enjoy doing then",
        "And explain why you prefer this season over others",
      ],
    },
    part3Questions: [
      "Why has extreme weather become more frequent in recent decades?",
      "How does climate influence the architecture and food of a region?",
      "Do people talk about the weather mainly as a polite conversation starter?",
    ],
    vocabularyBank: [
      {
        id: "wea-v1",
        term: "mild climate",
        type: "Collocation",
        meaning: "Pleasant weather that is neither too hot nor too cold",
        example: "Dalat is famous for its mild climate and cool evening breeze.",
      },
      {
        id: "wea-v2",
        term: "pour down",
        type: "Phrasal Verb",
        meaning: "Rain heavily and suddenly",
        example: "It started to pour down just as we left the café.",
      },
      {
        id: "wea-v3",
        term: "under the weather",
        type: "Idiom",
        meaning: "Feeling slightly unwell or low on energy",
        example: "I felt a bit under the weather after getting caught in the rain.",
      },
      {
        id: "wea-v4",
        term: "unpredictable weather",
        type: "Collocation",
        meaning: "Weather that changes suddenly without clear warning",
        example: "Because of unpredictable weather, I always carry a compact umbrella.",
      },
    ],
    structuresBank: [
      {
        id: "wea-s1",
        pattern: "Depending on [the season], people tend to adjust [their routine]...",
        category: "Complex",
        meaning: "Flexible opener for weather/lifestyle answers",
        example: "Depending on the season, people tend to shift their exercise from midday to early morning.",
      },
      {
        id: "wea-s2",
        pattern: "Whereas [summer] can feel [sweltering], [autumn] brings [relief]...",
        category: "Contrast",
        meaning: "Clean seasonal comparison",
        example: "Whereas July can feel overwhelmingly humid, October brings crisp air and golden light.",
      },
      {
        id: "wea-s3",
        pattern: "As a consequence of [rising temperatures], [regions] are experiencing...",
        category: "Cause-Effect",
        meaning: "Academic cause-effect for Part 3 climate questions",
        example: "As a consequence of rising temperatures, coastal cities are experiencing stronger storms.",
      },
    ],
  },
  {
    id: "shopping",
    topic: "Shopping",
    sourceTag: "Ngoc Bach 2021",
    summary: "Online vs. in-store shopping and mindful spending.",
    part1Questions: [
      "Do you prefer shopping online or visiting physical stores?",
      "How often do you compare prices before buying something?",
      "Have you ever bought something you later regretted?",
    ],
    part2CueCard: {
      prompt: "Describe a recent purchase you were genuinely happy with.",
      bullets: [
        "What you bought and where you found it",
        "Why you needed or wanted it",
        "How you decided which option to choose",
        "And explain why it turned out to be good value",
      ],
    },
    part3Questions: [
      "Why do impulse purchases happen so easily when shopping online?",
      "Will physical shopping malls disappear as e-commerce grows?",
      "How can consumers become more mindful about what they buy?",
    ],
    vocabularyBank: [
      {
        id: "shp-v1",
        term: "value for money",
        type: "Collocation",
        meaning: "Worth the price paid in terms of quality and usefulness",
        example: "The noise-cancelling headphones were expensive, but great value for money.",
      },
      {
        id: "shp-v2",
        term: "impulse buying",
        type: "Topic Vocab",
        meaning: "Buying items suddenly without planning ahead",
        example: "Waiting 24 hours before checking out helps me avoid impulse buying.",
      },
      {
        id: "shp-v3",
        term: "shop around",
        type: "Phrasal Verb",
        meaning: "Compare prices and quality across several stores",
        example: "I always shop around before buying electronics.",
      },
      {
        id: "shp-v4",
        term: "window shopping",
        type: "Idiom",
        meaning: "Looking at items in shop displays without intending to buy",
        example: "Sometimes friends and I go window shopping just to relax.",
      },
    ],
    structuresBank: [
      {
        id: "shp-s1",
        pattern: "Before making a major purchase, I usually [verb] so that [purpose]...",
        category: "Complex",
        meaning: "Explains thoughtful decision-making",
        example: "Before making a major purchase, I usually read verified reviews so that I don't waste money.",
      },
      {
        id: "shp-s2",
        pattern: "Although online shopping saves [time], in-store shopping lets you [check quality]...",
        category: "Contrast",
        meaning: "Balanced Part 3 comparison",
        example: "Although online shopping saves time, in-store shopping lets you check fabric and fit firsthand.",
      },
      {
        id: "shp-s3",
        pattern: "If consumers paused to ask [question], they would buy far fewer [items]...",
        category: "Hypothetical",
        meaning: "Second conditional on mindful consumption",
        example: "If consumers paused to ask whether they truly needed an item, waste would drop sharply.",
      },
    ],
  },
  {
    id: "environment",
    topic: "Environment",
    sourceTag: "Ngoc Bach 2021",
    summary: "Sustainability, plastic reduction, and green habits.",
    part1Questions: [
      "What small things do you do to protect the environment?",
      "Do people in your neighbourhood recycle regularly?",
      "Are you concerned about air or plastic pollution in your city?",
    ],
    part2CueCard: {
      prompt: "Describe an environmental initiative or green habit you admire.",
      bullets: [
        "What the initiative or habit is",
        "Who started or participates in it",
        "How it helps the local environment",
        "And explain why more people should adopt it",
      ],
    },
    part3Questions: [
      "Who bears greater responsibility for protecting the environment: individuals or governments?",
      "How can schools encourage children to care about nature early on?",
      "Why is it sometimes difficult to balance economic growth with environmental protection?",
    ],
    vocabularyBank: [
      {
        id: "env-v1",
        term: "single-use plastic",
        type: "Collocation",
        meaning: "Plastic items meant to be used once and thrown away",
        example: "Bringing a reusable bottle cuts down on single-use plastic.",
      },
      {
        id: "env-v2",
        term: "carbon footprint",
        type: "Topic Vocab",
        meaning: "Total greenhouse gases caused by an individual or activity",
        example: "Taking the train instead of flying lowers your carbon footprint.",
      },
      {
        id: "env-v3",
        term: "phase out",
        type: "Phrasal Verb",
        meaning: "Gradually stop using or producing something",
        example: "Several supermarkets are working to phase out free plastic bags.",
      },
      {
        id: "env-v4",
        term: "a drop in the ocean",
        type: "Idiom",
        meaning: "A tiny action compared to the scale of the whole problem",
        example: "One person recycling might feel like a drop in the ocean, yet collective habits matter.",
      },
    ],
    structuresBank: [
      {
        id: "env-s1",
        pattern: "While individual habits are [meaningful], lasting change requires [policy]...",
        category: "Contrast",
        meaning: "Addresses individual vs. government responsibility",
        example: "While individual habits are meaningful, lasting change requires strict industrial regulations.",
      },
      {
        id: "env-s2",
        pattern: "Not until [governments enforce X] will [pollution] begin to decline.",
        category: "Inversion",
        meaning: "Band 8.0+ 'Not until' inversion",
        example: "Not until clean transit becomes affordable will commuters willingly leave cars behind.",
      },
      {
        id: "env-s3",
        pattern: "Failure to [protect ecosystems] will inevitably result in [consequence]...",
        category: "Cause-Effect",
        meaning: "Formal Part 3 cause-effect warning",
        example: "Failure to protect urban wetlands will inevitably result in worsening seasonal floods.",
      },
    ],
  },
  {
    id: "advertising",
    topic: "Advertising",
    sourceTag: "Ngoc Bach 2021",
    summary: "Targeted ads, influencer marketing, and consumer awareness.",
    part1Questions: [
      "Do you usually skip online ads, or do some catch your eye?",
      "Have you ever bought something because of an advertisement?",
      "What makes an advertisement memorable for you?",
    ],
    part2CueCard: {
      prompt: "Describe an advertisement you saw that made you think or smile.",
      bullets: [
        "Where you saw or heard the advertisement",
        "What product or message it promoted",
        "What made it creative or persuasive",
        "And explain how it affected your view of the brand",
      ],
    },
    part3Questions: [
      "Should there be stricter rules on advertisements aimed at children?",
      "Why has influencer marketing become more persuasive than traditional TV commercials?",
      "Do targeted online ads cross the line into invading personal privacy?",
    ],
    vocabularyBank: [
      {
        id: "adv-v1",
        term: "catch one's eye",
        type: "Idiom",
        meaning: "Attract your attention immediately",
        example: "Minimalist posters with clever wordplay always catch my eye.",
      },
      {
        id: "adv-v2",
        term: "target audience",
        type: "Collocation",
        meaning: "The specific group of people an ad is designed to reach",
        example: "Brands tailor short-form videos to appeal to a younger target audience.",
      },
      {
        id: "adv-v3",
        term: "tune out",
        type: "Phrasal Verb",
        meaning: "Stop paying attention to something repetitive",
        example: "Most viewers quickly tune out pop-up ads that interrupt a video.",
      },
      {
        id: "adv-v4",
        term: "brand awareness",
        type: "Topic Vocab",
        meaning: "How familiar consumers are with a company's name and image",
        example: "Storytelling campaigns build far stronger brand awareness than hard-sell slogans.",
      },
    ],
    structuresBank: [
      {
        id: "adv-s1",
        pattern: "Because [ads] appeal to [emotions], consumers often [verb]...",
        category: "Cause-Effect",
        meaning: "Explains psychological persuasion in Part 3",
        example: "Because storytelling ads appeal to nostalgia, consumers often trust the brand more easily.",
      },
      {
        id: "adv-s2",
        pattern: "Provided that [advertisers] are transparent, [marketing] can be [useful]...",
        category: "Hypothetical",
        meaning: "Conditional concession using 'Provided that'",
        example: "Provided that influencers disclose sponsorships clearly, reviews can still be helpful.",
      },
      {
        id: "adv-s3",
        pattern: "Unlike traditional billboards, [social media ads] can [personalize X]...",
        category: "Contrast",
        meaning: "Clean comparison of old vs. modern advertising",
        example: "Unlike traditional billboards, algorithm-driven ads can target users based on recent searches.",
      },
    ],
  },
  {
    id: "history",
    topic: "History",
    sourceTag: "IELTS Speaking Bank",
    summary: "Cultural heritage, historical events, museums, and preserving the past.",
    part1Questions: [
      "Do you enjoy learning about history?",
      "Have you ever visited a historical museum or heritage site?",
      "What historical event from your country do you find most inspiring?",
    ],
    part2CueCard: {
      prompt: "Describe a historical building or heritage site you have visited.",
      bullets: [
        "Where this place is located",
        "When and why it was built",
        "What you saw and learned there",
        "And explain why it holds historical significance",
      ],
    },
    part3Questions: [
      "Why is it important for young people to connect with the past?",
      "Should governments allocate more funding to preserve historical sites?",
      "How can museums make historical narratives more engaging for children?",
    ],
    vocabularyBank: [
      {
        id: "hist-v-a1",
        term: "museum",
        type: "Topic Vocab",
        pos: "noun",
        cefr: "A1",
        ipa: "/mjuˈziːəm/",
        meaning: "A building where objects of historical, cultural, or scientific interest are displayed.",
        meaningVi: "bảo tàng",
        example: "Visiting the local history museum helped me picture daily life centuries ago.",
        exampleVi: "Tham quan bảo tàng lịch sử địa phương giúp tôi hình dung cuộc sống nhiều thế kỷ trước.",
        wordForms: ["museum (n)"],
      },
      {
        id: "hist-v-b1",
        term: "archaeology",
        type: "Topic Vocab",
        pos: "noun",
        cefr: "B1",
        ipa: "/ˌɑːkiˈɒlədʒi/",
        meaning: "The study of human history through the excavation of sites and artifacts.",
        meaningVi: "khảo cổ học",
        example: "Archaeology helps uncover the past beyond written historical records.",
        exampleVi: "Khảo cổ học giúp khám phá quá khứ vượt ra ngoài các tư liệu viết tay.",
        wordForms: ["archaeology (n)", "archaeologist (n)", "archaeological (adj)"],
      },
    ],
    structuresBank: [
      {
        id: "hist-s1",
        pattern: "Without understanding [the historical context], it is difficult to appreciate...",
        category: "Complex",
        meaning: "Explains why past context matters in Part 3 answers",
        example: "Without understanding the historical context, it is difficult to appreciate why this monument was built.",
      },
      {
        id: "hist-s2",
        pattern: "Not only do [heritage sites] preserve [cultural relics], but they also...",
        category: "Inversion",
        meaning: "Negative inversion highlighting dual cultural and educational value",
        example: "Not only do heritage sites preserve cultural relics, but they also help younger generations connect with the past.",
      },
      {
        id: "hist-s3",
        pattern: "Were authorities to invest more in [preserving X], future generations would...",
        category: "Hypothetical",
        meaning: "Formal inverted second conditional for policy recommendations",
        example: "Were authorities to invest more in preserving oral traditions, fewer local stories would be forgotten.",
      },
    ],
  },
];

function mergeTopicWithHighBand(
  set: IeltsSpeakingTopicSet
): IeltsSpeakingTopicSet {
  const highBandEntries = HIGH_BAND_LEXICAL_BANK.filter(
    (entry) => entry.topic.toLowerCase() === set.topic.toLowerCase()
  ).map(toIeltsVocabItem);

  const vocabEnrichmentEntries = TOPIC_VOCABULARY_ENRICHMENT.filter(
    (entry) => entry.topic.toLowerCase() === set.topic.toLowerCase()
  ).map(toEnrichedVocabItem);

  const curatedCollocations = CURATED_TOPIC_COLLOCATIONS.filter(
    (entry) => entry.topicId.toLowerCase() === set.id.toLowerCase()
  ).map(toCuratedCollocationItem);

  const allEnriched = [
    ...vocabEnrichmentEntries,
    ...highBandEntries,
    ...curatedCollocations,
  ];

  const byTerm = new Map<string, IeltsVocabItem>();
  for (const item of set.vocabularyBank) {
    byTerm.set(item.term.toLowerCase(), item);
  }
  for (const enriched of allEnriched) {
    const key = enriched.term.toLowerCase();
    const existing = byTerm.get(key);
    byTerm.set(
      key,
      existing ? { ...existing, ...enriched, id: existing.id } : enriched
    );
  }

  return {
    ...set,
    sourceTag: "IELTS Speaking Bank",
    vocabularyBank: Array.from(byTerm.values()),
  };
}

export const IELTS_SPEAKING_SETS: IeltsSpeakingTopicSet[] =
  BASE_IELTS_SPEAKING_SETS.map(mergeTopicWithHighBand);
