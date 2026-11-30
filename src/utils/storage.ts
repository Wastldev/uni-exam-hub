import { UserProgressState, TopicStatus, FlashcardRating } from '../content/types';
import { subjects } from '../content';

const STORAGE_KEY = 'uni_exam_hub_progress_v1';
const THEME_KEY = 'uni_exam_hub_theme_v1';
const THEME_SETTINGS_KEY = 'uni_exam_hub_theme_settings_v1';
const CUSTOM_LOGO_KEY = 'uni_exam_hub_custom_logo_v1';

export type ThemeMode = 'dark' | 'light' | 'system';
export type ThemeAccent = 'indigo' | 'emerald' | 'sky' | 'rose' | 'amber' | 'violet';
export type ThemeSurface = 'zinc' | 'slate' | 'stone' | 'midnight' | 'oled';

export interface ThemeSettings {
  mode: ThemeMode;
  accent: ThemeAccent;
  surface: ThemeSurface;
}

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  settings: ThemeSettings;
  previewBg: string;
  previewCard: string;
  previewAccent: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'default-dark',
    name: 'THI Indigo Dark',
    description: 'Klassischer dunkler Modus mit Indigo-Akzent',
    settings: { mode: 'dark', accent: 'indigo', surface: 'zinc' },
    previewBg: '#09090b',
    previewCard: '#18181b',
    previewAccent: '#6366f1',
  },
  {
    id: 'default-light',
    name: 'Clarion Light',
    description: 'Heller, kontrastreicher Lernmodus für tagsüber',
    settings: { mode: 'light', accent: 'indigo', surface: 'zinc' },
    previewBg: '#fafafa',
    previewCard: '#ffffff',
    previewAccent: '#4f46e5',
  },
  {
    id: 'ocean-slate',
    name: 'Nordic Ocean',
    description: 'Kühles Schiefergrau mit klarem Sky-Blau',
    settings: { mode: 'dark', accent: 'sky', surface: 'slate' },
    previewBg: '#020617',
    previewCard: '#0f172a',
    previewAccent: '#0ea5e9',
  },
  {
    id: 'forest-emerald',
    name: 'Emerald Focus',
    description: 'Augenschonendes Smaragdgrün für lange Sessions',
    settings: { mode: 'dark', accent: 'emerald', surface: 'zinc' },
    previewBg: '#09090b',
    previewCard: '#18181b',
    previewAccent: '#10b981',
  },
  {
    id: 'warm-paper',
    name: 'Warm Paper (Sepia)',
    description: 'Warmer Papier-Hintergrund wie im echten Skript',
    settings: { mode: 'light', accent: 'amber', surface: 'stone' },
    previewBg: '#faf8f5',
    previewCard: '#f5f2eb',
    previewAccent: '#d97706',
  },
  {
    id: 'midnight-violet',
    name: 'Midnight Cyber',
    description: 'Tiefes Mitternachtsblau mit Violett-Highlights',
    settings: { mode: 'dark', accent: 'violet', surface: 'midnight' },
    previewBg: '#070914',
    previewCard: '#0f1324',
    previewAccent: '#8b5cf6',
  },
  {
    id: 'oled-crimson',
    name: 'OLED Pitch Black',
    description: '100% echtes Schwarz mit markantem Rose-Akzent',
    settings: { mode: 'dark', accent: 'rose', surface: 'oled' },
    previewBg: '#000000',
    previewCard: '#0c0c0c',
    previewAccent: '#f43f5e',
  },
];

export function getDefaultProgressState(): UserProgressState {
  const examDates: Record<string, string> = {};
  const bufferDays: Record<string, number> = {};

  for (const subj of subjects) {
    examDates[subj.id] = subj.defaultExamDate;
    bufferDays[subj.id] = 3;
  }

  const todayStr = new Date().toISOString().slice(0, 10);

  return {
    examDates,
    bufferDays,
    topicStatus: {},
    flashcardRatings: {},
    quizScores: {},
    mathProblemRatings: {},
    topicNotes: {},
    lastActiveSubjectId: 'informatik',
    lastActiveTopicId: subjects[0]?.topics[0]?.id,
    xp: 0,
    streak: 1,
    lastActiveDate: todayStr,
    dailyGoalXp: 100,
    dailyXpToday: 0,
    dailyXpDate: todayStr,
    unlockedBadges: [],
    soundEnabled: true,
    completedSectionIds: [],
    solvedQuickCheckIds: [],
  };
}

