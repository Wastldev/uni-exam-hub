import React, { useState, useEffect } from 'react';
import { Timer, Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';

type PresetKey = '25/5' | '50/10';

const PRESETS: Record<PresetKey, { focusMinutes: number; breakMinutes: number }> = {
  '25/5': { focusMinutes: 25, breakMinutes: 5 },
  '50/10': { focusMinutes: 50, breakMinutes: 10 },
};

export const PomodoroTimer: React.FC = () => {
  const { pomodoroPreset, updatePomodoroPreset } = useProfile();
  const [preset, setPreset] = useState<PresetKey>(pomodoroPreset || '25/5');
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(PRESETS[pomodoroPreset || '25/5'].focusMinutes * 60);
  const [isOpen, setIsOpen] = useState(false);

  // Sync when profile switches or updates pomodoro preset
  useEffect(() => {
    if (pomodoroPreset && pomodoroPreset !== preset) {
      setPreset(pomodoroPreset);
      setIsRunning(false);
      const mins =
        mode === 'focus'
          ? PRESETS[pomodoroPreset].focusMinutes
          : PRESETS[pomodoroPreset].breakMinutes;
      setSecondsLeft(mins * 60);
    }
  }, [pomodoroPreset]);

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
    updatePomodoroPreset(newPreset);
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
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const currentTotal =
    (mode === 'focus' ? PRESETS[preset].focusMinutes : PRESETS[preset].breakMinutes) * 60;
  const progressPercent = Math.round(((currentTotal - secondsLeft) / currentTotal) * 100);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
          isRunning
            ? mode === 'focus'
              ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800'
              : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
            : 'bg-zinc-100 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700/80'
        }`}
        title="Pomodoro Fokus-Timer"
      >
        <Timer className="w-3.5 h-3.5" />
        <span className="font-mono">{timeFormatted}</span>
        {isRunning && (
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="fixed sm:absolute right-4 sm:right-0 left-4 sm:left-auto top-16 sm:top-auto sm:mt-1.5 sm:w-72 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-900 dark:text-zinc-100">
                <Timer className="w-4 h-4 text-indigo-500" />
                <span>Pomodoro Fokus-Timer</span>
              </div>
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                {preset}
              </span>
            </div>

          <div className="flex rounded-xl bg-zinc-100 dark:bg-zinc-800/80 p-1 mb-3">
            <button
              onClick={() => handleModeSwitch('focus')}
              className={`flex-1 py-1 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                mode === 'focus'
                  ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Brain className="w-3.5 h-3.5" />
              Fokus ({PRESETS[preset].focusMinutes}m)
            </button>
            <button
              onClick={() => handleModeSwitch('break')}
              className={`flex-1 py-1 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                mode === 'break'
                  ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Coffee className="w-3.5 h-3.5" />
              Pause ({PRESETS[preset].breakMinutes}m)
            </button>
          </div>

          <div className="text-center my-4">
            <div className="font-mono text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
              {timeFormatted}
            </div>
            <div className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-full h-1.5 mt-3 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  mode === 'focus' ? 'bg-indigo-600' : 'bg-emerald-500'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition-colors ${
                isRunning
                  ? 'bg-amber-500 hover:bg-amber-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {isRunning ? (
                <>
                  <Pause className="w-3.5 h-3.5" /> Pausieren
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" /> Starten
                </>
              )}
            </button>
            <button
              onClick={handleReset}
              className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title="Timer zurücksetzen"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px] text-zinc-400">
            <span>Intervall:</span>
            <div className="flex gap-1">
              <button
                onClick={() => handlePresetChange('25/5')}
                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${
                  preset === '25/5'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-600 dark:text-zinc-300'
                }`}
              >
                25 / 5 min
              </button>
              <button
                onClick={() => handlePresetChange('50/10')}
                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${
                  preset === '50/10'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-600 dark:text-zinc-300'
                }`}
              >
                50 / 10 min
              </button>
            </div>
          </div>
        </div>
        </>
      )}
    </div>
  );
};
