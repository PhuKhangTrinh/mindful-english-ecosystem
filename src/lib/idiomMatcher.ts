import { MatchedIdiomResult } from "@/types";

export interface CanonicalIdiomEntry {
  id: string;
  canonicalForm: string;
  ipa: string;
  register: "idiomatic" | "informal" | "neutral" | "formal";
  cefr: "B2" | "C1" | "C2";
  meaningEn: string;
  meaningVi: string;
  usageNote: string;
  exampleEn: string;
  exampleVi: string;
  patternOrSlotNote?: string;
  matchers: RegExp[];
}

const VERB_LEMMA_MAP: Record<string, string> = {
  bit: "bite",
  bitten: "bite",
  biting: "bite",
  bites: "bite",
  broke: "break",
  broken: "break",
  breaking: "break",
  breaks: "break",
  fell: "fall",
  fallen: "fall",
  falling: "fall",
  falls: "fall",
  struck: "strike",
  striking: "strike",
  strikes: "strike",
  shedding: "shed",
  sheds: "shed",
  ran: "run",
  running: "run",
  runs: "run",
  pulled: "pull",
  pulling: "pull",
  pulls: "pull",
  kept: "keep",
  keeping: "keep",
  keeps: "keep",
  made: "make",
  making: "make",
  makes: "make",
  wrapped: "wrap",
  wrapping: "wrap",
  wraps: "wrap",
  took: "take",
  taken: "take",
  taking: "take",
  takes: "take",
  turned: "turn",
  turning: "turn",
  turns: "turn",
  brought: "bring",
  bringing: "bring",
  brings: "bring",
  burned: "burn",
  burnt: "burn",
  burning: "burn",
  burns: "burn",
  costing: "cost",
  costs: "cost",
  got: "get",
  gotten: "get",
  getting: "get",
  gets: "get",
  gave: "give",
  given: "give",
  giving: "give",
  gives: "give",
  hitting: "hit",
  hits: "hit",
  saw: "see",
  seen: "see",
  seeing: "see",
  sees: "see",
  sat: "sit",
  sitting: "sit",
  sits: "sit",
  spilled: "spill",
  spilt: "spill",
  spilling: "spill",
  spills: "spill",
  reading: "read",
  reads: "read",
  putting: "put",
  puts: "put",
  tipped: "tip",
  tipping: "tip",
  tips: "tip",
  bore: "bear",
  borne: "bear",
  bearing: "bear",
  bears: "bear",
  drew: "draw",
  drawn: "draw",
  drawing: "draw",
  draws: "draw",
};

const POSSESSIVE_SLOT =
  "(?:my|your|his|her|its|our|their|someone's|somebody's|sb's|[a-z]+'s)";
const PERSON_OBJECT_SLOT =
  "(?:me|you|him|her|us|them|someone|somebody|sb|a\\s+[a-z]+)";
const THING_SLOT =
  "(?:it|this|that|them|these|those|something|anything|everything|sth|[a-z]+(?:\\s+[a-z]+){0,2})";
const REFLEXIVE_SLOT =
  "(?:myself|yourself|himself|herself|itself|ourselves|themselves|oneself)";

/**
 * Normalize an English input span by lemmatizing common irregular/inflected
 * head verbs and mapping possessive/object/reflexive pronouns to dictionary slots.
 */
export function normalizeIdiomSlots(input: string): string {
  let text = input
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .trim();

  // Lemmatize inflected head verbs token by token
  text = text
    .split(/\s+/)
    .map((tok) => {
      const clean = tok.replace(/^[^a-z']+|[^a-z']+$/g, "");
      if (clean && VERB_LEMMA_MAP[clean]) {
        return tok.replace(clean, VERB_LEMMA_MAP[clean]);
      }
      return tok;
    })
    .join(" ");

  // Possessive determiners & <Name>'s -> sb's
  text = text.replace(
    new RegExp(`\\b${POSSESSIVE_SLOT}\\b`, "gi"),
    "sb's"
  );

  // Reflexives -> oneself
  text = text.replace(
    new RegExp(`\\b${REFLEXIVE_SLOT}\\b`, "gi"),
    "oneself"
  );

  // Object pronouns -> sb
  text = text.replace(
    /\b(me|you|him|us|them|someone|somebody)\b/gi,
    "sb"
  );

  return text;
}

