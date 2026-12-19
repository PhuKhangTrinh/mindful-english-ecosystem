import { DictionaryCollocation } from "@/types";

export interface IdiomPhrasalEntry {
  term: string;
  kind: "Idiom" | "Phrasal Verb";
  ipa?: string;
  englishDefinition: string;
  figurativeVietnamese: string;
  grammarNote: string;
  example: string;
  vietnameseExample: string;
  collocations?: DictionaryCollocation[];
}

export const IDIOM_PHRASAL_BANK: IdiomPhrasalEntry[] = [
  {
    term: "off the beaten track",
    kind: "Idiom",
    englishDefinition:
      "In a quiet, remote location far from crowded tourist areas or main roads.",
    figurativeVietnamese:
      "ở nơi hẻo lánh, ít khách du lịch biết đến (khám phá ngoài lối mòn)",
    grammarNote: "Fixed prepositional idiom — used after 'be', 'go', or 'live'.",
    example:
      "During our holiday, we stayed in a peaceful village off the beaten track.",
    vietnameseExample:
      "Trong kỳ nghỉ, chúng tôi ở tại một ngôi làng yên bình ít khách du lịch.",
    collocations: [
      {
        pattern: "verb + idiom",
        phrase: "explore places off the beaten track",
        vietnamese: "khám phá những nơi ít người biết đến",
        example: "I love exploring coastal towns off the beaten track.",
      },
    ],
  },
  {
    term: "get away from it all",
    kind: "Idiom",
    englishDefinition:
      "Escape daily routine, noise, and stress by taking a relaxing break.",
    figurativeVietnamese:
      "thoát khỏi bộn bề thường nhật để nghỉ ngơi, thư giãn",
    grammarNote: "Fixed verbal idiom — typically used with 'to' or 'need to'.",
    example:
      "A weekend in the mountains helps me get away from it all and recharge.",
    vietnameseExample:
      "Một cuối tuần trên núi giúp tôi thoát khỏi mọi bộn bề và nạp lại năng lượng.",
  },
  {
    term: "bite the bullet",
    kind: "Idiom",
    englishDefinition:
      "Force yourself to face a difficult, unpleasant, or nerve-wracking situation with courage.",
    figurativeVietnamese:
      "cắn răng đối mặt, lấy hết can đảm làm việc khó khăn",
    grammarNote: "Fixed verbal idiom — cannot change 'bullet' to plural.",
    example:
      "I decided to bite the bullet and speak up first in the seminar.",
    vietnameseExample:
      "Tôi quyết định lấy hết can đảm phát biểu trước trong buổi thảo luận.",
  },
  {
    term: "a blessing in disguise",
    kind: "Idiom",
    englishDefinition:
      "An apparent setback or misfortune that unexpectedly brings good results later.",
    figurativeVietnamese:
      "trong cái rủi có cái may",
    grammarNote: "Fixed noun-phrase idiom — often used after 'turn out to be'.",
    example:
      "Missing that early train was a blessing in disguise because I met an old mentor.",
    vietnameseExample:
      "Việc lỡ chuyến tàu sớm hóa ra lại trong cái rủi có cái may vì tôi gặp lại người thầy cũ.",
  },
  {
    term: "hit the nail on the head",
    kind: "Idiom",
    englishDefinition:
      "Describe the exact truth or identify the core of a problem accurately.",
    figurativeVietnamese:
      "nói trúng phóc, đánh trúng trọng tâm vấn đề",
    grammarNote: "Fixed verbal idiom — great for validating a peer in IELTS or group work.",
    example:
      "You hit the nail on the head—pacing is our biggest challenge.",
    vietnameseExample:
      "Bạn nói trúng phóc luôn—tốc độ nói là thử thách lớn nhất của chúng ta.",
  },
  {
    term: "a double-edged sword",
    kind: "Idiom",
    englishDefinition:
      "Something that brings both clear advantages and serious potential drawbacks.",
    figurativeVietnamese:
      "con dao hai lưỡi (vừa có lợi vừa có hại)",
    grammarNote: "Fixed noun-phrase idiom — ideal for IELTS Part 3 balanced answers.",
    example:
      "Artificial intelligence is a double-edged sword in modern education.",
    vietnameseExample:
      "Trí tuệ nhân tạo là con dao hai lưỡi trong giáo dục hiện đại.",
  },
  {
    term: "take up",
    kind: "Phrasal Verb",
    englishDefinition:
      "Start a new hobby, sport, or regular activity; or occupy time/space.",
    figurativeVietnamese:
      "bắt đầu theo đuổi (sở thích, môn thể thao); hoặc chiếm (thời gian, không gian)",
    grammarNote:
      "Separable phrasal verb: 'take up swimming' or 'take it up'.",
    example:
      "I decided to take up jogging last autumn to ease my speaking anxiety.",
    vietnameseExample:
      "Tôi quyết định bắt đầu chạy bộ vào mùa thu năm ngoái để giảm lo âu khi nói.",
    collocations: [
      {
        pattern: "phrasal verb + noun",
        phrase: "take up a new hobby",
        vietnamese: "bắt đầu một sở thích mới",
        example: "Many students take up photography during summer break.",
      },
    ],
  },
  {
    term: "fall out with",
    kind: "Phrasal Verb",
    englishDefinition:
      "Have a serious argument with someone and stop being friendly.",
    figurativeVietnamese:
      "cãi vã, bất hòa và nghỉ chơi với ai đó",
    grammarNote:
      "Inseparable 3-part phrasal verb: 'fall out with + [person]'.",
    example:
      "We used to fall out with each other over minor misunderstandings, but now we listen calmly.",
    vietnameseExample:
      "Trước đây chúng tôi hay bất hòa vì những hiểu lầm nhỏ, nhưng giờ đã biết lắng nghe điềm tĩnh.",
  },
  {
    term: "set up",
    kind: "Phrasal Verb",
    englishDefinition:
      "Establish a business, system, or event; or arrange equipment.",
    figurativeVietnamese:
      "thành lập, thiết lập hoặc sắp xếp (công ty, cuộc họp, thiết bị)",
    grammarNote:
      "Separable phrasal verb: 'set up a study group' or 'set it up'.",
    example:
      "Our class set up a weekly English coffee club to practice speaking without pressure.",
    vietnameseExample:
      "Lớp chúng tôi đã lập một câu lạc bộ cà phê tiếng Anh hàng tuần để luyện nói không áp lực.",
  },
  {
    term: "run into",
    kind: "Phrasal Verb",
    englishDefinition:
      "Meet someone unexpectedly by chance; or encounter an unexpected problem.",
    figurativeVietnamese:
      "tình cờ gặp ai đó; hoặc vấp phải (khó khăn, sự cố)",
    grammarNote:
      "Inseparable phrasal verb: 'run into an old friend / run into trouble'.",
    example:
      "I ran into my former English teacher at the bookshop yesterday.",
    vietnameseExample:
      "Hôm qua tôi tình cờ gặp lại cô giáo tiếng Anh cũ ở hiệu sách.",
  },
  {
    term: "cut down on",
    kind: "Phrasal Verb",
    englishDefinition:
      "Reduce the amount or frequency of something you consume or do.",
    figurativeVietnamese:
      "cắt giảm, hạn chế bớt (đồ ngọt, thời gian dùng màn hình...)",
    grammarNote:
      "Inseparable 3-part phrasal verb: 'cut down on + [noun/gerund]'.",
    example:
      "I've been trying to cut down on late-night scrolling so I sleep better.",
    vietnameseExample:
      "Tôi đang cố gắng cắt giảm việc lướt điện thoại khuya để ngủ ngon hơn.",
  },
  {
    term: "turn down",
    kind: "Phrasal Verb",
    englishDefinition:
      "Politely refuse or decline an offer, invitation, or request; or lower volume.",
    figurativeVietnamese:
      "từ chối (lời mời, đề nghị); hoặc vặn nhỏ âm lượng",
    grammarNote:
      "Separable phrasal verb: 'turn down an invitation' or 'turn it down politely'.",
    example:
      "She had to turn down the extra project because her schedule was packed.",
    vietnameseExample:
      "Cô ấy đành từ chối dự án thêm vì lịch trình đã kín.",
  },
  {
    term: "figure out",
    kind: "Phrasal Verb",
    englishDefinition:
      "Understand or solve something after thinking carefully about it.",
    figurativeVietnamese:
      "tìm ra cách giải quyết, hiểu ra vấn đề",
    grammarNote:
      "Separable phrasal verb: 'figure out the answer' or 'figure it out'.",
    example:
      "Once I took a five-second pause, I could figure out how to structure my answer.",
    vietnameseExample:
      "Khi tạm dừng năm giây, tôi đã tìm ra cách sắp xếp câu trả lời.",
  },
];
