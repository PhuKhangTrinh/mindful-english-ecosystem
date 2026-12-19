import { HighBandLexicalEntry, IeltsVocabItem } from "@/types";

/**
 * Curated C1-C2 / IELTS Band 8.5-9.0 lexical bank spanning Idioms, Collocations,
 * and Phrasal Verbs across all 20 Ngoc Bach (2021) IELTS Speaking topics.
 */
export const HIGH_BAND_LEXICAL_BANK: HighBandLexicalEntry[] = [
  // 1. Holiday
  {
    id: "hb-hol-1",
    term: "off the beaten track",
    ipa: "/ˌɒf ðə ˌbiːtn ˈtræk/",
    posOrType: "idiom",
    register: "neutral",
    cefr: "C1",
    meaningVi: "ở nơi yên tĩnh, ít khách du lịch biết đến (khám phá ngoài lối mòn)",
    meaningEn: "In a quiet, remote location far from crowded tourist areas.",
    patternOrUsage: "fixed idiom (after be / go / live)",
    topic: "Holiday",
    exampleEn:
      "We skipped the crowded resorts and stayed in a coastal village off the beaten track.",
    exampleVi:
      "Chúng tôi bỏ qua các khu nghỉ dưỡng đông đúc và ở tại một làng ven biển ít người biết đến.",
    commonPitfall:
      "Avoid saying 'out of the beaten track' or 'off the beat track'; the preposition must be 'off'.",
  },
  {
    id: "hb-hol-2",
    term: "get away from it all",
    ipa: "/ˌɡet əˈweɪ frəm ɪt ɔːl/",
    posOrType: "idiom",
    register: "informal",
    cefr: "C1",
    meaningVi: "tạm rời xa nhịp sống hối hả để nghỉ ngơi, thư giãn",
    meaningEn: "Escape daily stress, work, and routine by taking a peaceful break.",
    patternOrUsage: "fixed verbal idiom",
    topic: "Holiday",
    exampleEn:
      "Spending three days in the highlands really helped me get away from it all.",
    exampleVi:
      "Ba ngày ở vùng cao thực sự giúp tôi tạm gác lại mọi bộn bề thường nhật.",
    commonPitfall:
      "Do not drop 'it' ('get away from all' is ungrammatical).",
  },
  {
    id: "hb-hol-3",
    term: "unprecedented scrutiny",
    ipa: "/ʌnˈpresɪdentɪd ˈskruːtəni/",
    posOrType: "collocation",
    register: "formal",
    cefr: "C2",
    meaningVi: "sự giám sát / soi xét kỹ lưỡng chưa từng có tiền lệ",
    meaningEn: "Closer, stricter examination or public attention than ever before.",
    patternOrUsage: "adj + noun (often with 'face' / 'come under')",
    topic: "Holiday",
    exampleEn:
      "Mass tourism operators now face unprecedented scrutiny over their environmental footprint.",
    exampleVi:
      "Các công ty du lịch đại trà hiện đang chịu sự giám sát chặt chẽ chưa từng có về dấu chân sinh thái.",
    commonPitfall:
      "Pair with 'come under' or 'face', not 'do scrutiny'.",
  },

  // 2. Relationships
  {
    id: "hb-rel-1",
    term: "hit it off",
    ipa: "/ˌhɪt ɪt ˈɒf/",
    posOrType: "idiom",
    register: "informal",
    cefr: "C1",
    meaningVi: "hợp cạ ngay từ lần đầu gặp gỡ, nhanh chóng thân thiết",
    meaningEn: "Like each other and become friendly immediately upon meeting.",
    patternOrUsage: "fixed verbal idiom (hit it off with + person)",
    topic: "Relationships",
    exampleEn:
      "My roommate and I hit it off immediately over a shared love of acoustic music.",
    exampleVi:
      "Tôi và bạn cùng phòng hợp cạ ngay lập tức nhờ cùng thích nhạc acoustic.",
    commonPitfall:
      "Do not omit 'it' ('we hit off' is incorrect) or overuse 'we became best friends quickly'.",
  },
  {
    id: "hb-rel-2",
    term: "see eye to eye",
    ipa: "/ˌsiː ˌaɪ tə ˈaɪ/",
    posOrType: "idiom",
    register: "neutral",
    cefr: "C1",
    meaningVi: "đồng quan điểm, cùng chung cách nhìn nhận với ai đó",
    meaningEn: "Share the same opinion or agree fully with someone on an issue.",
    patternOrUsage: "fixed idiom (often negative: don't see eye to eye on)",
    topic: "Relationships",
    exampleEn:
      "Although we rarely see eye to eye on politics, we still respect each other deeply.",
    exampleVi:
      "Dù hiếm khi đồng quan điểm về chính trị, chúng tôi vẫn luôn tôn trọng nhau sâu sắc.",
    commonPitfall:
      "Use 'on + topic' (e.g., 'see eye to eye on parenting'), not 'about' or 'with' for the topic.",
  },
  {
    id: "hb-rel-3",
    term: "fall out with",
    ipa: "/ˌfɔːl ˈaʊt wɪð/",
    posOrType: "phrasal_verb",
    register: "neutral",
    cefr: "B2",
    meaningVi: "cãi nhau và rạn nứt quan hệ với ai đó",
    meaningEn: "Have a disagreement that ends or damages a friendly relationship.",
    patternOrUsage: "inseparable 3-part phrasal verb (fall out with + someone)",
    topic: "Relationships",
    exampleEn:
      "I fell out with a close colleague over how we handled the client presentation.",
    exampleVi:
      "Tôi từng bất hòa với một đồng nghiệp thân thiết vì cách xử lý bài thuyết trình.",
    commonPitfall:
      "Do not confuse 'fall out with' (argue) with 'fall for' (develop romantic feelings for).",
  },

  // 3. Technology
  {
    id: "hb-tech-1",
    term: "viable alternative",
    ipa: "/ˈvaɪəbl ɔːlˈtɜːnətɪv/",
    posOrType: "collocation",
    register: "formal",
    cefr: "C1",
    meaningVi: "giải pháp thay thế khả thi và hiệu quả",
    meaningEn: "A practical, realistic option that can succeed in place of another.",
    patternOrUsage: "adj + noun (often 'offer / serve as a viable alternative to')",
    topic: "Technology",
    exampleEn:
      "Remote collaboration tools now serve as a viable alternative to frequent business flights.",
    exampleVi:
      "Các công cụ làm việc từ xa hiện đóng vai trò là giải pháp thay thế khả thi cho các chuyến công tác bay thường xuyên.",
    commonPitfall:
      "Follow 'alternative' with 'to', not 'for' ('alternative to fossil fuels').",
  },
  {
    id: "hb-tech-2",
    term: "bridging the gap",
    ipa: "/ˈbrɪdʒɪŋ ðə ˈɡæp/",
    posOrType: "collocation",
    register: "formal",
    cefr: "C1",
    meaningVi: "thu hẹp khoảng cách (giữa hai thế hệ, vùng miền hoặc trình độ)",
    meaningEn: "Reducing a divide or difference between two groups or concepts.",
    patternOrUsage: "verb + noun (bridge the gap between A and B)",
    topic: "Technology",
    exampleEn:
      "Accessible online courses are bridging the gap between rural learners and top universities.",
    exampleVi:
      "Các khóa học trực tuyến dễ tiếp cận đang thu hẹp khoảng cách giữa học viên vùng nông thôn và các trường đại học hàng đầu.",
    commonPitfall:
      "Always use 'bridge the gap between A and B', not 'close the gap of A with B'.",
  },
  {
    id: "hb-tech-3",
    term: "phase out",
    ipa: "/ˌfeɪz ˈaʊt/",
    posOrType: "phrasal_verb",
    register: "formal",
    cefr: "C1",
    meaningVi: "loại bỏ dần theo từng giai đoạn",
    meaningEn: "Gradually stop using, producing, or offering something over time.",
    patternOrUsage: "separable transitive phrasal verb (phase out X / phase it out)",
    topic: "Technology",
    exampleEn:
      "Many schools are phasing out paper handouts in favor of interactive tablets.",
    exampleVi:
      "Nhiều trường học đang loại bỏ dần tài liệu giấy để chuyển sang máy tính bảng tương tác.",
    commonPitfall:
      "Implies a gradual transition—do not use it for sudden, overnight bans.",
  },

  // 4. Sports
  {
    id: "hb-spt-1",
    term: "take up",
    ipa: "/ˌteɪk ˈʌp/",
    posOrType: "phrasal_verb",
    register: "neutral",
    cefr: "B2",
    meaningVi: "bắt đầu theo đuổi (một môn thể thao, sở thích mới)",
    meaningEn: "Start doing a new sport, hobby, or regular activity.",
    patternOrUsage: "separable phrasal verb (take up swimming / take it up)",
    topic: "Sports",
    exampleEn:
      "I took up badminton last spring to stay active without putting strain on my knees.",
    exampleVi:
      "Tôi bắt đầu chơi cầu lông vào mùa xuân năm ngoái để vận động mà không gây áp lực lên đầu gối.",
    commonPitfall:
      "Avoid saying 'I joined a hobby'; in natural English use 'took up a hobby/sport'.",
  },
  {
    id: "hb-spt-2",
    term: "bear fruit",
    ipa: "/ˌbeə ˈfruːt/",
    posOrType: "idiom",
    register: "formal",
    cefr: "C2",
    meaningVi: "đơm hoa kết trái, mang lại kết quả xứng đáng sau nỗ lực",
    meaningEn: "Produce positive, successful results after sustained effort.",
    patternOrUsage: "fixed verbal idiom (efforts / training bear fruit)",
    topic: "Sports",
    exampleEn:
      "Months of disciplined endurance training finally bore fruit when she finished the marathon.",
    exampleVi:
      "Nhiều tháng tập luyện sức bền kỷ luật cuối cùng đã đơm hoa kết trái khi cô ấy hoàn thành cự ly marathon.",
    commonPitfall:
      "Never pluralize 'fruit' here ('bear fruits' is unnatural in standard idioms).",
  },

  // 5. Food
  {
    id: "hb-food-1",
    term: "ingrained habits",
    ipa: "/ɪnˈɡreɪnd ˈhæbɪts/",
    posOrType: "collocation",
    register: "formal",
    cefr: "C1",
    meaningVi: "những thói quen ăn sâu bén rễ, khó thay đổi",
    meaningEn: "Long-established behaviors or routines that are deeply fixed and hard to change.",
    patternOrUsage: "adj + noun (often 'deeply ingrained habits')",
    topic: "Food",
    exampleEn:
      "Changing ingrained eating habits takes patience rather than strict short-term diets.",
    exampleVi:
      "Thay đổi thói quen ăn uống đã ăn sâu cần sự kiên nhẫn hơn là các chế độ ăn kiêng ngắn hạn.",
    commonPitfall:
      "Use 'deeply ingrained', not 'deeply rooted habits' when referring to personal routines.",
  },
  {
    id: "hb-food-2",
    term: "cut down on",
    ipa: "/ˌkʌt ˈdaʊn ɒn/",
    posOrType: "phrasal_verb",
    register: "neutral",
    cefr: "B2",
    meaningVi: "cắt giảm lượng tiêu thụ (đường, đồ chiên rán...)",
    meaningEn: "Reduce the amount or frequency of something you consume or spend.",
    patternOrUsage: "inseparable 3-part phrasal verb (cut down on + noun)",
    topic: "Food",
    exampleEn:
      "I've been trying to cut down on sugary drinks by brewing herbal tea at home.",
    exampleVi:
      "Tôi đang cố gắng cắt giảm đồ uống có đường bằng cách tự pha trà thảo mộc ở nhà.",
    commonPitfall:
      "'Cut down' alone means fell a tree; include 'on' when reducing consumption.",
  },

  // 6. Education
  {
    id: "hb-edu-1",
    term: "foster critical thinking",
    ipa: "/ˈfɒstə ˈkrɪtɪkl ˈθɪŋkɪŋ/",
    posOrType: "collocation",
    register: "formal",
    cefr: "C1",
    meaningVi: "nuôi dưỡng, thúc đẩy tư duy phản biện",
    meaningEn: "Encourage the development of independent, analytical reasoning.",
    patternOrUsage: "verb + noun phrase",
    topic: "Education",
    exampleEn:
      "Seminar discussions foster critical thinking far more effectively than rote memorization.",
    exampleVi:
      "Thảo luận chuyên đề thúc đẩy tư duy phản biện hiệu quả hơn nhiều so với học vẹt.",
    commonPitfall:
      "Avoid translating 'nuôi dưỡng' literally as 'feed critical thinking'; use 'foster' or 'cultivate'.",
  },
  {
    id: "hb-edu-2",
    term: "brush up on",
    ipa: "/ˌbrʌʃ ˈʌp ɒn/",
    posOrType: "phrasal_verb",
    register: "neutral",
    cefr: "C1",
    meaningVi: "ôn lại, trau dồi lại kiến thức hoặc kỹ năng đã học",
    meaningEn: "Review and improve existing knowledge or skills you haven't used recently.",
    patternOrUsage: "inseparable 3-part phrasal verb (brush up on + skill)",
    topic: "Education",
    exampleEn:
      "Before my academic interview, I spent two weeks brushing up on formal collocations.",
    exampleVi:
      "Trước buổi phỏng vấn học thuật, tôi dành hai tuần ôn lại các cụm từ trang trọng.",
    commonPitfall:
      "Only use 'brush up on' for refreshing prior knowledge, not learning something from scratch.",
  },
  {
    id: "hb-edu-3",
    term: "a blessing in disguise",
    ipa: "/ə ˈblesɪŋ ɪn dɪsˈɡaɪz/",
    posOrType: "idiom",
    register: "neutral",
    cefr: "C1",
    meaningVi: "trong cái rủi có cái may",
    meaningEn: "An apparent setback that unexpectedly produces a positive outcome later.",
    patternOrUsage: "fixed noun-phrase idiom (turn out to be a blessing in disguise)",
    topic: "Education",
    exampleEn:
      "Not getting into my first-choice major was a blessing in disguise because I discovered linguistics.",
    exampleVi:
      "Việc không đỗ ngành nguyện vọng 1 hóa ra lại trong cái rủi có cái may vì tôi khám phá ra ngôn ngữ học.",
    commonPitfall:
      "Avoid overusing it for trivial inconveniences; save it for meaningful turning points.",
  },

  // 7. Work
  {
    id: "hb-wrk-1",
    term: "follow through on",
    ipa: "/ˌfɒləʊ ˈθruː ɒn/",
    posOrType: "phrasal_verb",
    register: "neutral",
    cefr: "C1",
    meaningVi: "theo đuổi và hoàn thành đến cùng một cam kết hoặc kế hoạch",
    meaningEn: "Complete an action, promise, or plan you started or committed to.",
    patternOrUsage: "inseparable 3-part phrasal verb (follow through on + noun)",
    topic: "Work",
    exampleEn:
      "Reliable team leaders always follow through on the commitments they make in meetings.",
    exampleVi:
      "Những trưởng nhóm đáng tin cậy luôn thực hiện đến cùng những cam kết họ đưa ra trong cuộc họp.",
    commonPitfall:
      "Distinguish 'follow through on' (complete a commitment) from 'follow up on' (check status/progress).",
  },
  {
    id: "hb-wrk-2",
    term: "draw the line",
    ipa: "/ˌdrɔː ðə ˈlaɪn/",
    posOrType: "idiom",
    register: "neutral",
    cefr: "C1",
    meaningVi: "vạch ra ranh giới giới hạn, không chấp nhận vượt quá mức đó",
    meaningEn: "Set a clear limit on what you are willing to accept or tolerate.",
    patternOrUsage: "fixed verbal idiom (draw the line at + noun/verb-ing)",
    topic: "Work",
    exampleEn:
      "I don't mind occasional overtime, but I draw the line at answering emails past midnight.",
    exampleVi:
      "Tôi không ngại thỉnh thoảng tăng ca, nhưng tôi đặt ra giới hạn là không trả lời email sau nửa đêm.",
    commonPitfall:
      "Use 'draw the line at + V-ing', not 'draw the line to + V'.",
  },
  {
    id: "hb-wrk-3",
    term: "cope with",
    ipa: "/ˈkəʊp wɪð/",
    posOrType: "phrasal_verb",
    register: "neutral",
    cefr: "B2",
    meaningVi: "ứng phó, xoay xở vượt qua áp lực hoặc tình huống khó khăn",
    meaningEn: "Deal effectively with a difficult responsibility, emotion, or situation.",
    patternOrUsage: "inseparable phrasal verb (cope with + noun)",
    topic: "Work",
    exampleEn:
      "Mindful breathing helps me cope with tight project deadlines without panicking.",
    exampleVi:
      "Hít thở chánh niệm giúp tôi đối phó với hạn chót gấp rút mà không hoảng loạn.",
    commonPitfall:
      "Never say 'cope up with'—'cope with' never takes 'up' in standard English.",
  },

  // 8. Health
  {
    id: "hb-hlt-1",
    term: "at death's door",
    ipa: "/ət ˌdeθs ˈdɔː(r)/",
    posOrType: "idiom",
    register: "informal",
    cefr: "C2",
    meaningVi: "ốm nặng thập tử nhất sinh, suy kiệt đến mức nguy kịch",
    meaningEn: "Extremely ill or close to dying (often used figuratively for severe exhaustion).",
    patternOrUsage: "fixed prepositional idiom (be / feel at death's door)",
    topic: "Health",
    exampleEn:
      "After catching severe flu during finals week, I felt like I was at death's door.",
    exampleVi:
      "Sau khi bị cúm nặng vào tuần thi cuối kỳ, tôi cảm thấy mệt lả như sắp kiệt sức.",
    commonPitfall:
      "Includes the possessive apostrophe: 'death's door', not 'death door'.",
  },
  {
    id: "hb-hlt-2",
    term: "mounting evidence",
    ipa: "/ˈmaʊntɪŋ ˈevɪdəns/",
    posOrType: "collocation",
    register: "formal",
    cefr: "C1",
    meaningVi: "bằng chứng ngày càng nhiều và thuyết phục hơn",
    meaningEn: "A growing body of proof or scientific data supporting a conclusion.",
    patternOrUsage: "adj + uncountable noun (there is mounting evidence that...)",
    topic: "Health",
    exampleEn:
      "There is mounting evidence that quality sleep improves both memory and emotional stability.",
    exampleVi:
      "Ngày càng có nhiều bằng chứng cho thấy giấc ngủ chất lượng cải thiện cả trí nhớ lẫn sự ổn định cảm xúc.",
    commonPitfall:
      "'Evidence' is uncountable—never write 'mounting evidences'.",
  },

  // 9. Books and Films
  {
    id: "hb-bk-1",
    term: "boil down to",
    ipa: "/ˌbɔɪl ˈdaʊn tuː/",
    posOrType: "phrasal_verb",
    register: "neutral",
    cefr: "C1",
    meaningVi: "quy tụ lại ở yếu tố cốt lõi nhất là...",
    meaningEn: "Have as the most essential, fundamental reason or main point.",
    patternOrUsage: "inseparable 3-part phrasal verb (boil down to + noun)",
    topic: "Books and Films",
    exampleEn:
      "Whether a novel stays memorable really boils down to how authentic its characters feel.",
    exampleVi:
      "Một cuốn tiểu thuyết có đọng lại lâu hay không thực chất quy về việc nhân vật có chân thực hay không.",
    commonPitfall:
      "Usually takes an abstract subject ('it boils down to...'), not a person.",
  },
  {
    id: "hb-bk-2",
    term: "in hindsight",
    ipa: "/ɪn ˈhaɪndsaɪt/",
    posOrType: "idiom",
    register: "formal",
    cefr: "C1",
    meaningVi: "nhìn lại sau khi mọi chuyện đã qua, ngẫm lại mới thấy",
    meaningEn: "Understanding a past event more clearly after it has already happened.",
    patternOrUsage: "fixed adverbial phrase (usually at start of clause)",
    topic: "Books and Films",
    exampleEn:
      "In hindsight, the subtle clues in the opening chapter completely foreshadowed the ending.",
    exampleVi:
      "Nhìn lại mới thấy những chi tiết nhỏ ở chương mở đầu đã báo trước hoàn toàn cái kết.",
    commonPitfall:
      "Avoid redundant phrasing like 'in past hindsight'—hindsight already refers to the past.",
  },

  // 10. Accommodation
  {
    id: "hb-acc-1",
    term: "exacerbate tensions",
    ipa: "/ɪɡˈzæsəbeɪt ˈtenʃnz/",
    posOrType: "collocation",
    register: "formal",
    cefr: "C2",
    meaningVi: "làm trầm trọng thêm những căng thẳng sẵn có",
    meaningEn: "Make an existing conflict, problem, or stressful situation worse.",
    patternOrUsage: "verb + plural noun",
    topic: "Accommodation",
    exampleEn:
      "Soaring urban rents can exacerbate tensions between long-term residents and landlords.",
    exampleVi:
      "Giá thuê nhà đô thị tăng vọt có thể làm trầm trọng thêm căng thẳng giữa cư dân lâu năm và chủ nhà.",
    commonPitfall:
      "Use 'exacerbate' only for negative conditions (tensions, inequality), never for positive gains.",
  },

  // 11. Clothes & Fashion
  {
    id: "hb-clf-1",
    term: "tip the balance",
    ipa: "/ˌtɪp ðə ˈbæləns/",
    posOrType: "idiom",
    register: "formal",
    cefr: "C2",
    meaningVi: "làm nghiêng cán cân quyết định về một phía",
    meaningEn: "Be the decisive factor that changes the outcome of a close situation.",
    patternOrUsage: "fixed verbal idiom (tip the balance in favor of...)",
    topic: "Clothes & Fashion",
    exampleEn:
      "Ethical sourcing often tips the balance when younger shoppers choose between two brands.",
    exampleVi:
      "Nguồn cung ứng có đạo đức thường là yếu tố làm nghiêng cán cân khi người mua trẻ chọn giữa hai thương hiệu.",
    commonPitfall:
      "Often paired with 'in favor of', not 'to favor of'.",
  },

  // 12. Personality
  {
    id: "hb-per-1",
    term: "weigh in on",
    ipa: "/ˌweɪ ˈɪn ɒn/",
    posOrType: "phrasal_verb",
    register: "neutral",
    cefr: "C1",
    meaningVi: "đóng góp ý kiến, nêu quan điểm trong một cuộc thảo luận",
    meaningEn: "Offer your opinion or perspective during an active debate or decision.",
    patternOrUsage: "inseparable 3-part phrasal verb (weigh in on + topic)",
    topic: "Personality",
    exampleEn:
      "Even quiet team members felt safe enough to weigh in on the final design.",
    exampleVi:
      "Ngay cả những thành viên trầm tính cũng cảm thấy đủ an toàn để góp ý vào thiết kế cuối cùng.",
    commonPitfall:
      "Do not confuse 'weigh in on' (give an opinion) with 'weigh up' (evaluate pros and cons).",
  },

  // 13. Business
  {
    id: "hb-bus-1",
    term: "set up",
    ipa: "/ˌset ˈʌp/",
    posOrType: "phrasal_verb",
    register: "neutral",
    cefr: "B2",
    meaningVi: "thành lập, khởi tạo (doanh nghiệp, hệ thống, buổi hẹn)",
    meaningEn: "Establish or start a business, organization, or system.",
    patternOrUsage: "separable phrasal verb (set up a startup / set it up)",
    topic: "Business",
    exampleEn:
      "Two university friends set up a sustainable packaging consultancy right after graduation.",
    exampleVi:
      "Hai người bạn đại học đã thành lập một công ty tư vấn bao bì bền vững ngay sau khi tốt nghiệp.",
    commonPitfall:
      "In formal writing, 'establish' is slightly higher register, while 'set up' sounds crisp and natural in IELTS Speaking.",
  },
  {
    id: "hb-bus-2",
    term: "stiff competition",
    ipa: "/ˌstɪf ˌkɒmpəˈtɪʃn/",
    posOrType: "collocation",
    register: "neutral",
    cefr: "C1",
    meaningVi: "sự cạnh tranh gay gắt, khốc liệt",
    meaningEn: "Strong, intense rivalry between businesses or candidates.",
    patternOrUsage: "adj + uncountable noun (face stiff competition from)",
    topic: "Business",
    exampleEn:
      "Independent bookstores face stiff competition from global e-commerce platforms.",
    exampleVi:
      "Các hiệu sách độc lập phải đối mặt với sự cạnh tranh gay gắt từ các nền tảng thương mại điện tử toàn cầu.",
    commonPitfall:
      "Avoid literal 'hard competition'; 'stiff competition' or 'fierce competition' is natural.",
  },

  // 14. Physical Appearance
  {
    id: "hb-app-1",
    term: "striking resemblance",
    ipa: "/ˈstraɪkɪŋ rɪˈzembləns/",
    posOrType: "collocation",
    register: "formal",
    cefr: "C1",
    meaningVi: "nét tương đồng nổi bật, giống nhau đến ngỡ ngàng",
    meaningEn: "A very noticeable similarity in appearance or character.",
    patternOrUsage: "adj + noun (bear a striking resemblance to)",
    topic: "Physical Appearance",
    exampleEn:
      "Everyone notices that my younger sister bears a striking resemblance to our grandmother.",
    exampleVi:
      "Mọi người đều nhận ra em gái tôi có nét giống bà ngoại đến ngỡ ngàng.",
    commonPitfall:
      "Always pair with the verb 'bear' ('bear a striking resemblance to'), not 'have a resemblance with'.",
  },

  // 15. Town and City
  {
    id: "hb-city-1",
    term: "account for",
    ipa: "/əˈkaʊnt fɔː(r)/",
    posOrType: "phrasal_verb",
    register: "formal",
    cefr: "C1",
    meaningVi: "chiếm (tỷ lệ bao nhiêu) hoặc lý giải nguyên nhân cho điều gì",
    meaningEn: "Form a specific proportion of a total, or explain the reason for something.",
    patternOrUsage: "inseparable phrasal verb (account for 40% / account for the shift)",
    topic: "Town and City",
    exampleEn:
      "Public transit now accounts for nearly half of all daily commutes in the city center.",
    exampleVi:
      "Giao thông công cộng hiện chiếm gần một nửa tổng số lượt đi lại hằng ngày ở trung tâm thành phố.",
    commonPitfall:
      "Never write 'account of' for percentages; it must be 'account for'.",
  },

  // 16. Music
  {
    id: "hb-mus-1",
    term: "strike a chord",
    ipa: "/ˌstraɪk ə ˈkɔːd/",
    posOrType: "idiom",
    register: "neutral",
    cefr: "C1",
    meaningVi: "chạm đến trái tim, tạo sự đồng cảm sâu sắc",
    meaningEn: "Evoke a strong emotional response or sense of recognition in someone.",
    patternOrUsage: "fixed verbal idiom (strike a chord with + audience)",
    topic: "Music",
    exampleEn:
      "Her acoustic ballad struck a chord with listeners going through life transitions.",
    exampleVi:
      "Bản ballad mộc mạc của cô ấy đã chạm đến trái tim những người nghe đang trải qua giai đoạn chuyển mình.",
    commonPitfall:
      "Spelling check: 'chord' (musical), not 'cord'.",
  },

  // 17. Weather
  {
    id: "hb-wth-1",
    term: "mitigate the impact",
    ipa: "/ˈmɪtɪɡeɪt ði ˈɪmpækt/",
    posOrType: "collocation",
    register: "formal",
    cefr: "C2",
    meaningVi: "giảm thiểu tác động tiêu cực",
    meaningEn: "Make the harmful effects of something less severe or painful.",
    patternOrUsage: "verb + noun (mitigate the impact of X on Y)",
    topic: "Weather",
    exampleEn:
      "Expanding urban tree canopies helps mitigate the impact of extreme summer heatwaves.",
    exampleVi:
      "Mở rộng tán cây đô thị giúp giảm thiểu tác động của các đợt nắng nóng cực đoan vào mùa hè.",
    commonPitfall:
      "Avoid 'mitigate against the impact'; 'mitigate' is directly transitive.",
  },

  // 18. Shopping
  {
    id: "hb-shp-1",
    term: "shop around",
    ipa: "/ˌʃɒp əˈraʊnd/",
    posOrType: "phrasal_verb",
    register: "neutral",
    cefr: "B2",
    meaningVi: "tham khảo giá và chất lượng ở nhiều nơi trước khi quyết định mua",
    meaningEn: "Compare prices and quality across several stores before buying.",
    patternOrUsage: "intransitive phrasal verb (shop around for + item)",
    topic: "Shopping",
    exampleEn:
      "I always shop around online before investing in noise-canceling headphones.",
    exampleVi:
      "Tôi luôn tham khảo giá trên mạng trước khi đầu tư mua tai nghe chống ồn.",
    commonPitfall:
      "Do not say 'shop around a product'—use 'shop around for a product'.",
  },

  // 19. Environment
  {
    id: "hb-env-1",
    term: "irreversible damage",
    ipa: "/ˌɪrɪˈvɜːsəbl ˈdæmɪdʒ/",
    posOrType: "collocation",
    register: "formal",
    cefr: "C1",
    meaningVi: "tổn hại không thể đảo ngược, không thể khôi phục",
    meaningEn: "Harm to an ecosystem or system that cannot be undone or repaired.",
    patternOrUsage: "adj + uncountable noun (inflict / cause irreversible damage)",
    topic: "Environment",
    exampleEn:
      "Unregulated coastal dredging can inflict irreversible damage on coral reefs.",
    exampleVi:
      "Việc nạo vét ven biển thiếu kiểm soát có thể gây ra tổn hại không thể khôi phục cho rạn san hô.",
    commonPitfall:
      "'Damage' is uncountable here; never say 'irreversible damages' (plural 'damages' means legal compensation).",
  },

  // 20. Advertising
  {
    id: "hb-adv-1",
    term: "aggressive marketing",
    ipa: "/əˈɡresɪv ˈmɑːkɪtɪŋ/",
    posOrType: "collocation",
    register: "neutral",
    cefr: "C1",
    meaningVi: "chiến lược tiếp thị rầm rộ, dồn dập",
    meaningEn: "Intense, persistent promotional tactics designed to capture attention quickly.",
    patternOrUsage: "adj + noun",
    topic: "Advertising",
    exampleEn:
      "Aggressive marketing on short-video apps often pushes teenagers toward impulse purchases.",
    exampleVi:
      "Tiếp thị dồn dập trên các ứng dụng video ngắn thường khiến thanh thiếu niên mua sắm bốc đồng.",
    commonPitfall:
      "In this collocation, 'aggressive' means forceful/persistent, not physically violent.",
  },
];

const TYPE_LABEL_MAP: Record<HighBandLexicalEntry["posOrType"], IeltsVocabItem["type"]> = {
  idiom: "Idiom",
  collocation: "Collocation",
  phrasal_verb: "Phrasal Verb",
};

export function toIeltsVocabItem(entry: HighBandLexicalEntry): IeltsVocabItem {
  return {
    id: entry.id,
    term: entry.term,
    type: TYPE_LABEL_MAP[entry.posOrType],
    meaning: entry.meaningEn,
    example: entry.exampleEn,
    ipa: entry.ipa,
    posOrType: entry.posOrType,
    register: entry.register,
    cefr: entry.cefr,
    meaningVi: entry.meaningVi,
    patternOrUsage: entry.patternOrUsage,
    exampleVi: entry.exampleVi,
    commonPitfall: entry.commonPitfall,
  };
}
