import React, { useMemo, useState } from 'react';
import {
  Search,
  Star,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  Check,
  Puzzle,
  Layers,
} from 'lucide-react';
import { HSK1_VOCABULARY } from '../data/vocabData';
import { AudioTriggerButton } from './AudioTriggerButton';
import { UserProgress, VocabularyItem } from '../types/curriculum';
import { matchesSearchQuery } from '../utils/pinyinUtils';
import { getLocalCalendarDate, isReviewDue } from '../utils/srsScheduler';

interface VocabularyViewProps {
  progress: UserProgress;
  onToggleFavorite: (vocabId: string) => void;
  onAddToReviewQueue: (vocabId: string) => void;
}

export const VocabularyView: React.FC<VocabularyViewProps> = ({
  progress,
  onToggleFavorite,
  onAddToReviewQueue,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'favorites' | 'in_review' | 'word_formation'
  >('all');
  const [viewMode, setViewMode] = useState<'grid' | 'flashcard'>('grid');
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  const todayIso = getLocalCalendarDate();

  const topics = useMemo(() => {
    const set = new Set<string>();
    HSK1_VOCABULARY.forEach((v) => set.add(v.topic));
    return Array.from(set);
  }, []);

  const filteredVocab = useMemo(() => {
    return HSK1_VOCABULARY.filter((item) => {
      if (!matchesSearchQuery(searchQuery, item)) return false;
      if (selectedTopic !== 'all' && item.topic !== selectedTopic) return false;
      if (
        statusFilter === 'favorites' &&
        !progress.favoriteVocabIds.includes(item.id)
      ) {
        return false;
      }
      if (
        statusFilter === 'in_review' &&
        !progress.reviewStates[item.id]
      ) {
        return false;
      }
      if (statusFilter === 'word_formation' && !item.wordFormation) {
        return false;
      }
      return true;
    });
  }, [searchQuery, selectedTopic, statusFilter, progress]);

  const wordFormationItems = useMemo(
    () => HSK1_VOCABULARY.filter((v) => Boolean(v.wordFormation)),
    []
  );

  const hanziSizeClass =
    progress.preferences.hanziSize === 'large'
      ? 'text-3xl sm:text-4xl'
      : 'text-2xl sm:text-3xl';

  const getReviewStatusText = (item: VocabularyItem): string => {
    const st = progress.reviewStates[item.id];
    if (!st) return 'Chưa đưa vào lịch SRS';
    if (isReviewDue(st, todayIso)) return `Đến hạn ôn hôm nay (${st.dueDateIso})`;
    return `Đã ôn (${st.repetitions} lần) · Hẹn ${st.dueDateIso}`;
  };

  const currentFlashcard =
    filteredVocab.length > 0
      ? filteredVocab[Math.min(flashcardIndex, filteredVocab.length - 1)]
      : null;

  return (
    <div className="space-y-8">
      {/* Header & Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-[28px] sm:text-[32px] font-bold text-stone-900 dark:text-slate-100 leading-tight">
            Từ vựng HSK 1 & Cách ghép từ ({HSK1_VOCABULARY.length} từ)
          </h1>
          <p className="text-[15px] sm:text-base text-stone-600 dark:text-slate-300">
            Tra cứu nhanh bằng chữ Hán, Pinyin có dấu (nǐ hǎo), Pinyin không dấu (ni hao) hoặc nghĩa tiếng Việt.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1.5 bg-stone-200/70 dark:bg-slate-800 rounded-xl shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
              viewMode === 'grid'
                ? 'bg-white dark:bg-[#131F2E] text-stone-900 dark:text-slate-100 shadow-xs'
                : 'text-stone-600 dark:text-slate-400 hover:text-stone-900'
            }`}
          >
            <Layers className="w-4 h-4" aria-hidden="true" />
            <span>Danh sách từ vựng</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode('flashcard');
              setFlashcardIndex(0);
              setIsCardFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
              viewMode === 'flashcard'
                ? 'bg-white dark:bg-[#131F2E] text-stone-900 dark:text-slate-100 shadow-xs'
                : 'text-stone-600 dark:text-slate-400 hover:text-stone-900'
            }`}
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Lật thẻ Flashcard</span>
          </button>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <section className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#131F2E] p-5 space-y-4 shadow-2xs">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search Input */}
          <div className="md:col-span-6 relative">
            <label htmlFor="vocab-search-input" className="sr-only">
              Tìm kiếm từ vựng bằng chữ Hán, Pinyin hoặc tiếng Việt
            </label>
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="vocab-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setFlashcardIndex(0);
              }}
              placeholder="Tìm chữ Hán (学生), Pinyin (xuesheng / xuésheng) hoặc tiếng Việt..."
              className="w-full pl-10 pr-4 py-2.5 min-h-[44px] text-sm sm:text-[15px] rounded-xl border border-stone-200 dark:border-slate-700 bg-[#F8F7F2] dark:bg-slate-900 text-stone-900 dark:text-slate-100 placeholder:text-stone-400 focus:outline-none focus:border-[#059669]"
            />
          </div>

          {/* Topic Dropdown */}
          <div className="md:col-span-3">
            <label htmlFor="vocab-topic-select" className="sr-only">
              Lọc theo chủ đề
            </label>
            <select
              id="vocab-topic-select"
              value={selectedTopic}
              onChange={(e) => {
                setSelectedTopic(e.target.value);
                setFlashcardIndex(0);
              }}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm sm:text-[15px] rounded-xl border border-stone-200 dark:border-slate-700 bg-[#F8F7F2] dark:bg-slate-900 text-stone-900 dark:text-slate-100 focus:outline-none focus:border-[#059669]"
            >
              <option value="all">Tất cả chủ đề ({topics.length})</option>
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="md:col-span-3">
            <label htmlFor="vocab-status-select" className="sr-only">
              Lọc theo trạng thái
            </label>
            <select
              id="vocab-status-select"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as typeof statusFilter);
                setFlashcardIndex(0);
              }}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm sm:text-[15px] rounded-xl border border-stone-200 dark:border-slate-700 bg-[#F8F7F2] dark:bg-slate-900 text-stone-900 dark:text-slate-100 focus:outline-none focus:border-[#059669]"
            >
              <option value="all">Tất cả từ ({HSK1_VOCABULARY.length})</option>
              <option value="word_formation">
                Có giải thích ghép từ ({wordFormationItems.length})
              </option>
              <option value="favorites">
                Đã lưu yêu thích ({progress.favoriteVocabIds.length})
              </option>
              <option value="in_review">
                Đã thêm vào lịch ôn tập
              </option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-stone-500 dark:text-slate-400">
          <span>
            Đang hiển thị <strong className="text-stone-900 dark:text-slate-100 tabular-nums">{filteredVocab.length}</strong> / {HSK1_VOCABULARY.length} từ vựng HSK 1
          </span>
          {(searchQuery || selectedTopic !== 'all' || statusFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedTopic('all');
                setStatusFilter('all');
                setFlashcardIndex(0);
              }}
              className="text-[#059669] dark:text-emerald-400 font-semibold hover:underline"
            >
              Xóa bộ lọc tìm kiếm
            </button>
          )}
        </div>
      </section>

      {/* Interactive Flashcard Deck Mode (Hanzi 56-80px, Pinyin 20-28px) */}
      {viewMode === 'flashcard' && (
        <section className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#131F2E] p-6 sm:p-8 space-y-6 shadow-2xs">
          {currentFlashcard ? (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="flex items-center justify-between text-xs sm:text-sm text-stone-500 dark:text-slate-400">
                <span>
                  Thẻ <strong className="tabular-nums text-stone-900 dark:text-slate-100">{flashcardIndex + 1}</strong> / {filteredVocab.length} · {currentFlashcard.topic}
                </span>
                <span>{getReviewStatusText(currentFlashcard)}</span>
              </div>

              {/* Flashcard Surface */}
              <div
                onClick={() => setIsCardFlipped(!isCardFlipped)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsCardFlipped(!isCardFlipped);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label="Nhấn để lật thẻ từ vựng"
                className="rounded-2xl border border-stone-200 dark:border-slate-700 bg-[#F8F7F2] dark:bg-slate-900/80 p-8 sm:p-10 min-h-80 flex flex-col justify-between cursor-pointer select-none transition-colors hover:border-[#059669]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm text-stone-500 dark:text-slate-400">
                    {currentFlashcard.partOfSpeech} · Nhấn vào thẻ hoặc phím Space để lật
                  </span>
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2"
                  >
                    <AudioTriggerButton
                      text={currentFlashcard.hanzi}
                      defaultSpeed={progress.preferences.audioSpeed}
                      size="md"
                    />
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(currentFlashcard.id)}
                      aria-label="Đánh dấu yêu thích"
                      className={`p-2.5 rounded-xl border transition-colors ${
                        progress.favoriteVocabIds.includes(currentFlashcard.id)
                          ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 text-amber-600'
                          : 'bg-white dark:bg-[#131F2E] border-stone-200 dark:border-slate-700 text-stone-400 hover:text-stone-700'
                      }`}
                    >
                      <Star
                        className={`w-4 h-4 ${
                          progress.favoriteVocabIds.includes(currentFlashcard.id)
                            ? 'fill-current'
                            : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div className="my-8 text-center space-y-4">
                  <div className="text-[56px] sm:text-[72px] font-hanzi font-bold text-stone-900 dark:text-slate-100 leading-none">
                    {currentFlashcard.hanzi}
                  </div>
                  {(isCardFlipped || progress.preferences.showPinyinDefault) && (
                    <div className="text-[22px] sm:text-[26px] font-bold text-[#059669] dark:text-emerald-400">
                      {currentFlashcard.pinyin}
                    </div>
                  )}
                  {isCardFlipped ? (
                    <div className="pt-4 border-t border-stone-200/80 dark:border-slate-800 space-y-3 text-left max-w-lg mx-auto">
                      <div className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-slate-100 text-center">
                        {currentFlashcard.meaningVi}
                      </div>
                      {currentFlashcard.wordFormation && (
                        <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-xs space-y-1">
                          <div className="font-semibold text-emerald-800 dark:text-emerald-400">
                            Cấu tạo từ:{' '}
                            {currentFlashcard.wordFormation.components
                              .map((c) => `${c.morpheme} (${c.pinyin}: ${c.meaningVi})`)
                              .join(' + ')}{' '}
                            → {currentFlashcard.hanzi}
                          </div>
                          <div className="text-stone-600 dark:text-slate-300">
                            {currentFlashcard.wordFormation.explanationVi}
                          </div>
                        </div>
                      )}
                      {currentFlashcard.examples.map((ex, idx) => (
                        <div key={idx} className="text-xs text-stone-600 dark:text-slate-300 space-y-0.5">
                          <div className="font-hanzi text-sm font-semibold text-stone-900 dark:text-slate-100">
                            Ví dụ: {ex.hanzi}
                          </div>
                          <div>{ex.pinyin} — {ex.meaningVi}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-xs text-stone-500 dark:text-slate-400 pt-2">
                      Chạm vào thẻ để xem nghĩa tiếng Việt, ví dụ & phân tích cấu tạo từ
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
                  <span>HSK 1 (2.0)</span>
                  <span>{isCardFlipped ? 'Mặt sau (Giải nghĩa)' : 'Mặt trước (Chữ Hán)'}</span>
                </div>
              </div>

              {/* Flashcard Navigation Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFlashcardIndex((prev) =>
                      prev > 0 ? prev - 1 : filteredVocab.length - 1
                    );
                    setIsCardFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-stone-700 dark:text-slate-200 bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Thẻ trước</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsCardFlipped(!isCardFlipped)}
                  className="px-4 py-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 rounded-lg transition-colors whitespace-nowrap"
                >
                  {isCardFlipped ? 'Ẩn nghĩa' : 'Lật xem nghĩa & ví dụ'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFlashcardIndex((prev) =>
                      prev < filteredVocab.length - 1 ? prev + 1 : 0
                    );
                    setIsCardFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-stone-700 dark:text-slate-200 bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Thẻ tiếp theo</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-sm text-stone-500 dark:text-slate-400">
              Không tìm thấy từ vựng nào khớp với bộ lọc hiện tại.
            </div>
          )}
        </section>
      )}

      {/* Grid List View */}
      {viewMode === 'grid' && (
        <section className="space-y-4">
          {filteredVocab.length === 0 ? (
            <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-stone-500 dark:text-slate-400">
              Không tìm thấy từ vựng nào khớp với từ khóa "{searchQuery}". Hãy thử tìm bằng chữ Hán, Pinyin không dấu hoặc tiếng Việt.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredVocab.map((item) => {
                const isFav = progress.favoriteVocabIds.includes(item.id);
                const inReview = Boolean(progress.reviewStates[item.id]);

                return (
                  <article
                    key={item.id}
                    className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      {/* Top Metadata Line (Zero-pill discipline: unboxed text with separators) */}
                      <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
                        <div>
                          <span>HSK 1</span>
                          <span aria-hidden="true"> · </span>
                          <span>{item.topic}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{item.partOfSpeech}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(item.id)}
                          aria-label={`Yêu thích ${item.hanzi}`}
                          className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                            isFav
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-stone-400 hover:text-stone-700 dark:hover:text-slate-200'
                          }`}
                        >
                          <Star
                            className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                          <span>{isFav ? 'Đã lưu' : 'Lưu'}</span>
                        </button>
                      </div>

                      {/* Hanzi, Pinyin, Meaning and Audio */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-baseline gap-3">
                            <h2
                              className={`font-hanzi font-bold text-stone-900 dark:text-slate-100 ${hanziSizeClass}`}
                            >
                              {item.hanzi}
                            </h2>
                            <span className="text-base sm:text-lg font-semibold text-emerald-800 dark:text-emerald-400">
                              {item.pinyin}
                            </span>
                          </div>
                          <div className="text-base font-semibold text-stone-800 dark:text-slate-200">
                            {item.meaningVi}
                          </div>
                        </div>

                        <AudioTriggerButton
                          text={item.hanzi}
                          defaultSpeed={progress.preferences.audioSpeed}
                          size="sm"
                        />
                      </div>

                      {/* Word Formation Note if available */}
                      {item.wordFormation && (
                        <div className="rounded-lg bg-stone-50 dark:bg-slate-800/60 border border-stone-200/80 dark:border-slate-700/80 p-3.5 space-y-1.5 text-xs">
                          <div className="flex items-center gap-1.5 font-semibold text-stone-900 dark:text-slate-100">
                            <Puzzle
                              className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0"
                              aria-hidden="true"
                            />
                            <span>
                              Cấu tạo từ ghép:{' '}
                              {item.wordFormation.components
                                .map((c) => `${c.morpheme} (${c.pinyin}: ${c.meaningVi})`)
                                .join(' + ')}{' '}
                              → {item.hanzi}
                            </span>
                          </div>
                          <p className="text-stone-600 dark:text-slate-300 leading-relaxed">
                            {item.wordFormation.explanationVi}
                          </p>
                        </div>
                      )}

                      {/* Examples */}
                      {item.examples.map((ex, idx) => (
                        <div
                          key={idx}
                          className="pt-2 border-t border-stone-100 dark:border-slate-800 flex items-start justify-between gap-3"
                        >
                          <div className="space-y-0.5 text-xs">
                            <div className="font-hanzi text-sm font-medium text-stone-900 dark:text-slate-100">
                              {ex.hanzi}
                            </div>
                            <div className="text-emerald-800 dark:text-emerald-400">
                              {ex.pinyin}
                            </div>
                            <div className="text-stone-600 dark:text-slate-300">
                              {ex.meaningVi}
                            </div>
                          </div>
                          <AudioTriggerButton
                            text={ex.hanzi}
                            defaultSpeed={progress.preferences.audioSpeed}
                            showSlowOption={false}
                            size="sm"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Footer: Review Status & Add to SRS button */}
                    <div className="pt-3 border-t border-stone-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                      <span className="text-stone-500 dark:text-slate-400">
                        {getReviewStatusText(item)}
                      </span>
                      {inReview ? (
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Trong bộ Ôn tập</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAddToReviewQueue(item.id)}
                          className="inline-flex items-center gap-1 font-semibold text-emerald-800 dark:text-emerald-400 hover:underline whitespace-nowrap"
                        >
                          <PlusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Thêm vào Ôn tập SRS</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Word Formation Linguistic Guide Panel */}
      <section className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-stone-900 dark:text-slate-100">
            Nguyên lý Cấu tạo Từ ghép tiếng Trung (Word Formation)
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
            Khoảng 70% từ vựng tiếng Trung hiện đại là từ song âm tiết (2 chữ Hán ghép lại). Hiểu nghĩa của từng hình vị (morpheme) giúp bạn nhớ từ nhanh gấp nhiều lần, nhưng{' '}
            <strong className="text-stone-900 dark:text-slate-100">
              lưu ý quan trọng: không phải từ ghép nào cũng có thể dịch nghĩa đen từng chữ!
            </strong>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-lg border border-stone-200 dark:border-slate-800 p-4 space-y-1.5">
            <div className="font-semibold text-stone-900 dark:text-slate-100">
              1. Ghép nghĩa trực tiếp (Minh bạch)
            </div>
            <div className="font-hanzi text-base font-bold text-emerald-800 dark:text-emerald-400">
              学 (học) + 生 (trò/người) → 学生 (học sinh)
            </div>
            <p className="text-stone-600 dark:text-slate-300">
              Tương tự: 汉 (Hán) + 语 (ngôn ngữ) → 汉语 (tiếng Trung); 米 (gạo) + 饭 (cơm nấu) → 米饭 (cơm).
            </p>
          </div>

          <div className="rounded-lg border border-stone-200 dark:border-slate-800 p-4 space-y-1.5">
            <div className="font-semibold text-stone-900 dark:text-slate-100">
              2. Từ ghép ẩn dụ / Hiện đại (Không dịch nghĩa đen)
            </div>
            <div className="font-hanzi text-base font-bold text-emerald-800 dark:text-emerald-400">
              电 (điện) + 话 (lời nói) → 电话 (điện thoại)
            </div>
            <p className="text-stone-600 dark:text-slate-300">
              Hay 电 (điện) + 脑 (não) → 电脑 (máy vi tính). Không thể hiểu máy móc từng chữ rời rạc mà phải học nghĩa chỉnh thể của từ.
            </p>
          </div>

          <div className="rounded-lg border border-stone-200 dark:border-slate-800 p-4 space-y-1.5">
            <div className="font-semibold text-stone-900 dark:text-slate-100">
              3. Tiền tố / Hậu tố ngữ pháp hóa
            </div>
            <div className="font-hanzi text-base font-bold text-emerald-800 dark:text-emerald-400">
              老 (kính trọng) + 师 (thầy) → 老师 (giáo viên)
            </div>
            <p className="text-stone-600 dark:text-slate-300">
              Chữ 老 trong 老师 là tiền tố kính trọng nghề nghiệp, hoàn toàn không có nghĩa là "già tuổi".
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
