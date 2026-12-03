import { Lesson, Level } from '../types/curriculum';
import {
  DIALOGUES,
  HANZI_COMPONENTS,
  REVIEW_DRILL_EXERCISES,
  SENTENCE_EXERCISES,
} from './exercisesAndDialoguesData';
import { PINYIN_ITEMS } from './pinyinData';
import { HSK1_VOCABULARY } from './vocabData';

export const CURRICULUM_LEVELS: Level[] = [
  {
    id: 'pinyin-0',
    code: 'Level 0',
    titleVi: 'Nền tảng Hanyu Pinyin & Thanh điệu',
    subtitleVi: 'Làm chủ phát âm chuẩn Bắc Kinh, 4 thanh điệu và quy tắc biến điệu',
    targetWordsCumulative: 0,
    status: 'starter',
    descriptionVi:
      'Học cách định vị khẩu hình Thanh mẫu, Vận mẫu, 4 thanh điệu chính + thanh nhẹ, cùng các quy tắc biến điệu cốt lõi (hai thanh 3, 一, 不) trước khi ghép câu.',
    outlineTopicsVi: [
      'Thanh mẫu (Initials) & phân biệt âm bật hơi / không bật hơi',
      'Vận mẫu (Finals), nguyên âm tròn môi ü và quy tắc chính tả j/q/x/y',
      '4 Thanh điệu, Thanh nhẹ và Biến điệu thực tế (Tone Sandhi)',
    ],
  },
  {
    id: 'hsk-1',
    code: 'HSK 1 (2.0)',
    titleVi: 'Sơ cấp HSK 1 — Giao tiếp nền tảng',
    subtitleVi: 'Mục tiêu khung HSK 2.0: 150 từ tích lũy (Giai đoạn 1: 34 từ cốt lõi đã mở)',
    targetWordsCumulative: 150,
    status: 'starter',
    descriptionVi:
      'Làm quen với từ vựng giao tiếp hằng ngày, cấu tạo từ ghép hai âm tiết, trật tự câu tiếng Trung (Chủ ngữ - Thời gian - Động từ - Tân ngữ) và hội thoại thực tế. Lưu ý: Đây là gói nội dung khởi đầu (Starter Content), không phải khóa luyện thi chứng chỉ hoàn chỉnh.',
    outlineTopicsVi: [
      'Chào hỏi, tự giới thiệu tên, quốc tịch và nghề nghiệp (是 / 不是 / 吗)',
      'Thói quen học tập, thời gian trong ngày và ẩm thực (每天 / 喜欢 / 喝茶)',
      'Hội thoại thực tế: Làm quen ở trường, gọi đồ uống và hẹn lịch trình',
    ],
  },
  {
    id: 'hsk-2',
    code: 'HSK 2 (2.0)',
    titleVi: 'Sơ trung cấp HSK 2 — Mở rộng tình huống',
    subtitleVi: 'Mục tiêu khung HSK 2.0: 300 từ tích lũy (150 từ mới) — Đang phát triển',
    targetWordsCumulative: 300,
    status: 'in_development',
    descriptionVi:
      'Mở rộng giao tiếp sinh hoạt: mua sắm, hỏi đường, thời tiết, sức khỏe, so sánh hơn (比), trợ từ động thái (了, 过) và bổ ngữ kết quả.',
    outlineTopicsVi: [
      'Chủ đề 1: Thời gian chi tiết, ngày tháng & kế hoạch cuối tuần (Đang phát triển)',
      'Chủ đề 2: Mua sắm, giá cả, màu sắc & câu chữ 比 so sánh (Đang phát triển)',
      'Chủ đề 3: Phương tiện giao thông, hỏi khoảng cách 离...远/近 (Đang phát triển)',
      'Chủ đề 4: Sức khỏe, thời tiết & trợ từ hoàn thành 了 / trải nghiệm 过 (Đang phát triển)',
    ],
  },
  {
    id: 'hsk-3',
    code: 'HSK 3 (2.0)',
    titleVi: 'Trung cấp HSK 3 — Giao tiếp độc lập',
    subtitleVi: 'Mục tiêu khung HSK 2.0: 600 từ tích lũy (300 từ mới) — Đang phát triển',
    targetWordsCumulative: 600,
    status: 'in_development',
    descriptionVi:
      'Xử lý các tình huống học tập, công việc, du lịch tự túc; làm chủ câu chữ 把, câu bị động chữ 被, bổ ngữ xu hướng phức hợp và liên từ nguyên nhân - kết quả.',
    outlineTopicsVi: [
      'Chủ đề 1: Môi trường làm việc, phỏng vấn & kế hoạch học tập dài hạn (Đang phát triển)',
      'Chủ đề 2: Câu chữ 把 (Bǎ) và Bổ ngữ xu hướng kép (Đang phát triển)',
      'Chủ đề 3: Văn hóa, du lịch, đặt phòng & xử lý sự cố (Đang phát triển)',
      'Chủ đề 4: Biểu đạt quan điểm, câu bị động chữ 被 (Bèi) & cấu trúc liên từ (Đang phát triển)',
    ],
  },
];

