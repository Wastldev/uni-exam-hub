import React, { useState } from 'react';
import {
  BookOpen,
  Layers,
  HelpCircle,
  Printer,
  Clock,
  FileText,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  XCircle,
  RotateCcw,
  StickyNote,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  Topic,
  TopicStatus,
  FlashcardRating,
  StudySection,
  MathProblemSelfRating,
  Subject,
} from '../content/types';
import {
  STATUS_CONFIG,
  FLASHCARD_RATING_CONFIG,
  FlashcardRatingOrUnrated,
} from '../utils/storage';
import { RichText, FormulaBlock } from './RichText';
import { CodeViewer } from './CodeViewer';
import { MathProblemTrainer } from './MathProblemTrainer';
import { FormulaCheatSheet } from './FormulaCheatSheet';
import { Flame } from 'lucide-react';

interface TopicDetailViewProps {
  topic: Topic;
  subject: Subject;
  activeTab: 'sheet' | 'flashcards' | 'quiz' | 'trainer' | 'formulas';
  onTabChange: (tab: 'sheet' | 'flashcards' | 'quiz' | 'trainer' | 'formulas') => void;
  status: TopicStatus;
  onUpdateStatus: (status: TopicStatus) => void;
  flashcardRatings: Record<string, FlashcardRating>;
  onRateFlashcard: (cardId: string, rating: FlashcardRating) => void;
  onSaveQuizScore: (correct: number, total: number) => void;
  mathProblemRatings: Record<string, MathProblemSelfRating>;
  onRateMathProblem: (problemId: string, rating: MathProblemSelfRating) => void;
  note: string;
  onUpdateNote: (note: string) => void;
  onPrevTopic?: () => void;
  onNextTopic?: () => void;
}

const SECTION_BADGE: Record<
  NonNullable<StudySection['badge']>,
  { label: string; className: string }
> = {
  Definition: {
    label: 'Definition',
    className:
      'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70',
  },
  Kernaussage: {
    label: 'Kernaussage',
    className:
      'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70',
  },
  Beispiel: {
    label: 'Schritt-für-Schritt-Beispiel',
    className:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
  },
  Klausurfalle: {
    label: 'Typische Klausurfalle',
    className:
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70',
  },
  Merksatz: {
    label: 'Merksatz',
    className:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
  },
  Algorithmus: {
    label: 'Algorithmus & Ablauf',
    className:
      'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/70',
  },
  Übung: {
    label: 'Übungsblatt & Musterlösung',
    className:
      'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/70',
  },
  Kochrezept: {
    label: 'Klausur-Kochrezept (Schritt-für-Schritt)',
    className:
      'bg-amber-50 text-amber-900 border-amber-300 dark:bg-amber-950/80 dark:text-amber-200 dark:border-amber-700',
  },
  Bonusfrage: {
    label: '1,0-Bonusfrage & Kniff',
    className:
      'bg-purple-50 text-purple-900 border-purple-300 dark:bg-purple-950/80 dark:text-purple-200 dark:border-purple-700',
  },
};

