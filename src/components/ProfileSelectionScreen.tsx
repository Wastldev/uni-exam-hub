import React, { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { ProfileAvatar } from './ProfileAvatar';
import { Edit3, Sparkles, BookOpen, ShieldCheck, Cloud, CloudDownload, RefreshCw } from 'lucide-react';

export const ProfileSelectionScreen: React.FC = () => {
  const {
    profiles,
    selectProfile,
    openEditModal,
    getProfileProgressPercent,
    currentUser,
    isSyncing,
    signInWithGoogle,
    pullFromCloud,
  } = useProfile();
  const [isManaging, setIsManaging] = useState(false);
  const [cloudNotice, setCloudNotice] = useState<string | null>(null);

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-4 sm:p-6 select-none overflow-y-auto animate-in fade-in duration-300">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-indigo-600/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-1/3 w-[350px] h-[250px] bg-emerald-600/10 blur-[120px] pointer-events-none rounded-full" />

      {/* Header */}
      <div className="text-center mb-10 sm:mb-14 relative z-10 max-w-md mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-400 mb-4 shadow-sm">
          <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
          <span>Uni Exam Hub · Multi-User</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-3">
          Wer lernt gerade?
        </h1>
        <p className="text-sm sm:text-base text-zinc-400">
          Wähle dein Profil, um deinen persönlichen Lernstand, Karteikarten und Notizen zu laden.
        </p>
      </div>

      {/* Profile Cards Grid */}
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 relative z-10 max-w-4xl mx-auto mb-12">
        {profiles.map((profile) => {
          const progressPercent = getProfileProgressPercent(profile.id);

          return (
            <div
              key={profile.id}
              className="group flex flex-col items-center text-center cursor-pointer transition-all duration-200"
              onClick={() => {
                if (isManaging) {
                  openEditModal(profile.id);
                } else {
                  selectProfile(profile.id);
                }
              }}
            >
              {/* Avatar Box with Hover / Active Effects */}
              <div className="relative">
                <div className="transition-all duration-200 group-hover:scale-105 group-hover:ring-4 group-hover:ring-white/80 group-active:scale-95 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
                  <ProfileAvatar
                    profile={profile}
                    size="2xl"
                    className="transition-opacity group-hover:opacity-90"
                  />
                </div>

                {/* Manage mode overlay with pencil icon */}
                {isManaging && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] rounded-2xl sm:rounded-3xl flex flex-col items-center justify-center gap-1.5 transition-all text-white border-2 border-indigo-400 animate-in zoom-in-95 duration-150">
                    <div className="p-2.5 rounded-full bg-indigo-600 text-white shadow-lg">
                      <Edit3 className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold tracking-wide uppercase">Bearbeiten</span>
                  </div>
                )}

                {/* Subtle Accent Glow Ring on hover */}
                <div
                  className="absolute -inset-1 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-30 blur-md transition-opacity -z-10"
                  style={{ backgroundColor: profile.accentColor || '#6366f1' }}
                />
              </div>

              {/* Profile Name & Nickname */}
              <div className="mt-4 sm:mt-5 space-y-0.5">
                <div className="text-base sm:text-lg font-bold text-zinc-300 group-hover:text-white transition-colors flex items-center justify-center gap-1.5">
                  <span>{profile.name}</span>
                </div>
                {profile.nickname && (
                  <div className="text-xs text-zinc-400 font-medium">
                    @{profile.nickname}
                  </div>
                )}
              </div>

              {/* Progress Indicator */}
              <div className="mt-3 w-32 sm:w-40 bg-zinc-900 rounded-full h-2 p-0.5 border border-zinc-800/80 shadow-inner">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, Math.max(0, progressPercent))}%`,
                    backgroundColor: profile.accentColor || '#6366f1',
                  }}
                />
              </div>
              <span className="text-[11px] font-semibold text-zinc-400 mt-1">
                {progressPercent}% abgeschlossen
              </span>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center gap-3">
        <button
          type="button"
          onClick={() => setIsManaging((prev) => !prev)}
          className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase border transition-all ${
            isManaging
              ? 'bg-white text-zinc-950 border-white hover:bg-zinc-200 shadow-lg shadow-white/10'
              : 'bg-zinc-900/80 text-zinc-400 border-zinc-700/80 hover:text-white hover:border-zinc-500 hover:bg-zinc-800'
          }`}
        >
          {isManaging ? 'Fertig' : 'Profile verwalten'}
        </button>

        {currentUser ? (
          <button
            type="button"
            disabled={isSyncing}
            onClick={async () => {
              const res = await pullFromCloud();
              setCloudNotice(res.message);
              setTimeout(() => setCloudNotice(null), 4000);
            }}
            className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase border bg-indigo-600/20 text-indigo-300 border-indigo-500/40 hover:bg-indigo-600/30 hover:text-white transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isSyncing ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <CloudDownload className="w-4 h-4" />
            )}
            <span>Aus Cloud laden</span>
          </button>
        ) : (
          <button
            type="button"
            disabled={isSyncing}
            onClick={() => signInWithGoogle()}
            className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase border bg-zinc-900/80 text-zinc-200 border-zinc-700/80 hover:text-white hover:border-indigo-500/60 hover:bg-zinc-800 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isSyncing ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Cloud className="w-4 h-4 text-indigo-400" />
            )}
            <span>{isSyncing ? 'Verbinde...' : 'Mit Google aus Cloud laden'}</span>
          </button>
        )}
      </div>

      {cloudNotice && (
        <div className="relative z-10 mt-4 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-xs font-medium text-zinc-200 shadow-lg">
          {cloudNotice}
        </div>
      )}

      {/* Footer Info */}
      <div className="mt-12 text-center text-xs text-zinc-400 flex items-center justify-center gap-4">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          Getrennter Speicher im localStorage
        </span>
        <span>•</span>
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          Highscores & Notizen isoliert
        </span>
      </div>
    </div>
  );
};