export const CURRICULUM_LESSONS: Lesson[] = [
  {
    id: 'lesson-pinyin-1',
    levelId: 'pinyin-0',
    order: 1,
    titleVi: 'Bài Pinyin 1: Thanh mẫu & Sự khác biệt Bật hơi / Không bật hơi',
    subtitleVi: 'Nhóm âm môi (b, p, m), âm đầu lưỡi (d, t) và âm mặt lưỡi (j, q, x)',
    status: 'available',
    objectivesVi: [
      'Hiểu bản chất âm vô thanh không bật hơi (b, d, j) và vô thanh bật hơi (p, t, q) trong tiếng Trung.',
      'Tránh lỗi dùng âm hữu thanh tiếng Việt ("b", "đ") thay cho b, d của Pinyin.',
      'Đặt đúng vị trí đầu lưỡi ở răng cửa dưới khi phát âm nhóm mặt lưỡi j, q, x.',
    ],
    sections: [
      {
        headingVi: '1. Nguyên tắc vàng: Không bật hơi vs. Bật hơi',
        bodyVi:
          'Khác với tiếng Việt phân biệt âm hữu thanh (rung dây thanh quản như "b", "đ") và vô thanh ("p", "t"), các cặp phụ âm b/p, d/t, g/k, j/q, zh/ch, z/c trong tiếng Trung ĐỀU là âm vô thanh. Sự khác biệt nằm ở luồng hơi bật mạnh ra từ miệng ở các âm p, t, k, q, ch, c. Lưu ý: Mọi so sánh với âm tiếng Việt chỉ là gợi ý gần đúng vị trí đặt lưỡi, không phải âm tương đương hoàn toàn.',
        examples: [
          {
            hanzi: '爸 / 朋友',
            pinyin: 'bà / péngyou',
            meaningVi: 'Bố (không bật hơi) / Bạn bè (bật hơi mạnh ở p)',
            noteVi: 'Đặt mảnh giấy nhỏ trước miệng: khi đọc "péng", luồng hơi làm giấy rung mạnh.',
          },
          {
            hanzi: '大 / 他',
            pinyin: 'dà / tā',
            meaningVi: 'To lớn (d không bật hơi) / Anh ấy (t bật hơi)',
          },
        ],
      },
      {
        headingVi: '2. Nhóm âm mặt lưỡi j, q, x',
        bodyVi:
          'Khi phát âm j, q, x, đầu lưỡi luôn hạ xuống chạm nhẹ mặt sau răng cửa dưới, phần mặt lưỡi nâng lên sát vòm ngạc cứng. "j" không bật hơi, "q" bật hơi mạnh, và "x" để hơi xát nhẹ qua khe hẹp.',
        examples: [
          {
            hanzi: '家 / 七 / 谢谢',
            pinyin: 'jiā / qī / xièxie',
            meaningVi: 'Gia đình / Số 7 / Cảm ơn',
          },
        ],
      },
    ],
    vocabIds: ['voc-hsk1-02', 'voc-hsk1-09', 'voc-hsk1-14', 'voc-hsk1-15'],
    exerciseIds: ['ex-drill-03'],
  },
  {
    id: 'lesson-pinyin-2',
    levelId: 'pinyin-0',
    order: 2,
    titleVi: 'Bài Pinyin 2: Vận mẫu, Nguyên âm tròn môi ü & Quy tắc chính tả',
    subtitleVi: 'Nguyên âm e, ü và quy tắc lược bỏ dấu hai chấm sau j, q, x, y',
    status: 'available',
    objectivesVi: [
      'Phát âm chuẩn nguyên âm tiền tròn môi ü [y] (giữ lưỡi ở vị trí "i" nhưng chu tròn môi).',
      'Nắm vững quy tắc chính tả: j, q, x, y + ü viết thành ju, qu, xu, yu nhưng đọc là ü.',
      'Nhận biết các vận mẫu viết rút gọn: iou → iu, uei → ui, uen → un.',
    ],
    sections: [
      {
        headingVi: '1. Nguyên âm tròn môi ü và lý do viết thành "u" sau j, q, x, y',
        bodyVi:
          'Để phát âm "ü" (như trong 女 nǚ), hãy phát âm "i" kéo dài rồi giữ nguyên lưỡi, từ từ chu tròn hai môi. Trong hệ thống Hanyu Pinyin, các phụ âm j, q, x và y không bao giờ đi với nguyên âm "u" [u], mà chỉ đi với "ü" [y]. Do đó, khi viết người ta lược bỏ hai dấu chấm (ju, qu, xu, yu) cho gọn, nhưng người học bắt buộc phải phát âm tròn môi "ü".',
        examples: [
          {
            hanzi: '去 / 学习',
            pinyin: 'qù / xuéxí',
            meaningVi: 'Đi / Học tập (cả hai đều đọc với nguyên âm tròn môi ü)',
            noteVi: 'Ngược lại, sau n và l phải giữ dấu chấm: 女 (nǚ) để phân biệt với 努 (nǔ).',
          },
        ],
      },
      {
        headingVi: '2. Vận mẫu rút gọn -iu, -ui, -un',
        bodyVi:
          'Khi có phụ âm đầu đứng trước, ba vận mẫu iou, uei, uen được viết rút gọn thành -iu, -ui, -un. Khi đọc, nguyên âm ở giữa vẫn lướt qua rõ ràng.',
        examples: [
          {
            hanzi: '水 / 对不起',
            pinyin: 'shuǐ / duìbuqǐ',
            meaningVi: 'Nước (sh + uei) / Xin lỗi (d + uei)',
          },
        ],
      },
    ],
    vocabIds: ['voc-hsk1-04', 'voc-hsk1-18', 'voc-hsk1-24', 'voc-hsk1-33'],
    exerciseIds: ['ex-drill-03'],
  },
  {
    id: 'lesson-pinyin-3',
    levelId: 'pinyin-0',
    order: 3,
    titleVi: 'Bài Pinyin 3: Bốn Thanh điệu & Quy tắc Biến điệu (Tone Sandhi)',
    subtitleVi: 'Biến điệu hai Thanh 3, biến điệu của 不 (bù) và 一 (yī)',
    status: 'available',
    objectivesVi: [
      'Phân biệt cao độ của 4 thanh điệu chính (55, 35, 214, 51) và thanh nhẹ.',
      'Phân biệt Pinyin từ điển (Lexical Pinyin) và phát âm thực tế trong ngữ cảnh (Contextual Pronunciation).',
      'Áp dụng tự nhiên quy tắc 3 + 3 → 2 + 3, biến điệu của 不 trước Thanh 4 và biến điệu của 一.',
    ],
    sections: [
      {
        headingVi: '1. Biến điệu của Thanh 3 (3 + 3 → 2 + 3)',
        bodyVi:
          'Khi hai âm tiết cùng mang Thanh 3 đứng liền nhau, âm tiết đầu tiên được phát âm chuyển thành Thanh 2. Tuy nhiên, theo chuẩn chính tả Hanyu Pinyin, chữ viết từ điển (lexical Pinyin) vẫn giữ nguyên dấu Thanh 3 trên cả hai âm tiết.',
        examples: [
          {
            hanzi: '你好',
            pinyin: 'nǐ hǎo',
            contextualPinyin: 'ní hǎo',
            meaningVi: 'Xin chào',
            noteVi: 'Pinyin gốc: nǐ hǎo · Phát âm thực tế: ní hǎo',
          },
        ],
      },
      {
        headingVi: '2. Biến điệu của 不 (bù) và 一 (yī)',
        bodyVi:
          'Chữ 不 vốn mang Thanh 4 (bù). Khi đứng trước một âm tiết Thanh 4 khác, nó đổi thành Thanh 2 (bú). Chữ 一 vốn mang Thanh 1 (yī): giữ nguyên yī khi đếm hoặc đứng cuối; đổi thành Thanh 4 (yì) trước Thanh 1, 2, 3; và đổi thành Thanh 2 (yí) trước Thanh 4.',
        examples: [
          {
            hanzi: '不是 / 不客气',
            pinyin: 'bù shì / bù kèqi',
            contextualPinyin: 'bú shì / bú kèqi',
            meaningVi: 'Không phải / Đừng khách sáo',
          },
          {
            hanzi: '一天 / 一个',
            pinyin: 'yī tiān / yī gè',
            contextualPinyin: 'yì tiān / yí gè',
            meaningVi: 'Một ngày (trước T1 → yì) / Một cái (trước T4 → yí)',
          },
        ],
      },
    ],
    vocabIds: ['voc-hsk1-01', 'voc-hsk1-03', 'voc-hsk1-31', 'voc-hsk1-32'],
    exerciseIds: ['ex-drill-01', 'ex-drill-02'],
  },
  {
    id: 'lesson-hsk1-1',
    levelId: 'hsk-1',
    order: 4,
    titleVi: 'Bài HSK 1.1: Chào hỏi, Tự giới thiệu & Câu chữ 是 (shì)',
    subtitleVi: 'Giới thiệu bản thân, khẳng định với 是, phủ định với 不是 và câu hỏi 吗',
    status: 'available',
    objectivesVi: [
      'Chào hỏi lịch sự, cảm ơn và xin lỗi bằng các cụm từ giao tiếp chuẩn HSK 1.',
      'Đặt câu khẳng định và phủ định với động từ hệ từ 是 (shì) và phó từ 不 (bù → bú).',
      'Đặt câu hỏi Có/Không bằng trợ từ nghi vấn 吗 (ma) ở cuối câu.',
    ],
    sections: [
      {
        headingVi: '1. Cấu trúc câu chữ 是 (shì) và phủ định 不是 (bú shì)',
        bodyVi:
          'Trật tự cơ bản giống tiếng Việt: Chủ ngữ + 是 + Danh từ. Để phủ định, đặt 不 ngay trước 是 tạo thành 不是 (phát âm là bú shì do biến điệu trước Thanh 4).',
        examples: [
          {
            hanzi: '我是学生。',
            pinyin: 'Wǒ shì xuésheng.',
            meaningVi: 'Tôi là học sinh / sinh viên.',
          },
          {
            hanzi: '他不是老师。',
            pinyin: 'Tā bú shì lǎoshī.',
            meaningVi: 'Anh ấy không phải là giáo viên.',
          },
        ],
      },
      {
        headingVi: '2. Câu hỏi Có/Không với trợ từ 吗 (ma)',
        bodyVi:
          'Giữ nguyên trật tự câu trần thuật và thêm trợ từ 吗 (ma - thanh nhẹ) vào cuối câu để tạo câu hỏi.',
        examples: [
          {
            hanzi: '你是老师吗？',
            pinyin: 'Nǐ shì lǎoshī ma?',
            meaningVi: 'Bạn là giáo viên phải không?',
          },
        ],
      },
    ],
    vocabIds: [
      'voc-hsk1-01',
      'voc-hsk1-02',
      'voc-hsk1-03',
      'voc-hsk1-07',
      'voc-hsk1-08',
      'voc-hsk1-09',
      'voc-hsk1-12',
      'voc-hsk1-13',
      'voc-hsk1-31',
      'voc-hsk1-32',
    ],
    exerciseIds: ['ex-sent-02', 'ex-sent-03', 'ex-sent-08', 'ex-drill-04'],
  },
  {
    id: 'lesson-hsk1-2',
    levelId: 'hsk-1',
    order: 5,
    titleVi: 'Bài HSK 1.2: Hoạt động hằng ngày & Vị trí Trạng ngữ thời gian',
    subtitleVi: 'Quy tắc đặt từ chỉ thời gian (今天, 明天, 每天) và hai trật tự câu hợp lệ',
    status: 'available',
    objectivesVi: [
      'Hiểu quy tắc bất di bất dịch: Trạng ngữ chỉ thời gian trong tiếng Trung luôn đứng TRƯỚC động từ.',
      'Vận dụng linh hoạt hai vị trí hợp lệ của từ chỉ thời gian: trước chủ ngữ hoặc ngay sau chủ ngữ.',
      'Nói về thói quen học tập và sở thích ăn uống (学习汉语, 看书, 喝中国茶).',
    ],
    sections: [
      {
        headingVi: '1. Hai vị trí hợp lệ của từ chỉ thời gian (每天, 今天, 明天)',
        bodyVi:
          'Trong tiếng Việt, từ chỉ thời gian có thể đứng cuối câu ("Tôi học tiếng Trung mỗi ngày"). Nhưng trong tiếng Trung, từ chỉ thời gian BẮT BUỘC đứng trước động từ chính: hoặc đứng ngay sau Chủ ngữ, hoặc đứng đầu câu trước Chủ ngữ. Cả hai cách sắp xếp đều đúng ngữ pháp.',
        examples: [
          {
            hanzi: '我每天学习汉语。 / 每天我学习汉语。',
            pinyin: 'Wǒ měitiān xuéxí Hànyǔ. / Měitiān wǒ xuéxí Hànyǔ.',
            meaningVi: 'Tôi học tiếng Trung mỗi ngày. (Cả hai câu đều hoàn toàn chính xác)',
          },
          {
            hanzi: '明天我们去中国。 / 我们明天去中国。',
            pinyin: 'Míngtiān wǒmen qù Zhōngguó. / Wǒmen míngtiān qù Zhōngguó.',
            meaningVi: 'Ngày mai chúng tôi đi Trung Quốc.',
          },
        ],
      },
      {
        headingVi: '2. Cấu tạo từ ghép & Cụm danh từ (Định ngữ đứng trước)',
        bodyVi:
          'Trong cụm danh từ tiếng Trung, thành phần bổ nghĩa (định ngữ) luôn đứng trước danh từ chính: 中国 (Trung Quốc) + 茶 (trà) → 中国茶 (trà Trung Quốc); 汉语 (tiếng Trung) + 书 (sách) → 汉语书 (sách tiếng Trung).',
        examples: [
          {
            hanzi: '她喜欢喝中国茶。',
            pinyin: 'Tā xǐhuan hē Zhōngguó chá.',
            meaningVi: 'Cô ấy thích uống trà Trung Quốc.',
          },
        ],
      },
    ],
    vocabIds: [
      'voc-hsk1-11',
      'voc-hsk1-16',
      'voc-hsk1-17',
      'voc-hsk1-18',
      'voc-hsk1-19',
      'voc-hsk1-20',
      'voc-hsk1-22',
      'voc-hsk1-23',
      'voc-hsk1-28',
      'voc-hsk1-29',
      'voc-hsk1-30',
      'voc-hsk1-33',
      'voc-hsk1-34',
    ],
    exerciseIds: [
      'ex-sent-01',
      'ex-sent-04',
      'ex-sent-05',
      'ex-sent-06',
      'ex-sent-07',
      'ex-sent-09',
      'ex-sent-10',
      'ex-drill-05',
    ],
  },
  // HSK 2 Outline placeholder lessons (clearly marked in_development)
  {
    id: 'lesson-hsk2-outline-1',
    levelId: 'hsk-2',
    order: 6,
    titleVi: 'HSK 2 · Mô-đun 1: Thời gian, Kế hoạch & Trợ từ động thái 了 / 过',
    subtitleVi: 'Đang phát triển (Giai đoạn 3) — Khung mục tiêu 300 từ tích lũy',
    status: 'in_development',
    objectivesVi: [
      'Diễn đạt trải nghiệm trong quá khứ với trợ từ 过 (guò) và hành động hoàn thành với 了 (le).',
      'Mở rộng 150 từ vựng HSK 2 theo chuẩn HSK 2.0.',
    ],
    sections: [],
    vocabIds: [],
    exerciseIds: [],
  },
  {
    id: 'lesson-hsk2-outline-2',
    levelId: 'hsk-2',
    order: 7,
    titleVi: 'HSK 2 · Mô-đun 2: Câu so sánh chữ 比 (bǐ) & Bổ ngữ kết quả',
    subtitleVi: 'Đang phát triển (Giai đoạn 3) — Khung mục tiêu 300 từ tích lũy',
    status: 'in_development',
    objectivesVi: [
      'So sánh tính chất sự vật với cấu trúc A 比 B + Tính từ.',
      'Sử dụng bổ ngữ kết quả 完, 到, 懂, 清楚 trong giao tiếp hàng ngày.',
    ],
    sections: [],
    vocabIds: [],
    exerciseIds: [],
  },
  // HSK 3 Outline placeholder lessons (clearly marked in_development)
  {
    id: 'lesson-hsk3-outline-1',
    levelId: 'hsk-3',
    order: 8,
    titleVi: 'HSK 3 · Mô-đun 1: Câu chữ 把 (bǎ) & Bổ ngữ xu hướng kép',
    subtitleVi: 'Đang phát triển (Giai đoạn 3) — Khung mục tiêu 600 từ tích lũy',
    status: 'in_development',
    objectivesVi: [
      'Diễn đạt sự tác động làm thay đổi vị trí/trạng thái sự vật với câu chữ 把.',
      'Mở rộng thêm 300 từ vựng HSK 3 (đạt mốc 600 từ tích lũy HSK 2.0).',
    ],
    sections: [],
    vocabIds: [],
    exerciseIds: [],
  },
];