export const TopicDetailView: React.FC<TopicDetailViewProps> = ({
  topic,
  subject,
  activeTab,
  onTabChange,
  status,
  onUpdateStatus,
  flashcardRatings,
  onRateFlashcard,
  onSaveQuizScore,
  mathProblemRatings,
  onRateMathProblem,
  note,
  onUpdateNote,
  onPrevTopic,
  onNextTopic,
}) => {
  // Flashcard state
  const [cardFilter, setCardFilter] = useState<'all' | FlashcardRatingOrUnrated>('all');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<Record<string, boolean>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);

  const filteredCards = topic.flashcards.filter((c) => {
    if (cardFilter === 'all') return true;
    const r: FlashcardRatingOrUnrated = flashcardRatings[c.id] || 'unrated';
    return r === cardFilter;
  });

  const activeCard = filteredCards[currentCardIndex] || filteredCards[0];

  const handleRateAndAdvance = (cardId: string, rating: FlashcardRating) => {
    onRateFlashcard(cardId, rating);
    setIsFlipped(false);
    if (currentCardIndex < filteredCards.length - 1) {
      setCurrentCardIndex((i) => i + 1);
    }
  };

  const handleSelectQuizOption = (qId: string, optIdx: number) => {
    if (submittedQuestions[qId]) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    setSubmittedQuestions((prev) => {
      const next = { ...prev, [qId]: true };
      if (Object.keys(next).length === topic.quiz.length) {
        // Compute total score
        const correctCount = topic.quiz.filter((q) => {
          const ans = q.id === qId ? optIdx : selectedAnswers[q.id];
          return ans === q.correctIndex;
        }).length;
        onSaveQuizScore(correctCount, topic.quiz.length);
        setQuizCompleted(true);
      }
      return next;
    });
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setSubmittedQuestions({});
    setQuizCompleted(false);
  };

  return (
    <div className="space-y-6 print-full-width">
      {/* Topic Header */}
      <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300">
              Kapitel {String(topic.number).padStart(2, '0')}
            </span>
            <span className="text-xs text-zinc-500 inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />~{topic.estimatedMinutes} Min.
            </span>
            <span className="text-xs text-zinc-500 inline-flex items-center gap-1">
              <FileText className="w-3.5 h-3.5" />
              Quelle: {topic.sourcePdf}{topic.slideRange ? ` (${topic.slideRange})` : ''}
            </span>
          </div>

          <div className="flex items-center gap-2 no-print">
            <select
              value={status}
              onChange={(e) => onUpdateStatus(e.target.value as TopicStatus)}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${STATUS_CONFIG[status].badgeClass}`}
            >
              <option value="open">⚪ Offen</option>
              <option value="in_progress">🟡 In Arbeit</option>
              <option value="learned">🟢 Gelernt</option>
              <option value="review">🔴 Muss wiederholt werden</option>
            </select>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
              title="Lernzettel als PDF drucken / exportieren"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PDF / Drucken</span>
            </button>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 mt-3">
          {topic.title}
        </h1>
        <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mt-0.5">
          {topic.subtitle}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
          {topic.summary}
        </p>

        {/* Sub-Navigation Tabs */}
        <div className="grid grid-cols-3 sm:flex sm:items-center gap-1.5 sm:gap-2 mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 no-print">
          <button
            onClick={() => onTabChange('sheet')}
            className={`inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'sheet'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">Lernzettel</span>
            <span className="hidden sm:inline">Lernzettel ({topic.sections.length} Abschnitte)</span>
          </button>

          <button
            onClick={() => {
              setCurrentCardIndex(0);
              setIsFlipped(false);
              onTabChange('flashcards');
            }}
            className={`inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'flashcards'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">Karten ({topic.flashcards.length})</span>
            <span className="hidden sm:inline">Karteikarten ({topic.flashcards.length})</span>
          </button>

          <button
            onClick={() => onTabChange('quiz')}
            className={`inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'quiz'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
            }`}
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">Quiz ({topic.quiz.length})</span>
            <span className="hidden sm:inline">Klausur-Quiz ({topic.quiz.length} Fragen)</span>
          </button>

          {/* Math Exercise Trainer Tab */}
          {topic.mathProblems && topic.mathProblems.length > 0 && (
            <button
              onClick={() => onTabChange('trainer')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'trainer'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200 dark:border-indigo-800/60'
              }`}
            >
              <Flame className="w-4 h-4 text-amber-400" />
              Aufgaben-Trainer ({topic.mathProblems.length})
            </button>
          )}

          {/* Formula Cheat-Sheet Tab (Kotonski) */}
          {subject.formulas && subject.formulas.length > 0 && (
            <button
              onClick={() => onTabChange('formulas')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'formulas'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm'
                  : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
              }`}
            >
              <BookOpen className="w-4 h-4 text-indigo-400" />
              Formelsammlung ({subject.formulas.length})
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: LERNZETTEL */}
      {activeTab === 'sheet' && (
        <div className="space-y-5">
          {/* Quick Table of Contents */}
          <div className="rounded-xl bg-zinc-100/80 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 p-4 no-print">
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
              Inhaltsverzeichnis dieses Lernzettels
            </div>
            <div className="flex flex-wrap gap-2">
              {topic.sections.map((sec, idx) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-indigo-400 transition-colors"
                >
                  {idx + 1}. {sec.title}
                </a>
              ))}
            </div>
          </div>

          {/* Sections */}
          {topic.sections.map((sec, idx) => {
            const badgeKey = sec.badge || 'Kernaussage';
            const badge = SECTION_BADGE[badgeKey];
            const isPitfall = sec.badge === 'Klausurfalle';

            return (
              <section
                key={sec.id}
                id={sec.id}
                className={`rounded-2xl bg-white dark:bg-zinc-900 border p-5 sm:p-6 print-break-inside-avoid transition-colors ${
                  isPitfall
                    ? 'border-rose-300 dark:border-rose-900/80'
                    : 'border-zinc-200 dark:border-zinc-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">
                    Abschnitt {idx + 1} / {topic.sections.length}
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
                  {sec.title}
                </h2>

                {/* Intuitive Intro ("Worum geht's eigentlich?") */}
                {sec.intuitiveIntro && (
                  <div className="mb-4 rounded-xl p-3.5 bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-transparent border border-amber-500/20 text-zinc-800 dark:text-zinc-200 text-xs sm:text-sm">
                    <div className="flex items-center gap-1.5 font-bold text-amber-600 dark:text-amber-400 mb-1">
                      <span>💡 Worum geht's eigentlich? (Intuitiv)</span>
                    </div>
                    <RichText content={sec.intuitiveIntro} />
                  </div>
                )}

                <RichText content={sec.content} />

                {/* Deep-Dive Collapsible Boxes */}
                {sec.deepDives && sec.deepDives.length > 0 && (
                  <div className="mt-4 space-y-2.5">
                    {sec.deepDives.map((dd) => (
                      <details
                        key={dd.id}
                        className="group rounded-xl border border-indigo-500/20 bg-indigo-500/5 overflow-hidden transition-all"
                      >
                        <summary className="cursor-pointer select-none px-4 py-3 text-xs sm:text-sm font-bold text-indigo-700 dark:text-indigo-300 flex items-center justify-between hover:bg-indigo-500/10">
                          <span className="flex items-center gap-2">
                            <span>🔍 {dd.badge || 'Deep-Dive'}:</span>
                            <span>{dd.title}</span>
                          </span>
                          <span className="text-xs transition-transform group-open:rotate-90">▶</span>
                        </summary>
                        <div className="px-4 py-3 border-t border-indigo-500/20 text-xs sm:text-sm bg-white/50 dark:bg-zinc-900/60">
                          <RichText content={dd.content} />
                        </div>
                      </details>
                    ))}
                  </div>
                )}

                {/* Klausurfallen Boxes */}
                {sec.examTraps && sec.examTraps.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {sec.examTraps.map((trap, tIdx) => (
                      <div
                        key={tIdx}
                        className="rounded-xl p-3.5 bg-rose-500/10 border border-rose-500/30 text-rose-900 dark:text-rose-200 text-xs sm:text-sm flex items-start gap-2.5"
                      >
                        <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-rose-600 dark:text-rose-400 font-bold mb-0.5">
                            Achtung Klausurfalle!
                          </strong>
                          <RichText content={trap} className="!space-y-0" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 1,0 Bonus Tips */}
                {sec.bonusTips && sec.bonusTips.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {sec.bonusTips.map((tip, bIdx) => (
                      <div
                        key={bIdx}
                        className="rounded-xl p-3.5 bg-purple-500/10 border border-purple-500/30 text-purple-900 dark:text-purple-200 text-xs sm:text-sm flex items-start gap-2.5"
                      >
                        <Sparkles className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-purple-600 dark:text-purple-300 font-bold mb-0.5">
                            🎯 1,0-Bonusfrage / Prof-Geheimtipp:
                          </strong>
                          <RichText content={tip} className="!space-y-0" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quick-Check Mini Question */}
                {sec.quickCheck && (
                  <div className="mt-5 rounded-2xl p-4 bg-zinc-100/80 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Quick-Check (Verständnis prüfen)
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold">
                        +15 XP
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
                      <RichText content={sec.quickCheck.question} />
                    </div>
                    <div className="space-y-1.5">
                      {sec.quickCheck.options.map((opt, optIdx) => (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            if (optIdx === sec.quickCheck!.correctIndex) {
                              alert('Richtig! 🎉 +15 XP');
                            } else {
                              alert(`Leider falsch. Erklärung: ${sec.quickCheck!.explanation}`);
                            }
                          }}
                          className="w-full text-left px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-emerald-500/5 transition"
                        >
                          <span className="font-mono mr-2 font-bold">{String.fromCharCode(65 + optIdx)})</span>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Formula */}
                {sec.formula && (
                  <div className="mt-4">
                    <FormulaBlock formula={sec.formula} />
                  </div>
                )}

                {/* Table */}
                {sec.table && (
                  <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-zinc-100/90 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 border-b border-zinc-200 dark:border-zinc-700">
                          {sec.table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="py-2.5 px-3.5 font-semibold">
                              <RichText content={h} className="!space-y-0" />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200/70 dark:divide-zinc-800">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="py-2 px-3.5 text-zinc-700 dark:text-zinc-300 font-mono text-xs"
                              >
                                <RichText content={cell} className="!space-y-0" />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Code Blocks */}
                {sec.codeBlocks && sec.codeBlocks.length > 0 && (
                  <div className="mt-4 space-y-3">
                    {sec.codeBlocks.map((cb, cbIdx) => (
                      <CodeViewer key={cbIdx} block={cb} />
                    ))}
                  </div>
                )}

                {/* Key Takeaway Callout */}
                {sec.keyTakeaway && (
                  <div
                    className={`mt-5 rounded-xl p-3.5 border flex items-start gap-3 ${
                      isPitfall
                        ? 'bg-rose-50/70 border-rose-200 text-rose-900 dark:bg-rose-950/30 dark:border-rose-900/70 dark:text-rose-200'
                        : 'bg-indigo-50/70 border-indigo-200 text-indigo-900 dark:bg-indigo-950/30 dark:border-indigo-900/70 dark:text-indigo-200'
                    }`}
                  >
                    {isPitfall ? (
                      <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                    )}
                    <div className="text-xs sm:text-sm font-medium">
                      <span className="font-bold mr-1.5">
                        {isPitfall ? 'Klausur-Warnung:' : 'Merksatz:'}
                      </span>
                      <RichText content={sec.keyTakeaway} className="inline !space-y-0" />
                    </div>
                  </div>
                )}
              </section>
            );
          })}

          {/* Personal Notes Field per Topic */}
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6 print-break-inside-avoid">
            <div className="flex items-center justify-between mb-2.5">
              <label
                htmlFor={`notes-${topic.id}`}
                className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2"
              >
                <StickyNote className="w-4 h-4 text-amber-500" />
                Eigene Notizen, Ergänzungen & Fragen an Prof. Wamser
              </label>
              <span className="text-[11px] text-zinc-400">
                Wird automatisch im Browser gespeichert
              </span>
            </div>
            <textarea
              id={`notes-${topic.id}`}
              rows={4}
              value={note}
              onChange={(e) => onUpdateNote(e.target.value)}
              placeholder="Notiere dir hier eigene Eselsbrücken, offene Fragen für die nächste Vorlesung oder eigene Klausur-Hinweise..."
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 p-3.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>
      )}

      {/* TAB 2: FLASHCARDS */}
      {activeTab === 'flashcards' && (
        <div className="space-y-5">
          {/* Filter Bar */}
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 flex-wrap">
              {(
                [
                  { key: 'all', label: `Alle (${topic.flashcards.length})` },
                  {
                    key: 'unrated',
                    label: `Neu (${
                      topic.flashcards.filter(
                        (c) => !flashcardRatings[c.id]
                      ).length
                    })`,
                  },
                  {
                    key: 'hard',
                    label: `Schwer (${
                      topic.flashcards.filter((c) => flashcardRatings[c.id] === 'hard').length
                    })`,
                  },
                  {
                    key: 'medium',
                    label: `Mittel (${
                      topic.flashcards.filter((c) => flashcardRatings[c.id] === 'medium').length
                    })`,
                  },
                  {
                    key: 'easy',
                    label: `Leicht (${
                      topic.flashcards.filter((c) => flashcardRatings[c.id] === 'easy').length
                    })`,
                  },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    setCardFilter(item.key);
                    setCurrentCardIndex(0);
                    setIsFlipped(false);
                  }}
                  className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
                    cardFilter === item.key
                      ? 'bg-indigo-600 text-white'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {filteredCards.length > 0 && (
              <span className="text-xs font-mono text-zinc-500">
                Karte {Math.min(currentCardIndex + 1, filteredCards.length)} von{' '}
                {filteredCards.length}
              </span>
            )}
          </div>

          {!activeCard ? (
            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-10 text-center space-y-3">
              <p className="text-sm text-zinc-500">
                Keine Karteikarten in diesem Filter vorhanden.
              </p>
              <button
                onClick={() => {
                  setCardFilter('all');
                  setCurrentCardIndex(0);
                }}
                className="text-xs font-semibold px-3.5 py-2 rounded-lg bg-indigo-600 text-white"
              >
                Alle Karten anzeigen
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Interactive 3D Flip Card */}
              <div
                onClick={() => setIsFlipped((f) => !f)}
                className="cursor-pointer select-none [perspective:1400px]"
              >
                <div
                  className={`relative grid min-h-[260px] w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] ${
                    isFlipped ? '[transform:rotateX(180deg)]' : ''
                  }`}
                >
                  {/* FRONT FACE: Question */}
                  <div className="[grid-area:1/1] [backface-visibility:hidden] rounded-2xl bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-600 p-6 sm:p-10 flex flex-col justify-between transition-colors shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        Frage (Active Recall)
                      </span>
                      <span
                        className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                          FLASHCARD_RATING_CONFIG[
                            flashcardRatings[activeCard.id] || 'unrated'
                          ].badgeClass
                        }`}
                      >
                        {
                          FLASHCARD_RATING_CONFIG[
                            flashcardRatings[activeCard.id] || 'unrated'
                          ].label
                        }
                      </span>
                    </div>

                    <div className="my-6">
                      <div className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">
                        <RichText content={activeCard.question} />
                      </div>
                    </div>

                    <div className="text-center text-xs text-zinc-400">
                      Klicke auf die Karte, um sie umzudrehen
                    </div>
                  </div>

                  {/* BACK FACE: Answer */}
                  <div className="[grid-area:1/1] [backface-visibility:hidden] [transform:rotateX(180deg)] rounded-2xl bg-white dark:bg-zinc-900 border-2 border-indigo-300 dark:border-indigo-700/80 hover:border-indigo-400 dark:hover:border-indigo-500 p-6 sm:p-10 flex flex-col justify-between transition-colors shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        Antwort & Erklärung
                      </span>
                      <span
                        className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                          FLASHCARD_RATING_CONFIG[
                            flashcardRatings[activeCard.id] || 'unrated'
                          ].badgeClass
                        }`}
                      >
                        {
                          FLASHCARD_RATING_CONFIG[
                            flashcardRatings[activeCard.id] || 'unrated'
                          ].label
                        }
                      </span>
                    </div>

                    <div className="my-6 space-y-3">
                      <div className="text-xs text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-2">
                        <RichText content={activeCard.question} />
                      </div>
                      <div className="text-base sm:text-lg text-zinc-900 dark:text-zinc-100 font-medium">
                        <RichText content={activeCard.answer} />
                      </div>
                    </div>

                    <div className="text-center text-xs text-zinc-400">
                      Bewerte unten, wie gut du die Antwort wusstest (Spaced Repetition)
                    </div>
                  </div>
                </div>
              </div>

              {/* Self-Assessment Controls */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    disabled={currentCardIndex === 0}
                    onClick={() => {
                      setIsFlipped(false);
                      setCurrentCardIndex((i) => Math.max(0, i - 1));
                    }}
                    className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 disabled:opacity-40 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    disabled={currentCardIndex >= filteredCards.length - 1}
                    onClick={() => {
                      setIsFlipped(false);
                      setCurrentCardIndex((i) =>
                        Math.min(filteredCards.length - 1, i + 1)
                      );
                    }}
                    className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 disabled:opacity-40 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2.5 w-full sm:w-auto">
                  {(['hard', 'medium', 'easy'] as const).map((rating) => (
                    <button
                      key={rating}
                      onClick={() => handleRateAndAdvance(activeCard.id, rating)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${FLASHCARD_RATING_CONFIG[rating].btnClass}`}
                    >
                      {FLASHCARD_RATING_CONFIG[rating].label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: QUIZ / KLAUSURMODUS */}
      {activeTab === 'quiz' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                Übungs-Quiz & Klausurmodus: {topic.title}
              </h3>
              <p className="text-xs text-zinc-500">
                Wähle eine Antwort aus, um sofort die Auswertung und Erklärung zu erhalten.
              </p>
            </div>
            <button
              onClick={handleResetQuiz}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Quiz zurücksetzen
            </button>
          </div>

          {quizCompleted && (
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 p-5 flex items-center justify-between">
              <div>
                <div className="text-xs font-mono uppercase text-emerald-700 dark:text-emerald-300">
                  Klausur-Auswertung abgeschlossen
                </div>
                <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
                  Du hast{' '}
                  {
                    topic.quiz.filter(
                      (q) => selectedAnswers[q.id] === q.correctIndex
                    ).length
                  }{' '}
                  von {topic.quiz.length} Fragen richtig beantwortet!
                </div>
              </div>
              <button
                onClick={() => onUpdateStatus('learned')}
                className="text-xs font-semibold px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white"
              >
                Thema als „Gelernt“ markieren
              </button>
            </div>
          )}

          <div className="space-y-4">
            {topic.quiz.map((q, qIdx) => {
              const isSubmitted = !!submittedQuestions[q.id];
              const selectedOpt = selectedAnswers[q.id];
              const isCorrect = selectedOpt === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-sans font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                      Frage {qIdx + 1} von {topic.quiz.length}
                    </span>
                    {isSubmitted && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          isCorrect
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Richtig
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" /> Falsch
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <div className="text-base sm:text-[17px] font-bold text-zinc-900 dark:text-zinc-100 leading-snug [&>div>p]:my-0">
                    <RichText content={q.question} />
                  </div>

                  {q.code && <CodeViewer block={q.code} />}

                  <div className="space-y-2.5">
                    {q.options.map((opt, optIdx) => {
                      let btnStyle =
                        'border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-600 bg-zinc-50/60 dark:bg-zinc-950/40 hover:bg-zinc-100/70 dark:hover:bg-zinc-900';
                      let badgeStyle =
                        'bg-zinc-200/80 dark:bg-zinc-800/90 text-zinc-700 dark:text-zinc-300 border-zinc-300/60 dark:border-zinc-700/80 group-hover:border-indigo-400/60 group-hover:text-indigo-600 dark:group-hover:text-indigo-400';

                      if (isSubmitted) {
                        if (optIdx === q.correctIndex) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                          badgeStyle =
                            'bg-emerald-600 text-white border-emerald-600';
                        } else if (optIdx === selectedOpt) {
                          btnStyle =
                            'border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                          badgeStyle =
                            'bg-rose-600 text-white border-rose-600';
                        } else {
                          btnStyle =
                            'border-zinc-200 dark:border-zinc-800/80 opacity-55';
                          badgeStyle =
                            'bg-zinc-200/60 dark:bg-zinc-800/60 text-zinc-500 border-transparent';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isSubmitted}
                          onClick={() => handleSelectQuizOption(q.id, optIdx)}
                          className={`group w-full text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-center gap-3.5 ${btnStyle}`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg border font-sans text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${badgeStyle}`}
                          >
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <div className="flex-1 font-medium text-zinc-800 dark:text-zinc-200 [&>div>p]:my-0">
                            <RichText content={opt} className="!space-y-0" />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {isSubmitted && (
                    <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 p-4 text-xs sm:text-sm">
                      <div className="font-bold text-zinc-900 dark:text-zinc-100 mb-1">
                        Erklärung zur Lösung:
                      </div>
                      <RichText content={q.explanation} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: AUFGABEN-TRAINER */}
      {activeTab === 'trainer' && topic.mathProblems && (
        <MathProblemTrainer
          problems={topic.mathProblems}
          ratings={mathProblemRatings}
          onRateProblem={onRateMathProblem}
        />
      )}

      {/* TAB 5: FORMELSAMMLUNG */}
      {activeTab === 'formulas' && subject.formulas && (
        <FormulaCheatSheet formulas={subject.formulas} />
      )}

      {/* Prev / Next Topic Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-zinc-800 no-print">
        {onPrevTopic ? (
          <button
            onClick={onPrevTopic}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 text-zinc-700 dark:text-zinc-300"
          >
            <ChevronLeft className="w-4 h-4" />
            Vorheriges Kapitel
          </button>
        ) : (
          <div />
        )}

        {onNextTopic ? (
          <button
            onClick={onNextTopic}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 text-zinc-700 dark:text-zinc-300"
          >
            Nächstes Kapitel
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};
