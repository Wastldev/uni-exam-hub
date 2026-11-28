import React from 'react';
import { Calendar, ShieldAlert, CheckCircle2, Clock, BookOpen, RefreshCw } from 'lucide-react';
import { Subject, Topic, TopicStatus, UserProgressState } from '../content/types';
import { STATUS_CONFIG } from '../utils/storage';

interface StudyPlanViewProps {
  subject: Subject;
  progress: UserProgressState;
  onUpdateExamDate: (subjectId: string, date: string) => void;
  onUpdateBufferDays: (subjectId: string, days: number) => void;
  onUpdateTopicStatus: (topicId: string, status: TopicStatus) => void;
  onOpenTopic: (topicId: string) => void;
}

interface PlanDaySlot {
  dateStr: string;
  formattedDate: string;
  dayIndex: number;
  isBufferDay: boolean;
  isExamDay: boolean;
  topics: Topic[];
}

export const StudyPlanView: React.FC<StudyPlanViewProps> = ({
  subject,
  progress,
  onUpdateExamDate,
  onUpdateBufferDays,
  onUpdateTopicStatus,
  onOpenTopic,
}) => {
  const examDateStr = progress.examDates[subject.id] || subject.defaultExamDate;
  const bufferDays = progress.bufferDays[subject.id] ?? 3;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const examDate = new Date(examDateStr + 'T00:00:00');

  const diffDays = Math.max(
    1,
    Math.ceil((examDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  );

  // Topics to schedule (prioritize unlearned or review topics, but also show where learned topics sit)
  const unlearnedTopics = subject.topics.filter(
    (t) => (progress.topicStatus[t.id] || 'open') !== 'learned'
  );
  const learnedTopics = subject.topics.filter(
    (t) => progress.topicStatus[t.id] === 'learned'
  );

  const effectiveBuffer = Math.min(bufferDays, Math.max(0, diffDays - 1));
  const activeStudyWindow = Math.max(1, diffDays - effectiveBuffer);

  // Build day slots: if exam is very far in the future (e.g. > 30 days), group into logical study milestones up to exam
  const totalSlotsToShow = Math.min(diffDays, Math.max(unlearnedTopics.length + effectiveBuffer, 10));
  const stepDays = Math.max(1, Math.floor(activeStudyWindow / Math.max(1, totalSlotsToShow - effectiveBuffer)));

  const studySlotsCount = Math.max(1, totalSlotsToShow - effectiveBuffer);
  const slots: PlanDaySlot[] = [];

  for (let i = 0; i < studySlotsCount; i++) {
    const slotDate = new Date(today);
    slotDate.setDate(today.getDate() + i * stepDays);
    slots.push({
      dateStr: slotDate.toISOString().slice(0, 10),
      formattedDate: slotDate.toLocaleDateString('de-DE', {
        weekday: 'short',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
      dayIndex: i + 1,
      isBufferDay: false,
      isExamDay: false,
      topics: [],
    });
  }

  // Distribute unlearned topics evenly across study slots
  unlearnedTopics.forEach((topic, idx) => {
    const targetSlot = Math.min(
      slots.length - 1,
      Math.floor((idx * slots.length) / Math.max(1, unlearnedTopics.length))
    );
    slots[targetSlot].topics.push(topic);
  });

  // Add buffer / repetition days before exam
  for (let b = effectiveBuffer; b >= 1; b--) {
    const bufDate = new Date(examDate);
    bufDate.setDate(examDate.getDate() - b);
    slots.push({
      dateStr: bufDate.toISOString().slice(0, 10),
      formattedDate: bufDate.toLocaleDateString('de-DE', {
        weekday: 'short',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
      dayIndex: slots.length + 1,
      isBufferDay: true,
      isExamDay: false,
      topics: [],
    });
  }

  // Add exam day itself
  slots.push({
    dateStr: examDateStr,
    formattedDate: examDate.toLocaleDateString('de-DE', {
      weekday: 'long',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }),
    dayIndex: slots.length + 1,
    isBufferDay: false,
    isExamDay: true,
    topics: [],
  });

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Dynamischer Lernplan · {subject.name}
            </span>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">
              Automatische Themenverteilung bis zur Klausur
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Offene und zu wiederholende Themen werden automatisch auf deine verbleibenden Lerntage verteilt – inklusive reservierter Puffer- & Generalprobentage vor der Klausur.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <div>
              <label className="block text-[11px] text-zinc-500 mb-1">Prüfungstermin</label>
              <input
                type="date"
                value={examDateStr}
                onChange={(e) => onUpdateExamDate(subject.id, e.target.value)}
                className="text-xs font-mono bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg px-2.5 py-1.5 text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-[11px] text-zinc-500 mb-1">Puffertage</label>
              <input
                type="number"
                min={0}
                max={14}
                value={bufferDays}
                onChange={(e) =>
                  onUpdateBufferDays(subject.id, Math.max(0, parseInt(e.target.value || '0', 10)))
                }
                className="w-20 text-xs font-mono bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg px-2.5 py-1.5 text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>
        </div>

        {/* Already Learned Summary */}
        {learnedTopics.length > 0 && (
          <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              Bereits {learnedTopics.length} von {subject.topics.length} Themen als „Gelernt“ abgeschlossen (aus den Tages-Slots entfernt).
            </span>
          </div>
        )}
      </div>

      {/* Timeline */}
      <div className="space-y-3">
        {slots.map((slot) => {
          if (slot.isExamDay) {
            return (
              <div
                key={`exam-${slot.dateStr}`}
                className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white p-5 shadow-md flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white/15">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-indigo-100">
                      Prüfungstag · {slot.formattedDate}
                    </div>
                    <h3 className="text-base font-bold mt-0.5">
                      Abschlussprüfung: {subject.name} ({subject.shortName})
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono bg-white/20 px-3 py-1 rounded-full">
                  Ziel erreicht
                </span>
              </div>
            );
          }

          if (slot.isBufferDay) {
            return (
              <div
                key={`buffer-${slot.dateStr}-${slot.dayIndex}`}
                className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300">
                    <RefreshCw className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-amber-700 dark:text-amber-400">
                      {slot.formattedDate} · Puffer- & Wiederholungstag
                    </div>
                    <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      Generalprobe: Alle „Schwer“-Flashcards, Klausur-Quiz & rote Themen wiederholen
                    </h4>
                  </div>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 self-start sm:self-auto">
                  Kein neuer Stoff
                </span>
              </div>
            );
          }

          if (slot.topics.length === 0) return null;

          return (
            <div
              key={`slot-${slot.dateStr}-${slot.dayIndex}`}
              className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300">
                    Etappe {slot.dayIndex}
                  </span>
                  <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
                    {slot.formattedDate}
                  </span>
                </div>
                <span className="text-xs text-zinc-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />~
                  {slot.topics.reduce((acc, t) => acc + t.estimatedMinutes, 0)} Min. Lernzeit
                </span>
              </div>

              <div className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
                {slot.topics.map((topic) => {
                  const st = progress.topicStatus[topic.id] || 'open';
                  return (
                    <div
                      key={topic.id}
                      className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-zinc-400">
                            Kap. {String(topic.number).padStart(2, '0')}
                          </span>
                          <button
                            onClick={() => onOpenTopic(topic.id)}
                            className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 text-left truncate"
                          >
                            {topic.title}
                          </button>
                        </div>
                        <p className="text-xs text-zinc-500 mt-0.5 line-clamp-1">
                          {topic.subtitle} ({topic.estimatedMinutes} Min.)
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={st}
                          onChange={(e) =>
                            onUpdateTopicStatus(topic.id, e.target.value as TopicStatus)
                          }
                          className={`text-xs font-medium px-2.5 py-1 rounded-lg border cursor-pointer ${STATUS_CONFIG[st].badgeClass}`}
                        >
                          <option value="open">⚪ Offen</option>
                          <option value="in_progress">🟡 In Arbeit</option>
                          <option value="learned">🟢 Gelernt</option>
                          <option value="review">🔴 Wiederholen</option>
                        </select>

                        <button
                          onClick={() => onOpenTopic(topic.id)}
                          className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300"
                          title="Lernzettel öffnen"
                        >
                          <BookOpen className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
