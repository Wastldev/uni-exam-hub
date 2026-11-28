import React, { useState, useEffect } from 'react';
import { Timer, Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';

type PresetKey = '25/5' | '50/10';

const PRESETS: Record<PresetKey, { focusMinutes: number; breakMinutes: number }> = {
  '25/5': { focusMinutes: 25, breakMinutes: 5 },
  '50/10': { focusMinutes: 50, breakMinutes: 10 },
};

export const PomodoroTimer: React.FC = () => {
  const [preset, setPreset] = useState<PresetKey>('25/5');
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(PRESETS['25/5'].focusMinutes * 60);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          const nextMode = mode === 'focus' ? 'break' : 'focus';
          setMode(nextMode);
          const nextMinutes =
            nextMode === 'focus'
              ? PRESETS[preset].focusMinutes
              : PRESETS[preset].breakMinutes;
          return nextMinutes * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, mode, preset]);

  const handlePresetChange = (newPreset: PresetKey) => {
    setPreset(newPreset);
    setIsRunning(false);
    const mins =
      mode === 'focus'
        ? PRESETS[newPreset].focusMinutes
        : PRESETS[newPreset].breakMinutes;
    setSecondsLeft(mins * 60);
  };

  const handleModeSwitch = (newMode: 'focus' | 'break') => {
    setMode(newMode);
    setIsRunning(false);
    const mins =
      newMode === 'focus'
        ? PRESETS[preset].focusMinutes
        : PRESETS[preset].breakMinutes;
    setSecondsLeft(mins * 60);
  };

  const handleReset = () => {
    setIsRunning(false);
    const mins =
      mode === 'focus'
        ? PRESETS[preset].focusMinutes
        : PRESETS[preset].breakMinutes;
    setSecondsLeft(mins * 60);
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="relative">
      <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs">
        <button
          onClick={() => setIsOpen((o) => !o)}
          className="flex items-center gap-1.5 font-mono font-semibold text-zinc-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          title="Pomodoro-Einstellungen öffnen"
        >
          {mode === 'focus' ? (
            <Brain className={`w-3.5 h-3.5 ${isRunning ? 'text-indigo-500 animate-pulse' : 'text-zinc-500'}`} />
          ) : (
            <Coffee className={`w-3.5 h-3.5 ${isRunning ? 'text-emerald-500 animate-pulse' : 'text-emerald-500'}`} />
          )}
          <span>{formatted}</span>
        </button>

        <div className="h-3.5 w-px bg-zinc-300 dark:bg-zinc-700 mx-0.5" />

        <button
          onClick={() => setIsRunning((r) => !r)}
          className={`p-1 rounded transition-colors ${
            isRunning
              ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25'
              : 'hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
          }`}
          title={isRunning ? 'Pause' : 'Start'}
        >
          {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        <button
          onClick={handleReset}
          className="p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 transition-colors"
          title="Timer zurücksetzen"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl p-3.5 z-40">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                <Timer className="w-3.5 h-3.5 text-indigo-500" />
                Pomodoro-Timer
              </span>
              <span className="text-[11px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                {mode === 'focus' ? 'Fokus-Phase' : 'Pause'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 mb-2.5">
              {(['25/5', '50/10'] as PresetKey[]).map((key) => (
                <button
                  key={key}
                  onClick={() => handlePresetChange(key)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    preset === key
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950/60 dark:border-indigo-800 dark:text-indigo-300'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/60'
                  }`}
                >
                  {key} Min.
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => handleModeSwitch('focus')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                  mode === 'focus'
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                <Brain className="w-3.5 h-3.5" />
                Fokus
              </button>
              <button
                onClick={() => handleModeSwitch('break')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                  mode === 'break'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                <Coffee className="w-3.5 h-3.5" />
                Pause
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