export const CANONICAL_IDIOM_ENTRIES: CanonicalIdiomEntry[] = [
  {
    id: "idiom-tip-of-tongue",
    canonicalForm: "on the tip of sb's tongue",
    ipa: "/ɒn ðə ˌtɪp əv ˈsʌmbədiz tʌŋ/",
    register: "idiomatic",
    cefr: "C1",
    meaningEn:
      "About to be remembered or spoken, yet momentarily out of reach.",
    meaningVi:
      "ngay đầu lưỡi rồi mà chợt quên, sắp nhớ ra được nhưng chưa thốt nên lời",
    usageNote:
      "Replace sb's with my/your/his/her/their (e.g., 'on the tip of my tongue').",
    exampleEn:
      "I know the exact collocation for this—it's right on the tip of my tongue!",
    exampleVi:
      "Tôi biết chính xác cụm từ cho ý này—nó nằm ngay đầu lưỡi rồi mà chưa bật ra được!",
    patternOrSlotNote: "sb's = my / your / his / her / our / their",
    matchers: [
      new RegExp(`\\bon\\s+the\\s+tip\\s+of\\s+${POSSESSIVE_SLOT}\\s+tongue\\b`, "i"),
      /\bon\s+the\s+tip\s+of\s+sb's\s+tongue\b/i,
    ],
  },
  {
    id: "idiom-pull-leg",
    canonicalForm: "pull sb's leg",
    ipa: "/ˌpʊl ˈsʌmbədiz leɡ/",
    register: "informal",
    cefr: "C1",
    meaningEn: "Joke with or playfully tease someone by telling a harmless untruth.",
    meaningVi: "trêu đùa, nói đùa cho vui (lừa nhẹ ai đó một cách hài hước)",
    usageNote:
      "Often used in continuous tenses: 'Are you pulling my leg?'",
    exampleEn:
      "Wait, did you really finish the whole essay in an hour, or are you pulling my leg?",
    exampleVi:
      "Khoan đã, cậu thực sự viết xong bài luận trong một tiếng hay đang trêu tớ đấy?",
    patternOrSlotNote: "pull (pulled / pulling) + sb's leg",
    matchers: [
      new RegExp(`\\bpull(?:s|ed|ing)?\\s+${POSSESSIVE_SLOT}\\s+leg\\b`, "i"),
      /\bpull\s+sb's\s+leg\b/i,
    ],
  },
  {
    id: "idiom-keep-eye-on",
    canonicalForm: "keep an eye on sb/sth",
    ipa: "/ˌkiːp ən ˈaɪ ɒn/",
    register: "neutral",
    cefr: "B2",
    meaningEn: "Watch, monitor, or look after someone or something carefully.",
    meaningVi: "để mắt tới, trông chừng hoặc theo dõi sát sao ai/cái gì",
    usageNote: "Works smoothly in both casual conversation and workplace updates.",
    exampleEn:
      "Could you keep an eye on my laptop while I grab a glass of water?",
    exampleVi:
      "Bạn có thể trông chừng giúp mình chiếc laptop trong lúc mình đi lấy nước không?",
    patternOrSlotNote: "keep (kept / keeping) an eye on + sb/sth",
    matchers: [
      new RegExp(
        `\\b(?:keep|kept|keeps|keeping)\\s+an\\s+eye\\s+on\\s+(?:${PERSON_OBJECT_SLOT}|${THING_SLOT}|sb\\/sth|sb|sth)\\b`,
        "i"
      ),
      /\bkeep\s+an\s+eye\s+on\s+sb\/sth\b/i,
    ],
  },
  {
    id: "idiom-make-up-mind",
    canonicalForm: "make up sb's mind",
    ipa: "/ˌmeɪk ʌp ˈsʌmbədiz maɪnd/",
    register: "neutral",
    cefr: "B2",
    meaningEn: "Reach a firm decision after considering your options.",
    meaningVi: "đưa ra quyết định dứt khoát sau khi cân nhắc",
    usageNote:
      "Can be used as 'make up my mind' or 'make my mind up' (separable).",
    exampleEn:
      "I finally made up my mind to study abroad in Melbourne next autumn.",
    exampleVi:
      "Cuối cùng tôi đã quyết định đi du học ở Melbourne vào mùa thu tới.",
    patternOrSlotNote: "make (made / making) up + sb's mind",
    matchers: [
      new RegExp(`\\b(?:make|made|makes|making)\\s+up\\s+${POSSESSIVE_SLOT}\\s+mind\\b`, "i"),
      new RegExp(`\\b(?:make|made|makes|making)\\s+${POSSESSIVE_SLOT}\\s+mind\\s+up\\b`, "i"),
      /\bmake\s+up\s+sb's\s+mind\b/i,
    ],
  },
  {
    id: "idiom-wrap-head-around",
    canonicalForm: "wrap sb's head around sth",
    ipa: "/ˌræp ˈsʌmbədiz hed əˈraʊnd/",
    register: "informal",
    cefr: "C1",
    meaningEn: "Understand or come to terms with a complex or surprising idea.",
    meaningVi: "nắm bắt, hiểu thấu hoặc chấp nhận được một điều phức tạp",
    usageNote:
      "Very common with 'can't / couldn't / trying to' in IELTS Speaking.",
    exampleEn:
      "It took me weeks to wrap my head around English inversion structures.",
    exampleVi:
      "Tôi mất nhiều tuần mới hiểu thấu được các cấu trúc đảo ngữ tiếng Anh.",
    patternOrSlotNote: "wrap + sb's head around + sth",
    matchers: [
      new RegExp(
        `\\bwrap(?:s|ped|ping)?\\s+${POSSESSIVE_SLOT}\\s+head\\s+around\\s+(?:${THING_SLOT}|sth)\\b`,
        "i"
      ),
      /\bwrap\s+sb's\s+head\s+around\s+sth\b/i,
    ],
  },
  {
    id: "idiom-take-for-granted",
    canonicalForm: "take sth for granted",
    ipa: "/ˌteɪk ˈsʌmθɪŋ fə ˈɡrɑːntɪd/",
    register: "neutral",
    cefr: "C1",
    meaningEn:
      "Fail to appreciate someone or something because it seems always available.",
    meaningVi: "coi nhẹ, xem điều gì đó là hiển nhiên mà không trân trọng",
    usageNote: "High-value idiom for Part 3 questions on family, nature, or technology.",
    exampleEn:
      "People often take clean tap water for granted until a drought hits.",
    exampleVi:
      "Con người thường xem nước sạch là điều hiển nhiên cho đến khi hạn hán xảy ra.",
    patternOrSlotNote: "take (took / taken) + sth/sb + for granted",
    matchers: [
      new RegExp(
        `\\b(?:take|took|taken|takes|taking)\\s+(?:${THING_SLOT}|${PERSON_OBJECT_SLOT}|sth|sb)\\s+for\\s+granted\\b`,
        "i"
      ),
      /\btake\s+sth\s+for\s+granted\b/i,
    ],
  },
  {
    id: "pv-turn-down",
    canonicalForm: "turn sth down",
    ipa: "/ˌtɜːn ˈsʌmθɪŋ daʊn/",
    register: "neutral",
    cefr: "B2",
    meaningEn: "Politely refuse or reject an offer, invitation, or request; lower volume.",
    meaningVi: "từ chối khéo (lời mời, đề nghị) hoặc vặn nhỏ âm lượng",
    usageNote:
      "Separable phrasal verb: pronouns ('it', 'them') MUST go between 'turn' and 'down' ('turn it down').",
    exampleEn:
      "Although the salary was tempting, she turned the offer down to finish her degree.",
    exampleVi:
      "Dù mức lương hấp dẫn, cô ấy vẫn từ chối lời đề nghị để hoàn thành bằng đại học.",
    patternOrSlotNote: "separable: turn sth down / turn it down",
    matchers: [
      new RegExp(
        `\\bturn(?:s|ed|ing)?\\s+(?:${THING_SLOT}|sth)\\s+down\\b`,
        "i"
      ),
      /\bturn\s+down\s+(?:the\s+[a-z]+|an?\s+[a-z]+)\b/i,
      /\bturn\s+sth\s+down\b/i,
    ],
  },
  {
    id: "pv-bring-up",
    canonicalForm: "bring sth up",
    ipa: "/ˌbrɪŋ ˈsʌmθɪŋ ʌp/",
    register: "neutral",
    cefr: "B2",
    meaningEn: "Introduce a topic or issue into a conversation or meeting.",
    meaningVi: "đề cập đến, khơi mào một chủ đề hoặc vấn đề trong cuộc trò chuyện",
    usageNote:
      "Separable phrasal verb: 'bring the topic up' or 'bring it up'.",
    exampleEn:
      "I'm glad you brought that point up during our group discussion.",
    exampleVi:
      "Tôi rất vui vì bạn đã nêu ra điểm đó trong buổi thảo luận nhóm.",
    patternOrSlotNote: "separable: bring sth up / bring up sth",
    matchers: [
      new RegExp(
        `\\b(?:bring|brought|brings|bringing)\\s+(?:${THING_SLOT}|sth)\\s+up\\b`,
        "i"
      ),
      /\b(?:bring|brought|brings|bringing)\s+up\s+(?:the\s+[a-z]+|an?\s+[a-z]+|that|this)\b/i,
      /\bbring\s+sth\s+up\b/i,
    ],
  },
  {
    id: "idiom-off-beaten-track",
    canonicalForm: "off the beaten track",
    ipa: "/ˌɒf ðə ˌbiːtn ˈtræk/",
    register: "neutral",
    cefr: "C1",
    meaningEn: "In a quiet, remote place far from crowded tourist routes.",
    meaningVi: "ở nơi yên tĩnh, ít khách du lịch biết đến (ngoài lối mòn quen thuộc)",
    usageNote: "Ideal for IELTS Holiday & Town/City answers.",
    exampleEn:
      "We stayed in a peaceful mountain town well off the beaten track.",
    exampleVi:
      "Chúng tôi ở tại một thị trấn miền núi yên bình, tách biệt khỏi đám đông du lịch.",
    matchers: [/\boff\s+the\s+beaten\s+track\b/i],
  },
  {
    id: "idiom-blessing-in-disguise",
    canonicalForm: "a blessing in disguise",
    ipa: "/ə ˈblesɪŋ ɪn dɪsˈɡaɪz/",
    register: "neutral",
    cefr: "C1",
    meaningEn: "An apparent setback that later brings unexpected good fortune.",
    meaningVi: "trong cái rủi có cái may",
    usageNote: "Often follows 'turn out to be' or 'prove to be'.",
    exampleEn:
      "Losing that part-time job turned out to be a blessing in disguise.",
    exampleVi:
      "Việc mất công việc bán thời gian đó hóa ra lại là trong cái rủi có cái may.",
    matchers: [/\b(?:a\s+)?blessing\s+in\s+disguise\b/i],
  },
  {
    id: "idiom-bite-bullet",
    canonicalForm: "bite the bullet",
    ipa: "/ˌbaɪt ðə ˈbʊlɪt/",
    register: "idiomatic",
    cefr: "C1",
    meaningEn: "Force yourself to face a difficult or unpleasant task bravely.",
    meaningVi: "cắn răng đối mặt, lấy hết can đảm làm việc khó khăn",
    usageNote: "Works with any tense: 'bit the bullet', 'biting the bullet'.",
    exampleEn:
      "I bit the bullet and volunteered to speak first in English.",
    exampleVi:
      "Tôi lấy hết can đảm và xung phong phát biểu trước bằng tiếng Anh.",
    matchers: [/\b(?:bite|bit|bitten|bites|biting)\s+the\s+bullet\b/i],
  },
  {
    id: "idiom-burn-midnight-oil",
    canonicalForm: "burn the midnight oil",
    ipa: "/ˌbɜːn ðə ˈmɪdnaɪt ɔɪl/",
    register: "idiomatic",
    cefr: "C1",
    meaningEn: "Work or study late into the night.",
    meaningVi: "thức khuya học bài hoặc làm việc miệt mài",
    usageNote: "Great for Education & Work topics; avoid overusing in every answer.",
    exampleEn:
      "During finals week, I had to burn the midnight oil to polish my dissertation.",
    exampleVi:
      "Vào tuần thi cuối kỳ, tôi phải thức khuya miệt mài để hoàn thiện luận văn.",
    matchers: [/\b(?:burn|burned|burnt|burns|burning)\s+the\s+midnight\s+oil\b/i],
  },
  {
    id: "idiom-cost-arm-leg",
    canonicalForm: "cost sb an arm and a leg",
    ipa: "/ˌkɒst ˈsʌmbədi ən ˌɑːm ənd ə ˈleɡ/",
    register: "informal",
    cefr: "C1",
    meaningEn: "Be extremely expensive.",
    meaningVi: "đắt đỏ cắt cổ, tốn rất nhiều tiền",
    usageNote: "Can also appear without an explicit object: 'cost an arm and a leg'.",
    exampleEn:
      "Renting an apartment near the city center costs me an arm and a leg.",
    exampleVi:
      "Thuê một căn hộ gần trung tâm thành phố tốn của tôi một khoản tiền khổng lồ.",
    patternOrSlotNote: "cost (costs / costing) + [sb] + an arm and a leg",
    matchers: [
      new RegExp(
        `\\bcost(?:s|ing)?\\s+(?:${PERSON_OBJECT_SLOT}\\s+)?an\\s+arm\\s+and\\s+a\\s+leg\\b`,
        "i"
      ),
    ],
  },
  {
    id: "idiom-get-off-chest",
    canonicalForm: "get sth off sb's chest",
    ipa: "/ˌɡet ˈsʌmθɪŋ ɒf ˈsʌmbədiz tʃest/",
    register: "informal",
    cefr: "C1",
    meaningEn: "Talk openly about something troubling you so you feel relieved.",
    meaningVi: "trút bầu tâm sự, nói ra cho nhẹ lòng",
    usageNote: "Frequently used with 'need to' or 'glad to'.",
    exampleEn:
      "Speaking honestly with my mentor helped me get those worries off my chest.",
    exampleVi:
      "Trò chuyện thẳng thắn với người cố vấn giúp tôi trút bỏ được những nỗi lo trong lòng.",
    patternOrSlotNote: "get (got / gotten) + sth + off + sb's chest",
    matchers: [
      new RegExp(
        `\\b(?:get|got|gotten|gets|getting)\\s+(?:${THING_SLOT}|sth)\\s+off\\s+${POSSESSIVE_SLOT}\\s+chest\\b`,
        "i"
      ),
      /\bget\s+sth\s+off\s+sb's\s+chest\b/i,
    ],
  },
  {
    id: "idiom-benefit-of-doubt",
    canonicalForm: "give sb the benefit of the doubt",
    ipa: "/ˌɡɪv ˈsʌmbədi ðə ˌbenɪfɪt əv ðə ˈdaʊt/",
    register: "neutral",
    cefr: "C2",
    meaningEn:
      "Trust someone's honesty or good intentions despite lacking full proof.",
    meaningVi: "tạm tin tưởng ai đó theo hướng tích cực khi chưa có bằng chứng ngược lại",
    usageNote: "Sophisticated C2 idiom for Relationships & Work conflict resolution.",
    exampleEn:
      "Even though he missed the call, I decided to give him the benefit of the doubt.",
    exampleVi:
      "Dù anh ấy lỡ cuộc gọi, tôi vẫn quyết định tạm tin vào thiện chí của anh ấy.",
    patternOrSlotNote: "give (gave / given) + sb + the benefit of the doubt",
    matchers: [
      new RegExp(
        `\\b(?:give|gave|given|gives|giving)\\s+(?:${PERSON_OBJECT_SLOT}|sb)\\s+the\\s+benefit\\s+of\\s+the\\s+doubt\\b`,
        "i"
      ),
      /\bgive\s+sb\s+the\s+benefit\s+of\s+the\s+doubt\b/i,
    ],
  },
  {
    id: "idiom-hit-nail-on-head",
    canonicalForm: "hit the nail on the head",
    ipa: "/ˌhɪt ðə ˈneɪl ɒn ðə hed/",
    register: "idiomatic",
    cefr: "C1",
    meaningEn: "Identify the exact core truth or cause of a situation.",
    meaningVi: "nói trúng phóc, đánh trúng trọng tâm vấn đề",
    usageNote: "Great for agreeing politely with a peer in a discussion.",
    exampleEn:
      "You hit the nail on the head—confidence grows when we stop fearing silence.",
    exampleVi:
      "Bạn nói trúng phóc luôn—sự tự tin lớn dần khi ta ngừng sợ khoảng lặng.",
    matchers: [/\b(?:hit|hits|hitting)\s+the\s+nail\s+on\s+the\s+head\b/i],
  },
  {
    id: "idiom-in-same-boat",
    canonicalForm: "in the same boat",
    ipa: "/ɪn ðə ˌseɪm ˈbəʊt/",
    register: "neutral",
    cefr: "B2",
    meaningEn: "Facing the same difficult situation or challenge as others.",
    meaningVi: "cùng chung cảnh ngộ, đồng hội đồng thuyền",
    usageNote: "Commonly follows 'be' or 'find oneself'.",
    exampleEn:
      "Almost everyone in our speaking club was in the same boat at first.",
    exampleVi:
      "Hầu như ai trong câu lạc bộ nói tiếng Anh của chúng tôi lúc đầu cũng cùng chung cảnh ngộ.",
    matchers: [/\bin\s+the\s+same\s+boat\b/i],
  },
  {
    id: "idiom-once-in-blue-moon",
    canonicalForm: "once in a blue moon",
    ipa: "/ˌwʌns ɪn ə ˌbluː ˈmuːn/",
    register: "idiomatic",
    cefr: "B2",
    meaningEn: "Very rarely; almost never.",
    meaningVi: "hiếm hoi lắm mới có một lần, năm thì mười họa",
    usageNote: "Use sparingly in Part 1 frequency questions ('How often do you...?').",
    exampleEn:
      "I only eat fast food once in a blue moon when I'm traveling.",
    exampleVi:
      "Tôi chỉ ăn đồ ăn nhanh hiếm hoi lắm mới một lần khi đi du lịch.",
    matchers: [/\bonce\s+in\s+a\s+blue\s+moon\b/i],
  },
  {
    id: "idiom-on-cloud-nine",
    canonicalForm: "on cloud nine",
    ipa: "/ɒn ˌklaʊd ˈnaɪn/",
    register: "informal",
    cefr: "B2",
    meaningEn: "Extremely happy and thrilled.",
    meaningVi: "vui sướng như trên chín tầng mây",
    usageNote: "Fits Part 2 stories about proud achievements.",
    exampleEn:
      "I was on cloud nine when I saw my IELTS Speaking band jump to 8.0.",
    exampleVi:
      "Tôi vui như trên chín tầng mây khi thấy điểm IELTS Speaking tăng lên 8.0.",
    matchers: [/\bon\s+cloud\s+nine\b/i],
  },
  {
    id: "idiom-piece-of-cake",
    canonicalForm: "a piece of cake",
    ipa: "/ə ˌpiːs əv ˈkeɪk/",
    register: "informal",
    cefr: "B2",
    meaningEn: "Very easy to accomplish.",
    meaningVi: "dễ như trở bàn tay",
    usageNote: "Casual register—best for Part 1 or informal storytelling.",
    exampleEn:
      "Once you master these linking phrases, Part 1 feels like a piece of cake.",
    exampleVi:
      "Khi bạn nắm vững các cụm từ nối này, Part 1 sẽ trở nên dễ như trở bàn tay.",
    matchers: [/\b(?:a\s+)?piece\s+of\s+cake\b/i],
  },
  {
    id: "idiom-see-eye-to-eye",
    canonicalForm: "see eye to eye (with sb)",
    ipa: "/ˌsiː ˌaɪ tə ˈaɪ/",
    register: "neutral",
    cefr: "C1",
    meaningEn: "Agree completely or share the same viewpoint with someone.",
    meaningVi: "đồng quan điểm, cùng chung cách nhìn nhận với ai đó",
    usageNote: "Frequently used in negative sentences: 'don't always see eye to eye'.",
    exampleEn:
      "My parents and I didn't see eye to eye on my career choice at first.",
    exampleVi:
      "Ban đầu bố mẹ và tôi không đồng quan điểm về lựa chọn nghề nghiệp của tôi.",
    matchers: [
      new RegExp(
        `\\b(?:see|saw|seen|sees|seeing)\\s+eye\\s+to\\s+eye(?:\\s+with\\s+${PERSON_OBJECT_SLOT})?\\b`,
        "i"
      ),
    ],
  },
  {
    id: "idiom-sit-on-fence",
    canonicalForm: "sit on the fence",
    ipa: "/ˌsɪt ɒn ðə ˈfens/",
    register: "idiomatic",
    cefr: "C1",
    meaningEn: "Avoid taking a side or making a firm decision in a debate.",
    meaningVi: "đứng giữa lưỡng lự, không nghiêng về bên nào",
    usageNote: "Useful in Part 3 when acknowledging two sides before taking a stance.",
    exampleEn:
      "On this policy debate, I can't simply sit on the fence—education must come first.",
    exampleVi:
      "Với cuộc tranh luận chính sách này, tôi không thể đứng ngoài lưỡng lự—giáo dục phải đặt lên hàng đầu.",
    matchers: [/\b(?:sit|sat|sits|sitting)\s+on\s+the\s+fence\b/i],
  },
  {
    id: "idiom-spill-the-beans",
    canonicalForm: "spill the beans",
    ipa: "/ˌspɪl ðə ˈbiːnz/",
    register: "informal",
    cefr: "C1",
    meaningEn: "Reveal a secret, often accidentally or prematurely.",
    meaningVi: "lỡ miệng tiết lộ bí mật",
    usageNote: "Works well in storytelling about surprises or gifts.",
    exampleEn:
      "My younger brother almost spilled the beans about our surprise graduation party.",
    exampleVi:
      "Em trai tôi suýt nữa thì lỡ miệng tiết lộ về bữa tiệc tốt nghiệp bất ngờ.",
    matchers: [/\b(?:spill|spilled|spilt|spills|spilling)\s+the\s+beans\b/i],
  },
  {
    id: "idiom-under-the-weather",
    canonicalForm: "under the weather",
    ipa: "/ˌʌndə ðə ˈweðə(r)/",
    register: "neutral",
    cefr: "C1",
    meaningEn: "Feeling slightly unwell, tired, or low on energy.",
    meaningVi: "hơi mệt trong người, khó ở hoặc cảm nhẹ",
    usageNote: "Polite way to explain mild illness without dramatic exaggeration.",
    exampleEn:
      "I felt a bit under the weather yesterday, so I practiced mindful breathing instead.",
    exampleVi:
      "Hôm qua tôi thấy hơi mệt trong người nên chuyển sang tập hít thở chánh niệm.",
    matchers: [/\bunder\s+the\s+weather\b/i],
  },
  {
    id: "idiom-double-edged-sword",
    canonicalForm: "a double-edged sword",
    ipa: "/ə ˌdʌbl edʒd ˈsɔːd/",
    register: "formal",
    cefr: "C1",
    meaningEn: "Something having both major benefits and serious drawbacks.",
    meaningVi: "con dao hai lưỡi (vừa có lợi vừa có hại)",
    usageNote: "Ideal for Part 3 technology, social media, and globalization questions.",
    exampleEn:
      "Generative AI is a double-edged sword in higher education.",
    exampleVi:
      "Trí tuệ nhân tạo tạo sinh là con dao hai lưỡi trong giáo dục đại học.",
    matchers: [/\b(?:a\s+)?double[-\s]edged\s+sword\b/i],
  },
  {
    id: "idiom-tip-balance",
    canonicalForm: "tip the scales / balance",
    ipa: "/ˌtɪp ðə ˈskeɪlz/",
    register: "formal",
    cefr: "C2",
    meaningEn: "Be the decisive factor that determines an outcome.",
    meaningVi: "làm nghiêng cán cân quyết định về một phía",
    usageNote: "Both 'tip the balance' and 'tip the scales' are formal C2 idioms.",
    exampleEn:
      "Transparent pricing ultimately tipped the scales in favor of the local brand.",
    exampleVi:
      "Mức giá minh bạch cuối cùng đã làm nghiêng cán cân về phía thương hiệu nội địa.",
    matchers: [/\b(?:tip|tipped|tips|tipping)\s+the\s+(?:balance|scales)\b/i],
  },
  {
    id: "idiom-food-for-thought",
    canonicalForm: "food for thought",
    ipa: "/ˌfuːd fə ˈθɔːt/",
    register: "neutral",
    cefr: "C1",
    meaningEn: "An idea worth thinking about seriously.",
    meaningVi: "điều đáng để suy ngẫm sâu sắc",
    usageNote: "Commonly paired with 'give sb' or 'provide'.",
    exampleEn:
      "Her lecture on mindful silence gave everyone plenty of food for thought.",
    exampleVi:
      "Bài giảng của cô ấy về sự tĩnh lặng chánh niệm mang lại cho mọi người nhiều điều đáng suy ngẫm.",
    matchers: [/\bfood\s+for\s+thought\b/i],
  },
  {
    id: "idiom-read-between-lines",
    canonicalForm: "read between the lines",
    ipa: "/ˌriːd bɪˈtwiːn ðə ˈlaɪnz/",
    register: "neutral",
    cefr: "C1",
    meaningEn: "Understand the hidden or implied meaning behind someone's words.",
    meaningVi: "hiểu được ẩn ý đằng sau câu chữ",
    usageNote: "Great for pragmatic communication and Books/Films topics.",
    exampleEn:
      "In polite English, you often have to read between the lines to catch disagreement.",
    exampleVi:
      "Trong tiếng Anh lịch sự, bạn thường phải hiểu ẩn ý giữa các câu chữ để nhận ra sự bất đồng.",
    matchers: [/\b(?:read|reads|reading)\s+between\s+the\s+lines\b/i],
  },
  {
    id: "idiom-pinch-of-salt",
    canonicalForm: "take sth with a pinch of salt",
    ipa: "/ˌteɪk ˈsʌmθɪŋ wɪð ə ˌpɪntʃ əv ˈsɔːlt/",
    register: "idiomatic",
    cefr: "C2",
    meaningEn: "Accept claims or rumors skeptically rather than believing them completely.",
    meaningVi: "nghe hoặc tiếp nhận thông tin với sự dè chừng, không tin hoàn toàn",
    usageNote: "US English also uses 'a grain of salt'.",
    exampleEn:
      "I always take viral health advice on social media with a pinch of salt.",
    exampleVi:
      "Tôi luôn tiếp nhận các lời khuyên sức khỏe lan truyền trên mạng xã hội với sự dè chừng.",
    patternOrSlotNote: "take (took / taken) + sth + with a pinch/grain of salt",
    matchers: [
      new RegExp(
        `\\b(?:take|took|taken|takes|taking)\\s+(?:${THING_SLOT}|sth)\\s+with\\s+a\\s+(?:pinch|grain)\\s+of\\s+salt\\b`,
        "i"
      ),
      /\btake\s+sth\s+with\s+a\s+(?:pinch|grain)\s+of\s+salt\b/i,
    ],
  },
  {
    id: "idiom-put-in-shoes",
    canonicalForm: "put oneself in sb's shoes",
    ipa: "/ˌpʊt wʌnˈself ɪn ˈsʌmbədiz ʃuːz/",
    register: "neutral",
    cefr: "C1",
    meaningEn: "Imagine yourself in another person's situation to empathize with them.",
    meaningVi: "đặt mình vào vị trí, hoàn cảnh của người khác để thấu cảm",
    usageNote: "Slot: 'put myself in her shoes', 'put yourself in their shoes'.",
    exampleEn:
      "Putting yourself in your listener's shoes makes you a much more empathetic speaker.",
    exampleVi:
      "Đặt mình vào vị trí của người nghe giúp bạn trở thành người nói giàu sự thấu cảm hơn.",
    patternOrSlotNote: "put + myself/yourself/... + in + sb's shoes",
    matchers: [
      new RegExp(
        `\\bput(?:s|ting)?\\s+${REFLEXIVE_SLOT}\\s+in\\s+${POSSESSIVE_SLOT}\\s+shoes\\b`,
        "i"
      ),
      /\bput\s+oneself\s+in\s+sb's\s+shoes\b/i,
    ],
  },
  {
    id: "idiom-turn-blind-eye",
    canonicalForm: "turn a blind eye to sth",
    ipa: "/ˌtɜːn ə ˌblaɪnd ˈaɪ tə/",
    register: "formal",
    cefr: "C2",
    meaningEn: "Deliberately ignore something you know is wrong or problematic.",
    meaningVi: "làm ngơ, nhắm mắt làm ngơ trước sai phạm hoặc vấn đề rõ ràng",
    usageNote: "Strong C2 idiom for Environment, Business Ethics, or Law topics.",
    exampleEn:
      "Regulators can no longer turn a blind eye to illegal factory emissions.",
    exampleVi:
      "Các cơ quan quản lý không thể tiếp tục làm ngơ trước tình trạng xả thải trái phép của nhà máy.",
    patternOrSlotNote: "turn (turned / turning) a blind eye to + sth",
    matchers: [
      /\bturn(?:s|ed|ing)?\s+a\s+blind\s+eye\s+to\b/i,
      /\bturn\s+a\s+blind\s+eye\b/i,
    ],
  },
];

