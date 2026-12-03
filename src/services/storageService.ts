import {
  ReviewRating,
  UserPreferences,
  UserProgress,
} from '../types/curriculum';
import {
  calculateNextReviewState,
  getLocalCalendarDate,
} from '../utils/srsScheduler';

export const STORAGE_KEY = 'chinese_beginner_progress_v1';
export const CURRENT_SCHEMA_VERSION = 1;

export const DEFAULT_PREFERENCES: UserPreferences = {
  audioSpeed: 'normal',
  dailyGoalXp: 50,
  showPinyinDefault: true,
  showTranslationDefault: true,
  hanziSize: 'large',
  theme: 'light',
};

export function createDefaultUserProgress(): UserProgress {
  return {
    version: CURRENT_SCHEMA_VERSION,
    completedLessonIds: [],
    completedActivityIds: [],
    favoriteVocabIds: [],
    reviewStates: {},
    xpByDate: {},
    totalXp: 0,
    lastActiveLessonId: 'lesson-pinyin-1',
    preferences: { ...DEFAULT_PREFERENCES },
  };
}

/**
 * Validates whether an arbitrary parsed JSON object conforms to UserProgress schema.
 */
export function validateUserProgressPayload(
  data: unknown
): { valid: boolean; errorVi?: string; progress?: UserProgress } {
  if (!data || typeof data !== 'object') {
    return { valid: false, errorVi: 'Dữ liệu JSON không phải là một đối tượng hợp lệ.' };
  }

  const obj = data as Record<string, unknown>;

  if (typeof obj.version !== 'number' || obj.version < 1) {
    return {
      valid: false,
      errorVi: 'Thiếu thông tin phiên bản (version) hoặc phiên bản không hợp lệ.',
    };
  }

  if (!Array.isArray(obj.completedLessonIds) || !obj.completedLessonIds.every((x) => typeof x === 'string')) {
    return { valid: false, errorVi: 'Danh sách bài học đã hoàn thành (completedLessonIds) không hợp lệ.' };
  }

  if (!Array.isArray(obj.completedActivityIds) || !obj.completedActivityIds.every((x) => typeof x === 'string')) {
    return { valid: false, errorVi: 'Danh sách hoạt động (completedActivityIds) không hợp lệ.' };
  }

  if (!Array.isArray(obj.favoriteVocabIds) || !obj.favoriteVocabIds.every((x) => typeof x === 'string')) {
    return { valid: false, errorVi: 'Danh sách từ vựng yêu thích (favoriteVocabIds) không hợp lệ.' };
  }

  if (typeof obj.totalXp !== 'number' || obj.totalXp < 0 || Number.isNaN(obj.totalXp)) {
    return { valid: false, errorVi: 'Tổng điểm kinh nghiệm (totalXp) không hợp lệ.' };
  }

  if (!obj.xpByDate || typeof obj.xpByDate !== 'object' || Array.isArray(obj.xpByDate)) {
    return { valid: false, errorVi: 'Lịch sử XP theo ngày (xpByDate) không hợp lệ.' };
  }

  if (!obj.reviewStates || typeof obj.reviewStates !== 'object' || Array.isArray(obj.reviewStates)) {
    return { valid: false, errorVi: 'Dữ liệu lịch ôn tập (reviewStates) không hợp lệ.' };
  }

  if (!obj.preferences || typeof obj.preferences !== 'object') {
    return { valid: false, errorVi: 'Cài đặt người dùng (preferences) không hợp lệ.' };
  }

  const prefs = obj.preferences as Record<string, unknown>;
  const normalizedPreferences: UserPreferences = {
    audioSpeed: prefs.audioSpeed === 'slow' ? 'slow' : 'normal',
    dailyGoalXp:
      typeof prefs.dailyGoalXp === 'number' && prefs.dailyGoalXp >= 10 && prefs.dailyGoalXp <= 500
        ? prefs.dailyGoalXp
        : DEFAULT_PREFERENCES.dailyGoalXp,
    showPinyinDefault:
      typeof prefs.showPinyinDefault === 'boolean'
        ? prefs.showPinyinDefault
        : DEFAULT_PREFERENCES.showPinyinDefault,
    showTranslationDefault:
      typeof prefs.showTranslationDefault === 'boolean'
        ? prefs.showTranslationDefault
        : DEFAULT_PREFERENCES.showTranslationDefault,
    hanziSize: prefs.hanziSize === 'normal' ? 'normal' : 'large',
    theme: prefs.theme === 'dark' ? 'dark' : 'light',
  };

  const progress: UserProgress = {
    version: CURRENT_SCHEMA_VERSION,
    completedLessonIds: Array.from(new Set(obj.completedLessonIds as string[])),
    completedActivityIds: Array.from(new Set(obj.completedActivityIds as string[])),
    favoriteVocabIds: Array.from(new Set(obj.favoriteVocabIds as string[])),
    reviewStates: obj.reviewStates as UserProgress['reviewStates'],
    xpByDate: obj.xpByDate as Record<string, number>,
    totalXp: obj.totalXp as number,
    lastActiveLessonId:
      typeof obj.lastActiveLessonId === 'string' && obj.lastActiveLessonId
        ? obj.lastActiveLessonId
        : 'lesson-pinyin-1',
    preferences: normalizedPreferences,
  };

  return { valid: true, progress };
}

