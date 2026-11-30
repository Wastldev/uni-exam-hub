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
        <div className="flex flex-col text-left leading-tight hidden xs:flex">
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
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
              Aktives Profil
            </div>
            <div className="flex items-center gap-2.5">
              <ProfileAvatar profile={activeProfile} size="md" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate">
                  {activeProfile.name}
                </div>
                {activeProfile.nickname && (
                  <div className="text-[11px] text-zinc-400 truncate">
                    @{activeProfile.nickname}
                  </div>
                )}
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60">
                {overallProgressPercent}%
              </span>
            </div>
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
