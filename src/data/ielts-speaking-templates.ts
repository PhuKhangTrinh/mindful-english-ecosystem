import { IeltsSpeakingTemplateEntry } from "@/types";

export const IELTS_SPEAKING_TEMPLATES: IeltsSpeakingTemplateEntry[] = [
  // 1. Opening Phrases & Hedging Starters
  {
    id: "tpl-open-honesty",
    functionCategory: "Opening & Hedging",
    title: "Truth, Honesty & Fairness Openers",
    patterns: [
      "Well to be honest...",
      "Well in truth...",
      "Actually to be fair...",
      "Well in all fairness...",
      "In actual fact...",
      "In fact, in all honesty...",
    ],
    vietnameseExplanation:
      "Cụm mở đầu tự nhiên giúp câu trả lời nghe chân thật, giảm áp lực và tạo nhịp thở trước khi vào ý chính.",
    sampleQuestion: "Do you spend a lot of time watching movies at the cinema?",
    sampleAnswer:
      "Well to be honest, I only go to the cinema once or twice a month because streaming at home is much more convenient.",
    usageTip:
      "Use these when giving a candid personal opinion in Part 1 without sounding rehearsed.",
    linkedTopicId: "books-and-films",
  },
  {
    id: "tpl-open-soft-hedges",
    functionCategory: "Opening & Hedging",
    title: "Softening & Balanced Reality Hedges",
    patterns: [
      "Well in actual fact, if I think about it, I guess that in many ways...",
      "OK, well in reality, I suppose that to some extent...",
      "Alright, I guess that on the one hand...",
      "Well certainly in some ways...",
    ],
    vietnameseExplanation:
      "Cấu trúc rào đón (hedging) giúp tránh nói quá tuyệt đối, rất hữu ích khi câu hỏi cần cân nhắc nhiều khía cạnh.",
    sampleQuestion: "Is social media good for friendships?",
    sampleAnswer:
      "OK, well in reality, I suppose that to some extent it helps old friends stay in touch, though face-to-face chats still feel warmer.",
    usageTip:
      "Great for buying 2–3 seconds of thinking time while demonstrating natural Band 7.5+ fluency.",
    linkedTopicId: "relationships",
  },
  {
    id: "tpl-open-agreement-general",
    functionCategory: "Opening & Hedging",
    title: "Agreement, Certainty & General Openers",
    patterns: [
      "Well actually...",
      "Of course, you know...",
      "Sure, obviously...",
      "Of course, it goes without saying...",
      "OK, certainly...",
      "Well in general I would say that...",
      "Actually, I suppose that...",
      "For the most part I'd probably say that...",
      "Well, to be honest I should say that...",
      "Of course I think I'd have to say that...",
      "Certainly I would definitely say that...",
      "Well, I guess that generally speaking I would certainly say that...",
      "OK then...",
      "Right, ok...",
      "Alright...",
      "Well...",
      "Well, you know...",
      "Well first of all...",
    ],
    vietnameseExplanation:
      "Nhóm từ mở đầu câu trả lời tổng quát hoặc đồng ý tự nhiên như người bản xứ, tránh mở bài khô cứng.",
    sampleQuestion: "Do you think healthy eating is important for students?",
    sampleAnswer:
      "Of course, it goes without saying that a balanced diet keeps our energy steady, though for the most part I'd probably say moderation matters most.",
    usageTip:
      "Mix 1 short filler ('Well first of all...') with a tentative verb ('I'd probably say that...') for natural rhythm.",
    linkedTopicId: "health",
  },

  // 2. "Depends" & Conditional Situational Structures
  {
    id: "tpl-depends-opener",
    functionCategory: "Depends & Conditionals",
    title: '"It Really Depends" Situational Openers',
    patterns: [
      "...I think I would have to say that it really depends.",
      "...I suppose I would have to maintain that it kind of depends really.",
      "...I imagine that it would depend on the situation.",
      "...I guess my answer would be determined by different conditions.",
    ],
    vietnameseExplanation:
      "Cách nói 'còn tùy tình huống' nâng cao giúp bạn dễ dàng chia câu trả lời thành 2 trường hợp rõ ràng để kéo dài ý.",
    sampleQuestion: "Do you prefer watching films at home or at the cinema?",
    sampleAnswer:
      "I suppose I would have to maintain that it kind of depends really, because both settings suit different moods.",
    usageTip:
      "Follow any 'depends' opener immediately with two 'If... then...' contrasting situations.",
    linkedTopicId: "books-and-films",
  },
  {
    id: "tpl-depends-if-1",
    functionCategory: "Depends & Conditionals",
    title: "Situation 1: Conditional Probability Clauses",
    patterns: [
      "If... then I will most likely...",
      "If... then it's quite possible that I will...",
      "If... then as a consequence I will probably...",
      "If... then I guess it's quite likely that I will...",
    ],
    vietnameseExplanation:
      "Mẫu câu điều kiện diễn tả tình huống thứ nhất kèm mức độ chắc chắn (most likely, quite possible, probably).",
    sampleQuestion: "When do you choose to go to the cinema?",
    sampleAnswer:
      "If it's a big visual blockbuster and I'm free with friends on Friday night, then I will most likely book cinema tickets for the big screen.",
    usageTip:
      "Pair 'If...' with modal/probability adverbs to show strong Grammatical Range (GRA).",
    linkedTopicId: "books-and-films",
  },
  {
    id: "tpl-depends-if-2",
    functionCategory: "Depends & Conditionals",
    title: "Situation 2: Contrasting Conditional Clauses",
    patterns: [
      "If... then it's more likely that I'll...",
      "If... then it's almost certain that I will...",
      "If... then I will almost always...",
      "If... then I will most certainly...",
    ],
    vietnameseExplanation:
      "Mẫu câu điều kiện cho tình huống đối lập thứ hai, giúp hoàn thiện cặp so sánh trong Part 1 & Part 3.",
    sampleQuestion: "And when do you prefer watching at home?",
    sampleAnswer:
      "Whereas if I've had an exhausting weekday and just want to unwind in pajamas, then it's almost certain that I will stream a series at home.",
    usageTip:
      "Combine Situation 1 + Situation 2 for an effortless 4-sentence Band 8.0 Part 1 answer.",
    linkedTopicId: "books-and-films",
  },

  // 3. Linking Phrases, Pointing Phrases & Contrast Connectors
  {
    id: "tpl-link-first-point",
    functionCategory: "Linking & Pointing",
    title: "1st Point, Exemplifying & Pointing Phrases",
    patterns: [
      "Like for instance...",
      "More precisely like...",
      "Like more specifically...",
      "Like, to be more direct...",
      "You know like, to be exact...",
      "the first thing I should mention is that...",
      "the point I'd like to begin with is that...",
      "I could start off by saying that...",
      "my initial point would be that...",
      "I need to start off by pointing out that...",
      "the main thing you need to know is that...",
      "I suppose I should begin by highlighting the fact that...",
      "you may (or may not) be aware that in fact...",
      "I really need to kick off with the point that...",
    ],
    vietnameseExplanation:
      "Cụm dẫn dắt ý đầu tiên và đưa ví dụ cụ thể mạch lạc, giúp giám khảo dễ theo dõi cấu trúc câu trả lời.",
    sampleQuestion: "What makes a city enjoyable to live in?",
    sampleAnswer:
      "I suppose I should begin by highlighting the fact that green public spaces matter hugely—like for instance, shaded parks where people can walk after work.",
    usageTip:
      "Use 'the point I'd like to begin with is that...' in Part 2 & Part 3 to organize multi-point answers.",
    linkedTopicId: "town-and-city",
  },
  {
    id: "tpl-link-second-third",
    functionCategory: "Linking & Pointing",
    title: "2nd / 3rd Pointing & Adding Ideas",
    patterns: [
      "Another point which I could add is that...",
      "A second feature which I should mention is that...",
      "As well as that, I could say that...",
      "On top of that I can also add that...",
      "Also, I suppose I should say that...",
      "And I shouldn't forget to mention that...",
      "In addition to what I've just said, I can add that...",
      "Something else that I need to comment on is that...",
      "I guess I could also remark on the fact that...",
    ],
    vietnameseExplanation:
      "Cụm nối ý thứ 2 và thứ 3 tự nhiên, tránh lặp lại 'And' hay 'Also' đơn điệu.",
    sampleQuestion: "What else do you like about your hometown?",
    sampleAnswer:
      "On top of that I can also add that the street food is remarkably affordable, and I shouldn't forget to mention that neighbours are genuinely welcoming.",
    usageTip:
      "Great for Fluency & Coherence (FC) when expanding a Part 2 cue card or Part 3 explanation.",
    linkedTopicId: "town-and-city",
  },
  {
    id: "tpl-contrast-yes-no",
    functionCategory: "Contrast & Concession",
    title: 'Contrast, "Yes & No" & Nuance Connectors',
    patterns: [
      "Whereas in contrast...",
      "Though, at the same time...",
      "Whereas on the other hand...",
      "While, oppositely...",
      "...especially when you consider that...",
      "...particularly if you think about the point that...",
      "...especially with regard to the point...",
      "...and this is definitely the case with...",
      "But you also have to understand that...",
      "Even so, you could also say that...",
      "At the same time you could say that...",
    ],
    vietnameseExplanation:
      "Cấu trúc đối lập và nhượng bộ ('tuy nhiên mặt khác') giúp trả lời câu hỏi Yes/No theo hướng cân bằng hai mặt.",
    sampleQuestion: "Do you think technology brings people closer together?",
    sampleAnswer:
      "It makes instant messaging effortless, especially when you consider that families live abroad; even so, you could also say that screen time reduces deep face-to-face talks.",
    usageTip:
      "Use 'But you also have to understand that...' or 'Even so, you could also say that...' to pivot smoothly to the counter-side.",
    linkedTopicId: "technology",
  },

  // 4. Overall, Specifics, Reasons & Details
  {
    id: "tpl-overall-variety",
    functionCategory: "Overall, Specifics & Reasons",
    title: "Overall Variety & Broad Overview",
    patterns: [
      "...there's a mixed variety of...",
      "...there's an extensive diversity of...",
      "...there's a wide range of...",
      "...there's a diverse mixture...",
      "...there's a broad range of...",
    ],
    vietnameseExplanation:
      "Cụm mở đầu khái quát sự đa dạng (ví dụ: phương tiện giao thông, món ăn, hoạt động trong thành phố).",
    sampleQuestion: "What kinds of public transport are available in your city?",
    sampleAnswer:
      "Well, overall there's a wide range of ways to get around, from public buses and metro lines to app-based motorbikes.",
    usageTip:
      "Start with a broad overview sentence before narrowing down to 1–2 specific examples.",
    linkedTopicId: "town-and-city",
  },
  {
    id: "tpl-specifying-subtype",
    functionCategory: "Overall, Specifics & Reasons",
    title: "Specifying a Sub-Type & Precision",
    patterns: [
      "...but in particular... = ...particularly...",
      "...to be more precise...",
      "...to be more specific... = ...specifically...",
      "...to be more exact...",
      "...to be more accurate...",
    ],
    vietnameseExplanation:
      "Cụm thu hẹp từ ý tổng quát sang một ví dụ cụ thể chính xác hơn.",
    sampleQuestion: "What kind of music do you listen to while studying?",
    sampleAnswer:
      "I enjoy instrumental tracks in general, but in particular—or to be more precise—lo-fi acoustic piano helps me focus.",
    usageTip:
      "Pairs cleanly right after an 'Overall Variety' sentence.",
    linkedTopicId: "music",
  },
  {
    id: "tpl-reasons-details",
    functionCategory: "Overall, Specifics & Reasons",
    title: "Giving Reasons, Explanations & Key Aspects",
    patterns: [
      "And I guess this is probably because...",
      "This could/might be because...",
      "This is due to the fact that...",
      "I suppose the reason has something to do with the fact that...",
      "The thing with... is that...",
      "I assume... are so... because...",
      "The point I want to add about... is that...",
      "And what you have to realize with... is that...",
      "And the explanation for this could be that...",
      "And the basis of this is that...",
      "And the main characteristic of... is that...",
      "And the unique aspect of... is that...",
      "And one exceptional aspect with... is that...",
    ],
    vietnameseExplanation:
      "Các mẫu câu giải thích nguyên nhân và làm rõ đặc điểm nổi bật thay cho 'Because...' đơn giản.",
    sampleQuestion: "Why is that city popular with tourists?",
    sampleAnswer:
      "And the unique aspect of Hoi An is that its lantern-lit old quarter feels calm; this is due to the fact that motorbikes are restricted in the evenings.",
    usageTip:
      "Replacing bare 'because' with 'this is due to the fact that...' or 'and the unique aspect of... is that...' immediately raises GRA.",
    linkedTopicId: "holiday",
  },
  {
    id: "tpl-adding-second-variety",
    functionCategory: "Overall, Specifics & Reasons",
    title: "Adding a Second Point, Kind or Category",
    patterns: [
      "As well as this...",
      "To add to this...",
      "In addition to this...",
      "Besides...",
      "As well as...",
      "In addition to...",
      "Another kind of ... would be...",
      "Another form of... worth mentioning could be...",
      "A second variety of... would be sth like...",
      "A subsequent category would be sth like...",
    ],
    vietnameseExplanation:
      "Cụm bổ sung loại hình hoặc khía cạnh thứ hai (rất hợp khi mô tả phương tiện, món ăn, môn thể thao, cửa hàng).",
    sampleQuestion: "Tell me about the transport options in your hometown.",
    sampleAnswer:
      "As well as public buses, another form of transport worth mentioning could be electric ride-hailing bikes, which weave through narrow alleys easily.",
    usageTip:
      "Use 'Another form of [noun] worth mentioning could be...' to introduce a second sub-topic smoothly.",
    linkedTopicId: "town-and-city",
  },

  // 5. Liking / Disliking Alternatives
  {
    id: "tpl-liking-alternatives",
    functionCategory: "Liking & Disliking",
    title: 'Natural "Liking" Alternatives (Beyond "I like")',
    patterns: [
      "I'm (fairly/pretty) keen on...",
      "I'm (quite/pretty) fond of...",
      "I'm (really) into...",
      "I'm (totally) mad about...",
      "I'm (quite) a big fan of...",
      "I'm (quite) partial to...",
      "I (simply) adore...",
      "I'm (quite) passionate about...",
      "I'm (quite) enthusiastic about...",
    ],
    vietnameseExplanation:
      "9 cách diễn đạt sở thích tự nhiên và đa dạng cấp độ (từ thích nhẹ 'partial to / keen on' đến đam mê 'passionate about / adore').",
    sampleQuestion: "Do you enjoy outdoor sports?",
    sampleAnswer:
      "Yes! I'm pretty keen on morning jogging, and I'm also quite partial to badminton with friends on weekends.",
    usageTip:
      "Pair with adverbs like 'fairly', 'quite', 'pretty', or 'really' for authentic spoken tone.",
    linkedTopicId: "sports",
  },
  {
    id: "tpl-disliking-alternatives",
    functionCategory: "Liking & Disliking",
    title: 'Natural "Disliking" Alternatives (Beyond "I don\'t like")',
    patterns: [
      "I'm not so keen on...",
      "I'm not really that fond of...",
      "I'm not much of a fan of...",
      "I totally detest...",
      "I really can't stand...",
      "I absolutely loathe...",
    ],
    vietnameseExplanation:
      "Cách diễn đạt không thích lịch sự ('not much of a fan of') hoặc cảm xúc mạnh tự nhiên ('really can't stand', 'totally detest').",
    sampleQuestion: "Is there any kind of weather you dislike in your hometown?",
    sampleAnswer:
      "To be honest, I'm not much of a fan of sudden heavy downpours during rush hour, and I really can't stand extreme humidity in July.",
    usageTip:
      "Use 'not so keen on' / 'not much of a fan of' for polite mild dislikes, and 'really can't stand' for strong ones.",
    linkedTopicId: "weather",
  },

  // 6. Ending / Wrapping Up Phrases
  {
    id: "tpl-ending-wrapup",
    functionCategory: "Ending & Wrapping Up",
    title: "Wrapping Up &Balanced Yes/No Conclusions",
    patterns: [
      "So all in all I guess my answer would have to be yes or no.",
      "So on the whole I suppose the answer has to be yes or no.",
      "So all things considered I guess the answer is both yes and no.",
      "So in the main, I suppose the answer is probably yes or no.",
      "And of course there's the usual things like...",
      "And obviously you can also find things like...",
      "Likewise, as might be expected, there are things like...",
      "And naturally, there are things like...",
    ],
    vietnameseExplanation:
      "Cụm kết luận gọn gàng cho câu hỏi Yes/No hoặc câu trả lời liệt kê quen thuộc, giúp kết thúc tự tin mà không bị hụt.",
    sampleQuestion: "Do you think you have a healthy diet?",
    sampleAnswer:
      "I eat plenty of fresh vegetables at home, though I do enjoy bubble tea on weekends—so all things considered, I guess the answer is both yes and no!",
    usageTip:
      "Closing with 'So all things considered...' signals clear structure and completes your turn gracefully.",
    linkedTopicId: "food",
  },
];
