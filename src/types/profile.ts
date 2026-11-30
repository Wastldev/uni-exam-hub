import { UserProgressState } from '../content/types';
import { ThemeSettings } from '../utils/storage';

export interface UserProfile {
  id: string; // 'profile_1' | 'profile_2'
  name: string;
  nickname?: string;
  avatarUrl: string | null; // compressed base64 or null
  accentColor: string; // e.g. '#6366f1' or preset key
  themeSettings?: ThemeSettings;
  pomodoroPreset?: '25/5' | '50/10';
  createdAt: string;
  lastActiveAt?: string;
}

export interface ProfileData {
  profile: UserProfile;
  progress: UserProgressState;
  themeSettings: ThemeSettings;
  pomodoroPreset?: '25/5' | '50/10';
}

export interface ExportProfilePayload {
  version: 2;
  type: 'single_profile_backup';
  exportedAt: string;
  profile: UserProfile;
  progress: UserProgressState;
  themeSettings: ThemeSettings;
  pomodoroPreset?: '25/5' | '50/10';
}
