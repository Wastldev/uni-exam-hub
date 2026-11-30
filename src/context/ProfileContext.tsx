import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { UserProfile, ProfileData } from '../types/profile';
import { UserProgressState, TopicStatus, FlashcardRating } from '../content/types';
import { ThemeSettings } from '../utils/storage';
import {
  loadProfilesList,
  saveProfilesList,
  loadActiveProfileId,
  saveActiveProfileId,
  loadProfileData,
  saveProfileData,
  exportSingleProfileBackup,
  parseImportedProfileJson,
  PROFILE_1_ID,
  PROFILE_2_ID,
  calculateProfileProgressPercent,
} from '../utils/profileStorage';

interface ProfileContextType {
  profiles: UserProfile[];
  activeProfile: UserProfile | null;
  activeProfileId: string | null;
  progress: UserProgressState;
  themeSettings: ThemeSettings;
  pomodoroPreset: '25/5' | '50/10';
  isSelectingProfile: boolean;
  editingProfileId: string | null;
  overallProgressPercent: number;

  // Actions
  selectProfile: (profileId: string) => void;
  openProfileSelection: () => void;
  openEditModal: (profileId?: string) => void;
  closeEditModal: () => void;
  updateProfileMeta: (profileId: string, updates: Partial<UserProfile>) => void;
  updateProgress: (updater: (prev: UserProgressState) => UserProgressState) => void;
  updateThemeSettings: (newSettings: ThemeSettings) => void;
  updatePomodoroPreset: (preset: '25/5' | '50/10') => void;

  // Granular progress actions
  updateTopicStatus: (topicId: string, status: TopicStatus) => void;
  updateFlashcardRating: (cardId: string, rating: FlashcardRating) => void;
  updateQuizScore: (topicId: string, score: number, total: number) => void;
  updateMathProblemRating: (problemId: string, rating: import('../content/types').MathProblemSelfRating) => void;
  updateTopicNote: (topicId: string, note: string) => void;
  updateExamDate: (subjectId: string, date: string) => void;
  updateBufferDays: (subjectId: string, days: number) => void;
  setLastActive: (subjectId: string, topicId: string) => void;

