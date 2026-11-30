import { UserProfile, ProfileData, ExportProfilePayload } from '../types/profile';
import { UserProgressState } from '../content/types';
import {
  ThemeSettings,
  getDefaultProgressState,
  loadThemeSettings,
  processLogoImageFile,
} from './storage';
import { subjects } from '../content';

export const PROFILES_META_KEY = 'studyApp_profiles_meta_v1';
export const ACTIVE_PROFILE_KEY = 'studyApp_active_profile_id_v1';
export const LEGACY_STORAGE_KEY = 'uni_exam_hub_progress_v1';
export const LEGACY_THEME_KEY = 'uni_exam_hub_theme_settings_v1';
export const LEGACY_CUSTOM_LOGO_KEY = 'uni_exam_hub_custom_logo_v1';

export const PROFILE_1_ID = 'profile_1';
export const PROFILE_2_ID = 'profile_2';

export const DEFAULT_PROFILES: UserProfile[] = [
  {
    id: PROFILE_1_ID,
    name: 'Profil 1',
    nickname: 'Student A',
    avatarUrl: null,
    accentColor: '#6366f1', // Indigo
    themeSettings: { mode: 'dark', accent: 'indigo', surface: 'zinc' },
    pomodoroPreset: '25/5',
    createdAt: new Date().toISOString(),
  },
  {
    id: PROFILE_2_ID,
    name: 'Profil 2',
    nickname: 'Student B',
    avatarUrl: null,
    accentColor: '#10b981', // Emerald
    themeSettings: { mode: 'dark', accent: 'emerald', surface: 'zinc' },
    pomodoroPreset: '25/5',
    createdAt: new Date().toISOString(),
  },
];

export function getProfileStorageKey(profileId: string): string {
  return `studyApp_${profileId}_data`;
}

/**
 * Migration check: If legacy data exists and Profile 1 has not been initialized with it,
 * copy existing progress, theme and logo into Profile 1.
 */
export function migrateLegacyDataIfNeeded(): void {
  try {
    const metaRaw = localStorage.getItem(PROFILES_META_KEY);
    if (metaRaw) {
      // Already initialized multi-profile system
      return;
    }

    const legacyProgressRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    const legacyThemeRaw = localStorage.getItem(LEGACY_THEME_KEY);
    const legacyLogo = localStorage.getItem(LEGACY_CUSTOM_LOGO_KEY);

    let profile1Progress = getDefaultProgressState();
    if (legacyProgressRaw) {
      try {
        const parsed = JSON.parse(legacyProgressRaw);
        profile1Progress = {
          ...profile1Progress,
          ...(parsed.data || parsed),
        };
      } catch (err) {
        console.warn('Error reading legacy progress:', err);
      }
    }

    let profile1Theme: ThemeSettings = { mode: 'dark', accent: 'indigo', surface: 'zinc' };
    if (legacyThemeRaw) {
      try {
        profile1Theme = JSON.parse(legacyThemeRaw);
      } catch (err) {
        console.warn('Error reading legacy theme:', err);
      }
    }

    const p1: UserProfile = {
      ...DEFAULT_PROFILES[0],
      avatarUrl: legacyLogo || null,
      themeSettings: profile1Theme,
    };
    const p2: UserProfile = { ...DEFAULT_PROFILES[1] };

    // Save meta
    localStorage.setItem(PROFILES_META_KEY, JSON.stringify([p1, p2]));

    // Save profile 1 data
    const p1Data: ProfileData = {
      profile: p1,
      progress: profile1Progress,
      themeSettings: profile1Theme,
      pomodoroPreset: '25/5',
    };
    localStorage.setItem(getProfileStorageKey(PROFILE_1_ID), JSON.stringify(p1Data));

    // Save profile 2 data
    const p2Data: ProfileData = {
      profile: p2,
      progress: getDefaultProgressState(),
      themeSettings: p2.themeSettings || { mode: 'dark', accent: 'emerald', surface: 'zinc' },
      pomodoroPreset: '25/5',
    };
    localStorage.setItem(getProfileStorageKey(PROFILE_2_ID), JSON.stringify(p2Data));
  } catch (err) {
    console.error('Migration failed:', err);
  }
}

export function loadProfilesList(): UserProfile[] {
  try {
    migrateLegacyDataIfNeeded();
    const raw = localStorage.getItem(PROFILES_META_KEY);
    if (!raw) return DEFAULT_PROFILES;
    const list = JSON.parse(raw) as UserProfile[];
    if (Array.isArray(list) && list.length >= 2) {
      return list;
    }
  } catch {
    // fallback
  }
  return DEFAULT_PROFILES;
}

