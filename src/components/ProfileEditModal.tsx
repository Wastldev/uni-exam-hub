import React, { useState, useRef, useEffect } from 'react';
import { useProfile } from '../context/ProfileContext';
import { ProfileAvatar } from './ProfileAvatar';
import { compressAvatarImage } from '../utils/profileStorage';
import {
  X,
  Upload,
  RotateCcw,
  Check,
  Palette,
  User,
  AtSign,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

const PRESET_ACCENTS: { label: string; colorHex: string }[] = [
  { label: 'Indigo', colorHex: '#6366f1' },
  { label: 'Smaragd', colorHex: '#10b981' },
  { label: 'Ozean Blau', colorHex: '#0ea5e9' },
  { label: 'Violett', colorHex: '#8b5cf6' },
  { label: 'Rose / Crimson', colorHex: '#f43f5e' },
  { label: 'Bernstein Gold', colorHex: '#f59e0b' },
  { label: 'Teal', colorHex: '#14b8a6' },
  { label: 'Slate', colorHex: '#64748b' },
];

export const ProfileEditModal: React.FC = () => {
  const { profiles, editingProfileId, closeEditModal, updateProfileMeta } = useProfile();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const profile = profiles.find((p) => p.id === editingProfileId);

  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [accentColor, setAccentColor] = useState('#6366f1');
  const [isCompressing, setIsCompressing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setNickname(profile.nickname || '');
      setAvatarUrl(profile.avatarUrl || null);
      setAccentColor(profile.accentColor || '#6366f1');
      setErrorMsg(null);
    }
  }, [profile]);

  if (!editingProfileId || !profile) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    setIsCompressing(true);
    try {
      // Automatic client-side canvas compression to 256x256 WebP/JPEG
      const compressedDataUrl = await compressAvatarImage(file);
      setAvatarUrl(compressedDataUrl);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Fehler beim Komprimieren des Profilbilds.');
    } finally {
      setIsCompressing(false);
      e.target.value = '';
    }
  };

  const handleSave = () => {
    if (!name.trim()) {
      setErrorMsg('Bitte gib einen Namen für das Profil an.');
      return;
    }

    updateProfileMeta(profile.id, {
      name: name.trim(),
      nickname: nickname.trim(),
      avatarUrl,
      accentColor,
    });

    closeEditModal();
  };

  const previewProfile = {
    ...profile,
    name: name || 'Profil',
    nickname,
    avatarUrl,
    accentColor,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100">
              Profil bearbeiten ({profile.name})
            </h2>
          </div>
          <button
            onClick={closeEditModal}
            className="p-1.5 rounded-xl text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Avatar Preview & Upload Area */}
          <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60">
            <div className="relative group">
              <ProfileAvatar
                profile={previewProfile}
                size="xl"
                className="shadow-md"
              />
              {isCompressing && (
                <div className="absolute inset-0 bg-black/60 rounded-2xl flex items-center justify-center text-[10px] text-white font-bold">
                  Komprimiere...
                </div>
              )}
            </div>

            <div className="flex-1 space-y-2 text-center sm:text-left">
              <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                Profilbild
              </div>
              <p className="text-xs text-zinc-500">
                Lade ein JPG, PNG oder WebP hoch. Wird automatisch im Browser auf 256×256px skaliert & komprimiert.
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  className="hidden"
                  onChange={handleFileUpload}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isCompressing}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors disabled:opacity-50"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Bild hochladen
                </button>
                {avatarUrl && (
                  <button
                    type="button"
                    onClick={() => setAvatarUrl(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-300 dark:hover:bg-zinc-600 text-zinc-700 dark:text-zinc-200 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Zurücksetzen
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Form Fields: Name & Nickname */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1.5">
                Name / Anzeigename
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="z. B. Alex"
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-sm font-medium bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-zinc-900 dark:text-zinc-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1.5">
                Spitzname / Kürzel (optional)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
                  <AtSign className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="z. B. CodeMaster"
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-sm font-medium bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-zinc-900 dark:text-zinc-100"
                />
              </div>
            </div>
          </div>

          {/* Color Accent Picker */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
              <Palette className="w-3.5 h-3.5 text-zinc-400" />
              <span>Profil-Akzentfarbe</span>
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {PRESET_ACCENTS.map((item) => {
                const isSelected = accentColor === item.colorHex;
                return (
                  <button
                    key={item.colorHex}
                    type="button"
                    onClick={() => setAccentColor(item.colorHex)}
                    className={`h-9 rounded-xl flex items-center justify-center transition-all ${
                      isSelected
                        ? 'ring-2 ring-offset-2 ring-zinc-900 dark:ring-white dark:ring-offset-zinc-900 scale-105 shadow-md'
                        : 'opacity-85 hover:opacity-100 hover:scale-105'
                    }`}
                    style={{ backgroundColor: item.colorHex }}
                    title={item.label}
                  >
                    {isSelected && <Check className="w-4 h-4 text-white stroke-[3]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-2.5 px-6 py-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-800/40">
          <button
            type="button"
            onClick={closeEditModal}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            Abbrechen
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={isCompressing}
            className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-all flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            Speichern
          </button>
        </div>
      </div>
    </div>
  );
};
