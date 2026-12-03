import React, { useState } from 'react';
import { HANZI_COMPONENTS } from '../data/exercisesAndDialoguesData';
import { AudioTriggerButton } from './AudioTriggerButton';
import { UserProgress } from '../types/curriculum';

interface HanziExplorerViewProps {
  progress: UserProgress;
}

export const HanziExplorerView: React.FC<HanziExplorerViewProps> = ({
  progress,
}) => {
  const [selectedId, setSelectedId] = useState(HANZI_COMPONENTS[0].id);
  const selectedComp =
    HANZI_COMPONENTS.find((c) => c.id === selectedId) || HANZI_COMPONENTS[0];

  const getRoleLabelVi = (
    role: (typeof HANZI_COMPONENTS)[number]['roleType']
  ): string => {
    if (role === 'both_radical_and_semantic') {
      return 'Bộ thủ tra từ điển & Thành phần biểu nghĩa (Semantic Radical)';
    }
    if (role === 'phonetic_component') {
      return 'Thành phần biểu âm (Phonetic Component — Mượn âm đọc)';
    }
    if (role === 'dictionary_radical') {
      return 'Bộ thủ tra từ điển (Dictionary Radical)';
    }
    return 'Thành phần biểu nghĩa (Semantic Component)';
  };

  return (
    <div className="space-y-8">
      {/* Header & Optional Module Notice */}
      <div className="space-y-2">
        <div className="text-xs sm:text-sm font-semibold text-[#059669] dark:text-emerald-400">
          Công cụ bổ trợ tùy chọn · Không bắt buộc học thuộc lòng trước
        </div>
        <h1 className="text-[28px] sm:text-[32px] font-bold text-stone-900 dark:text-slate-100 leading-tight">
          Khám phá Bộ thủ & Cấu trúc Chữ Hán
        </h1>
        <p className="text-[15px] sm:text-base text-stone-600 dark:text-slate-300 leading-relaxed max-w-4xl">
          Trên 80% chữ Hán hiện đại là chữ Hình thanh (gồm một phần gợi ý trường nghĩa và một phần gợi ý âm đọc). Phân biệt rõ{' '}
          <strong className="text-stone-900 dark:text-slate-100">
            Bộ thủ tra từ điển / Thành phần biểu nghĩa
          </strong>{' '}
          với{' '}
          <strong className="text-stone-900 dark:text-slate-100">
            Thành phần gợi âm đọc
          </strong>{' '}
          giúp bạn nhớ chữ tự nhiên hơn (ví dụ: chữ 马 "ngựa" trong 妈 "mẹ" và 吗 "trợ từ hỏi" chỉ đóng vai trò mượn âm đọc "ma").
        </p>
      </div>

      {/* Two-Column Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List of Radicals & Components (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#131F2E] p-5 space-y-3 shadow-2xs">
          <div className="text-xs font-semibold text-stone-500 dark:text-slate-400">
            Chọn bộ thủ hoặc thành phần chữ Hán ({HANZI_COMPONENTS.length} mục cốt lõi):
          </div>

          <div className="space-y-2">
            {HANZI_COMPONENTS.map((comp) => {
              const isSelected = comp.id === selectedComp.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedId(comp.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/50 dark:border-emerald-500'
                      : 'border-stone-200 dark:border-slate-800 hover:bg-stone-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-2xl font-hanzi font-bold text-stone-900 dark:text-slate-100 w-14">
                      {comp.character}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-stone-900 dark:text-slate-100">
                        {comp.meaningVi}
                      </div>
                      <div className="text-xs text-stone-500 dark:text-slate-400">
                        Pinyin: {comp.pinyin} · {comp.strokes} nét
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Panel (7 cols) */}
        <div className="lg:col-span-7 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-stone-100 dark:border-slate-800">
            <div className="space-y-1">
              <div className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
                {getRoleLabelVi(selectedComp.roleType)}
              </div>
              <div className="flex items-baseline gap-3">
                <h2 className="text-4xl font-hanzi font-bold text-stone-900 dark:text-slate-100">
                  {selectedComp.character}
                </h2>
                <span className="text-lg font-semibold text-stone-700 dark:text-slate-300">
                  ({selectedComp.pinyin} · {selectedComp.strokes} nét)
                </span>
              </div>
              <div className="text-base font-semibold text-stone-800 dark:text-slate-200">
                {selectedComp.meaningVi}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-stone-700 dark:text-slate-300">
              Giải thích chức năng cấu tạo chữ:
            </h3>
            <p className="text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
              {selectedComp.explanationVi}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-stone-700 dark:text-slate-300">
              Các chữ Hán HSK 1 chứa thành phần này:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedComp.exampleCharacters.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-stone-200 dark:border-slate-800 bg-stone-50/60 dark:bg-slate-800/40 p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-3xl font-hanzi font-bold text-stone-900 dark:text-slate-100">
                        {ex.hanzi}
                      </span>
                      <span className="text-sm font-semibold text-emerald-800 dark:text-emerald-400">
                        {ex.pinyin}
                      </span>
                    </div>
                    <AudioTriggerButton
                      text={ex.hanzi}
                      defaultSpeed={progress.preferences.audioSpeed}
                      showSlowOption={false}
                      size="sm"
                    />
                  </div>
                  <div className="text-sm font-semibold text-stone-800 dark:text-slate-200">
                    Nghĩa: {ex.meaningVi}
                  </div>
                  <div className="text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                    Phân tích: {ex.breakdownVi}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
