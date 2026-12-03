import React, { useState } from 'react';
import {
  Download,
  Upload,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Volume2,
  Sun,
  Moon,
} from 'lucide-react';
import { audioService } from '../services/audioService';
import {
  validateUserProgressPayload,
} from '../services/storageService';
import { UserPreferences, UserProgress } from '../types/curriculum';

interface SettingsViewProps {
  progress: UserProgress;
  onUpdatePreferences: (nextPrefs: Partial<UserPreferences>) => void;
  onImportProgress: (imported: UserProgress) => void;
  onResetProgress: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  progress,
  onUpdatePreferences,
  onImportProgress,
  onResetProgress,
}) => {
  const [importJsonText, setImportJsonText] = useState('');
  const [importStatus, setImportStatus] = useState<{
    type: 'success' | 'error';
    messageVi: string;
  } | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const audioStatus = audioService.getStatus();

  const handleExportJson = () => {
    const jsonString = JSON.stringify(progress, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `chinese-beginner-progress-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        setImportJsonText(content);
        validateAndApplyImport(content);
      }
    };
    reader.readAsText(file);
  };

  const validateAndApplyImport = (rawText: string) => {
    setImportStatus(null);
    if (!rawText.trim()) {
      setImportStatus({
        type: 'error',
        messageVi: 'Vui lòng dán nội dung JSON hoặc chọn tệp sao lưu (.json).',
      });
      return;
    }

    try {
      const parsed = JSON.parse(rawText);
      const validation = validateUserProgressPayload(parsed);
      if (!validation.valid || !validation.progress) {
        setImportStatus({
          type: 'error',
          messageVi:
            validation.errorVi || 'Cấu trúc tệp JSON không đúng chuẩn.',
        });
        return;
      }

      onImportProgress(validation.progress);
      setImportStatus({
        type: 'success',
        messageVi: `Đã khôi phục tiến độ thành công (${validation.progress.totalXp} XP, ${validation.progress.completedLessonIds.length} bài học đã hoàn thành).`,
      });
    } catch {
      setImportStatus({
        type: 'error',
        messageVi: 'Lỗi cú pháp JSON: Nội dung không phải là chuỗi JSON hợp lệ.',
      });
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-[28px] sm:text-[32px] font-bold text-stone-900 dark:text-slate-100 leading-tight">
          Cài đặt & Thông tin lộ trình
        </h1>
        <p className="text-[15px] sm:text-base text-stone-600 dark:text-slate-300">
          Tùy chỉnh tốc độ phát âm, mục tiêu XP mỗi ngày, giao diện Sáng/Tối và sao lưu tiến độ học tập.
        </p>
      </div>

      {/* Audio & Display Preferences */}
      <section className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#131F2E] p-6 space-y-6 shadow-2xs">
        <h2 className="text-[20px] font-bold text-stone-900 dark:text-slate-100">
          1. Tùy chỉnh Âm thanh, Giao diện & Mục tiêu học tập
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Audio Speed */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300">
              Tốc độ giọng đọc mặc định (zh-CN)
            </label>
            <div className="flex items-center gap-2">
              {(
                [
                  { id: 'normal', label: 'Bình thường (0.95x)' },
                  { id: 'slow', label: 'Chậm rõ âm (0.65x)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdatePreferences({ audioSpeed: opt.id })}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                    progress.preferences.audioSpeed === opt.id
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-stone-50 dark:bg-slate-800 text-stone-700 dark:text-slate-300 border-stone-200 dark:border-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="text-xs text-stone-500 dark:text-slate-400 flex items-center gap-1.5 pt-1">
              <Volume2 className="w-3.5 h-3.5 shrink-0" />
              <span>
                Trạng thái giọng zh-CN trên thiết bị:{' '}
                {audioStatus.mandarinVoiceAvailable
                  ? `Khả dụng (${audioStatus.voiceName} · ${audioStatus.voiceLang})`
                  : 'Không tìm thấy giọng zh-CN (Chế độ văn bản minh bạch)'}
              </span>
            </div>
          </div>

          {/* Daily XP Goal */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300">
              Mục tiêu XP mỗi ngày
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {[30, 50, 100, 150].map((xpVal) => (
                <button
                  key={xpVal}
                  type="button"
                  onClick={() => onUpdatePreferences({ dailyGoalXp: xpVal })}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors tabular-nums ${
                    progress.preferences.dailyGoalXp === xpVal
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-stone-50 dark:bg-slate-800 text-stone-700 dark:text-slate-300 border-stone-200 dark:border-slate-700'
                  }`}
                >
                  {xpVal} XP / ngày
                </button>
              ))}
            </div>
          </div>

          {/* Hanzi Font Size */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300">
              Kích thước hiển thị Chữ Hán (Hanzi)
            </label>
            <div className="flex items-center gap-2">
              {(
                [
                  { id: 'large', label: 'Cỡ lớn (Khuyên dùng cho người mới)' },
                  { id: 'normal', label: 'Cỡ tiêu chuẩn' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdatePreferences({ hanziSize: opt.id })}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                    progress.preferences.hanziSize === opt.id
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-stone-50 dark:bg-slate-800 text-stone-700 dark:text-slate-300 border-stone-200 dark:border-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Theme Mode */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300">
              Giao diện Sáng / Tối (Theme)
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onUpdatePreferences({ theme: 'light' })}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                  progress.preferences.theme === 'light'
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-stone-50 dark:bg-slate-800 text-stone-700 dark:text-slate-300 border-stone-200 dark:border-slate-700'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Sáng ấm (Warm Light)</span>
              </button>
              <button
                type="button"
                onClick={() => onUpdatePreferences({ theme: 'dark' })}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                  progress.preferences.theme === 'dark'
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-stone-50 dark:bg-slate-800 text-stone-700 dark:text-slate-300 border-stone-200 dark:border-slate-700'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Tối dịu mắt (Dark Slate)</span>
              </button>
            </div>
          </div>

          {/* Default Pinyin & Translation toggles */}
          <div className="space-y-2 md:col-span-2 pt-2 border-t border-stone-100 dark:border-slate-800">
            <div className="text-xs font-semibold text-stone-700 dark:text-slate-300">
              Hiển thị mặc định trong Hội thoại & Thẻ từ:
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 text-xs text-stone-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={progress.preferences.showPinyinDefault}
                  onChange={(e) =>
                    onUpdatePreferences({
                      showPinyinDefault: e.target.checked,
                    })
                  }
                  className="rounded border-stone-300 text-emerald-700 focus:ring-emerald-700"
                />
                <span>Luôn hiện Pinyin có dấu thanh điệu</span>
              </label>

              <label className="inline-flex items-center gap-2 text-xs text-stone-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={progress.preferences.showTranslationDefault}
                  onChange={(e) =>
                    onUpdatePreferences({
                      showTranslationDefault: e.target.checked,
                    })
                  }
                  className="rounded border-stone-300 text-emerald-700 focus:ring-emerald-700"
                />
                <span>Luôn hiện bản dịch tiếng Việt trong Hội thoại</span>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Export / Import JSON Progress */}
      <section className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#131F2E] p-6 space-y-5 shadow-2xs">
        <div className="space-y-1">
          <h2 className="text-[20px] font-bold text-stone-900 dark:text-slate-100">
            2. Sao lưu & Khôi phục Tiến độ học tập (JSON Export / Import)
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-300">
            Toàn bộ dữ liệu tiến độ được lưu cục bộ trên trình duyệt (localStorage phiên bản v1). Bạn có thể xuất ra tệp JSON để sao lưu hoặc nhập lại kèm bước kiểm tra cấu trúc tự động.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold text-white bg-[#059669] hover:bg-emerald-700 rounded-xl transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Tải xuống tệp sao lưu (.json)</span>
          </button>

          <label className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold text-stone-700 dark:text-slate-200 bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl cursor-pointer transition-colors">
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Chọn tệp JSON từ máy...</span>
            <input
              type="file"
              accept="application/json,.json"
              onChange={handleFileUpload}
              className="sr-only"
            />
          </label>
        </div>

        {/* Manual JSON Paste & Validation Box */}
        <div className="space-y-2 pt-2">
          <label
            htmlFor="import-json-textarea"
            className="block text-xs sm:text-sm font-semibold text-stone-700 dark:text-slate-300"
          >
            Hoặc dán trực tiếp chuỗi JSON sao lưu vào ô dưới đây để kiểm tra và khôi phục:
          </label>
          <textarea
            id="import-json-textarea"
            rows={4}
            value={importJsonText}
            onChange={(e) => setImportJsonText(e.target.value)}
            placeholder='{"version": 1, "completedLessonIds": [...], "totalXp": 50, ...}'
            className="w-full p-3 text-xs font-mono-num rounded-xl border border-stone-200 dark:border-slate-700 bg-[#F8F7F2] dark:bg-slate-900 text-stone-900 dark:text-slate-100 focus:outline-none focus:border-[#059669]"
          />
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => validateAndApplyImport(importJsonText)}
              className="px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold text-stone-800 dark:text-slate-100 bg-stone-200/80 hover:bg-stone-300 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl transition-colors"
            >
              Kiểm tra & Nhập dữ liệu JSON
            </button>
          </div>

          {importStatus && (
            <div
              className={`p-3.5 rounded-xl text-xs sm:text-sm flex items-start gap-2 ${
                importStatus.type === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-red-50 dark:bg-red-950/60 text-red-900 dark:text-red-200 border border-red-200 dark:border-red-800'
              }`}
            >
              {importStatus.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{importStatus.messageVi}</span>
            </div>
          )}
        </div>
      </section>

      {/* Curriculum Scope & Phase 1 Transparency (Moved from Dashboard per Section 6) */}
      <section className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#131F2E] p-6 space-y-3 shadow-2xs">
        <h2 className="text-[20px] font-bold text-stone-900 dark:text-slate-100">
          3. Giới thiệu & Minh bạch lộ trình (Giai đoạn 1)
        </h2>
        <p className="text-sm sm:text-[15px] text-stone-600 dark:text-slate-300 leading-relaxed">
          Ứng dụng được xây dựng theo khung tham chiếu HSK 2.0 (6 cấp) với mục tiêu từ vựng tích lũy: HSK 1 (150 từ), HSK 2 (300 từ tích lũy) và HSK 3 (600 từ tích lũy).
        </p>
        <p className="text-sm sm:text-[15px] text-stone-600 dark:text-slate-300 leading-relaxed">
          Phiên bản hiện tại cung cấp gói nội dung khởi đầu (Starter Content: 3 bài nền tảng Pinyin, 2 bài ngữ pháp HSK 1, 34 từ vựng cốt lõi kèm phân tích ghép từ, 10 bài luyện ghép câu và 3 hội thoại thực tế). Các cấp độ HSK 2 và HSK 3 đang trong giai đoạn phát triển tiếp theo và không tuyên bố cấp chứng chỉ chính thức.
        </p>
      </section>

      {/* Reset Progress with Explicit Confirmation */}
      <section className="rounded-2xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#131F2E] p-6 space-y-4 shadow-2xs">
        <div className="space-y-1">
          <h2 className="text-[20px] font-bold text-red-700 dark:text-[#F87171]">
            4. Đặt lại toàn bộ tiến độ (Reset Progress)
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-300">
            Xóa toàn bộ điểm XP, chuỗi ngày học (Streak), bài học đã hoàn thành và lịch ôn tập để bắt đầu lại từ đầu.
          </p>
        </div>

        {!showResetConfirm ? (
          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold text-red-800 dark:text-red-300 bg-red-50 hover:bg-red-100 dark:bg-red-950/50 dark:hover:bg-red-900/60 border border-red-200 dark:border-red-800 rounded-xl transition-colors"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>Đặt lại toàn bộ dữ liệu học tập...</span>
          </button>
        ) : (
          <div className="p-4 rounded-xl border border-red-300 dark:border-red-800 bg-red-50/70 dark:bg-red-950/50 space-y-3">
            <div className="text-xs sm:text-sm font-semibold text-red-950 dark:text-red-200">
              Bạn có chắc chắn muốn xóa toàn bộ tiến độ hiện tại không? Hành động này không thể hoàn tác nếu bạn chưa tải tệp sao lưu JSON.
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setShowResetConfirm(false);
                }}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-red-700 hover:bg-red-800 rounded-xl transition-colors"
              >
                Xác nhận xóa & Đặt lại về 0
              </button>
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 text-xs sm:text-sm font-medium text-stone-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-xl"
              >
                Hủy bỏ
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