export function loadProgressState(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgressState();
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const defaults = getDefaultProgressState();
    const todayStr = new Date().toISOString().slice(0, 10);

    return {
      examDates: { ...defaults.examDates, ...(parsed.examDates || {}) },
      bufferDays: { ...defaults.bufferDays, ...(parsed.bufferDays || {}) },
      topicStatus: parsed.topicStatus || {},
      flashcardRatings: parsed.flashcardRatings || {},
      quizScores: parsed.quizScores || {},
      mathProblemRatings: parsed.mathProblemRatings || {},
      topicNotes: parsed.topicNotes || {},
      lastActiveSubjectId: parsed.lastActiveSubjectId || defaults.lastActiveSubjectId,
      lastActiveTopicId: parsed.lastActiveTopicId || defaults.lastActiveTopicId,
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      streak: typeof parsed.streak === 'number' ? parsed.streak : 1,
      lastActiveDate: parsed.lastActiveDate || todayStr,
      dailyGoalXp: typeof parsed.dailyGoalXp === 'number' ? parsed.dailyGoalXp : 100,
      dailyXpToday: parsed.dailyXpDate === todayStr ? (parsed.dailyXpToday || 0) : 0,
      dailyXpDate: todayStr,
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      completedSectionIds: Array.isArray(parsed.completedSectionIds) ? parsed.completedSectionIds : [],
      solvedQuickCheckIds: Array.isArray(parsed.solvedQuickCheckIds) ? parsed.solvedQuickCheckIds : [],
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
    mathProblemRatings: stateObj.mathProblemRatings || {},
    topicNotes: stateObj.topicNotes || {},
    lastActiveSubjectId: stateObj.lastActiveSubjectId || defaults.lastActiveSubjectId,
    lastActiveTopicId: stateObj.lastActiveTopicId || defaults.lastActiveTopicId,
  };
}

export function loadThemeSettings(): ThemeSettings {
  try {
    const raw = localStorage.getItem(THEME_SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ThemeSettings>;
      const validModes: ThemeMode[] = ['dark', 'light', 'system'];
      const validAccents: ThemeAccent[] = ['indigo', 'emerald', 'sky', 'rose', 'amber', 'violet'];
      const validSurfaces: ThemeSurface[] = ['zinc', 'slate', 'stone', 'midnight', 'oled'];

      return {
        mode: validModes.includes(parsed.mode as ThemeMode) ? (parsed.mode as ThemeMode) : 'dark',
        accent: validAccents.includes(parsed.accent as ThemeAccent) ? (parsed.accent as ThemeAccent) : 'indigo',
        surface: validSurfaces.includes(parsed.surface as ThemeSurface) ? (parsed.surface as ThemeSurface) : 'zinc',
      };
    }

    // Legacy fallback
    const legacy = localStorage.getItem(THEME_KEY);
    if (legacy === 'dark' || legacy === 'light') {
      return { mode: legacy, accent: 'indigo', surface: 'zinc' };
    }
  } catch {
    // ignore
  }
  return { mode: 'dark', accent: 'indigo', surface: 'zinc' };
}

export function saveThemeSettings(settings: ThemeSettings): void {
  try {
    localStorage.setItem(THEME_SETTINGS_KEY, JSON.stringify(settings));
    if (settings.mode === 'dark' || settings.mode === 'light') {
      localStorage.setItem(THEME_KEY, settings.mode);
    }
  } catch {
    // ignore
  }
}

export function loadThemePreference(): 'dark' | 'light' {
  const s = loadThemeSettings();
  if (s.mode === 'system') {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark';
  }
  return s.mode;
}

export function saveThemePreference(theme: 'dark' | 'light'): void {
  const current = loadThemeSettings();
  saveThemeSettings({ ...current, mode: theme });
}

export function loadCustomLogo(): string | null {
  try {
    return localStorage.getItem(CUSTOM_LOGO_KEY);
  } catch {
    return null;
  }
}

export function saveCustomLogo(dataUrl: string | null): void {
  try {
    if (dataUrl) {
      localStorage.setItem(CUSTOM_LOGO_KEY, dataUrl);
    } else {
      localStorage.removeItem(CUSTOM_LOGO_KEY);
    }
  } catch (err) {
    console.error('Fehler beim Speichern des Logos:', err);
  }
}

export function processLogoImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Datei konnte nicht gelesen werden'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Ungültige Bilddatei'));
      img.onload = () => {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        // Center-crop square (cover)
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/png', 0.92));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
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
