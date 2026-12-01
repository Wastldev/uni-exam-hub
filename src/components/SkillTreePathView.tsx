import React from 'react';
import {
  Sparkles,
  Flame,
  CheckCircle2,
  Lock,
  ChevronRight,
  Trophy,
  BookOpen,
  ArrowRight,
  Brain,
} from 'lucide-react';
import { ExamSubject, ExamTopic } from '../content/types';
import { useProfile } from '../context/ProfileContext';
import { calculateLevel } from '../utils/gamification';

interface SkillTreePathViewProps {
  subject: ExamSubject;
  onSelectTopic: (topicId: string) => void;
}

export const SkillTreePathView: React.FC<SkillTreePathViewProps> = ({
  subject,
  onSelectTopic,
}) => {
  const { progress } = useProfile();
  const xp = progress.xp || 0;
  const levelInfo = calculateLevel(xp);
  const streak = progress.streak || 1;

  // Horizontal zig-zag offsets for visual Duolingo tree path
  const getOffsetClass = (index: number) => {
    const cycle = index % 4;
    if (cycle === 0) return 'translate-x-0';
    if (cycle === 1) return 'translate-x-12 sm:translate-x-20';
    if (cycle === 2) return 'translate-x-0';
    return '-translate-x-12 sm:-translate-x-20';
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-4 sm:py-6 px-1 sm:px-4 overflow-x-hidden">
      {/* Gamified Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950/60 via-zinc-900 to-zinc-950 border border-indigo-500/30 p-6 sm:p-8 mb-10 shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Duolingo-Modus aktiv
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <span>{subject.name}</span>
            </h2>
            <p className="text-sm text-zinc-400 max-w-xl">
              Gehe deinen persönlichen Lernpfad von Lerneinheit zu Lerneinheit durch. Schließe Stationen ab, um die nächste freizuschalten und XP zu sammeln!
            </p>
          </div>

          <div className="flex items-center gap-3 bg-zinc-900/80 border border-zinc-800 p-3 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Flame className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-xs text-zinc-400 font-medium">Aktueller Streak</div>
              <div className="text-lg font-bold text-zinc-100 flex items-center gap-1.5">
                {streak} Tage in Folge 🔥
              </div>
            </div>
          </div>
        </div>

        {/* Daily XP Target Bar */}
        <div className="mt-6 pt-5 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-indigo-400" />
            <span>
              Heutiges Tagesziel:{' '}
              <strong className="text-zinc-200">
                {progress.dailyXpToday || 0} / {progress.dailyGoalXp || 100} XP
              </strong>
            </span>
          </div>
          <div className="w-full sm:w-48 bg-zinc-800 h-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(
                  100,
                  Math.round(
                    ((progress.dailyXpToday || 0) /
                      (progress.dailyGoalXp || 100)) *
                      100
                  )
                )}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Visueller Duolingo-Lernpfad */}
      <div className="relative flex flex-col items-center">
        {/* Durchgehende gestrichelte Pfadlinie im Hintergrund */}
        <div className="absolute top-10 bottom-10 w-1 bg-gradient-to-b from-indigo-500/30 via-emerald-500/30 to-zinc-700/30 -z-0 rounded-full border-r-2 border-dashed border-zinc-700/60" />

        <div className="w-full space-y-12 relative z-10">
          {subject.topics.map((topic: ExamTopic, index: number) => {
            const status = progress.topicStatus[topic.id] || 'open';
            const isLearned = status === 'learned';
            const isInProgress = status === 'in_progress';
            const quizScore = progress.quizScores[topic.id];
            const isPerfect =
              quizScore && quizScore.score === quizScore.total && quizScore.total > 0;

            // Vorherige Station abgeschlossen?
            const prevTopic = subject.topics[index - 1];
            const prevStatus = prevTopic
              ? progress.topicStatus[prevTopic.id] || 'open'
              : 'learned';
            const isLocked = index > 0 && prevStatus === 'open';

            return (
              <div
                key={topic.id}
                className={`flex flex-col items-center transition-all duration-300 transform ${getOffsetClass(
                  index
                )}`}
              >
                {/* Station Node Button */}
                <button
                  type="button"
                  onClick={() => onSelectTopic(topic.id)}
                  className={`group relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 ${
                    isLearned
                      ? 'bg-gradient-to-br from-emerald-500 to-teal-700 border-emerald-300/60 text-white shadow-emerald-500/30'
                      : isInProgress
                      ? 'bg-gradient-to-br from-indigo-500 to-violet-700 border-indigo-300/80 text-white shadow-indigo-500/40 ring-4 ring-indigo-500/20 animate-pulse'
                      : isLocked
                      ? 'bg-zinc-800/80 border-zinc-700 text-zinc-500 hover:border-zinc-600'
                      : 'bg-zinc-900 border-indigo-500/50 text-indigo-400 hover:border-indigo-400'
                  }`}
                >
                  {/* Status Icon */}
                  {isLearned ? (
                    <CheckCircle2 className="w-9 h-9 sm:w-10 sm:h-10 text-white" />
                  ) : isLocked ? (
                    <Lock className="w-7 h-7 sm:w-8 sm:h-8 text-zinc-500" />
                  ) : (
                    <div className="flex flex-col items-center">
                      <span className="text-xl sm:text-2xl font-black">
                        {topic.number}
                      </span>
                    </div>
                  )}

                  {/* Star / Perfect Badge */}
                  {isPerfect && (
                    <div className="absolute -top-1 -right-1 bg-amber-400 text-zinc-950 p-1 rounded-full shadow-lg border border-amber-200">
                      <Trophy className="w-4 h-4 fill-current" />
                    </div>
                  )}

                  {/* Pulsing Active Ring if In Progress */}
                  {isInProgress && (
                    <span className="absolute -inset-1.5 rounded-full border-2 border-indigo-400/80 animate-ping pointer-events-none" />
                  )}
                </button>

                {/* Topic Info Tag below the Node */}
                <div
                  onClick={() => onSelectTopic(topic.id)}
                  className="mt-3 cursor-pointer group/card flex flex-col items-center text-center max-w-xs bg-zinc-900/90 hover:bg-zinc-800/90 border border-zinc-800 hover:border-indigo-500/40 px-4 py-2.5 rounded-2xl shadow-lg transition-all"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                    <span>Lerneinheit {topic.number}</span>
                    {topic.mathProblems && topic.mathProblems.length > 0 && (
                      <span className="text-emerald-400">• mit Trainer</span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-zinc-100 group-hover/card:text-indigo-300 transition-colors line-clamp-1">
                    {topic.title}
                  </h3>
                  <div className="text-[11px] text-zinc-400 flex items-center gap-2 mt-0.5">
                    <span>~{topic.estimatedMinutes} Min.</span>
                    <span>•</span>
                    <span
                      className={
                        isLearned
                          ? 'text-emerald-400 font-medium'
                          : isInProgress
                          ? 'text-indigo-400 font-medium'
                          : 'text-zinc-500'
                      }
                    >
                      {isLearned
                        ? '1,0 Bereit ★'
                        : isInProgress
                        ? 'In Arbeit'
                        : 'Offen'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