export function saveProfilesList(profiles: UserProfile[]): void {
  try {
    localStorage.setItem(PROFILES_META_KEY, JSON.stringify(profiles));
  } catch (err) {
    console.error('Failed to save profiles list:', err);
  }
}

export function loadActiveProfileId(): string | null {
  try {
    return localStorage.getItem(ACTIVE_PROFILE_KEY);
  } catch {
    return null;
  }
}

export function saveActiveProfileId(id: string | null): void {
  try {
    if (id) {
      localStorage.setItem(ACTIVE_PROFILE_KEY, id);
    } else {
      localStorage.removeItem(ACTIVE_PROFILE_KEY);
    }
  } catch {
    // ignore
  }
}

export function loadProfileData(profileId: string): ProfileData {
  try {
    migrateLegacyDataIfNeeded();
    const key = getProfileStorageKey(profileId);
    const raw = localStorage.getItem(key);
    const profiles = loadProfilesList();
    const currentMeta = profiles.find((p) => p.id === profileId) || (
      profileId === PROFILE_2_ID ? DEFAULT_PROFILES[1] : DEFAULT_PROFILES[0]
    );

    if (raw) {
      const parsed = JSON.parse(raw);
      const defaults = getDefaultProgressState();
      const progress: UserProgressState = {
        examDates: { ...defaults.examDates, ...(parsed.progress?.examDates || {}) },
        bufferDays: { ...defaults.bufferDays, ...(parsed.bufferDays || {}) },
        topicStatus: parsed.progress?.topicStatus || {},
        flashcardRatings: parsed.progress?.flashcardRatings || {},
        quizScores: parsed.progress?.quizScores || {},
        mathProblemRatings: parsed.progress?.mathProblemRatings || {},
        topicNotes: parsed.progress?.topicNotes || {},
        lastActiveSubjectId: parsed.progress?.lastActiveSubjectId || defaults.lastActiveSubjectId,
        lastActiveTopicId: parsed.progress?.lastActiveTopicId || defaults.lastActiveTopicId,
      };

      const themeSettings: ThemeSettings = parsed.themeSettings || currentMeta.themeSettings || loadThemeSettings();

      return {
        profile: { ...currentMeta, ...(parsed.profile || {}) },
        progress,
        themeSettings,
        pomodoroPreset: parsed.pomodoroPreset || currentMeta.pomodoroPreset || '25/5',
      };
    }
  } catch (err) {
    console.error('Failed to load profile data:', err);
  }

  // Fallback brand new profile data
  const profiles = loadProfilesList();
  const currentMeta = profiles.find((p) => p.id === profileId) || (
    profileId === PROFILE_2_ID ? DEFAULT_PROFILES[1] : DEFAULT_PROFILES[0]
  );
  return {
    profile: currentMeta,
    progress: getDefaultProgressState(),
    themeSettings: currentMeta.themeSettings || { mode: 'dark', accent: 'indigo', surface: 'zinc' },
    pomodoroPreset: '25/5',
  };
}

export function saveProfileData(profileId: string, data: ProfileData): void {
  try {
    const key = getProfileStorageKey(profileId);
    localStorage.setItem(key, JSON.stringify(data));

    // Also update meta list if profile metadata changed
    const profiles = loadProfilesList();
    const idx = profiles.findIndex((p) => p.id === profileId);
    if (idx !== -1) {
      profiles[idx] = { ...profiles[idx], ...data.profile };
      saveProfilesList(profiles);
    }
  } catch (err) {
    console.error('Failed to save profile data:', err);
  }
}

/**
 * Calculates overall study progress in % for a given profile
 */
export function calculateProfileProgressPercent(progress: UserProgressState): number {
  let totalTopics = 0;
  let learnedCount = 0;
  for (const subj of subjects) {
    for (const t of subj.topics) {
      totalTopics++;
      const status = progress.topicStatus[t.id];
      if (status === 'learned') learnedCount += 1;
      else if (status === 'in_progress') learnedCount += 0.5;
    }
  }
  if (totalTopics === 0) return 0;
  return Math.round((learnedCount / totalTopics) * 100);
}

/**
 * Export only current profile as JSON file
 */
