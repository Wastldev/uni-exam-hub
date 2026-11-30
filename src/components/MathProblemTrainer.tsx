import React, { useState } from 'react';
import { MathProblem, MathProblemSelfRating } from '../content/types';
import { RichText } from './RichText';
import {
  Lightbulb,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Filter,
  Check,
  AlertCircle,
  HelpCircle,
  Flame,
  Layers,
  BookOpen,
} from 'lucide-react';

interface MathProblemTrainerProps {
  problems: MathProblem[];
  ratings: Record<string, MathProblemSelfRating>;
  onRateProblem: (problemId: string, rating: MathProblemSelfRating) => void;
}

export const MathProblemTrainer: React.FC<MathProblemTrainerProps> = ({
  problems,
  ratings,
  onRateProblem,
}) => {
  const [filter, setFilter] = useState<'all' | 'retry' | 'unsolved'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [openHints, setOpenHints] = useState<Record<string, number>>({}); // problemId -> active hint level (1..4)
  const [userInputs, setUserInputs] = useState<Record<string, string>>({});
  const [validationResults, setValidationResults] = useState<Record<string, boolean | null>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [showScratchpad, setShowScratchpad] = useState<Record<string, boolean>>({});

  if (!problems || problems.length === 0) {
    return (
      <div className="text-center py-12 px-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-500">
        <Sparkles className="w-8 h-8 mx-auto mb-2 text-indigo-500 opacity-60" />
        <p className="text-sm font-semibold">Für dieses Kapitel sind noch keine Mathe-Aufgaben hinterlegt.</p>
      </div>
    );
  }

  // Filter problems
  const filteredProblems = problems.filter((p) => {
    const currentRating = ratings[p.id];
    if (filter === 'retry' && currentRating !== 'retry') return false;
    if (filter === 'unsolved' && currentRating !== undefined) return false;
    if (selectedDifficulty !== 'all' && p.difficulty !== selectedDifficulty) return false;
    return true;
  });

  const toggleHintLevel = (problemId: string, targetLevel: number) => {
    setOpenHints((prev) => {
      const current = prev[problemId] || 0;
      return {
        ...prev,
        [problemId]: current >= targetLevel ? targetLevel - 1 : targetLevel,
      };
    });
  };

  const handleValidateInput = (problem: MathProblem) => {
    const rawVal = userInputs[problem.id]?.trim();
    if (rawVal === undefined || rawVal === '') return;

    if (problem.shortAnswer === undefined) return;

    const expectedStr = String(problem.shortAnswer).trim().toLowerCase();
    const actualStr = rawVal.toLowerCase().replace(/\s+/g, '');

    let isCorrect = false;
    if (problem.tolerance !== undefined && !isNaN(Number(rawVal))) {
      const actualNum = parseFloat(rawVal.replace(',', '.'));
      const expectedNum = Number(problem.shortAnswer);
      isCorrect = Math.abs(actualNum - expectedNum) <= problem.tolerance;
    } else {
      isCorrect = actualStr === expectedStr.replace(/\s+/g, '');
    }

    setValidationResults((prev) => ({ ...prev, [problem.id]: isCorrect }));

    if (isCorrect) {
      onRateProblem(problem.id, 'mastered');
      // reveal final answer
      setOpenHints((prev) => ({ ...prev, [problem.id]: Math.max(prev[problem.id] || 0, 4) }));
    }
  };

  const retryCount = problems.filter((p) => ratings[p.id] === 'retry').length;
  const masteredCount = problems.filter((p) => ratings[p.id] === 'mastered').length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Bar with Stats & Filter */}
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400">
              <Flame className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              Interaktiver Aufgaben-Trainer
            </h3>
          </div>
          <p className="text-xs text-zinc-500 mt-0.5">
            Schritt-für-Schritt rechnen mit gestuftem Hint-System & Selbstüberprüfung.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              filter === 'all'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
          >
            Alle ({problems.length})
          </button>

          <button
            onClick={() => setFilter('retry')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              filter === 'retry'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/60'
            }`}
          >
            <RotateCcw className="w-3 h-3" />
            Nochmal rechnen ({retryCount})
          </button>

          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-2.5 py-1.5 rounded-xl text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 focus:outline-none"
          >
            <option value="all">Alle Stufen</option>
            <option value="Grundlagen">Grundlagen</option>
            <option value="Klausurniveau">Klausurniveau</option>
            <option value="Knifflig">Knifflig</option>
          </select>
        </div>
      </div>

      {/* List of Problems */}
      {filteredProblems.length === 0 ? (
        <div className="text-center py-10 px-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-500 text-xs">
          Keine Aufgaben für den aktuellen Filter gefunden.
        </div>
      ) : (
        filteredProblems.map((problem, idx) => {
          const currentHintLevel = openHints[problem.id] || 0;
          const userVal = userInputs[problem.id] || '';
          const isValid = validationResults[problem.id];
          const rating = ratings[problem.id];
          const isOpenPad = showScratchpad[problem.id] || false;

          const diffBadge = {
            Grundlagen: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
            Klausurniveau: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
            Knifflig: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
          }[problem.difficulty];

          return (
            <div
              key={problem.id}
              className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden"
            >
              {/* Problem Card Header */}
              <div className="p-4 sm:p-5 border-b border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 bg-zinc-50/50 dark:bg-zinc-800/30">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-zinc-400">
                    Aufgabe {idx + 1}
                  </span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${diffBadge}`}>
                    {problem.difficulty}
                  </span>
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    {problem.title}
                  </h4>
                </div>

                {/* Status Badge */}
                {rating && (
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      rating === 'mastered'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : rating === 'helped'
                        ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300'
                        : 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300'
                    }`}
                  >
                    {rating === 'mastered' && '✓ Sicher gelöst'}
                    {rating === 'helped' && '✦ Mit Hilfe gelöst'}
                    {rating === 'retry' && '↻ Nochmal rechnen'}
                  </span>
                )}
              </div>

              {/* Problem Statement Body */}
              <div className="p-4 sm:p-6 space-y-4">
                <div className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed font-normal">
                  <RichText content={problem.question} />
                </div>

                {/* Direct Verification Input (if short answer is defined) */}
                {problem.shortAnswer !== undefined && (
                  <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                      Ergebnis-Schnellcheck
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        placeholder="Ergebnis eingeben (z. B. 42 oder 1/2)..."
                        value={userVal}
                        onChange={(e) => {
                          setUserInputs((prev) => ({ ...prev, [problem.id]: e.target.value }));
                          setValidationResults((prev) => ({ ...prev, [problem.id]: null }));
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleValidateInput(problem);
                        }}
                        className="flex-1 px-3 py-2 rounded-xl text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => handleValidateInput(problem)}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors whitespace-nowrap"
                      >
                        Prüfen
                      </button>
                    </div>

                    {isValid === true && (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 pt-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Richtig gelöst! Großartige Arbeit.</span>
                      </div>
                    )}
                    {isValid === false && (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 pt-1">
                        <XCircle className="w-4 h-4" />
                        <span>Noch nicht ganz richtig. Nutze die Tipps unten für den Ansatz!</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Optional Scratchpad toggle */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setShowScratchpad((prev) => ({
                        ...prev,
                        [problem.id]: !prev[problem.id],
                      }))
                    }
                    className="text-xs text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 underline font-medium"
                  >
                    {isOpenPad ? 'Schmierzettel ausblenden' : 'Eigenen Rechenweg notieren (Schmierzettel)'}
                  </button>

                  {isOpenPad && (
                    <textarea
                      rows={3}
                      value={notes[problem.id] || ''}
                      onChange={(e) =>
                        setNotes((prev) => ({ ...prev, [problem.id]: e.target.value }))
                      }
                      placeholder="Hier eigene Zwischenschritte, Formelideen oder Skizzen notieren..."
                      className="mt-2 w-full p-3 rounded-xl text-xs font-mono bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-zinc-800 dark:text-zinc-200"
                    />
                  )}
                </div>

                {/* 4-Step Staged Hint System */}
                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    <span>Gestufte Hilfestellung (4 Stufen)</span>
                  </div>

                  <div className="space-y-1.5">
                    {/* Level 1: Ansatz */}
                    <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleHintLevel(problem.id, 1)}
                        className="w-full px-3.5 py-2 flex items-center justify-between text-left text-xs font-semibold bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400 text-[10px] flex items-center justify-center font-bold">1</span>
                          Tipp 1: Ansatz & Formel
                        </span>
                        {currentHintLevel >= 1 ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                      {currentHintLevel >= 1 && (
                        <div className="p-3.5 text-xs text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border-t border-zinc-200/80 dark:border-zinc-800 animate-in fade-in">
                          <RichText content={problem.hints.approach} />
                        </div>
                      )}
                    </div>

                    {/* Level 2: Zwischenschritt */}
                    <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleHintLevel(problem.id, 2)}
                        className="w-full px-3.5 py-2 flex items-center justify-between text-left text-xs font-semibold bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="w-4 h-4 rounded-full bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-400 text-[10px] flex items-center justify-center font-bold">2</span>
                          Tipp 2: Wichtiger Zwischenschritt
                        </span>
                        {currentHintLevel >= 2 ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                      {currentHintLevel >= 2 && (
                        <div className="p-3.5 text-xs text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border-t border-zinc-200/80 dark:border-zinc-800 animate-in fade-in">
                          <RichText content={problem.hints.intermediateStep} />
                        </div>
                      )}
                    </div>

                    {/* Level 3: Vollständiger Rechenweg */}
                    <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleHintLevel(problem.id, 3)}
                        className="w-full px-3.5 py-2 flex items-center justify-between text-left text-xs font-semibold bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="w-4 h-4 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 text-[10px] flex items-center justify-center font-bold">3</span>
                          Schritt 3: Vollständiger Rechenweg
                        </span>
                        {currentHintLevel >= 3 ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                      {currentHintLevel >= 3 && (
                        <div className="p-3.5 text-xs text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border-t border-zinc-200/80 dark:border-zinc-800 space-y-2 animate-in fade-in">
                          <RichText content={problem.hints.fullSolution} />
                        </div>
                      )}
                    </div>

                    {/* Level 4: Endergebnis */}
                    <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleHintLevel(problem.id, 4)}
                        className="w-full px-3.5 py-2 flex items-center justify-between text-left text-xs font-semibold bg-emerald-50/60 dark:bg-emerald-950/40 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="w-4 h-4 rounded-full bg-emerald-200 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-200 text-[10px] flex items-center justify-center font-bold">4</span>
                          Endergebnis aufdecken
                        </span>
                        {currentHintLevel >= 4 ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                      {currentHintLevel >= 4 && (
                        <div className="p-3.5 text-xs font-semibold text-emerald-900 dark:text-emerald-200 bg-emerald-50/40 dark:bg-emerald-950/30 border-t border-emerald-200 dark:border-emerald-800/80 animate-in fade-in">
                          <RichText content={problem.hints.finalResult} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Self-Rating / Review Action Buttons */}
                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2.5">
                  <span className="text-[11px] font-bold text-zinc-500">
                    Selbsteinschätzung für dieses Profil:
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onRateProblem(problem.id, 'mastered')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                        rating === 'mastered'
                          ? 'bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-500'
                          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/60 dark:text-emerald-300'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      Sicher gelöst
                    </button>

                    <button
                      type="button"
                      onClick={() => onRateProblem(problem.id, 'helped')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                        rating === 'helped'
                          ? 'bg-amber-600 text-white shadow-sm ring-2 ring-amber-500'
                          : 'bg-amber-50 hover:bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:hover:bg-amber-900/60 dark:text-amber-300'
                      }`}
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      Mit Hilfe gelöst
                    </button>

                    <button
                      type="button"
                      onClick={() => onRateProblem(problem.id, 'retry')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                        rating === 'retry'
                          ? 'bg-rose-600 text-white shadow-sm ring-2 ring-rose-500'
                          : 'bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:hover:bg-rose-900/60 dark:text-rose-300'
                      }`}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Nochmal rechnen
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};
