import { SectionType, UserProfile } from '../types';
import { getDailyTasksProgress, getDailyTasksState } from './dailyTasks';
import { getActiveProfile } from './profileStorage';

export type LearningTopicId =
  | 'shapes'
  | 'numbers'
  | 'math'
  | 'letters_writing'
  | 'reading_syllables'
  | 'sorting_logic'
  | 'memory_attention'
  | 'tales_language'
  | 'words_nature';

export interface TopicDefinition {
  id: LearningTopicId;
  title: string;
  emoji: string;
  section: SectionType;
  description: string;
}

export const LEARNING_TOPICS: TopicDefinition[] = [
  {
    id: 'numbers',
    title: 'Sonlar va Sanash',
    emoji: '🔢',
    section: 'games',
    description: "Sonlarni tanish, sanash va taqqoslash",
  },
  {
    id: 'math',
    title: "Qo'shish va Ayirish",
    emoji: '➕',
    section: 'writing',
    description: 'Rasmli matematika misollarini yechish',
  },
  {
    id: 'letters_writing',
    title: 'Harf va Son Yozish',
    emoji: '✍️',
    section: 'writing',
    description: 'Doskada harf va raqamlarni chizish',
  },
  {
    id: 'reading_syllables',
    title: "Bo'g'in va Katta So'zlar",
    emoji: '📖',
    section: 'writing',
    description: "Bo'g'inlab o'qish va so'z tuzish",
  },
  {
    id: 'shapes',
    title: 'Shakllar va Naqshlar',
    emoji: '🔺',
    section: 'lessons',
    description: 'Geometrik shakllar va mozaika',
  },
  {
    id: 'sorting_logic',
    title: 'Saralash va Mantiq',
    emoji: '🧺',
    section: 'games',
    description: "Narsalarni ajratish, ortiqchasini va qatorni topish",
  },
  {
    id: 'memory_attention',
    title: 'Xotira va Diqqat',
    emoji: '🧠',
    section: 'games',
    description: 'Juftini topish va xotira chiroqlari',
  },
  {
    id: 'words_nature',
    title: "Tabiat, Qushlar va So'zlar",
    emoji: '🦅',
    section: 'lessons',
    description: 'Qushlar, tabiat hodisalari va yangi tushunchalar',
  },
  {
    id: 'tales_language',
    title: 'Ertaklar va Nutq',
    emoji: '📚',
    section: 'tales',
    description: "Ertaklarni o'qish, tinglash va tushunish",
  },
];

interface StoredTopicStat {
  attempts: number;
  correct: number;
  mistakes: number;
  lastUpdated: string;
  recentMistakes: string[];
  recentSuccesses: string[];
}

type StoredAnalyticsMap = Partial<Record<LearningTopicId, StoredTopicStat>>;

export type TopicMasteryStatus = 'mastered' | 'developing' | 'needs_practice' | 'not_started';

export interface ComputedTopicStat {
  topicId: LearningTopicId;
  title: string;
  emoji: string;
  section: SectionType;
  attempts: number;
  correct: number;
  mistakes: number;
  accuracyPct: number;
  status: TopicMasteryStatus;
  recentMistakes: string[];
}

export interface AnalyticsSnapshot {
  childName: string;
  childAge: number;
  specialTrait?: string;
  totalStars: number;
  totalGifts: number;
  studiedCardsCount: number;
  completedTalesCount: number;
  sortingLevel: number;
  patternCompletedDays: number;
  memoryMatrixHighest: number;
  bigWordsCompletedCount: number;
  dailyCompletedCount: number;
  dailyTotalCount: number;
  topics: ComputedTopicStat[];
}

const STATS_KEY_PREFIX = 'nafis_learning_stats_v1_';

function getCurrentStorageKey(explicitProfileId?: string): string {
  const id = explicitProfileId || getActiveProfile()?.id || 'default';
  return `${STATS_KEY_PREFIX}${id}`;
}

function loadRawStats(profileId?: string): StoredAnalyticsMap {
  try {
    const raw = localStorage.getItem(getCurrentStorageKey(profileId));
    if (raw) {
      return JSON.parse(raw) as StoredAnalyticsMap;
    }
  } catch {
    // Ignore storage issues
  }
  return {};
}

function saveRawStats(data: StoredAnalyticsMap, profileId?: string): void {
  try {
    localStorage.setItem(getCurrentStorageKey(profileId), JSON.stringify(data));
  } catch {
    // Ignore storage issues
  }
}

/**
 * Records a learning attempt (correct or mistake) for a specific topic.
 */