function toMatchedResult(
  entry: CanonicalIdiomEntry,
  matchedSpan: string
): MatchedIdiomResult {
  return {
    canonicalForm: entry.canonicalForm,
    matchedSpan,
    ipa: entry.ipa,
    register: entry.register,
    cefr: entry.cefr,
    meaningEn: entry.meaningEn,
    meaningVi: entry.meaningVi,
    usageNote: entry.usageNote,
    exampleEn: entry.exampleEn,
    exampleVi: entry.exampleVi,
    patternOrSlotNote: entry.patternOrSlotNote,
  };
}

/**
 * Find the best canonical idiom match in a user query or single sentence.
 * Tests both raw text and pronoun/verb-lemmatized normalized text.
 */
export function matchCanonicalIdiom(input: string): MatchedIdiomResult | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const normalized = normalizeIdiomSlots(trimmed);

  for (const entry of CANONICAL_IDIOM_ENTRIES) {
    if (entry.canonicalForm.toLowerCase() === trimmed.toLowerCase()) {
      return toMatchedResult(entry, trimmed);
    }
    for (const rx of entry.matchers) {
      const rawHit = trimmed.match(rx);
      if (rawHit) {
        return toMatchedResult(entry, rawHit[0]);
      }
      const normHit = normalized.match(rx);
      if (normHit) {
        return toMatchedResult(entry, normHit[0]);
      }
    }
  }

  return null;
}

/**
 * Scan a multi-sentence transcript (e.g. IELTS Speaking response) and return
 * all unique canonical idioms detected.
 */
export function detectCanonicalIdiomsInText(
  transcript: string
): MatchedIdiomResult[] {
  const trimmed = transcript.trim();
  if (!trimmed) return [];

  const normalized = normalizeIdiomSlots(trimmed);
  const found: MatchedIdiomResult[] = [];
  const seenIds = new Set<string>();

  for (const entry of CANONICAL_IDIOM_ENTRIES) {
    if (seenIds.has(entry.id)) continue;
    for (const rx of entry.matchers) {
      const rawHit = trimmed.match(rx);
      if (rawHit) {
        seenIds.add(entry.id);
        found.push(toMatchedResult(entry, rawHit[0]));
        break;
      }
      const normHit = normalized.match(rx);
      if (normHit) {
        seenIds.add(entry.id);
        found.push(toMatchedResult(entry, normHit[0]));
        break;
      }
    }
  }

  return found;
}
