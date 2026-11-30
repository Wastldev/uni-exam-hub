import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { UserProfile, ProfileData } from '../types/profile';
import { UserProgressState, TopicStatus, FlashcardRating } from '../content/types';
import { ThemeSettings } from '../utils/storage';
import { soundManager } from '../utils/sound';
import { triggerConfetti, triggerSuperConfetti, calculateLevel } from '../utils/gamification';
import {
  auth,
  loginWithGoogle,
  logoutFirebase,
  saveUserDataToCloud,
  loadUserDataFromCloud,
} from '../utils/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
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

  // Cloud Sync
  currentUser: User | null;
  isSyncing: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;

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

  // Gamification Actions
  addXp: (amount: number, reason?: string) => void;
  unlockBadge: (badgeId: string) => void;
  toggleSound: () => void;
  recordLearningAction: () => void;
  markSectionCompleted: (sectionId: string) => void;
  solveQuickCheck: (checkId: string) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profiles, setProfiles] = useState<UserProfile[]>(() => loadProfilesList());
  const [activeProfileId, setActiveProfileId] = useState<string | null>(() => loadActiveProfileId());
  const [isSelectingProfile, setIsSelectingProfile] = useState<boolean>(() => !loadActiveProfileId());
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  // Profile data for active user
  const [currentData, setCurrentData] = useState<ProfileData>(() => {
    const initialId = loadActiveProfileId() || PROFILE_1_ID;
    return loadProfileData(initialId);
  });

  // Track Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        setIsSyncing(true);
        try {
          const cloudData = await loadUserDataFromCloud(user.uid);
          if (cloudData && cloudData.profile) {
            // Update profile with cloud data
            setCurrentData(cloudData as unknown as ProfileData);
          } else {
            // Initial upload of existing local data to cloud
            await saveUserDataToCloud(user.uid, currentData as unknown as Record<string, unknown>);
          }
        } catch (err) {
          console.warn('Cloud sync load failed:', err);
        } finally {
          setIsSyncing(false);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  // Whenever local data changes and user is logged in, sync to Firestore
  useEffect(() => {
    if (currentUser) {
      saveUserDataToCloud(currentUser.uid, currentData as unknown as Record<string, unknown>).catch(
        (err) => console.warn('Background cloud save failed:', err)
      );
    }
  }, [currentUser, currentData]);

  const signInWithGoogle = useCallback(async () => {
    setIsSyncing(true);
    try {
      const user = await loginWithGoogle();
      setCurrentUser(user);
      const cloudData = await loadUserDataFromCloud(user.uid);
      if (cloudData && cloudData.profile) {
        setCurrentData(cloudData as unknown as ProfileData);
      } else {
        // Upload local data
        const updatedProfile = {
          ...currentData.profile,
          name: user.displayName || currentData.profile.name,
          avatarUrl: user.photoURL || currentData.profile.avatarUrl,
        };
        const payload = {
          ...currentData,
          profile: updatedProfile,
        };
        setCurrentData(payload);
        await saveUserDataToCloud(user.uid, payload as unknown as Record<string, unknown>);
      }
      triggerConfetti();
      soundManager.playSuccess();
    } catch (err) {
      console.error('Google Sign-in failed:', err);
      alert('Google-Anmeldung fehlgeschlagen. Bitte prüfe die Verbindung oder Popup-Blocker.');
    } finally {
      setIsSyncing(false);
    }
  }, [currentData]);

  const signOut = useCallback(async () => {
    try {
      await logoutFirebase();
      setCurrentUser(null);
    } catch (err) {
      console.error('Sign-out failed:', err);
    }
  }, []);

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

  const unlockBadge = useCallback((badgeId: string) => {
    updateProgress((prev) => {
      const currentBadges = prev.unlockedBadges || [];
      if (currentBadges.includes(badgeId)) return prev;
      triggerSuperConfetti();
      soundManager.playFanfare();
      return {
        ...prev,
        unlockedBadges: [...currentBadges, badgeId],
      };
    });
  }, [updateProgress]);

  const addXp = useCallback((amount: number) => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const hour = new Date().getHours();

    updateProgress((prev) => {
      const oldXp = prev.xp || 0;
      const newXp = oldXp + amount;
      const oldLevel = calculateLevel(oldXp);
      const newLevel = calculateLevel(newXp);

      // Streak check
      let streak = prev.streak || 1;
      const lastActive = prev.lastActiveDate || '';
      if (lastActive && lastActive !== todayStr) {
        const lastDate = new Date(lastActive);
        const currDate = new Date(todayStr);
        const diffDays = Math.round((currDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
        if (diffDays === 1) {
          streak += 1;
        } else if (diffDays > 1) {
          streak = 1;
        }
      }

      // Daily XP calculation
      const dailyXp = (prev.dailyXpDate === todayStr ? (prev.dailyXpToday || 0) : 0) + amount;
      const dailyGoal = prev.dailyGoalXp || 100;

      // Badges
      const badges = new Set(prev.unlockedBadges || []);
      badges.add('first_action');

      if (streak >= 3) badges.add('streak_3');
      if (streak >= 7) badges.add('streak_7');
      if (dailyXp >= dailyGoal) badges.add('daily_goal_1');
      if (newXp >= 500) badges.add('xp_500');
      if (newXp >= 2000) badges.add('xp_2000');
      if (hour >= 23 || hour < 4) badges.add('night_owl');

      if (newLevel.level > oldLevel.level) {
        triggerSuperConfetti();
        soundManager.playFanfare();
      } else {
        soundManager.playSuccess();
      }

      return {
        ...prev,
        xp: newXp,
        streak,
        lastActiveDate: todayStr,
        dailyXpToday: dailyXp,
        dailyXpDate: todayStr,
        unlockedBadges: Array.from(badges),
      };
    });
  }, [updateProgress]);

  const recordLearningAction = useCallback(() => {
    addXp(10);
  }, [addXp]);

  const toggleSound = useCallback(() => {
    updateProgress((prev) => {
      const nextSound = !(typeof prev.soundEnabled === 'boolean' ? prev.soundEnabled : true);
      soundManager.setEnabled(nextSound);
      return {
        ...prev,
        soundEnabled: nextSound,
      };
    });
  }, [updateProgress]);

  // Keep soundManager synced
  useEffect(() => {
    if (typeof currentData.progress.soundEnabled === 'boolean') {
      soundManager.setEnabled(currentData.progress.soundEnabled);
    }
  }, [currentData.progress.soundEnabled]);

  const markSectionCompleted = useCallback((sectionId: string) => {
    updateProgress((prev) => {
      const completed = prev.completedSectionIds || [];
      if (completed.includes(sectionId)) return prev;
      addXp(10);
      return {
        ...prev,
        completedSectionIds: [...completed, sectionId],
      };
    });
  }, [updateProgress, addXp]);

  const solveQuickCheck = useCallback((checkId: string) => {
    updateProgress((prev) => {
      const solved = prev.solvedQuickCheckIds || [];
      if (solved.includes(checkId)) return prev;
      addXp(15);
      triggerConfetti();
      return {
        ...prev,
        solvedQuickCheckIds: [...solved, checkId],
      };
    });
  }, [updateProgress, addXp]);

  const updateTopicStatus = useCallback((topicId: string, status: TopicStatus) => {
    updateProgress((prev) => {
      if (status === 'learned' && prev.topicStatus[topicId] !== 'learned') {
        addXp(100);
        triggerSuperConfetti();
        const badges = new Set(prev.unlockedBadges || []);
        badges.add('first_topic_complete');
        return {
          ...prev,
          topicStatus: { ...prev.topicStatus, [topicId]: status },
          unlockedBadges: Array.from(badges),
        };
      }
      return {
        ...prev,
        topicStatus: { ...prev.topicStatus, [topicId]: status },
      };
    });
  }, [updateProgress, addXp]);

  const updateFlashcardRating = useCallback((cardId: string, rating: FlashcardRating) => {
    updateProgress((prev) => {
      addXp(rating === 'easy' ? 10 : 5);
      return {
        ...prev,
        flashcardRatings: { ...prev.flashcardRatings, [cardId]: rating },
      };
    });
  }, [updateProgress, addXp]);

  const updateQuizScore = useCallback((topicId: string, score: number, total: number) => {
    updateProgress((prev) => {
      const earnedXp = Math.round((score / total) * 50) + 10;
      addXp(earnedXp);
      const badges = new Set(prev.unlockedBadges || []);
      if (score === total && total >= 3) {
        badges.add('perfect_quiz');
      }
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [topicId]: {
            score,
            total,
            lastAttempt: new Date().toISOString(),
          },
        },
        unlockedBadges: Array.from(badges),
      };
    });
  }, [updateProgress, addXp]);

  const updateMathProblemRating = useCallback((problemId: string, rating: import('../content/types').MathProblemSelfRating) => {
    updateProgress((prev) => {
      if (rating === 'mastered') {
        addXp(20);
        const badges = new Set(prev.unlockedBadges || []);
        badges.add('math_master');
        return {
          ...prev,
          mathProblemRatings: {
            ...(prev.mathProblemRatings || {}),
            [problemId]: rating,
          },
          unlockedBadges: Array.from(badges),
        };
      }
      addXp(5);
      return {
        ...prev,
        mathProblemRatings: {
          ...(prev.mathProblemRatings || {}),
          [problemId]: rating,
        },
      };
    });
  }, [updateProgress, addXp]);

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
        currentUser,
        isSyncing,
        signInWithGoogle,
        signOut,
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
        addXp,
        unlockBadge,
        toggleSound,
        recordLearningAction,
        markSectionCompleted,
        solveQuickCheck,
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