export function recordTopicAttempt(
  topicId: LearningTopicId,
  isSuccess: boolean,
  detailLabel?: string
): void {
  if (typeof window === 'undefined') return;

  const stats = loadRawStats();
  const prev: StoredTopicStat = stats[topicId] || {
    attempts: 0,
    correct: 0,
    mistakes: 0,
    lastUpdated: new Date().toISOString(),
    recentMistakes: [],
    recentSuccesses: [],
  };

  prev.attempts += 1;
  if (isSuccess) {
    prev.correct += 1;
    if (detailLabel) {
      prev.recentSuccesses = [...prev.recentSuccesses.filter((x) => x !== detailLabel), detailLabel].slice(-5);
    }
  } else {
    prev.mistakes += 1;
    if (detailLabel) {
      prev.recentMistakes = [...prev.recentMistakes.filter((x) => x !== detailLabel), detailLabel].slice(-6);
    }
  }
  prev.lastUpdated = new Date().toISOString();

  stats[topicId] = prev;
  saveRawStats(stats);
}

function safeParseJsonArrayLength(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function buildAnalyticsSnapshot(
  userProfile: UserProfile | null,
  totalStars: number,
  totalGifts: number
): AnalyticsSnapshot {
  const profileId = userProfile?.id || 'default';
  const rawStats = loadRawStats(profileId);

  // Pull persisted progress across all existing app modules
  const studiedCardIds = safeParseJsonArrayLength('nafas_studied_cards_v2');
  const completedTaleIds = safeParseJsonArrayLength('nafas_read_tales_v1');
  const bigWordsIds = safeParseJsonArrayLength('nafas_big_words_completed_v2');
  const patternCompletedDays = safeParseJsonArrayLength('kids_pattern_completed_days').length;

  let memoryMatrixHighest = 1;
  try {
    const mm = Number(localStorage.getItem('memory_matrix_highest') || '1');
    if (!Number.isNaN(mm) && mm >= 1) memoryMatrixHighest = mm;
  } catch {
    // ignore
  }

  let sortingLevel = 1;
  try {
    const sRaw = localStorage.getItem(`nafas_sorting_game_v1_${profileId}`);
    if (sRaw) {
      const parsed = JSON.parse(sRaw);
      if (typeof parsed.levelIdx === 'number') {
        sortingLevel = parsed.levelIdx + 1;
      }
    }
  } catch {
    // ignore
  }

  const dailyProgress = getDailyTasksProgress(getDailyTasksState());

  // Infer baseline completed items from persisted sets if direct event counters are 0
  const studiedNumbers = studiedCardIds.filter((id) => id.startsWith('n-') || id.startsWith('num-')).length;
  const studiedShapes = studiedCardIds.filter((id) => id.startsWith('s-') || id.startsWith('shape-')).length;
  const studiedWordsNature = studiedCardIds.filter(
    (id) => id.startsWith('bird-') || id.startsWith('w-') || id.startsWith('a-') || id.startsWith('sea-') || id.startsWith('f-')
  ).length;

  const baselineSuccesses: Partial<Record<LearningTopicId, number>> = {
    numbers: studiedNumbers,
    shapes: studiedShapes + patternCompletedDays,
    words_nature: studiedWordsNature,
    tales_language: completedTaleIds.length,
    reading_syllables: bigWordsIds.length,
    sorting_logic: Math.max(0, sortingLevel - 1),
    memory_attention: Math.max(0, memoryMatrixHighest - 1),
  };

  const topics: ComputedTopicStat[] = LEARNING_TOPICS.map((def) => {
    const recorded = rawStats[def.id];
    const baseBonus = baselineSuccesses[def.id] || 0;

    const attempts = (recorded?.attempts || 0) + (recorded ? 0 : baseBonus);
    const correct = (recorded?.correct || 0) + (recorded ? 0 : baseBonus);
    const mistakes = recorded?.mistakes || 0;
    const accuracyPct = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;

    let status: TopicMasteryStatus = 'not_started';
    if (attempts === 0) {
      status = 'not_started';
    } else if (attempts >= 2 && accuracyPct < 65) {
      status = 'needs_practice';
    } else if (mistakes >= 3 && accuracyPct < 75) {
      status = 'needs_practice';
    } else if (attempts >= 2 && accuracyPct >= 75) {
      status = 'mastered';
    } else {
      status = 'developing';
    }

    return {
      topicId: def.id,
      title: def.title,
      emoji: def.emoji,
      section: def.section,
      attempts,
      correct,
      mistakes,
      accuracyPct,
      status,
      recentMistakes: recorded?.recentMistakes || [],
    };
  });

  return {
    childName: userProfile?.firstName || 'Bolajon',
    childAge: userProfile?.age || 5,
    specialTrait: userProfile?.specialTrait || userProfile?.bio || '',
    totalStars,
    totalGifts,
    studiedCardsCount: studiedCardIds.length,
    completedTalesCount: completedTaleIds.length,
    sortingLevel,
    patternCompletedDays,
    memoryMatrixHighest,
    bigWordsCompletedCount: bigWordsIds.length,
    dailyCompletedCount: dailyProgress.completedCount,
    dailyTotalCount: dailyProgress.totalCount,
    topics,
  };
}
