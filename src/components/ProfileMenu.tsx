import React, { useState, useRef, useEffect } from 'react';
import { useProfile } from '../context/ProfileContext';
import { ProfileAvatar } from './ProfileAvatar';
import {
  Users,
  UserCheck,
  Edit3,
  Download,
  Upload,
  ChevronDown,
  Sparkles,
  ArrowRightLeft,
  Check,
  Cloud,
  CloudOff,
  CloudDownload,
  CloudUpload,
  LogOut,
  RefreshCw,
} from 'lucide-react';

export const ProfileMenu: React.FC = () => {
  const {
    profiles,
    activeProfile,
    activeProfileId,
    selectProfile,
    openProfileSelection,
    openEditModal,
    exportActiveProfile,
    importProfileJson,
    overallProgressPercent,
    currentUser,
    isSyncing,
    signInWithGoogle,
    signOut,
    pullFromCloud,
    pushToCloud,
  } = useProfile();

  const [isOpen, setIsOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const importFileRef = useRef<HTMLInputElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!activeProfile) return null;

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const res = importProfileJson(String(reader.result));
      setNotification(res.message);
      setTimeout(() => setNotification(null), 4000);
      setIsOpen(false);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleExport = () => {
    exportActiveProfile();
    setNotification('Profil-Backup erfolgreich heruntergeladen!');
    setTimeout(() => setNotification(null), 3500);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* Hidden file input for single profile import */}
      <input
        ref={importFileRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={handleImportFile}
      />

      {/* Profile Trigger Button in Navbar */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="group flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-xl bg-zinc-100 hover:bg-zinc-200/90 dark:bg-zinc-800 dark:hover:bg-zinc-700/80 border border-zinc-200 dark:border-zinc-700/80 transition-all select-none"
        title="Aktives Profil verwalten oder wechseln"
      >
        <ProfileAvatar
          profile={activeProfile}
          size="sm"
          className="ring-2 ring-white dark:ring-zinc-900 shadow-sm"
        />
        <div className="hidden sm:flex flex-col text-left leading-tight">
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 max-w-[85px] sm:max-w-[110px] truncate">
              {activeProfile.name}
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: activeProfile.accentColor || '#6366f1' }}
            />
          </div>
          <span className="text-[10px] font-medium text-zinc-400">
            {overallProgressPercent}% gelernt
          </span>
        </div>
        <ChevronDown
          className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Floating Notification Toast */}
      {notification && (
        <div className="absolute right-0 top-12 mt-2 z-50 px-3 py-2 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs rounded-xl shadow-xl flex items-center gap-1.5 whitespace-nowrap border border-zinc-700 dark:border-zinc-300 animate-in fade-in zoom-in-95">
          <Check className="w-3.5 h-3.5 text-emerald-500" />
          <span>{notification}</span>
        </div>
      )}

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-12 mt-1.5 w-64 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
          {/* Active Profile Info Header */}
          <div className="px-3.5 py-2.5 border-b border-zinc-100 dark:border-zinc-800/80">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Aktives Profil
              </span>
              {currentUser ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-500">
                  <Cloud className="w-3 h-3" /> Cloud-Sync aktiv
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-zinc-400">
                  <CloudOff className="w-3 h-3" /> Nur Lokal
                </span>
              )}
            </div>
            <div className="flex items-center gap-2.5">
              <ProfileAvatar profile={activeProfile} size="md" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate">
                  {activeProfile.name}
                </div>
                {currentUser?.email ? (
                  <div className="text-[10px] text-zinc-400 truncate">
                    {currentUser.email}
                  </div>
                ) : activeProfile.nickname ? (
                  <div className="text-[11px] text-zinc-400 truncate">
                    @{activeProfile.nickname}
                  </div>
                ) : null}
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60">
                {overallProgressPercent}%
              </span>
            </div>
          </div>

          {/* Google Cloud Sync Button */}
          <div className="p-2 border-b border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-950/40 space-y-2">
            {currentUser ? (
              <>
                <div className="flex items-center justify-between px-2 py-0.5">
                  <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                    {isSyncing ? (
                      <RefreshCw className="w-3.5 h-3.5 text-indigo-500 animate-spin" />
                    ) : (
                      <Cloud className="w-3.5 h-3.5 text-emerald-500" />
                    )}
                    <span>Mit Google verbunden</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => signOut()}
                    className="text-[11px] text-rose-500 hover:text-rose-400 flex items-center gap-1"
                  >
                    <LogOut className="w-3 h-3" /> Abmelden
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    disabled={isSyncing}
                    onClick={async () => {
                      const res = await pullFromCloud();
                      setNotification(res.message);
                      setTimeout(() => setNotification(null), 4000);
                    }}
                    className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[11px] font-semibold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-100 transition disabled:opacity-50"
                    title="Profil & Lernstand aus der Cloud herunterladen"
                  >
                    <CloudDownload className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    <span>Aus Cloud laden</span>
                  </button>
                  <button
                    type="button"
                    disabled={isSyncing}
                    onClick={async () => {
                      const res = await pushToCloud();
                      setNotification(res.message);
                      setTimeout(() => setNotification(null), 4000);
                    }}
                    className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[11px] font-semibold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-100 transition disabled:opacity-50"
                    title="Aktuelles Profil & Lernstand in die Cloud hochladen"
                  >
                    <CloudUpload className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>In Cloud sichern</span>
                  </button>
                </div>
              </>
            ) : (
              <button
                type="button"
                onClick={() => signInWithGoogle()}
                disabled={isSyncing}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-100 shadow-sm transition"
              >
                {/* Google Logo SVG */}
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>{isSyncing ? 'Verbinde...' : 'Mit Google synchronisieren'}</span>
              </button>
            )}
          </div>

          {/* Quick Profile Switch List */}
          <div className="p-1.5 border-b border-zinc-100 dark:border-zinc-800/80">
            <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Direkt wechseln
            </div>
            {profiles.map((p) => {
              const isActive = p.id === activeProfileId;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    if (!isActive) selectProfile(p.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <ProfileAvatar profile={p} size="sm" />
                    <span className="truncate">{p.name}</span>
                  </div>
                  {isActive ? (
                    <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold">
                      Aktiv
                    </span>
                  ) : (
                    <ArrowRightLeft className="w-3.5 h-3.5 text-zinc-400 opacity-60" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Actions: Edit, Switch Screen, Export, Import */}
          <div className="p-1.5 space-y-0.5">
            <button
              onClick={() => {
                openEditModal(activeProfile.id);
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5 text-zinc-400" />
              <span>Profil bearbeiten</span>
            </button>

            <button
              onClick={() => {
                openProfileSelection();
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <Users className="w-3.5 h-3.5 text-zinc-400" />
              <span>Profil-Auswahl öffnen (Netflix-Screen)</span>
            </button>

            <div className="my-1 border-t border-zinc-100 dark:border-zinc-800" />

            <button
              onClick={handleExport}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title="Nur den Lernstand & die Daten dieses Profils als JSON sichern"
            >
              <Download className="w-3.5 h-3.5 text-zinc-400" />
              <span>Profil-Fortschritt exportieren</span>
            </button>

            <button
              onClick={() => importFileRef.current?.click()}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title="Ein exportiertes Profil-Backup in dieses Profil einspielen"
            >
              <Upload className="w-3.5 h-3.5 text-zinc-400" />
              <span>Profil-Fortschritt importieren</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
