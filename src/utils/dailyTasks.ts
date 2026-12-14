export type DailyTaskId = 'lessons' | 'writing' | 'syllables' | 'math' | 'tales' | 'games';

export interface DailyTaskItem {
  id: DailyTaskId;
  title: string;
  emoji: string;
  target: number;
  current: number;
  unit: string;
  description: string;
  section: 'lessons' | 'writing' | 'tales' | 'games';
}

export interface DailyTasksState {
  date: string; // YYYY-MM-DD
  tasks: Record<DailyTaskId, number>;
  unlockedDiploma: boolean;
}

const STORAGE_PREFIX = 'nafis_daily_tasks_';

export const getTodayDateKey = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const TASK_CONFIG: Record<
  DailyTaskId,
  { title: string; emoji: string; target: number; unit: string; description: string; section: 'lessons' | 'writing' | 'tales' | 'games' }
> = {
  lessons: {
    title: 'Rasmli darslar',
    emoji: '🎨',
    target: 3,
    unit: 'ta dars',
    description: 'Rasmli darslarni köriş va ovozini tinglaş',
    section: 'lessons',
  },
  writing: {
    title: 'Harf yoki son yoziş',
    emoji: '✍️',
    target: 2,
    unit: 'ta belgi',
    description: 'Doskada harf yoki sonni töğri çiziş',
    section: 'writing',
  },
  syllables: {
    title: "Böğinlab öqiş",
    emoji: '📖',
    target: 1,
    unit: 'ta söz',
    description: "Böğinlardan sözni töğri teriş",
    section: 'writing',
  },
  math: {
    title: "Qöşiş va ayiriş",
    emoji: '➕➖',
    target: 2,
    unit: 'ta masala',
    description: 'Rasmli matematika masalalarini yeçiş',
    section: 'writing',
  },
  tales: {
    title: "Özbek ertaklari",
    emoji: '📚',
    target: 1,
    unit: 'ta ertak',
    description: "Qiziqarli ertakni öqiş va tinglaş",
    section: 'tales',
  },
  games: {
    title: "Aqlli öyinlar",
    emoji: '🎮',
    target: 1,
    unit: 'ta öyin',
    description: 'Qiziqarli aqlli öyinni yakunlaş',
    section: 'games',
  },
};

export const getDailyTasksState = (): DailyTasksState => {
  const today = getTodayDateKey();
  const key = `${STORAGE_PREFIX}${today}`;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed: DailyTasksState = JSON.parse(raw);
      if (parsed && parsed.date === today && parsed.tasks) {
        return parsed;
      }
    }
  } catch {
    // fallback
  }

  const initial: DailyTasksState = {
    date: today,
    tasks: {
      lessons: 0,
      writing: 0,
      syllables: 0,
      math: 0,
      tales: 0,
      games: 0,
    },
    unlockedDiploma: false,
  };
  try {
    localStorage.setItem(key, JSON.stringify(initial));
  } catch {
    // ignore
  }
  return initial;
};

export const saveDailyTasksState = (state: DailyTasksState) => {
  const key = `${STORAGE_PREFIX}${state.date}`;
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    // ignore
  }
};

export const incrementDailyTask = (
  taskId: DailyTaskId,
  amount: number = 1
): { state: DailyTasksState; justUnlocked: boolean } => {
  const state = getDailyTasksState();
  const prevCompleted = checkAllTasksCompleted(state);

  const currentVal = state.tasks[taskId] || 0;
  state.tasks[taskId] = currentVal + amount;

  const nowCompleted = checkAllTasksCompleted(state);
  let justUnlocked = false;

  if (nowCompleted && !prevCompleted && !state.unlockedDiploma) {
    state.unlockedDiploma = true;
    justUnlocked = true;
  }

  saveDailyTasksState(state);
  return { state, justUnlocked };
};

export const checkAllTasksCompleted = (state: DailyTasksState): boolean => {
  const taskIds = Object.keys(TASK_CONFIG) as DailyTaskId[];
  return taskIds.every((id) => (state.tasks[id] || 0) >= TASK_CONFIG[id].target);
};

export const getDailyTasksProgress = (state: DailyTasksState): {
  items: DailyTaskItem[];
  completedCount: number;
  totalCount: number;
  percent: number;
  isAllCompleted: boolean;
} => {
  const taskIds = Object.keys(TASK_CONFIG) as DailyTaskId[];
  let completedCount = 0;

  const items: DailyTaskItem[] = taskIds.map((id) => {
    const cfg = TASK_CONFIG[id];
    const current = state.tasks[id] || 0;
    const isDone = current >= cfg.target;
    if (isDone) completedCount++;

    return {
      id,
      title: cfg.title,
      emoji: cfg.emoji,
      target: cfg.target,
      current,
      unit: cfg.unit,
      description: cfg.description,
      section: cfg.section,
    };
  });

  const totalCount = taskIds.length;
  const percent = Math.round((completedCount / totalCount) * 100);
  const isAllCompleted = completedCount === totalCount;

  return {
    items,
    completedCount,
    totalCount,
    percent,
    isAllCompleted,
  };
};
