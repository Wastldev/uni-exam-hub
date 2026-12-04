import React, { useState, useEffect, useRef } from 'react';
import {
  GraduationCap,
  LayoutDashboard,
  CalendarRange,
  Search,
  Sun,
  Moon,
  Download,
  Upload,
  Menu,
  X,
  BookOpen,
  FolderGit2,
  CheckCircle2,
  Settings,
  Users,
  Flame,
  Trophy,
  Volume2,
  VolumeX,
  Milestone,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { subjects } from './content';
import { STATUS_CONFIG } from './utils/storage';
import { useProfile } from './context/ProfileContext';
import { calculateLevel } from './utils/gamification';
import { PomodoroTimer } from './components/PomodoroTimer';
import { SearchModal, SearchResultItem } from './components/SearchModal';
import { SettingsModal } from './components/SettingsModal';
import { DashboardView } from './components/DashboardView';
import { StudyPlanView } from './components/StudyPlanView';
import { TopicDetailView } from './components/TopicDetailView';
import { SkillTreePathView } from './components/SkillTreePathView';
import { BadgesModal } from './components/BadgesModal';
import { ProfileAvatar } from './components/ProfileAvatar';
import { ProfileMenu } from './components/ProfileMenu';
import { ProfileSelectionScreen } from './components/ProfileSelectionScreen';
import { ProfileEditModal } from './components/ProfileEditModal';

type MainViewMode = 'dashboard' | 'plan' | 'path' | 'topic';

export const App: React.FC = () => {
  const {
    activeProfile,
    isSelectingProfile,
    progress,
    themeSettings,
    updateThemeSettings,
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
    openProfileSelection,
    openEditModal,
  } = useProfile();

  const [viewMode, setViewMode] = useState<MainViewMode>('dashboard');
  const [activeSubjectId, setActiveSubjectId] = useState<string>(
    progress.lastActiveSubjectId || 'informatik'
  );
  const [activeTopicId, setActiveTopicId] = useState<string>(
    progress.lastActiveTopicId || subjects[0]?.topics[0]?.id || ''
  );
  const [activeTopicTab, setActiveTopicTab] = useState<
    'sheet' | 'flashcards' | 'quiz' | 'trainer' | 'formulas'
  >('sheet');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isBadgesOpen, setIsBadgesOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('uni-exam-hub-sidebar-collapsed') === 'true';
    } catch {
      return false;
    }
  });
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const legacyBackupInputRef = useRef<HTMLInputElement>(null);

  const {
    toggleSound,
  } = useProfile();

  // Sync active subject / topic when profile switches
  useEffect(() => {
    if (progress.lastActiveSubjectId) {
      setActiveSubjectId(progress.lastActiveSubjectId);
    }
    if (progress.lastActiveTopicId) {
      setActiveTopicId(progress.lastActiveTopicId);
    }
  }, [progress.lastActiveSubjectId, progress.lastActiveTopicId]);

  const activeSubject =
    subjects.find((s) => s.id === activeSubjectId) || subjects[0];
  const activeTopic =
    activeSubject.topics.find((t) => t.id === activeTopicId) ||
    activeSubject.topics[0];

  const toggleSidebarCollapsed = () => {
    setIsSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('uni-exam-hub-sidebar-collapsed', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // Global Ctrl+K / Cmd+K (search) and Ctrl+B / Cmd+B (sidebar toggle) shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((open) => !open);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        toggleSidebarCollapsed();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectSubject = (subjectId: string) => {
    setActiveSubjectId(subjectId);
    const subj = subjects.find((s) => s.id === subjectId);
    const firstTopicId = subj?.topics[0]?.id || '';
    setActiveTopicId(firstTopicId);
    setLastActive(subjectId, firstTopicId);
    setViewMode('dashboard');
    setIsMobileSidebarOpen(false);
  };

  const handleOpenTopic = (
    topicId: string,
    tab: 'sheet' | 'flashcards' | 'quiz' | 'trainer' | 'formulas' = 'sheet',
    sectionId?: string
  ) => {
    setActiveTopicId(topicId);
    setActiveTopicTab(tab);
    setViewMode('topic');
    setIsMobileSidebarOpen(false);
    setLastActive(activeSubjectId, topicId);

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearchResultSelect = (res: SearchResultItem) => {
    if (res.subjectId !== activeSubjectId) {
      setActiveSubjectId(res.subjectId);
    }
    handleOpenTopic(res.topicId, res.targetTab, res.sectionId);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importProfileJson(String(reader.result));
      setImportFeedback(result.message);
      setTimeout(() => setImportFeedback(null), 4000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const currentTopicIdx = activeSubject.topics.findIndex(
    (t) => t.id === activeTopic?.id
  );

  return (
    <div className="min-h-screen max-w-full overflow-x-clip bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col lg:flex-row antialiased selection:bg-indigo-500/20 selection:text-indigo-400">
      {/* 1. Multi-Profile Selector Screen (Netflix-Style) */}
      {isSelectingProfile && <ProfileSelectionScreen />}

      {/* 2. Profile Edit Modal */}
      <ProfileEditModal />

      {/* Feedback Toast */}
      {importFeedback && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-semibold shadow-2xl flex items-center gap-2 border border-zinc-700 dark:border-zinc-300 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <span>{importFeedback}</span>
        </div>
      )}

      {/* Hidden file input for legacy backup / profile import */}
      <input
        ref={legacyBackupInputRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={handleImportJson}
      />

      {/* MOBILE BACKDROP */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR NAVIGATION */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-[100dvh] w-72 shrink-0 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-r border-zinc-200 dark:border-zinc-800 overflow-hidden transition-all duration-300 ease-in-out no-print ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${
          isSidebarCollapsed
            ? 'lg:w-0 lg:border-r-0 lg:opacity-0 lg:pointer-events-none'
            : 'lg:w-72 lg:translate-x-0 lg:opacity-100'
        }`}
      >
        <div className="w-72 h-full flex flex-col">
        {/* Brand Header */}
        <div className="h-16 px-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (activeProfile) openEditModal(activeProfile.id);
              }}
              className="group relative cursor-pointer"
              title="Aktives Profilbild / Spitzname bearbeiten"
            >
              {activeProfile ? (
                <ProfileAvatar
                  profile={activeProfile}
                  size="md"
                  className="ring-2 ring-indigo-500/30 group-hover:ring-indigo-500 transition-all"
                />
              ) : (
                <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
                  <GraduationCap className="w-5 h-5" />
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setViewMode('dashboard');
                setIsMobileSidebarOpen(false);
              }}
              className="text-left"
            >
              <div className="text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                <span>Uni Exam Hub</span>
              </div>
              <div className="text-[11px] text-zinc-500">
                THI · Multi-Exam System
              </div>
            </button>
          </div>

          <button
            onClick={() => setIsMobileSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600"
          >
            <X className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleSidebarCollapsed}
            className="hidden lg:flex p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            title="Seitenleiste einklappen (Strg+B)"
            aria-label="Seitenleiste einklappen"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Profile Bar in Sidebar */}
        {activeProfile && (
          <div className="px-3 py-2 bg-zinc-50 dark:bg-zinc-800/40 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 truncate">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: activeProfile.accentColor || '#6366f1' }}
              />
              <span className="font-semibold truncate text-zinc-700 dark:text-zinc-300">
                {activeProfile.name}
              </span>
            </div>
            <button
              onClick={() => openProfileSelection()}
              className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <Users className="w-3 h-3" />
              Wechseln
            </button>
          </div>
        )}

        {/* Subject Switcher */}
        <div className="p-3 border-b border-zinc-200 dark:border-zinc-800">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 px-1.5 mb-1.5">
            Prüfungsfach wählen
          </div>
          <div className="grid grid-cols-3 gap-1">
            {subjects.map((s) => (
              <button
                key={s.id}
                onClick={() => handleSelectSubject(s.id)}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors truncate ${
                  s.id === activeSubject.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                }`}
                title={s.name}
              >
                {s.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* Main Navigation */}
        <div className="p-3 space-y-1 border-b border-zinc-200 dark:border-zinc-800">
          <button
            onClick={() => {
              setViewMode('dashboard');
              setIsMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
              viewMode === 'dashboard'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard & Übersicht
          </button>

          <button
            onClick={() => {
              setViewMode('path');
              setIsMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
              viewMode === 'path'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Milestone className="w-4 h-4 text-emerald-400" />
              <span>Duolingo-Lernpfad</span>
            </div>
            <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
              Neu
            </span>
          </button>

          <button
            onClick={() => {
              setViewMode('plan');
              setIsMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
              viewMode === 'plan'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
            }`}
          >
            <CalendarRange className="w-4 h-4" />
            Dynamischer Lernplan
          </button>
        </div>

        {/* Chapter List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <div className="flex items-center justify-between px-1.5 mb-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              Kapitel & Lernzettel ({activeSubject.topics.length})
            </span>
          </div>

          {activeSubject.topics.length === 0 ? (
            <div className="px-2 py-6 text-center text-xs text-zinc-400">
              Noch keine Skripte in{' '}
              <code className="font-mono">/raw-scripts/{activeSubject.id}/</code>
            </div>
          ) : (
            activeSubject.topics.map((topic) => {
              const st = progress.topicStatus[topic.id] || 'open';
              const isSelected =
                viewMode === 'topic' && activeTopic?.id === topic.id;

              return (
                <button
                  key={topic.id}
                  onClick={() => handleOpenTopic(topic.id, 'sheet')}
                  className={`w-full text-left px-2.5 py-2.5 lg:py-2 rounded-xl text-xs font-medium transition-all flex items-start gap-2.5 group ${
                    isSelected
                      ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-900 dark:text-indigo-200 font-semibold shadow-xs'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/50'
                  }`}
                >
                  <span
                    className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${STATUS_CONFIG[st].dotClass}`}
                    title={STATUS_CONFIG[st].label}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[10px] text-zinc-400">
                        #{topic.number}
                      </span>
                      <span className="text-[10px] text-zinc-400">
                        {topic.estimatedMinutes}m
                      </span>
                    </div>
                    <div className="truncate leading-snug">{topic.title}</div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info & Profile Backup Buttons */}
        <div className="p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-zinc-200 dark:border-zinc-800 space-y-2">
          {activeSubject.isPlaceholder && (
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 text-[11px] text-amber-700 dark:text-amber-300">
              Skripte für dieses Fach sind noch im Posteingang.
            </div>
          )}
          <button
            onClick={() => {
              setIsSettingsOpen(true);
              setIsMobileSidebarOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/70 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 transition-colors"
            title="Einstellungen & App-Theme anpassen"
          >
            <Settings className="w-3.5 h-3.5" />
            Einstellungen & Theme
          </button>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => exportActiveProfile()}
              className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
              title="Eigenen Profilstand als JSON sichern"
            >
              <Download className="w-3.5 h-3.5" />
              Backup
            </button>
            <button
              onClick={() => legacyBackupInputRef.current?.click()}
              className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
              title="Profilstand aus JSON laden"
            >
              <Upload className="w-3.5 h-3.5" />
              Import
            </button>
          </div>
          <div className="text-[10px] text-zinc-400 flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-1">
              <FolderGit2 className="w-3 h-3" />
              Multi-Profile Sync
            </span>
            <span>2 Profile aktiv</span>
          </div>
        </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 min-h-[3.5rem] pt-[env(safe-area-inset-top)] bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-3 no-print">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 shrink-0"
              aria-label="Menü öffnen"
            >
              <Menu className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={toggleSidebarCollapsed}
              className={`hidden lg:flex items-center gap-1.5 p-2 rounded-lg border transition-colors shrink-0 ${
                isSidebarCollapsed
                  ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
              title={
                isSidebarCollapsed
                  ? 'Seitenleiste ausklappen (Strg+B)'
                  : 'Seitenleiste einklappen (Strg+B)'
              }
              aria-label={
                isSidebarCollapsed
                  ? 'Seitenleiste ausklappen'
                  : 'Seitenleiste einklappen'
              }
              aria-expanded={!isSidebarCollapsed}
            >
              {isSidebarCollapsed ? (
                <>
                  <PanelLeftOpen className="w-4 h-4" />
                  <span className="text-xs font-semibold">Menü</span>
                </>
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>

            {/* Compact mobile title */}
            <div className="flex sm:hidden items-center gap-1.5 text-xs min-w-0">
              <span className="font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
                {activeSubject.shortName}
              </span>
              <span className="text-zinc-400">/</span>
              <span className="font-medium text-zinc-800 dark:text-zinc-200 truncate">
                {viewMode === 'dashboard' && 'Übersicht'}
                {viewMode === 'plan' && 'Lernplan'}
                {viewMode === 'topic' &&
                  activeTopic &&
                  `Kap. ${activeTopic.number}`}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-500 truncate">
              <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                {activeSubject.name}
              </span>
              <span>/</span>
              <span className="truncate">
                {viewMode === 'dashboard' && 'Dashboard'}
                {viewMode === 'plan' && 'Dynamischer Lernplan'}
                {viewMode === 'topic' &&
                  activeTopic &&
                  `Kap. ${activeTopic.number}: ${activeTopic.title}`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Gamification Stats: Streak & Level */}
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
              <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
              <span className="font-bold text-amber-600 dark:text-amber-400">
                {progress.streak || 1}
              </span>
            </div>

            <button
              onClick={() => setIsBadgesOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-xs text-indigo-600 dark:text-indigo-400 font-bold transition"
              title="Trophäen & XP ansehen"
            >
              <Trophy className="w-3.5 h-3.5 text-indigo-500" />
              <span>{progress.xp || 0} XP</span>
              <span className="hidden md:inline text-[10px] opacity-80">
                ({calculateLevel(progress.xp || 0).title})
              </span>
            </button>

            {/* Sound Mute/Unmute */}
            <button
              onClick={toggleSound}
              className="hidden sm:flex p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              title={progress.soundEnabled !== false ? 'Sound stummschalten' : 'Sound aktivieren'}
            >
              {progress.soundEnabled !== false ? (
                <Volume2 className="w-4 h-4 text-emerald-500" />
              ) : (
                <VolumeX className="w-4 h-4 text-zinc-400" />
              )}
            </button>

            {/* Global Search Trigger (Ctrl + K) - Desktop/Tablet */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/90 hover:bg-zinc-200/80 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 text-xs text-zinc-500 dark:text-zinc-400 transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                Volltextsuche (Begriffe, Formeln, Code)...
              </span>
              <span className="md:hidden">Suche</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-zinc-900 text-zinc-500 rounded border border-zinc-200 dark:border-zinc-700">
                Strg+K
              </kbd>
            </button>

            {/* Pomodoro Timer */}
            <PomodoroTimer />

            {/* Dark / Light Mode Quick Toggle */}
            <button
              onClick={() =>
                updateThemeSettings({
                  ...themeSettings,
                  mode: themeSettings.mode === 'dark' ? 'light' : 'dark',
                })
              }
              className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              title={
                themeSettings.mode === 'dark'
                  ? 'In den Light Mode wechseln'
                  : 'In den Dark Mode wechseln'
              }
            >
              {themeSettings.mode === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Settings & Theme Modal Trigger */}
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="hidden sm:flex p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              title="Einstellungen & Theme anpassen"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Top Navbar Profile Dropdown (Active Avatar + Switcher) */}
            <ProfileMenu />
          </div>
        </header>

        {/* Main Viewport */}
        <main
          className={`flex-1 w-full mx-auto px-3.5 sm:px-6 lg:px-8 pt-5 pb-24 lg:py-8 print-full-width transition-all duration-300 ${
            isSidebarCollapsed ? 'max-w-7xl' : 'max-w-5xl'
          }`}
        >
          {viewMode === 'dashboard' && (
            <DashboardView
              subjects={subjects}
              activeSubject={activeSubject}
              progress={progress}
              onSelectSubject={handleSelectSubject}
              onOpenTopic={handleOpenTopic}
              onOpenStudyPlan={() => setViewMode('plan')}
              onUpdateExamDate={updateExamDate}
              onUpdateBufferDays={updateBufferDays}
              onUpdateTopicStatus={updateTopicStatus}
            />
          )}

          {viewMode === 'path' && (
            <SkillTreePathView
              subject={activeSubject}
              onSelectTopic={(topicId) => handleOpenTopic(topicId, 'sheet')}
            />
          )}

          {viewMode === 'plan' && (
            <StudyPlanView
              subject={activeSubject}
              progress={progress}
              onUpdateExamDate={updateExamDate}
              onUpdateBufferDays={updateBufferDays}
              onUpdateTopicStatus={updateTopicStatus}
              onOpenTopic={(topicId) => handleOpenTopic(topicId, 'sheet')}
            />
          )}

          {viewMode === 'topic' && activeTopic && (
            <TopicDetailView
              topic={activeTopic}
              subject={activeSubject}
              activeTab={activeTopicTab}
              onTabChange={setActiveTopicTab}
              status={progress.topicStatus[activeTopic.id] || 'open'}
              onUpdateStatus={(st) => updateTopicStatus(activeTopic.id, st)}
              flashcardRatings={progress.flashcardRatings}
              onRateFlashcard={updateFlashcardRating}
              onSaveQuizScore={(correct, total) =>
                updateQuizScore(activeTopic.id, correct, total)
              }
              mathProblemRatings={progress.mathProblemRatings || {}}
              onRateMathProblem={updateMathProblemRating}
              note={progress.topicNotes[activeTopic.id] || ''}
              onUpdateNote={(note) => updateTopicNote(activeTopic.id, note)}
              onPrevTopic={
                currentTopicIdx > 0
                  ? () =>
                      handleOpenTopic(
                        activeSubject.topics[currentTopicIdx - 1].id,
                        'sheet'
                      )
                  : undefined
              }
              onNextTopic={
                currentTopicIdx < activeSubject.topics.length - 1
                  ? () =>
                      handleOpenTopic(
                        activeSubject.topics[currentTopicIdx + 1].id,
                        'sheet'
                      )
                  : undefined
              }
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-t border-zinc-200 dark:border-zinc-800 pb-[env(safe-area-inset-bottom)] no-print"
      >
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
          <button
            type="button"
            onClick={() => {
              setViewMode('dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors ${
              viewMode === 'dashboard'
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-zinc-500 dark:text-zinc-400'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Übersicht</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setViewMode('plan');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors ${
              viewMode === 'plan'
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-zinc-500 dark:text-zinc-400'
            }`}
          >
            <CalendarRange className="w-5 h-5" />
            <span>Lernplan</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(true)}
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors ${
              viewMode === 'topic' || isMobileSidebarOpen
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-zinc-500 dark:text-zinc-400'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span>Kapitel</span>
          </button>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors ${
              isSearchOpen
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-zinc-500 dark:text-zinc-400'
            }`}
          >
            <Search className="w-5 h-5" />
            <span>Suche</span>
          </button>

          <button
            type="button"
            onClick={() => setIsSettingsOpen(true)}
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors ${
              isSettingsOpen
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-zinc-500 dark:text-zinc-400'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span>Theme</span>
          </button>
        </div>
      </nav>

      {/* Global Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        subjects={subjects}
        onSelectResult={handleSearchResultSelect}
      />

      {/* Settings & Theme Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        themeSettings={themeSettings}
        onUpdateThemeSettings={updateThemeSettings}
        customLogo={activeProfile?.avatarUrl || null}
        onTriggerLogoUpload={() => {
          if (activeProfile) openEditModal(activeProfile.id);
        }}
        onResetLogo={() => {
          if (activeProfile) {
            // reset avatar for active profile
            openEditModal(activeProfile.id);
          }
        }}
        onExportBackup={() => exportActiveProfile()}
        onTriggerImport={() => legacyBackupInputRef.current?.click()}
      />

      {/* Badges & Achievements Modal */}
      <BadgesModal
        isOpen={isBadgesOpen}
        onClose={() => setIsBadgesOpen(false)}
      />
    </div>
  );
};
