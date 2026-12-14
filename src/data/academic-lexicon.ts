import { DictionaryLookupResult } from "@/types";

export const CURATED_ACADEMIC_LEXICON: Record<string, DictionaryLookupResult> = {
  resilience: {
    word: "resilience",
    found: true,
    ukPhonetic: "/rɪˈzɪl.i.əns/",
    usPhonetic: "/rɪˈzɪl.jəns/",
    vietnameseSummary: "khả năng phục hồi, sự kiên cường",
    wordFormationItems: [
      { word: "resilience", pos: "n", label: "resilience (n)" },
      { word: "resilient", pos: "adj", label: "resilient (adj)" },
      { word: "resiliently", pos: "adv", label: "resiliently (adv)" },
      { word: "resiliency", pos: "n", label: "resiliency (n)" },
    ],
    wordFormationChain:
      "resilience (n) -> resilient (adj) -> resiliently (adv) -> resiliency (n)",
    meanings: [
      {
        partOfSpeech: "noun",
        definitions: [
          {
            definition:
              "The capacity to withstand or recover quickly from difficulties, stress, or setbacks.",
            vietnameseDefinition:
              "Khả năng chịu đựng và phục hồi nhanh chóng sau khó khăn, căng thẳng hoặc thất bại.",
            example:
              "Mindful breathing builds emotional resilience when speaking in front of a group.",
            vietnameseExample:
              "Hít thở chánh niệm giúp xây dựng sự kiên cường về mặt cảm xúc khi nói trước đám đông.",
          },
          {
            definition:
              "The ability of a substance or object to spring back into shape; elasticity.",
            vietnameseDefinition:
              "Tính đàn hồi, khả năng trở lại hình dạng ban đầu của vật chất.",
            example: "The resilience of bamboo makes it ideal for flexible structures.",
            vietnameseExample:
              "Độ đàn hồi của tre khiến nó rất phù hợp cho các kết cấu linh hoạt.",
          },
        ],
        synonyms: ["adaptability", "strength", "toughness", "elasticity"],
        antonyms: ["fragility", "vulnerability"],
      },
    ],
    source: "curated-fallback",
  },
  persistence: {
    word: "persistence",
    found: true,
    ukPhonetic: "/pəˈsɪs.təns/",
    usPhonetic: "/pɚˈsɪs.təns/",
    vietnameseSummary: "sự kiên trì, bền bỉ",
    wordFormationItems: [
      { word: "persist", pos: "v", label: "persist (v)" },
      { word: "persistence", pos: "n", label: "persistence (n)" },
      { word: "persistent", pos: "adj", label: "persistent (adj)" },
      { word: "persistently", pos: "adv", label: "persistently (adv)" },
    ],
    wordFormationChain:
      "persist (v) -> persistence (n) -> persistent (adj) -> persistently (adv)",
    meanings: [
      {
        partOfSpeech: "noun",
        definitions: [
          {
            definition:
              "Firm or obstinate continuance in a course of action in spite of difficulty or opposition.",
            vietnameseDefinition:
              "Sự kiên trì theo đuổi một mục tiêu hoặc hành động dù gặp khó khăn hay trở ngại.",
            example: "Her persistence in practicing English daily finally paid off.",
            vietnameseExample:
              "Sự kiên trì luyện tập tiếng Anh mỗi ngày của cô ấy cuối cùng đã được đền đáp.",
          },
          {
            definition:
              "The continued or prolonged existence of something.",
            vietnameseDefinition:
              "Sự tồn tại dai dẳng, kéo dài của một hiện tượng hay trạng thái.",
            example: "Doctors monitored the persistence of the symptoms.",
            vietnameseExample:
              "Các bác sĩ theo dõi sự kéo dài của các triệu chứng.",
          },
        ],
        synonyms: ["perseverance", "determination", "tenacity"],
        antonyms: ["apathy", "hesitation"],
      },
    ],
    source: "curated-fallback",
  },
  articulate: {
    word: "articulate",
    found: true,
    ukPhonetic: "/ɑːˈtɪk.jə.lət/",
    usPhonetic: "/ɑːrˈtɪk.jə.lət/",
    vietnameseSummary: "diễn đạt rõ ràng, lưu loát",
    wordFormationItems: [
      { word: "articulate", pos: "v/adj", label: "articulate (v/adj)" },
      { word: "articulation", pos: "n", label: "articulation (n)" },
      { word: "articulately", pos: "adv", label: "articulately (adv)" },
      { word: "inarticulate", pos: "adj", label: "inarticulate (adj)" },
    ],
    wordFormationChain:
      "articulate (v/adj) -> articulation (n) -> articulately (adv) -> inarticulate (adj)",
    meanings: [
      {
        partOfSpeech: "adjective",
        definitions: [
          {
            definition:
              "Having or showing the ability to speak fluently and coherently.",
            vietnameseDefinition:
              "Có khả năng nói năng lưu loát, mạch lạc và rõ ý.",
            example: "She is an articulate speaker who explains complex ideas calmly.",
            vietnameseExample:
              "Cô ấy là một diễn giả lưu loát, giải thích những ý tưởng phức tạp một cách điềm tĩnh.",
          },
        ],
        synonyms: ["eloquent", "fluent", "coherent", "expressive"],
        antonyms: ["inarticulate", "hesitant"],
      },
      {
        partOfSpeech: "verb",
        definitions: [
          {
            definition:
              "Express an idea or feeling fluently and coherently in words.",
            vietnameseDefinition:
              "Diễn đạt một ý tưởng hoặc cảm xúc thành lời một cách rõ ràng, rành mạch.",
            example: "Take a short pause to articulate your main point clearly.",
            vietnameseExample:
              "Hãy tạm dừng một nhịp ngắn để diễn đạt ý chính của bạn thật rõ ràng.",
          },
        ],
        synonyms: ["express", "voice", "convey"],
        antonyms: ["mumble"],
      },
    ],
    source: "curated-fallback",
  },
  inform: {
    word: "inform",
    found: true,
    ukPhonetic: "/ɪnˈfɔːm/",
    usPhonetic: "/ɪnˈfɔːrm/",
    vietnameseSummary: "thông báo, cung cấp thông tin",
    wordFormationItems: [
      { word: "inform", pos: "v", label: "inform (v)" },
      { word: "information", pos: "n", label: "information (n)" },
      { word: "informative", pos: "adj", label: "informative (adj)" },
      { word: "misinform", pos: "v", label: "misinform (v)" },
    ],
    wordFormationChain:
      "inform (v) -> information (n) -> informative (adj) -> misinform (v)",
    meanings: [
      {
        partOfSpeech: "verb",
        definitions: [
          {
            definition: "Give someone facts or information; tell officially.",
            vietnameseDefinition:
              "Thông báo, cho ai đó biết sự việc hoặc thông tin chính thức.",
            example: "Please inform your instructor if you need a brief extension.",
            vietnameseExample:
              "Vui lòng thông báo cho giảng viên nếu bạn cần gia hạn ngắn.",
          },
          {
            definition:
              "Give an essential or formative principle or quality to; influence.",
            vietnameseDefinition:
              "Định hướng, ảnh hưởng hoặc truyền tải tinh thần cốt lõi vào điều gì đó.",
            example: "Empathy should inform the way we disagree in group discussions.",
            vietnameseExample:
              "Sự đồng cảm nên định hướng cách chúng ta bày tỏ bất đồng trong thảo luận nhóm.",
          },
        ],
        synonyms: ["notify", "advise", "update", "brief"],
        antonyms: ["misinform", "conceal"],
      },
    ],
    source: "curated-fallback",
  },
};
