import { ReviewRating, ReviewState } from '../types/curriculum';

/**
 * Returns local calendar date in YYYY-MM-DD format.
 */
export function getLocalCalendarDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Adds a deterministic number of days to a YYYY-MM-DD date string.
 */
export function addDaysToIsoDate(isoDate: string, daysToAdd: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + daysToAdd);
  return getLocalCalendarDate(dt);
}

/**
 * Creates an initial review state due today.
 */
export function createInitialReviewState(
  itemId: string,
  itemType: 'vocab' | 'exercise',
  todayIso: string = getLocalCalendarDate()
): ReviewState {
  return {
    itemId,
    itemType,
    intervalDays: 0,
    easeFactor: 2.5,
    repetitions: 0,
    dueDateIso: todayIso,
    lastReviewedIso: todayIso,
  };
}

/**
 * Deterministic Spaced Repetition (SM-2 adapted) scheduling for Again / Hard / Good / Easy.
 * - Again: resets repetitions to 0, interval = 0 (due today again or tomorrow depending on review loop; sets due today for immediate reinforcement, next day if already practiced, here interval = 1 day for persistent calendar scheduling or 0 for same-day queue). We schedule Again = 0 days (due today), Hard = 1 day (or 1.2x), Good = 2->6->EFx days, Easy = 4->10->EF*1.3x days.
 */
export function calculateNextReviewState(
  current: ReviewState | undefined,
  itemId: string,
  itemType: 'vocab' | 'exercise',
  rating: ReviewRating,
  todayIso: string = getLocalCalendarDate()
): ReviewState {
  const base: ReviewState = current ?? createInitialReviewState(itemId, itemType, todayIso);

  let { intervalDays, easeFactor, repetitions } = base;

  if (rating === 'again') {
    repetitions = 0;
    intervalDays = 0; // Due today
    easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
  } else if (rating === 'hard') {
    repetitions = repetitions + 1;
    intervalDays = intervalDays === 0 ? 1 : Math.max(1, Math.round(intervalDays * 1.2));
    easeFactor = Math.max(1.3, Number((easeFactor - 0.15).toFixed(2)));
  } else if (rating === 'good') {
    repetitions = repetitions + 1;
    if (repetitions === 1) {
      intervalDays = 2;
    } else if (repetitions === 2) {
      intervalDays = 5;
    } else {
      intervalDays = Math.max(2, Math.round(intervalDays * easeFactor));
    }
  } else if (rating === 'easy') {
    repetitions = repetitions + 1;
    if (repetitions === 1) {
      intervalDays = 4;
    } else if (repetitions === 2) {
      intervalDays = 9;
    } else {
      intervalDays = Math.max(4, Math.round(intervalDays * easeFactor * 1.3));
    }
    easeFactor = Number((easeFactor + 0.15).toFixed(2));
  }

  const dueDateIso = addDaysToIsoDate(todayIso, intervalDays);

  return {
    itemId,
    itemType,
    intervalDays,
    easeFactor,
    repetitions,
    dueDateIso,
    lastReviewedIso: todayIso,
    lastRating: rating,
  };
}

/**
 * Preview intervals in Vietnamese for UI buttons.
 */
export function getRatingIntervalPreviewVi(
  current: ReviewState | undefined,
  rating: ReviewRating
): string {
  const simulated = calculateNextReviewState(
    current,
    'preview',
    'vocab',
    rating,
    '2026-01-01'
  );
  if (simulated.intervalDays === 0) return 'Hôm nay';
  return `${simulated.intervalDays} ngày`;
}

/**
 * Checks if a ReviewState is due on or before todayIso.
 */
export function isReviewDue(state: ReviewState, todayIso: string = getLocalCalendarDate()): boolean {
  return state.dueDateIso <= todayIso;
}

/**
 * Calculates current streak in days from xpByDate and today's local date.
 * Derived strictly from real completed activities and local calendar dates.
 */
export function calculateStreakDays(
  xpByDate: Record<string, number>,
  todayIso: string = getLocalCalendarDate()
): number {
  let streak = 0;
  let cursor = todayIso;

  // If no XP today yet, check if yesterday had XP so streak isn't lost until end of today
  if (!xpByDate[cursor] || xpByDate[cursor] <= 0) {
    const yesterday = addDaysToIsoDate(todayIso, -1);
    if (!xpByDate[yesterday] || xpByDate[yesterday] <= 0) {
      return 0;
    }
    cursor = yesterday;
  }

  while (xpByDate[cursor] && xpByDate[cursor] > 0) {
    streak += 1;
    cursor = addDaysToIsoDate(cursor, -1);
  }

  return streak;
}
