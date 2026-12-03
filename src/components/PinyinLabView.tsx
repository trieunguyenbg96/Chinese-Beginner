import React, { useState } from 'react';
import { Info, CheckCircle2, HelpCircle } from 'lucide-react';
import {
  PINYIN_ITEMS,
  VALID_SYLLABLE_COMBOS,
} from '../data/pinyinData';
import { AudioTriggerButton } from './AudioTriggerButton';
import { PinyinItem, UserProgress } from '../types/curriculum';

interface PinyinLabViewProps {
  progress: UserProgress;
  onAwardActivityXp: (activityId: string, xp: number) => void;
}

type PinyinLabSubTab =
  | 'initials'
  | 'finals'
  | 'tones'
  | 'sandhi'
  | 'spelling'
  | 'matrix'
  | 'drill';

interface ToneDrillQuestion {
  id: string;
  hanzi: string;
  lexicalPinyin: string;
  contextualPinyin: string;
  questionVi: string;
  options: string[];
  correctAnswer: string;
  explanationVi: string;
}

const TONE_DRILL_QUESTIONS: ToneDrillQuestion[] = [
  {
    id: 'td-1',
    hanzi: '你好',
    lexicalPinyin: 'nǐ hǎo',
    contextualPinyin: 'ní hǎo',
    questionVi: 'Khi phát âm tự nhiên từ "你好", thanh điệu của hai âm tiết biến đổi như thế nào?',
    options: [
      'Thanh 2 + Thanh 3 (ní hǎo) do quy tắc hai Thanh 3 đi liền',
      'Thanh 3 + Thanh 3 đầy đủ (nǐ hǎo)',
      'Thanh 4 + Thanh 3 (nì hǎo)',
      'Thanh 1 + Thanh 3 (nī hǎo)',
    ],
    correctAnswer: 'Thanh 2 + Thanh 3 (ní hǎo) do quy tắc hai Thanh 3 đi liền',
    explanationVi:
      'Pinyin từ điển (lexical) viết "nǐ hǎo", nhưng phát âm trong ngữ cảnh (contextual) bắt buộc đổi âm tiết đầu thành Thanh 2: "ní hǎo".',
  },
  {
    id: 'td-2',
    hanzi: '不是',
    lexicalPinyin: 'bù shì',
    contextualPinyin: 'bú shì',
    questionVi: 'Chữ 不 (bù) trong "不是" (không phải) mang thanh mấy khi nói?',
    options: [
      'Đổi thành Thanh 2 (bú shì) vì đứng trước âm tiết Thanh 4',
      'Giữ nguyên Thanh 4 (bù shì)',
      'Đổi thành Thanh 1 (bū shì)',
      'Đổi thành Thanh nhẹ (bu shì)',
    ],
    correctAnswer: 'Đổi thành Thanh 2 (bú shì) vì đứng trước âm tiết Thanh 4',
    explanationVi:
      'Chữ 不 (bù) đứng trước một âm tiết Thanh 4 (như 是 shì, 客 kè, 去 qù) sẽ biến điệu sang Thanh 2 (bú).',
  },
  {
    id: 'td-3',
    hanzi: '一个',
    lexicalPinyin: 'yī gè',
    contextualPinyin: 'yí gè',
    questionVi: 'Chữ 一 (yī) khi ghép với lượng từ 个 (gè - Thanh 4) được phát âm là gì?',
    options: [
      'Đổi sang Thanh 2: yí gè',
      'Đổi sang Thanh 4: yì gè',
      'Giữ nguyên Thanh 1: yī gè',
      'Đọc thành Thanh 3: yǐ gè',
    ],
    correctAnswer: 'Đổi sang Thanh 2: yí gè',
    explanationVi:
      'Chữ 一 (yī) đứng trước âm tiết Thanh 4 đổi thành Thanh 2 (yí gè). Khi đứng trước Thanh 1, 2, 3 nó đổi thành Thanh 4 (yì tiān, yì běn).',
  },
  {
    id: 'td-4',
    hanzi: '去 / 学习',
    lexicalPinyin: 'qù / xuéxí',
    contextualPinyin: 'qù [tɕʰy] / xuéxí [ɕyɛ]',
    questionVi: 'Chữ cái "u" đứng sau j, q, x, y (như trong 去 qù, 学 xué) được phát âm theo nguyên âm nào?',
    options: [
      'Nguyên âm tròn môi ü [y] (giữ lưỡi chữ i và chu tròn môi)',
      'Nguyên âm u [u] giống trong từ "bù"',
      'Nguyên âm ư tiếng Việt',
      'Nguyên âm o tròn môi',
    ],
    correctAnswer: 'Nguyên âm tròn môi ü [y] (giữ lưỡi chữ i và chu tròn môi)',
    explanationVi:
      'Quy tắc chính tả Hanyu Pinyin lược bỏ hai dấu chấm trên ü khi đi sau j, q, x, y, nhưng phát âm vẫn là nguyên âm tròn môi ü.',
  },
];

