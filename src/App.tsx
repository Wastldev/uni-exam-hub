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
  ImagePlus,
} from 'lucide-react';
import { subjects } from './content';
import {
  TopicStatus,
  FlashcardRating,
  UserProgressState,
} from './content/types';
import {
  loadProgressState,
  saveProgressState,
  exportProgressAsJson,
  parseImportedProgressJson,
  loadThemeSettings,
  saveThemeSettings,
  ThemeSettings,
  loadCustomLogo,
  saveCustomLogo,
  processLogoImageFile,
  STATUS_CONFIG,
} from './utils/storage';
import { PomodoroTimer } from './components/PomodoroTimer';
import { SearchModal, SearchResultItem } from './components/SearchModal';
import { SettingsModal } from './components/SettingsModal';
import { DashboardView } from './components/DashboardView';
import { StudyPlanView } from './components/StudyPlanView';
import { TopicDetailView } from './components/TopicDetailView';

type MainViewMode = 'dashboard' | 'plan' | 'topic';

export const App: React.FC = () => {
  const [progress, setProgress] = useState<UserProgressState>(() =>
    loadProgressState()
  );
  const [themeSettings, setThemeSettings] = useState<ThemeSettings>(() =>
    loadThemeSettings()
  );
  const [viewMode, setViewMode] = useState<MainViewMode>('dashboard');
  const [activeSubjectId, setActiveSubjectId] = useState<string>(
    progress.lastActiveSubjectId || 'informatik'
  );
  const [activeTopicId, setActiveTopicId] = useState<string>(
    progress.lastActiveTopicId || subjects[0]?.topics[0]?.id || ''
  );
  const [activeTopicTab, setActiveTopicTab] = useState<
    'sheet' | 'flashcards' | 'quiz'
  >('sheet');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const [customLogo, setCustomLogo] = useState<string | null>(() =>
    loadCustomLogo()
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const activeSubject =
    subjects.find((s) => s.id === activeSubjectId) || subjects[0];
  const activeTopic =
    activeSubject.topics.find((t) => t.id === activeTopicId) ||
    activeSubject.topics[0];

  // Sync progress to localStorage
  useEffect(() => {
    saveProgressState(progress);
  }, [progress]);

  // Apply Dark/Light theme class & custom accent/surface attributes to <html>
  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyMode = () => {
      const isDark =
        themeSettings.mode === 'dark' ||
        (themeSettings.mode === 'system' && mediaQuery.matches);
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    applyMode();
    root.setAttribute('data-accent', themeSettings.accent);
    root.setAttribute('data-surface', themeSettings.surface);
    saveThemeSettings(themeSettings);

    if (themeSettings.mode === 'system') {
      mediaQuery.addEventListener('change', applyMode);
      return () => mediaQuery.removeEventListener('change', applyMode);
    }
  }, [themeSettings]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((open) => !open);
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
    setProgress((prev) => ({
      ...prev,
      lastActiveSubjectId: subjectId,
      lastActiveTopicId: firstTopicId,
    }));
    setViewMode('dashboard');
    setIsMobileSidebarOpen(false);
  };

  const handleOpenTopic = (
    topicId: string,
    tab: 'sheet' | 'flashcards' | 'quiz' = 'sheet',
    sectionId?: string
  ) => {
    setActiveTopicId(topicId);
    setActiveTopicTab(tab);
    setViewMode('topic');
    setIsMobileSidebarOpen(false);
    setProgress((prev) => ({
      ...prev,
      lastActiveTopicId: topicId,
    }));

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

  const updateExamDate = (subjectId: string, date: string) => {
    setProgress((prev) => ({
      ...prev,
      examDates: { ...prev.examDates, [subjectId]: date },
    }));
  };

  const updateBufferDays = (subjectId: string, days: number) => {
    setProgress((prev) => ({
      ...prev,
      bufferDays: { ...prev.bufferDays, [subjectId]: days },
    }));
  };

  const updateTopicStatus = (topicId: string, status: TopicStatus) => {
    setProgress((prev) => ({
      ...prev,
      topicStatus: { ...prev.topicStatus, [topicId]: status },
    }));
  };

  const updateFlashcardRating = (cardId: string, rating: FlashcardRating) => {
    setProgress((prev) => ({
      ...prev,
      flashcardRatings: { ...prev.flashcardRatings, [cardId]: rating },
    }));
  };

  const updateQuizScore = (topicId: string, score: number, total: number) => {
    setProgress((prev) => ({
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
  };

  const updateTopicNote = (topicId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      topicNotes: { ...prev.topicNotes, [topicId]: note },
    }));
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = parseImportedProgressJson(String(reader.result));
        setProgress(imported);
        setImportFeedback('Lernstand erfolgreich importiert!');
        setTimeout(() => setImportFeedback(null), 3500);
      } catch {
        alert('Ungültige Backup-JSON-Datei.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleLogoFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await processLogoImageFile(file);
      setCustomLogo(dataUrl);
      saveCustomLogo(dataUrl);
    } catch {
      alert('Bilddatei konnte nicht geladen werden.');
    }
    e.target.value = '';
  };

  const handleResetLogo = () => {
    setCustomLogo(null);
    saveCustomLogo(null);
  };

  const currentTopicIdx = activeSubject.topics.findIndex(
    (t) => t.id === activeTopic?.id
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      {/* Hidden File Input for JSON Import */}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json"
        onChange={handleImportJson}
        className="hidden"
      />

      {/* Hidden File Input for Custom Logo / Avatar Image */}
      <input
        ref={logoInputRef}
        type="file"
        accept="image/*"
        onChange={handleLogoFileChange}
        className="hidden"
      />

      {/* Mobile Sidebar Backdrop */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-zinc-950/60 backdrop-blur-sm lg:hidden no-print"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 shrink-0 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex flex-col transition-transform duration-200 no-print ${
          isMobileSidebarOpen
            ? 'translate-x-0'
            : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="px-4 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => logoInputRef.current?.click()}
              className="group relative w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm overflow-hidden shrink-0 ring-1 ring-black/5 dark:ring-white/10 hover:ring-2 hover:ring-indigo-500 transition-all"
              title="Klicken, um eigenes Logo / Profilbild hochzuladen"
            >
              {customLogo ? (
                <img
                  src={customLogo}
                  alt="App Logo"
                  className="w-full h-full object-cover"
                />
              ) : (
                <GraduationCap className="w-4 h-4" />
              )}
              <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <ImagePlus className="w-3.5 h-3.5 text-white" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setViewMode('dashboard');
                setIsMobileSidebarOpen(false);
              }}
              className="text-left"
            >
              <div className="text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                Uni Exam Hub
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
        </div>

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
                  className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center gap-2.5 transition-colors ${
                    isSelected
                      ? 'bg-indigo-50 text-indigo-700 font-semibold dark:bg-indigo-950/70 dark:text-indigo-300'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${STATUS_CONFIG[st].dotClass}`}
                    title={STATUS_CONFIG[st].label}
                  />
                  <span className="font-mono text-[11px] text-zinc-400 shrink-0">
                    {String(topic.number).padStart(2, '0')}
                  </span>
                  <span className="truncate flex-1">{topic.title}</span>
                </button>
              );
            })
          )}
        </div>

        {/* Sidebar Footer: Settings & Backup Export / Import */}
        <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2 bg-zinc-50/50 dark:bg-zinc-900/50">
          {importFeedback && (
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium px-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {importFeedback}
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
              onClick={() => exportProgressAsJson(progress)}
              className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
              title="Lernfortschritt als JSON sichern"
            >
              <Download className="w-3.5 h-3.5" />
              Backup
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
              title="Lernfortschritt aus JSON laden"
            >
              <Upload className="w-3.5 h-3.5" />
              Import
            </button>
          </div>
          <div className="text-[10px] text-zinc-400 flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-1">
              <FolderGit2 className="w-3 h-3" />
              localStorage Sync
            </span>
            <span>INGEST-ready</span>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 h-14 bg-white/85 dark:bg-zinc-900/85 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 px-4 sm:px-6 flex items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300"
            >
              <Menu className="w-4 h-4" />
            </button>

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

          <div className="flex items-center gap-2.5">
            {/* Global Search Trigger (Ctrl + K) */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/90 hover:bg-zinc-200/80 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 text-xs text-zinc-500 dark:text-zinc-400 transition-colors"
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
                setThemeSettings((prev) => ({
                  ...prev,
                  mode: prev.mode === 'dark' ? 'light' : 'dark',
                }))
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
              className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              title="Einstellungen & Theme anpassen"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Quick Custom Logo / Profile Avatar Trigger (Top Right) */}
            <button
              type="button"
              onClick={() => logoInputRef.current?.click()}
              className="group relative w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-sm overflow-hidden shrink-0 border border-indigo-500/30 hover:ring-2 hover:ring-indigo-500 transition-all"
              title="Profilbild / App-Logo direkt ändern (Bilddatei auswählen)"
            >
              {customLogo ? (
                <img
                  src={customLogo}
                  alt="Profilbild / Logo"
                  className="w-full h-full object-cover"
                />
              ) : (
                <GraduationCap className="w-4 h-4" />
              )}
              <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <ImagePlus className="w-3.5 h-3.5 text-white" />
              </div>
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 print-full-width">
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
              activeTab={activeTopicTab}
              onTabChange={setActiveTopicTab}
              status={progress.topicStatus[activeTopic.id] || 'open'}
              onUpdateStatus={(st) => updateTopicStatus(activeTopic.id, st)}
              flashcardRatings={progress.flashcardRatings}
              onRateFlashcard={updateFlashcardRating}
              onSaveQuizScore={(correct, total) =>
                updateQuizScore(activeTopic.id, correct, total)
              }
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
        onUpdateThemeSettings={setThemeSettings}
        customLogo={customLogo}
        onTriggerLogoUpload={() => logoInputRef.current?.click()}
        onResetLogo={handleResetLogo}
        onExportBackup={() => exportProgressAsJson(progress)}
        onTriggerImport={() => fileInputRef.current?.click()}
      />
    </div>
  );
};
