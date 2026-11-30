import React from 'react';
import { BADGES } from '../utils/gamification';
import { useProfile } from '../context/ProfileContext';
import { Award, Lock, Sparkles } from 'lucide-react';

export const BadgesModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const { progress } = useProfile();
  if (!isOpen) return null;

  const unlocked = new Set(progress.unlockedBadges || []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-zinc-100 flex items-center gap-2">
                Deine Trophäen & Badges
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300 font-semibold">
                  {unlocked.size} / {BADGES.length} Freigeschaltet
                </span>
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Sammle Meilensteine durch konstantes Lernen, perfekte Quizze und echte 1,0-Disziplin.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-2 rounded-xl hover:bg-zinc-800 transition"
          >
            ✕
          </button>
        </div>

        {/* Badges Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {BADGES.map((b) => {
            const isUnlocked = unlocked.has(b.id);
            return (
              <div
                key={b.id}
                className={`relative flex items-start gap-3.5 p-4 rounded-2xl border transition-all ${
                  isUnlocked
                    ? 'bg-zinc-800/60 border-amber-500/30 shadow-md'
                    : 'bg-zinc-900/40 border-zinc-800/80 opacity-60'
                }`}
              >
                <div
                  className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center text-2xl border ${
                    isUnlocked
                      ? 'bg-amber-500/20 border-amber-500/40 shadow-inner'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-600'
                  }`}
                >
                  {isUnlocked ? b.icon : <Lock className="w-5 h-5 text-zinc-600" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`text-sm font-bold ${
                        isUnlocked ? 'text-zinc-100' : 'text-zinc-400'
                      }`}
                    >
                      {b.title}
                    </h3>
                    {isUnlocked && (
                      <span className="text-[10px] font-semibold text-amber-400 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Aktiv
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    {b.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