export function exportSingleProfileBackup(data: ProfileData): void {
  const payload: ExportProfilePayload = {
    version: 2,
    type: 'single_profile_backup',
    exportedAt: new Date().toISOString(),
    profile: data.profile,
    progress: data.progress,
    themeSettings: data.themeSettings,
    pomodoroPreset: data.pomodoroPreset,
  };

  const safeName = (data.profile.name || data.profile.id).toLowerCase().replace(/[^a-z0-9_-]/g, '_');
  const dateStr = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `uni-exam-hub-${safeName}-${dateStr}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Parses and validates an imported profile JSON
 */
export function parseImportedProfileJson(
  jsonString: string,
  targetProfileId: string
): ProfileData {
  const parsed = JSON.parse(jsonString);
  const defaults = getDefaultProgressState();

  // Case 1: Version 2 Single Profile Payload
  if (parsed.type === 'single_profile_backup' && parsed.profile) {
    const rawProfile = parsed.profile as Partial<UserProfile>;
    const rawProgress = parsed.progress as Partial<UserProgressState>;

    return {
      profile: {
        id: targetProfileId, // adopt target profile ID
        name: rawProfile.name || 'Importiertes Profil',
        nickname: rawProfile.nickname,
        avatarUrl: rawProfile.avatarUrl || null,
        accentColor: rawProfile.accentColor || '#6366f1',
        themeSettings: parsed.themeSettings,
        pomodoroPreset: parsed.pomodoroPreset || '25/5',
        createdAt: rawProfile.createdAt || new Date().toISOString(),
      },
      progress: {
        examDates: { ...defaults.examDates, ...(rawProgress?.examDates || {}) },
        bufferDays: { ...defaults.bufferDays, ...(rawProgress?.bufferDays || {}) },
        topicStatus: rawProgress?.topicStatus || {},
        flashcardRatings: rawProgress?.flashcardRatings || {},
        quizScores: rawProgress?.quizScores || {},
        mathProblemRatings: rawProgress?.mathProblemRatings || {},
        topicNotes: rawProgress?.topicNotes || {},
        lastActiveSubjectId: rawProgress?.lastActiveSubjectId || defaults.lastActiveSubjectId,
        lastActiveTopicId: rawProgress?.lastActiveTopicId || defaults.lastActiveTopicId,
      },
      themeSettings: parsed.themeSettings || { mode: 'dark', accent: 'indigo', surface: 'zinc' },
      pomodoroPreset: parsed.pomodoroPreset || '25/5',
    };
  }

  // Case 2: Legacy v1 Backup (just progress state)
  const stateObj = parsed.data ? parsed.data : parsed;
  return {
    profile: {
      id: targetProfileId,
      name: targetProfileId === PROFILE_2_ID ? 'Profil 2' : 'Profil 1',
      nickname: '',
      avatarUrl: null,
      accentColor: targetProfileId === PROFILE_2_ID ? '#10b981' : '#6366f1',
      createdAt: new Date().toISOString(),
    },
    progress: {
      examDates: { ...defaults.examDates, ...(stateObj.examDates || {}) },
      bufferDays: { ...defaults.bufferDays, ...(stateObj.bufferDays || {}) },
      topicStatus: stateObj.topicStatus || {},
      flashcardRatings: stateObj.flashcardRatings || {},
      quizScores: stateObj.quizScores || {},
      mathProblemRatings: stateObj.mathProblemRatings || {},
      topicNotes: stateObj.topicNotes || {},
      lastActiveSubjectId: stateObj.lastActiveSubjectId || defaults.lastActiveSubjectId,
      lastActiveTopicId: stateObj.lastActiveTopicId || defaults.lastActiveTopicId,
    },
    themeSettings: { mode: 'dark', accent: 'indigo', surface: 'zinc' },
    pomodoroPreset: '25/5',
  };
}

/**
 * Client-side compression and square crop to 256x256 WebP/JPEG using HTML5 canvas
 */
export function compressAvatarImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Die ausgewählte Datei ist kein gültiges Bild.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Datei konnte nicht eingelesen werden.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Das Bild konnte nicht geladen werden.'));
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const size = 256;
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(String(reader.result));
            return;
          }

          // Center crop (cover)
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;

          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

          // Try WebP with 0.85 quality, fallback to JPEG
          let dataUrl = canvas.toDataURL('image/webp', 0.85);
          if (!dataUrl.startsWith('data:image/webp')) {
            dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          }
          resolve(dataUrl);
        } catch (err) {
          reject(err);
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