export const ALL_EXERCISES = [...SENTENCE_EXERCISES, ...REVIEW_DRILL_EXERCISES];

/**
 * Validates static curriculum integrity at startup: checks for duplicate IDs and broken references.
 */
export function validateCurriculumIntegrity(): {
  valid: boolean;
  warnings: string[];
} {
  const warnings: string[] = [];
  const seenIds = new Set<string>();

  const registerId = (id: string, group: string) => {
    if (seenIds.has(id)) {
      warnings.push(`Trùng lặp ID [${id}] trong nhóm ${group}`);
    }
    seenIds.add(id);
  };

  CURRICULUM_LEVELS.forEach((l) => registerId(l.id, 'Level'));
  CURRICULUM_LESSONS.forEach((l) => registerId(l.id, 'Lesson'));
  HSK1_VOCABULARY.forEach((v) => registerId(v.id, 'Vocabulary'));
  PINYIN_ITEMS.forEach((p) => registerId(p.id, 'PinyinItem'));
  ALL_EXERCISES.forEach((e) => registerId(e.id, 'Exercise'));
  DIALOGUES.forEach((d) => registerId(d.id, 'Dialogue'));
  HANZI_COMPONENTS.forEach((h) => registerId(h.id, 'HanziComponent'));

  const vocabSet = new Set(HSK1_VOCABULARY.map((v) => v.id));
  const exerciseSet = new Set(ALL_EXERCISES.map((e) => e.id));

  for (const lesson of CURRICULUM_LESSONS) {
    for (const vId of lesson.vocabIds) {
      if (!vocabSet.has(vId)) {
        warnings.push(`Lesson ${lesson.id} tham chiếu tới vocabId không tồn tại: ${vId}`);
      }
    }
    for (const exId of lesson.exerciseIds) {
      if (!exerciseSet.has(exId)) {
        warnings.push(`Lesson ${lesson.id} tham chiếu tới exerciseId không tồn tại: ${exId}`);
      }
    }
  }

  return {
    valid: warnings.length === 0,
    warnings,
  };
}
