import React from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Layers,
  HelpCircle,
  ArrowRight,
  Sparkles,
  FileText,
  Terminal,
  Flame,
  Trophy,
  Award,
  Zap,
} from 'lucide-react';
import { Subject, Topic, TopicStatus, UserProgressState } from '../content/types';
import { STATUS_CONFIG } from '../utils/storage';
import { calculateLevel } from '../utils/gamification';
import { useProfile } from '../context/ProfileContext';

interface DashboardViewProps {
  subjects: Subject[];
  activeSubject: Subject;
  progress: UserProgressState;
  onSelectSubject: (subjectId: string) => void;
  onOpenTopic: (topicId: string, tab?: 'sheet' | 'flashcards' | 'quiz') => void;
  onOpenStudyPlan: () => void;
  onUpdateExamDate: (subjectId: string, date: string) => void;
  onUpdateBufferDays: (subjectId: string, days: number) => void;
  onUpdateTopicStatus: (topicId: string, status: TopicStatus) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  subjects,
  activeSubject,
  progress,
  onSelectSubject,
  onOpenTopic,
  onOpenStudyPlan,
  onUpdateExamDate,
  onUpdateBufferDays,
  onUpdateTopicStatus,
}) => {
  const examDateStr = progress.examDates[activeSubject.id] || activeSubject.defaultExamDate;
  const bufferDays = progress.bufferDays[activeSubject.id] ?? 3;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const examDate = new Date(examDateStr + 'T00:00:00');
  const diffMs = examDate.getTime() - today.getTime();
  const daysUntilExam = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  const netStudyDays = Math.max(1, daysUntilExam - bufferDays);

  const topics = activeSubject.topics;
  const totalTopics = topics.length;

  const statusCounts = {
    open: 0,
    in_progress: 0,
    learned: 0,
    review: 0,
  };

  const { activeProfile } = useProfile();
  const xp = progress.xp || 0;
  const levelInfo = calculateLevel(xp);
  const streak = progress.streak || 1;
  const dailyXp = progress.dailyXpToday || 0;
  const dailyGoal = progress.dailyGoalXp || 100;
  const goalPercent = Math.min(100, Math.round((dailyXp / dailyGoal) * 100));

  for (const t of topics) {
    const st = progress.topicStatus[t.id] || 'open';
    statusCounts[st]++;
  }

  const overallPercent =
    totalTopics > 0
      ? Math.round(
          ((statusCounts.learned * 1.0 + statusCounts.in_progress * 0.4 + statusCounts.review * 0.25) /
            totalTopics) *
            100
        )
      : 0;

  // Flashcard stats
  const allFlashcards = topics.flatMap((t) => t.flashcards);
  const easyCards = allFlashcards.filter((f) => progress.flashcardRatings[f.id] === 'easy').length;
  const hardCards = allFlashcards.filter((f) => progress.flashcardRatings[f.id] === 'hard').length;

  // "Heute steht an": Pick topics that are 'review', 'in_progress', or next 'open'
  const remainingTopics = topics.filter((t) => (progress.topicStatus[t.id] || 'open') !== 'learned');
  const topicsPerDay = Math.max(1, Math.ceil(remainingTopics.length / netStudyDays));
  const todaysTopics: Topic[] = [
    ...topics.filter((t) => progress.topicStatus[t.id] === 'review'),
    ...topics.filter((t) => progress.topicStatus[t.id] === 'in_progress'),
    ...topics.filter((t) => (progress.topicStatus[t.id] || 'open') === 'open'),
  ].slice(0, Math.max(2, topicsPerDay));

  return (
    <div className="space-y-8">
      {/* Gamification Welcome & Motivation Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900/60 via-purple-900/40 to-zinc-900 border border-indigo-500/30 p-4 sm:p-7 shadow-lg">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
          <div className="space-y-2 min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Level {levelInfo.level} · {levelInfo.title}
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-zinc-100 tracking-tight break-words">
              Hey {activeProfile?.name || 'Student'}, bereit für die 1,0? 🔥
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-lg">
              Schließe heute Lerneinheiten ab, meistere Quizze ohne Fehler und erreiche dein Tagesziel!
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 sm:gap-4">
            {/* Daily Goal Ring */}
            <div className="flex items-center gap-2.5 sm:gap-3 bg-zinc-900/80 border border-zinc-800/80 p-2.5 sm:p-3.5 rounded-2xl min-w-0">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 flex items-center justify-center">
                <svg className="w-12 h-12 sm:w-14 sm:h-14 transform -rotate-90" viewBox="0 0 56 56">
                  <circle
                    cx="28"
                    cy="28"
                    r="22"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="transparent"
                    className="text-zinc-800"
                  />
                  <circle
                    cx="28"
                    cy="28"
                    r="22"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 22}
                    strokeDashoffset={2 * Math.PI * 22 * (1 - goalPercent / 100)}
                    strokeLinecap="round"
                    className="text-emerald-500 transition-all duration-700"
                  />
                </svg>
                <span className="absolute text-[11px] sm:text-xs font-black text-zinc-100">
                  {goalPercent}%
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-[11px] sm:text-xs text-zinc-400 font-medium">Tagesziel</div>
                <div className="text-xs sm:text-sm font-bold text-zinc-100 truncate">
                  {dailyXp} / {dailyGoal} XP
                </div>
              </div>
            </div>

            {/* Streak */}
            <div className="flex items-center gap-2.5 sm:gap-3 bg-zinc-900/80 border border-zinc-800/80 p-2.5 sm:p-3.5 rounded-2xl min-w-0">
              <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                <Flame className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] sm:text-xs text-zinc-400 font-medium">Streak</div>
                <div className="text-xs sm:text-sm font-bold text-amber-500 truncate">
                  {streak} Tage 🔥
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Exam Subject Cards */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Meine Prüfungen (Multi-Exam-Architektur)
          </h2>
          <span className="hidden sm:inline text-xs text-zinc-500">
            Modular erweiterbar über <code className="font-mono text-indigo-600 dark:text-indigo-400">/raw-scripts/</code>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {subjects.map((subj) => {
            const isSelected = subj.id === activeSubject.id;
            const sTopics = subj.topics;
            const learnedCount = sTopics.filter(
              (t) => progress.topicStatus[t.id] === 'learned'
            ).length;
            const pct =
              sTopics.length > 0 ? Math.round((learnedCount / sTopics.length) * 100) : 0;
            const sDate = progress.examDates[subj.id] || subj.defaultExamDate;
            const sDays = Math.ceil(
              (new Date(sDate + 'T00:00:00').getTime() - today.getTime()) /
                (1000 * 60 * 60 * 24)
            );

            return (
              <button
                key={subj.id}
                onClick={() => onSelectSubject(subj.id)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  isSelected
                    ? 'bg-white dark:bg-zinc-900 border-indigo-500 dark:border-indigo-500 ring-2 ring-indigo-500/15 shadow-sm'
                    : 'bg-white/70 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                      {subj.shortName}
                    </span>
                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mt-1.5">
                      {subj.name}
                    </h3>
                  </div>
                  <span
                    className={`text-xs font-mono px-2 py-1 rounded-lg ${
                      sDays >= 0
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                        : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                    }`}
                  >
                    {sDays >= 0 ? `T-${sDays} Tage` : 'Vorbei'}
                  </span>
                </div>

                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 line-clamp-1">
                  {subj.semester} · {subj.professor}
                </p>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-zinc-500">
                      {sTopics.length > 0
                        ? `${learnedCount} / ${sTopics.length} Themen gelernt`
                        : 'Wartet auf PDF-Skripte'}
                    </span>
                    <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-200">
                      {pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Placeholder Notice if empty subject */}
      {totalTopics === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-dashed border-zinc-300 dark:border-zinc-800 p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
            <Terminal className="w-6 h-6" />
          </div>
          <div className="max-w-lg mx-auto">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              {activeSubject.name} ist bereit für deine PDF-Skripte
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Lege deine Vorlesungsfolien oder Übungsblätter einfach in den Ordner{' '}
              <code className="font-mono text-xs bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">
                /raw-scripts/{activeSubject.id}/
              </code>{' '}
              und starte den Ingest-Prozess.
            </p>
          </div>
          <div className="max-w-md mx-auto bg-zinc-950 text-zinc-200 rounded-xl p-3.5 text-left font-mono text-xs space-y-1">
            <div className="text-zinc-500"># 1. Neue Skripte prüfen:</div>
            <div className="text-emerald-400">$ npm run ingest</div>
            <div className="text-zinc-500 pt-1"># 2. KI-Prompt aus INGEST.md ausführen</div>
          </div>
        </div>
      ) : (
        <>
          {/* Hero Stats & Countdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Exam Countdown Card */}
            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                    Prüfungs-Countdown
                  </span>
                  <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-md">
                    {activeSubject.shortName}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {daysUntilExam >= 0 ? `${daysUntilExam} Tage` : 'Prüfungstag erreicht'}
                  </span>
                  {daysUntilExam >= 0 && (
                    <span className="text-xs text-zinc-500">
                      ({netStudyDays} Lerntage + {bufferDays} Puffertage)
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] text-zinc-500 mb-1">
                    Klausurdatum
                  </label>
                  <input
                    type="date"
                    value={examDateStr}
                    onChange={(e) => onUpdateExamDate(activeSubject.id, e.target.value)}
                    className="w-full text-xs font-mono bg-zinc-50 dark:bg-zinc-800/90 border border-zinc-200 dark:border-zinc-700 rounded-lg px-2 py-1.5 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-zinc-500 mb-1">
                    Puffertage vor Klausur
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={14}
                    value={bufferDays}
                    onChange={(e) =>
                      onUpdateBufferDays(
                        activeSubject.id,
                        Math.max(0, parseInt(e.target.value || '0', 10))
                      )
                    }
                    className="w-full text-xs font-mono bg-zinc-50 dark:bg-zinc-800/90 border border-zinc-200 dark:border-zinc-700 rounded-lg px-2 py-1.5 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Overall Progress & Traffic Light */}
            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    Gesamtfortschritt
                  </span>
                  <span className="text-lg font-mono font-bold text-zinc-900 dark:text-zinc-100">
                    {overallPercent}%
                  </span>
                </div>

                <div className="h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden mt-2.5">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full transition-all duration-300"
                    style={{ width: `${overallPercent}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 text-center">
                <div className="p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
                  <div className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                    {statusCounts.open}
                  </div>
                  <div className="text-[11px] text-zinc-500">Offen</div>
                </div>
                <div className="p-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30">
                  <div className="text-sm font-bold text-amber-700 dark:text-amber-300">
                    {statusCounts.in_progress}
                  </div>
                  <div className="text-[11px] text-amber-600/80 dark:text-amber-400/80">
                    In Arbeit
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30">
                  <div className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                    {statusCounts.learned}
                  </div>
                  <div className="text-[11px] text-emerald-600/80 dark:text-emerald-400/80">
                    Gelernt
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-rose-50/70 dark:bg-rose-950/30">
                  <div className="text-sm font-bold text-rose-700 dark:text-rose-300">
                    {statusCounts.review}
                  </div>
                  <div className="text-[11px] text-rose-600/80 dark:text-rose-400/80">
                    Wiederh.
                  </div>
                </div>
              </div>
            </div>

            {/* Active Recall Stats */}
            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-violet-500" />
                    Active Recall & Karteikarten
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    {allFlashcards.length} Karten
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {easyCards} / {allFlashcards.length}
                  </span>
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                    sitzen sicher („Leicht“)
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs">
                <span className="text-rose-600 dark:text-rose-400 font-medium">
                  {hardCards} Karten als „Schwer“ markiert
                </span>
                <button
                  onClick={onOpenStudyPlan}
                  className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Zum Lernplan
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Heute steht an */}
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    Heute steht an ({activeSubject.shortName})
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Dynamische Empfehlung basierend auf deinem Prüfungs-Countdown und Ampelstatus
                  </p>
                </div>
              </div>
              <button
                onClick={onOpenStudyPlan}
                className="self-start sm:self-auto text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                Kompletten Lernplan öffnen →
              </button>
            </div>

            {todaysTopics.length === 0 ? (
              <div className="py-8 text-center text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                Alle Themen dieses Fachs sind als „Gelernt“ markiert. Starke Leistung!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-4">
                {todaysTopics.map((topic) => {
                  const st = progress.topicStatus[topic.id] || 'open';
                  const stCfg = STATUS_CONFIG[st];
                  return (
                    <div
                      key={topic.id}
                      className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-600 transition-all flex flex-col justify-between bg-zinc-50/50 dark:bg-zinc-900/40"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono text-zinc-500">
                            Kapitel {String(topic.number).padStart(2, '0')} · ~{topic.estimatedMinutes} Min.
                          </span>
                          <span
                            className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${stCfg.badgeClass}`}
                          >
                            {stCfg.shortLabel}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-1.5">
                          {topic.title}
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                          {topic.summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-zinc-200/60 dark:border-zinc-800">
                        <button
                          onClick={() => onOpenTopic(topic.id, 'sheet')}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Lernzettel
                        </button>
                        <button
                          onClick={() => onOpenTopic(topic.id, 'flashcards')}
                          className="inline-flex items-center justify-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
                          title="Karteikarten üben"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          {topic.flashcards.length}
                        </button>
                        <button
                          onClick={() => onOpenTopic(topic.id, 'quiz')}
                          className="inline-flex items-center justify-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
                          title="Klausur-Quiz starten"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {topic.quiz.length}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* All Topics Grid Overview */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                Alle {totalTopics} Vorlesungsthemen & Skripte ({activeSubject.name})
              </h3>
              <span className="hidden sm:inline text-xs text-zinc-500">
                Status direkt per Klick umschaltbar
              </span>
            </div>

            <div className="space-y-2.5">
              {topics.map((topic) => {
                const st = progress.topicStatus[topic.id] || 'open';
                const quizScore = progress.quizScores[topic.id];
                const easyTopicCards = topic.flashcards.filter(
                  (fc) => progress.flashcardRatings[fc.id] === 'easy'
                ).length;

                return (
                  <div
                    key={topic.id}
                    className="group rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 p-4 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div
                      onClick={() => onOpenTopic(topic.id, 'sheet')}
                      className="cursor-pointer flex-1 min-w-0"
                    >
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                          #{String(topic.number).padStart(2, '0')}
                        </span>
                        <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {topic.title}
                        </h4>
                        <span className="text-xs text-zinc-400 hidden sm:inline">
                          · {topic.subtitle}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 mt-2 text-xs text-zinc-500 flex-wrap">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {topic.estimatedMinutes} Min.
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5" />
                          {topic.sourcePdf}{topic.slideRange ? ` (${topic.slideRange})` : ''}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5" />
                          {easyTopicCards}/{topic.flashcards.length} Flashcards sicher
                        </span>
                        {quizScore && (
                          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                            <HelpCircle className="w-3.5 h-3.5" />
                            Quiz: {quizScore.score}/{quizScore.total}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 flex-wrap">
                      <select
                        value={st}
                        onChange={(e) =>
                          onUpdateTopicStatus(topic.id, e.target.value as TopicStatus)
                        }
                        className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${STATUS_CONFIG[st].badgeClass}`}
                      >
                        <option value="open">⚪ Offen</option>
                        <option value="in_progress">🟡 In Arbeit</option>
                        <option value="learned">🟢 Gelernt</option>
                        <option value="review">🔴 Muss wiederholt werden</option>
                      </select>

                      <button
                        onClick={() => onOpenTopic(topic.id, 'sheet')}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:opacity-90 transition-opacity"
                      >
                        Öffnen
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