  // Import / Export
  exportActiveProfile: () => void;
  importProfileJson: (jsonString: string, targetProfileId?: string) => { success: boolean; message: string };
  getProfileProgressPercent: (profileId: string) => number;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profiles, setProfiles] = useState<UserProfile[]>(() => loadProfilesList());
  const [activeProfileId, setActiveProfileId] = useState<string | null>(() => loadActiveProfileId());
  const [isSelectingProfile, setIsSelectingProfile] = useState<boolean>(() => !loadActiveProfileId());
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null);

  // Profile data for active user
  const [currentData, setCurrentData] = useState<ProfileData>(() => {
    const initialId = loadActiveProfileId() || PROFILE_1_ID;
    return loadProfileData(initialId);
  });

  // Whenever activeProfileId changes, load their separate data
  useEffect(() => {
    if (activeProfileId) {
      const data = loadProfileData(activeProfileId);
      setCurrentData(data);
      saveActiveProfileId(activeProfileId);
      setIsSelectingProfile(false);
    } else {
      saveActiveProfileId(null);
      setIsSelectingProfile(true);
    }
  }, [activeProfileId]);

  // Persist current data whenever it changes
  useEffect(() => {
    if (activeProfileId) {
      saveProfileData(activeProfileId, currentData);
    }
  }, [activeProfileId, currentData]);

  // Apply theme settings to <html> tag
  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyMode = () => {
      const isDark =
        currentData.themeSettings.mode === 'dark' ||
        (currentData.themeSettings.mode === 'system' && mediaQuery.matches);
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    applyMode();
    root.setAttribute('data-accent', currentData.themeSettings.accent);
    root.setAttribute('data-surface', currentData.themeSettings.surface);

    if (currentData.themeSettings.mode === 'system') {
      mediaQuery.addEventListener('change', applyMode);
      return () => mediaQuery.removeEventListener('change', applyMode);
    }
  }, [currentData.themeSettings]);

  const activeProfile = useMemo(() => {
    if (!activeProfileId) return null;
    return profiles.find((p) => p.id === activeProfileId) || currentData.profile;
  }, [activeProfileId, profiles, currentData.profile]);

  const overallProgressPercent = useMemo(() => {
    return calculateProfileProgressPercent(currentData.progress);
  }, [currentData.progress]);

  const getProfileProgressPercent = useCallback((profileId: string) => {
    const data = loadProfileData(profileId);
    return calculateProfileProgressPercent(data.progress);
  }, []);

  const selectProfile = useCallback((profileId: string) => {
    setActiveProfileId(profileId);
    setIsSelectingProfile(false);
  }, []);

  const openProfileSelection = useCallback(() => {
    setIsSelectingProfile(true);
  }, []);

  const openEditModal = useCallback((profileId?: string) => {
    setEditingProfileId(profileId || activeProfileId || PROFILE_1_ID);
  }, [activeProfileId]);

  const closeEditModal = useCallback(() => {
    setEditingProfileId(null);
  }, []);

  const updateProfileMeta = useCallback((profileId: string, updates: Partial<UserProfile>) => {
    setProfiles((prev) => {
      const next = prev.map((p) => (p.id === profileId ? { ...p, ...updates } : p));
      saveProfilesList(next);
      return next;
    });

    if (activeProfileId === profileId) {
      setCurrentData((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...updates },
      }));
    } else {
      // update stored data for the background profile too
      const otherData = loadProfileData(profileId);
      saveProfileData(profileId, {
        ...otherData,
        profile: { ...otherData.profile, ...updates },
      });
    }
  }, [activeProfileId]);

  const updateProgress = useCallback((updater: (prev: UserProgressState) => UserProgressState) => {
    setCurrentData((prev) => ({
      ...prev,
      progress: updater(prev.progress),
    }));
  }, []);

  const updateThemeSettings = useCallback((newSettings: ThemeSettings) => {
    setCurrentData((prev) => ({
      ...prev,
      themeSettings: newSettings,
      profile: {
        ...prev.profile,
        themeSettings: newSettings,
      },
    }));
  }, []);

  const updatePomodoroPreset = useCallback((preset: '25/5' | '50/10') => {
    setCurrentData((prev) => ({
      ...prev,
      pomodoroPreset: preset,
      profile: {
        ...prev.profile,
        pomodoroPreset: preset,
      },
    }));
  }, []);

  const updateTopicStatus = useCallback((topicId: string, status: TopicStatus) => {
    updateProgress((prev) => ({
      ...prev,
      topicStatus: { ...prev.topicStatus, [topicId]: status },
    }));
  }, [updateProgress]);

  const updateFlashcardRating = useCallback((cardId: string, rating: FlashcardRating) => {
    updateProgress((prev) => ({
      ...prev,
      flashcardRatings: { ...prev.flashcardRatings, [cardId]: rating },
    }));
  }, [updateProgress]);

  const updateQuizScore = useCallback((topicId: string, score: number, total: number) => {
    updateProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [topicId]: {
          score,
          total,
          lastAttempt: new Date().toISOString(),
        },
      },
    }));
  }, [updateProgress]);

  const updateMathProblemRating = useCallback((problemId: string, rating: import('../content/types').MathProblemSelfRating) => {
    updateProgress((prev) => ({
      ...prev,
      mathProblemRatings: {
        ...(prev.mathProblemRatings || {}),
        [problemId]: rating,
      },
    }));
  }, [updateProgress]);

  const updateTopicNote = useCallback((topicId: string, note: string) => {
    updateProgress((prev) => ({
      ...prev,
      topicNotes: { ...prev.topicNotes, [topicId]: note },
    }));
  }, [updateProgress]);

  const updateExamDate = useCallback((subjectId: string, date: string) => {
    updateProgress((prev) => ({
      ...prev,
      examDates: { ...prev.examDates, [subjectId]: date },
    }));
  }, [updateProgress]);

  const updateBufferDays = useCallback((subjectId: string, days: number) => {
    updateProgress((prev) => ({
      ...prev,
      bufferDays: { ...prev.bufferDays, [subjectId]: days },
    }));
  }, [updateProgress]);

  const setLastActive = useCallback((subjectId: string, topicId: string) => {
    updateProgress((prev) => ({
      ...prev,
      lastActiveSubjectId: subjectId,
      lastActiveTopicId: topicId,
    }));
  }, [updateProgress]);

  const exportActiveProfile = useCallback(() => {
    if (!activeProfileId) return;
    exportSingleProfileBackup(currentData);
  }, [activeProfileId, currentData]);

  const importProfileJson = useCallback((jsonString: string, targetProfileId?: string) => {
    const targetId = targetProfileId || activeProfileId || PROFILE_1_ID;
    try {
      const importedData = parseImportedProfileJson(jsonString, targetId);
      saveProfileData(targetId, importedData);

      // Update meta list
      setProfiles((prev) => {
        const next = prev.map((p) => (p.id === targetId ? importedData.profile : p));
        saveProfilesList(next);
        return next;
      });

      if (activeProfileId === targetId) {
        setCurrentData(importedData);
      }
      return { success: true, message: `Lernstand für ${importedData.profile.name} erfolgreich importiert!` };
    } catch (err) {
      console.error('Import error:', err);
      return { success: false, message: 'Ungültige Backup-Datei. Bitte prüfe das Format.' };
    }
  }, [activeProfileId]);

  return (
    <ProfileContext.Provider
      value={{
        profiles,
        activeProfile,
        activeProfileId,
        progress: currentData.progress,
        themeSettings: currentData.themeSettings,
        pomodoroPreset: currentData.pomodoroPreset || '25/5',
        isSelectingProfile,
        editingProfileId,
        overallProgressPercent,
        selectProfile,
        openProfileSelection,
        openEditModal,
        closeEditModal,
        updateProfileMeta,
        updateProgress,
        updateThemeSettings,
        updatePomodoroPreset,
        updateTopicStatus,
        updateFlashcardRating,
        updateQuizScore,
        updateMathProblemRating,
        updateTopicNote,
        updateExamDate,
        updateBufferDays,
        setLastActive,
        exportActiveProfile,
        importProfileJson,
        getProfileProgressPercent,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = (): ProfileContextType => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
