// Age-based daily usage limit tracker & persistence (per child profile, per calendar day)

export interface AgeLimitCategory {
  age: number;
  limitMinutes: number;
}

export const AGE_DAILY_TIME_LIMITS: AgeLimitCategory[] = [
  { age: 3, limitMinutes: 10 },
  { age: 4, limitMinutes: 15 },
  { age: 5, limitMinutes: 15 },
  { age: 6, limitMinutes: 20 },
  { age: 7, limitMinutes: 20 },
  { age: 8, limitMinutes: 25 },
  { age: 9, limitMinutes: 25 },
  { age: 10, limitMinutes: 30 },
  { age: 11, limitMinutes: 30 },
  { age: 12, limitMinutes: 40 },
];

const LIMIT_BY_AGE_MAP: Record<number, number> = {
  3: 10,
  4: 15,
  5: 15,
  6: 20,
  7: 20,
  8: 25,
  9: 25,
  10: 30,
  11: 30,
  12: 40,
};

const STORAGE_KEY_PREFIX = 'nafas_daily_time_limit_v1_';

export interface StoredDailyTimeRecord {
  date: string;
  usedSeconds: number;
  bonusMinutes: number;
  warnedTwoMin?: boolean;
}

export interface DailyTimeStatus {
  date: string;
  age: number;
  limitMinutes: number;
  bonusMinutes: number;
  usedSeconds: number;
  totalAllowedSeconds: number;
  remainingSeconds: number;
  isLimitReached: boolean;
  progressPct: number;
  warnedTwoMin: boolean;
}

export function getLocalDateKey(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDailyLimitMinutesForAge(age?: number): number {
  if (typeof age !== 'number' || Number.isNaN(age)) {
    return 15; // Default 5-year-old category
  }
  const rounded = Math.round(age);
  if (rounded <= 3) return 10;
  if (rounded >= 12) return 40;
  return LIMIT_BY_AGE_MAP[rounded] ?? 15;
}

function getStorageKey(profileId?: string): string {
  const safeId = (profileId || 'default').replace(/[^a-zA-Z0-9_-]/g, '_');
  return `${STORAGE_KEY_PREFIX}${safeId}`;
}

export function readStoredDailyTime(profileId?: string): StoredDailyTimeRecord {
  const today = getLocalDateKey();
  if (typeof window === 'undefined') {
    return { date: today, usedSeconds: 0, bonusMinutes: 0, warnedTwoMin: false };
  }
  try {
    const raw = localStorage.getItem(getStorageKey(profileId));
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredDailyTimeRecord>;
      if (parsed.date === today) {
        return {
          date: today,
          usedSeconds: Math.max(0, Math.floor(Number(parsed.usedSeconds) || 0)),
          bonusMinutes: Math.max(0, Math.floor(Number(parsed.bonusMinutes) || 0)),
          warnedTwoMin: Boolean(parsed.warnedTwoMin),
        };
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return { date: today, usedSeconds: 0, bonusMinutes: 0, warnedTwoMin: false };
}

export function writeStoredDailyTime(
  profileId: string | undefined,
  record: StoredDailyTimeRecord
): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(getStorageKey(profileId), JSON.stringify(record));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeDailyTimeStatus(
  profileId?: string,
  age?: number,
  recordOverride?: StoredDailyTimeRecord
): DailyTimeStatus {
  const record = recordOverride || readStoredDailyTime(profileId);
  const safeAge = typeof age === 'number' && !Number.isNaN(age) ? Math.round(age) : 5;
  const limitMinutes = getDailyLimitMinutesForAge(safeAge);
  const totalAllowedSeconds = (limitMinutes + record.bonusMinutes) * 60;
  const remainingSeconds = Math.max(0, totalAllowedSeconds - record.usedSeconds);
  const isLimitReached = remainingSeconds <= 0;
  const progressPct =
    totalAllowedSeconds > 0
      ? Math.min(100, Math.round((record.usedSeconds / totalAllowedSeconds) * 100))
      : 100;

  return {
    date: record.date,
    age: safeAge,
    limitMinutes,
    bonusMinutes: record.bonusMinutes,
    usedSeconds: record.usedSeconds,
    totalAllowedSeconds,
    remainingSeconds,
    isLimitReached,
    progressPct,
    warnedTwoMin: Boolean(record.warnedTwoMin),
  };
}

export function grantBonusMinutes(
  profileId: string | undefined,
  extraMinutes: number
): StoredDailyTimeRecord {
  const current = readStoredDailyTime(profileId);
  const updated: StoredDailyTimeRecord = {
    ...current,
    bonusMinutes: current.bonusMinutes + Math.max(1, Math.round(extraMinutes)),
    warnedTwoMin: false,
  };
  writeStoredDailyTime(profileId, updated);
  return updated;
}

export function formatDurationMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