export const PinyinLabView: React.FC<PinyinLabViewProps> = ({
  progress,
  onAwardActivityXp,
}) => {
  const [subTab, setSubTab] = useState<PinyinLabSubTab>('initials');
  const [selectedItem, setSelectedItem] = useState<PinyinItem>(PINYIN_ITEMS[0]);
  const [drillSelections, setDrillSelections] = useState<Record<string, string>>({});

  const filterItemsByCategory = (cat: PinyinItem['category']) =>
    PINYIN_ITEMS.filter((item) => item.category === cat);

  const handleSelectSubTab = (next: PinyinLabSubTab) => {
    setSubTab(next);
    const catMap: Partial<Record<PinyinLabSubTab, PinyinItem['category']>> = {
      initials: 'initial',
      finals: 'final',
      tones: 'tone',
      sandhi: 'sandhi',
      spelling: 'spelling_rule',
    };
    const targetCat = catMap[next];
    if (targetCat) {
      const list = filterItemsByCategory(targetCat);
      if (list.length > 0) {
        setSelectedItem(list[0]);
      }
    }
  };

  const currentItems =
    subTab === 'initials'
      ? filterItemsByCategory('initial')
      : subTab === 'finals'
      ? filterItemsByCategory('final')
      : subTab === 'tones'
      ? filterItemsByCategory('tone')
      : subTab === 'sandhi'
      ? filterItemsByCategory('sandhi')
      : subTab === 'spelling'
      ? filterItemsByCategory('spelling_rule')
      : [];

  return (
    <div className="space-y-8">
      {/* Header & Linguistic Honesty Banner */}
      <div className="space-y-3">
        <h1 className="text-[28px] sm:text-[32px] font-bold text-stone-900 dark:text-slate-100 leading-tight">
          Luyện phát âm Pinyin
        </h1>
        <p className="text-[15px] sm:text-base text-stone-600 dark:text-slate-300 leading-relaxed max-w-4xl">
          Làm chủ Thanh mẫu, Vận mẫu, 4 Thanh điệu + Thanh nhẹ, Quy tắc chính tả và Biến điệu thực tế.
          <span className="font-semibold text-stone-800 dark:text-slate-200">
            {' '}Lưu ý phát âm:{' '}
          </span>
          Các mô tả liên hệ với tiếng Việt dưới đây chỉ đóng vai trò gợi ý vị trí đặt môi/lưỡi gần đúng, tuyệt đối không dùng âm tiếng Việt để thay thế hoàn toàn âm chuẩn tiếng Trung.
        </p>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-stone-200/70 dark:bg-slate-800/90 rounded-2xl">
        {(
          [
            { id: 'initials', label: '1. Thanh mẫu (Phụ âm đầu)' },
            { id: 'finals', label: '2. Vận mẫu (Nguyên âm)' },
            { id: 'tones', label: '3. Bốn Thanh điệu & Thanh nhẹ' },
            { id: 'sandhi', label: '4. Quy tắc Biến điệu (3+3, 一, 不)' },
            { id: 'spelling', label: '5. Quy tắc chính tả Pinyin' },
            { id: 'matrix', label: '6. Bảng ghép âm tiết chuẩn' },
            { id: 'drill', label: '7. Luyện nhận diện Thanh & Biến điệu' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleSelectSubTab(tab.id)}
            className={`px-3.5 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
              subTab === tab.id
                ? 'bg-white dark:bg-[#131F2E] text-[#059669] dark:text-emerald-400 shadow-xs'
                : 'text-stone-700 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Two-Zone Sandbox Layout for Initials, Finals, Tones, Sandhi, Spelling Rules */}
      {currentItems.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Zone: Interactive Grid of Symbols (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#131F2E] p-6 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <h2 className="text-[20px] font-bold text-stone-900 dark:text-slate-100">
                Chọn một âm để xem khẩu hình & nghe mẫu
              </h2>
              <span className="text-xs sm:text-sm text-stone-500 dark:text-slate-400 tabular-nums">
                {currentItems.length} mục
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentItems.map((item) => {
                const isSelected = selectedItem.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className={`text-left p-4 rounded-xl border transition-colors flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'border-[#059669] bg-emerald-50/70 dark:bg-emerald-950/50 dark:border-emerald-500'
                        : 'border-stone-200 dark:border-slate-800 hover:bg-stone-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="text-xs text-stone-500 dark:text-slate-400">
                        {item.groupVi} · IPA {item.ipa}
                      </div>
                      <div className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-slate-100">
                        {item.symbol}
                      </div>
                      <div className="text-xs sm:text-sm text-stone-600 dark:text-slate-300">
                        Ví dụ:{' '}
                        <span className="font-hanzi font-semibold text-base">
                          {item.exampleHanzi}
                        </span>{' '}
                        <span className="font-semibold text-[#059669] dark:text-emerald-400">
                          ({item.examplePinyin})
                        </span>{' '}
                        — {item.meaningVi}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Zone: Detailed Articulation Deck (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#131F2E] p-6 space-y-5 shadow-2xs">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-100 dark:border-slate-800">
              <div className="space-y-1">
                <div className="text-xs text-stone-500 dark:text-slate-400">
                  {selectedItem.groupVi} · Ký hiệu quốc tế IPA: {selectedItem.ipa}
                </div>
                <h3 className="text-2xl sm:text-[28px] font-bold text-[#059669] dark:text-emerald-400">
                  {selectedItem.symbol}
                </h3>
              </div>
              <AudioTriggerButton
                text={selectedItem.audioText}
                defaultSpeed={progress.preferences.audioSpeed}
              />
            </div>

            {/* Example Word & Lexical vs Contextual Pinyin Distinction */}
            <div className="rounded-xl bg-[#F8F7F2] dark:bg-slate-900/70 border border-stone-200 dark:border-slate-700 p-4 space-y-2">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                Từ mẫu minh họa
              </div>
              <div className="flex items-baseline gap-3.5">
                <span className="text-4xl font-hanzi font-bold text-stone-900 dark:text-slate-100">
                  {selectedItem.exampleHanzi}
                </span>
                <span className="text-xl sm:text-2xl font-bold text-[#059669] dark:text-emerald-400">
                  {selectedItem.examplePinyin}
                </span>
              </div>
              <div className="text-sm sm:text-base text-stone-700 dark:text-slate-200">
                Nghĩa tiếng Việt: <span className="font-semibold">{selectedItem.meaningVi}</span>
              </div>

              {(selectedItem.lexicalPinyin || selectedItem.contextualPinyin) && (
                <div className="pt-2 mt-2 border-t border-stone-200 dark:border-slate-700 space-y-1 text-xs">
                  <div className="text-stone-700 dark:text-slate-300">
                    Pinyin gốc từ điển (Lexical Pinyin):{' '}
                    <span className="font-mono-num font-semibold">
                      {selectedItem.lexicalPinyin}
                    </span>
                  </div>
                  <div className="text-red-700 dark:text-red-400">
                    Phát âm thực tế trong câu (Contextual Pronunciation):{' '}
                    <span className="font-mono-num font-semibold">
                      {selectedItem.contextualPinyin}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Articulation Guide */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-stone-900 dark:text-slate-100">
                Hướng dẫn khẩu hình & vị trí phát âm:
              </h4>
              <p className="text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
                {selectedItem.articulationVi}
              </p>
            </div>

            {/* Caution / Vietnamese Contrast */}
            <div className="rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900 dark:text-amber-300">
                <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Lưu ý tránh nhầm lẫn với âm tiếng Việt</span>
              </div>
              <p className="text-xs text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
                {selectedItem.cautionVi}
              </p>
            </div>

            <div className="text-xs text-stone-500 dark:text-slate-400">
              Lưu ý kỹ thuật âm thanh: Giọng đọc tổng hợp (Web SpeechSynthesis zh-CN) phụ thuộc vào thiết bị và phù hợp để nghe từ/câu mẫu. Đối với các âm tiết đơn lẻ, hãy kết hợp đọc kỹ chỉ dẫn vị trí lưỡi và độ bật hơi ở trên.
            </div>
          </div>
        </div>
      )}

      {/* SubTab 6: Valid Syllable Combinations Matrix */}
      {subTab === 'matrix' && (
        <section className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-stone-900 dark:text-slate-100">
              Bảng ghép Âm tiết hợp lệ (Thanh mẫu + Vận mẫu + Thanh điệu)
            </h2>
            <p className="text-xs text-stone-600 dark:text-slate-300">
              Trong tiếng Trung không phải mọi Thanh mẫu đều ghép được với mọi Vận mẫu (ví dụ: j, q, x chỉ đi với nguyên âm dòng i và ü). Dưới đây là các âm tiết chuẩn tiêu biểu trong HSK 1:
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 dark:border-slate-800 text-xs text-stone-500 dark:text-slate-400">
                  <th className="py-3 px-4 font-semibold">Thanh mẫu</th>
                  <th className="py-3 px-4 font-semibold">Vận mẫu gốc</th>
                  <th className="py-3 px-4 font-semibold">Âm tiết Pinyin</th>
                  <th className="py-3 px-4 font-semibold">Chữ Hán</th>
                  <th className="py-3 px-4 font-semibold">Nghĩa tiếng Việt</th>
                  <th className="py-3 px-4 font-semibold">Quy tắc chính tả / Nghe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
                {VALID_SYLLABLE_COMBOS.map((combo, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-stone-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="py-3 px-4 font-mono-num font-semibold text-stone-900 dark:text-slate-100">
                      {combo.initial}
                    </td>
                    <td className="py-3 px-4 font-mono-num text-stone-700 dark:text-slate-300">
                      {combo.final}
                    </td>
                    <td className="py-3 px-4 font-semibold text-emerald-800 dark:text-emerald-400">
                      {combo.pinyinTone1}
                    </td>
                    <td className="py-3 px-4 font-hanzi text-xl font-bold text-stone-900 dark:text-slate-100">
                      {combo.hanzi}
                    </td>
                    <td className="py-3 px-4 text-stone-700 dark:text-slate-300">
                      {combo.meaningVi}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-stone-500 dark:text-slate-400">
                          {combo.spellingNoteVi || 'Ghép trực tiếp'}
                        </span>
                        <AudioTriggerButton
                          text={combo.hanzi}
                          defaultSpeed={progress.preferences.audioSpeed}
                          showSlowOption={false}
                          size="sm"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SubTab 7: Tone & Sandhi Recognition Drill */}
      {subTab === 'drill' && (
        <section className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-stone-900 dark:text-slate-100">
              Bài tập Nhận diện Thanh điệu, Biến điệu & Quy tắc Chính tả
            </h2>
            <p className="text-xs text-stone-600 dark:text-slate-300">
              Chọn đáp án đúng cho từng câu hỏi để kiểm tra khả năng phân biệt Pinyin từ điển và phát âm thực tế (+10 XP cho mỗi câu đúng lần đầu).
            </p>
          </div>

          <div className="space-y-5">
            {TONE_DRILL_QUESTIONS.map((q, idx) => {
              const chosen = drillSelections[q.id];
              const isCorrect = chosen === q.correctAnswer;

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-stone-200 dark:border-slate-800 p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="text-xs text-stone-500 dark:text-slate-400">
                        Câu hỏi {idx + 1} · Pinyin gốc: {q.lexicalPinyin}
                      </div>
                      <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100">
                        <span className="font-hanzi text-xl mr-2">{q.hanzi}</span>
                        {q.questionVi}
                      </h3>
                    </div>
                    <AudioTriggerButton
                      text={q.hanzi.split('/')[0].trim()}
                      defaultSpeed={progress.preferences.audioSpeed}
                      size="sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setDrillSelections({
                            ...drillSelections,
                            [q.id]: opt,
                          });
                          if (opt === q.correctAnswer) {
                            onAwardActivityXp(`pinyin_drill:${q.id}`, 10);
                          }
                        }}
                        className={`text-left px-4 py-3 text-xs sm:text-sm rounded-lg border transition-colors ${
                          chosen === opt
                            ? opt === q.correctAnswer
                              ? 'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-semibold'
                              : 'border-red-700 bg-red-50 dark:bg-red-950/60 text-red-950 dark:text-red-200 font-semibold'
                            : 'border-stone-200 dark:border-slate-800 hover:bg-stone-50 dark:hover:bg-slate-800/50 text-stone-700 dark:text-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {chosen && (
                    <div
                      className={`p-3.5 rounded-lg text-xs flex items-start gap-2.5 ${
                        isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-red-50 dark:bg-red-950/60 text-red-900 dark:text-red-200 border border-red-200 dark:border-red-800'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <HelpCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div className="space-y-1">
                        <div className="font-semibold">
                          {isCorrect
                            ? 'Chính xác! Phát âm ngữ cảnh: ' + q.contextualPinyin
                            : 'Chưa đúng. Hãy xem lại giải thích biến điệu:'}
                        </div>
                        <div>{q.explanationVi}</div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
