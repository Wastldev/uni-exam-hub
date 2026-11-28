import { UserProgressState, TopicStatus, FlashcardRating } from '../content/types';
import { subjects } from '../content';

const STORAGE_KEY = 'uni_exam_hub_progress_v1';
const THEME_KEY = 'uni_exam_hub_theme_v1';

export function getDefaultProgressState(): UserProgressState {
  const examDates: Record<string, string> = {};
  const bufferDays: Record<string, number> = {};

  for (const subj of subjects) {
    examDates[subj.id] = subj.defaultExamDate;
    bufferDays[subj.id] = 3;
  }

  return {
    examDates,
    bufferDays,
    topicStatus: {},
    flashcardRatings: {},
    quizScores: {},
    topicNotes: {},
    lastActiveSubjectId: 'informatik',
    lastActiveTopicId: subjects[0]?.topics[0]?.id,
  };
}

export function loadProgressState(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgressState();
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const defaults = getDefaultProgressState();

    return {
      examDates: { ...defaults.examDates, ...(parsed.examDates || {}) },
      bufferDays: { ...defaults.bufferDays, ...(parsed.bufferDays || {}) },
      topicStatus: parsed.topicStatus || {},
      flashcardRatings: parsed.flashcardRatings || {},
      quizScores: parsed.quizScores || {},
      topicNotes: parsed.topicNotes || {},
      lastActiveSubjectId: parsed.lastActiveSubjectId || defaults.lastActiveSubjectId,
      lastActiveTopicId: parsed.lastActiveTopicId || defaults.lastActiveTopicId,
    };
  } catch {
    return getDefaultProgressState();
  }
}

export function saveProgressState(state: UserProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Fehler beim Speichern im localStorage:', err);
  }
}

export function exportProgressAsJson(state: UserProgressState): void {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    data: state,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `uni-exam-hub-backup-${dateStr}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseImportedProgressJson(jsonString: string): UserProgressState {
  const parsed = JSON.parse(jsonString);
  const stateObj = parsed.data ? parsed.data : parsed;
  const defaults = getDefaultProgressState();

  return {
    examDates: { ...defaults.examDates, ...(stateObj.examDates || {}) },
    bufferDays: { ...defaults.bufferDays, ...(stateObj.bufferDays || {}) },
    topicStatus: stateObj.topicStatus || {},
    flashcardRatings: stateObj.flashcardRatings || {},
    quizScores: stateObj.quizScores || {},
    topicNotes: stateObj.topicNotes || {},
    lastActiveSubjectId: stateObj.lastActiveSubjectId || defaults.lastActiveSubjectId,
    lastActiveTopicId: stateObj.lastActiveTopicId || defaults.lastActiveTopicId,
  };
}

export function loadThemePreference(): 'dark' | 'light' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return 'dark';
}

export function saveThemePreference(theme: 'dark' | 'light'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export const STATUS_CONFIG: Record<
  TopicStatus,
  {
    label: string;
    shortLabel: string;
    dotClass: string;
    badgeClass: string;
    borderClass: string;
  }
> = {
  open: {
    label: 'Offen',
    shortLabel: 'Offen',
    dotClass: 'bg-zinc-400 dark:bg-zinc-500',
    badgeClass:
      'bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800/80 dark:text-zinc-300 dark:border-zinc-700',
    borderClass: 'border-zinc-200 dark:border-zinc-800',
  },
  in_progress: {
    label: 'In Arbeit',
    shortLabel: 'In Arbeit',
    dotClass: 'bg-amber-500',
    badgeClass:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
    borderClass: 'border-amber-300 dark:border-amber-800/70',
  },
  learned: {
    label: 'Gelernt',
    shortLabel: 'Gelernt',
    dotClass: 'bg-emerald-500',
    badgeClass:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
    borderClass: 'border-emerald-300 dark:border-emerald-800/70',
  },
  review: {
    label: 'Muss wiederholt werden',
    shortLabel: 'Wiederholen',
    dotClass: 'bg-rose-500',
    badgeClass:
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70',
    borderClass: 'border-rose-300 dark:border-rose-800/70',
  },
};

export type FlashcardRatingOrUnrated = FlashcardRating | 'unrated';

export const FLASHCARD_RATING_CONFIG: Record<
  FlashcardRatingOrUnrated,
  { label: string; badgeClass: string; btnClass: string }
> = {
  unrated: {
    label: 'Neu',
    badgeClass: 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400',
    btnClass: '',
  },
  easy: {
    label: 'Leicht',
    badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    btnClass:
      'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/60 dark:text-emerald-300 dark:border-emerald-800',
  },
  medium: {
    label: 'Mittel',
    badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
    btnClass:
      'bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:hover:bg-amber-900/60 dark:text-amber-300 dark:border-amber-800',
  },
  hard: {
    label: 'Schwer',
    badgeClass: 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300',
    btnClass:
      'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:hover:bg-rose-900/60 dark:text-rose-300 dark:border-rose-800',
  },
};