export function loadUserProgress(): UserProgress {
  if (typeof window === 'undefined') {
    return createDefaultUserProgress();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDefaultUserProgress();
    }
    const parsed = JSON.parse(raw);
    const result = validateUserProgressPayload(parsed);
    if (result.valid && result.progress) {
      return result.progress;
    }
    return createDefaultUserProgress();
  } catch {
    return createDefaultUserProgress();
  }
}

export function saveUserProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors gracefully
  }
}

/**
 * Awards XP idempotently for a unique activityId.
 * Repeating the same activity click will NOT inflate XP.
 */
export function awardIdempotentActivityXp(
  current: UserProgress,
  activityId: string,
  xpAmount: number,
  todayIso: string = getLocalCalendarDate()
): { updated: UserProgress; awardedXp: number } {
  if (current.completedActivityIds.includes(activityId)) {
    return { updated: current, awardedXp: 0 };
  }

  const nextTodayXp = (current.xpByDate[todayIso] || 0) + xpAmount;

  const updated: UserProgress = {
    ...current,
    completedActivityIds: [...current.completedActivityIds, activityId],
    xpByDate: {
      ...current.xpByDate,
      [todayIso]: nextTodayXp,
    },
    totalXp: current.totalXp + xpAmount,
  };

  return { updated, awardedXp: xpAmount };
}

/**
 * Marks a lesson completed and awards lesson XP once.
 */
export function markLessonCompleted(
  current: UserProgress,
  lessonId: string,
  vocabIdsToSeedReview: string[],
  todayIso: string = getLocalCalendarDate()
): { updated: UserProgress; awardedXp: number } {
  const alreadyCompleted = current.completedLessonIds.includes(lessonId);
  const activityKey = `lesson_complete:${lessonId}`;
  const { updated: afterXp, awardedXp } = awardIdempotentActivityXp(
    current,
    activityKey,
    25,
    todayIso
  );

  const nextReviewStates = { ...afterXp.reviewStates };
  for (const vId of vocabIdsToSeedReview) {
    if (!nextReviewStates[vId]) {
      nextReviewStates[vId] = {
        itemId: vId,
        itemType: 'vocab',
        intervalDays: 0,
        easeFactor: 2.5,
        repetitions: 0,
        dueDateIso: todayIso,
        lastReviewedIso: todayIso,
      };
    }
  }

  const updated: UserProgress = {
    ...afterXp,
    completedLessonIds: alreadyCompleted
      ? afterXp.completedLessonIds
      : [...afterXp.completedLessonIds, lessonId],
    reviewStates: nextReviewStates,
    lastActiveLessonId: lessonId,
  };

  return { updated, awardedXp };
}

/**
 * Records a review rating for a vocabulary item or exercise and awards XP once per item per calendar day.
 */
export function recordItemReview(
  current: UserProgress,
  itemId: string,
  itemType: 'vocab' | 'exercise',
  rating: ReviewRating,
  todayIso: string = getLocalCalendarDate()
): { updated: UserProgress; awardedXp: number } {
  const prevReview = current.reviewStates[itemId];
  const nextReview = calculateNextReviewState(
    prevReview,
    itemId,
    itemType,
    rating,
    todayIso
  );

  // Idempotent daily review XP key so repeated clicks on the same item on the same day do not farm XP
  const reviewActivityKey = `review:${itemId}:${todayIso}`;
  const { updated: afterXp, awardedXp } = awardIdempotentActivityXp(
    current,
    reviewActivityKey,
    10,
    todayIso
  );

  const updated: UserProgress = {
    ...afterXp,
    reviewStates: {
      ...afterXp.reviewStates,
      [itemId]: nextReview,
    },
  };

  return { updated, awardedXp };
}
