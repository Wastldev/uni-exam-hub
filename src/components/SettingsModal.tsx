import React, { useEffect } from 'react';
import {
  X,
  Sun,
  Moon,
  Monitor,
  Palette,
  Sparkles,
  Check,
  Download,
  Upload,
  RotateCcw,
  Layers,
  ImagePlus,
  Trash2,
  GraduationCap,
} from 'lucide-react';
import {
  ThemeSettings,
  ThemeMode,
  ThemeAccent,
  ThemeSurface,
  THEME_PRESETS,
} from '../utils/storage';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  themeSettings: ThemeSettings;
  onUpdateThemeSettings: (settings: ThemeSettings) => void;
  customLogo: string | null;
  onTriggerLogoUpload: () => void;
  onResetLogo: () => void;
  onExportBackup: () => void;
  onTriggerImport: () => void;
}

const ACCENT_OPTIONS: {
  id: ThemeAccent;
  label: string;
  colorHex: string;
  ringClass: string;
}[] = [
  { id: 'indigo', label: 'Indigo (Standard)', colorHex: '#6366f1', ringClass: 'ring-[#6366f1]' },
  { id: 'sky', label: 'Ozean Blau', colorHex: '#0ea5e9', ringClass: 'ring-[#0ea5e9]' },
  { id: 'emerald', label: 'Smaragd Grün', colorHex: '#10b981', ringClass: 'ring-[#10b981]' },
  { id: 'violet', label: 'Cyber Violett', colorHex: '#8b5cf6', ringClass: 'ring-[#8b5cf6]' },
  { id: 'rose', label: 'Karmesin Rose', colorHex: '#f43f5e', ringClass: 'ring-[#f43f5e]' },
  { id: 'amber', label: 'Bernstein Gold', colorHex: '#f59e0b', ringClass: 'ring-[#f59e0b]' },
];

const SURFACE_OPTIONS: {
  id: ThemeSurface;
  label: string;
  desc: string;
  swatchDark: string;
  swatchLight: string;
}[] = [
  {
    id: 'zinc',
    label: 'Zinc Neutral',
    desc: 'Ausgewogenes, modernes Grau (Standard)',
    swatchDark: '#18181b',
    swatchLight: '#f4f4f5',
  },
  {
    id: 'slate',
    label: 'Nordic Slate',
    desc: 'Kühler, bläulicher Schieferton',
    swatchDark: '#0f172a',
    swatchLight: '#f1f5f9',
  },
  {
    id: 'stone',
    label: 'Warm Paper / Stone',
    desc: 'Warmer, augenschonender Papier-Ton',
    swatchDark: '#1c1917',
    swatchLight: '#f5f2eb',
  },
  {
    id: 'midnight',
    label: 'Deep Midnight',
    desc: 'Tiefes Mitternachtsblau für Nachtschichten',
    swatchDark: '#0f1324',
    swatchLight: '#ebeffc',
  },
  {
    id: 'oled',
    label: 'OLED Pitch Black',
    desc: 'Maximaler Kontrast mit reinem Schwarz',
    swatchDark: '#000000',
    swatchLight: '#f2f2f2',
  },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  themeSettings,
  onUpdateThemeSettings,
  customLogo,
  onTriggerLogoUpload,
  onResetLogo,
  onExportBackup,
  onTriggerImport,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const setMode = (mode: ThemeMode) => {
    onUpdateThemeSettings({ ...themeSettings, mode });
  };

  const setAccent = (accent: ThemeAccent) => {
    onUpdateThemeSettings({ ...themeSettings, accent });
  };

  const setSurface = (surface: ThemeSurface) => {
    onUpdateThemeSettings({ ...themeSettings, surface });
  };

  const isPresetActive = (presetSettings: ThemeSettings) =>
    themeSettings.mode === presetSettings.mode &&
    themeSettings.accent === presetSettings.accent &&
    themeSettings.surface === presetSettings.surface;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-zinc-950/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Window */}
      <div className="relative w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden z-10">
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                Einstellungen & Erscheinungsbild
              </h2>
              <p className="text-xs text-zinc-500">
                Passe das Theme, die Akzentfarbe und den Hintergrundstil der App individuell an
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            title="Schließen (ESC)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-7">
          {/* 0. Eigenes Logo / Profilbild */}
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <button
                onClick={onTriggerLogoUpload}
                className="group relative w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-sm overflow-hidden shrink-0 border-2 border-indigo-500/30 hover:border-indigo-400 transition-all"
                title="Klicken, um Bilddatei auszuwählen"
              >
                {customLogo ? (
                  <img
                    src={customLogo}
                    alt="Custom App Logo"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <GraduationCap className="w-6 h-6" />
                )}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ImagePlus className="w-4 h-4 text-white" />
                </div>
              </button>
              <div>
                <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                  Eigenes App-Logo / Profilbild
                </div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Wird oben links als Logo und oben rechts in der Leiste angezeigt. Du kannst auch jederzeit direkt auf das Bild klicken.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={onTriggerLogoUpload}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
              >
                <ImagePlus className="w-3.5 h-3.5" />
                Bild wählen
              </button>
              {customLogo && (
                <button
                  onClick={onResetLogo}
                  className="p-1.5 rounded-xl text-xs font-medium bg-zinc-200/70 dark:bg-zinc-800 hover:bg-rose-100 dark:hover:bg-rose-950/60 text-zinc-600 dark:text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                  title="Standard-Icon wiederherstellen"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* 1. Theme Presets */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                Fertige Theme-Vorlagen (Presets)
              </label>
              <button
                onClick={() =>
                  onUpdateThemeSettings({
                    mode: 'dark',
                    accent: 'indigo',
                    surface: 'zinc',
                  })
                }
                className="text-[11px] text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 inline-flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Standard wiederherstellen
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {THEME_PRESETS.map((preset) => {
                const active = isPresetActive(preset.settings);
                return (
                  <button
                    key={preset.id}
                    onClick={() => onUpdateThemeSettings(preset.settings)}
                    className={`text-left p-3 rounded-xl border transition-all flex items-center gap-3 ${
                      active
                        ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                        : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-zinc-50/40 dark:bg-zinc-900/40'
                    }`}
                  >
                    {/* Mini Theme Preview Swatch */}
                    <div
                      className="w-11 h-11 rounded-lg border border-black/10 dark:border-white/10 shrink-0 p-1.5 flex flex-col justify-between shadow-inner"
                      style={{ backgroundColor: preset.previewBg }}
                    >
                      <div
                        className="w-full h-3 rounded-sm"
                        style={{ backgroundColor: preset.previewCard }}
                      />
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="h-2 w-5 rounded-full"
                          style={{ backgroundColor: preset.previewAccent }}
                        />
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: preset.previewAccent }}
                        />
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                          {preset.name}
                        </span>
                        {active && (
                          <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-1 mt-0.5">
                        {preset.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Farbmodus (Hell / Dunkel / System) */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2.5">
              Farbmodus
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {(
                [
                  { id: 'light', label: 'Hell (Light)', icon: Sun },
                  { id: 'dark', label: 'Dunkel (Dark)', icon: Moon },
                  { id: 'system', label: 'System (Auto)', icon: Monitor },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = themeSettings.mode === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setMode(item.id)}
                    className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                      active
                        ? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
                        : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Akzentfarbe */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2.5">
              Akzentfarbe
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {ACCENT_OPTIONS.map((acc) => {
                const active = themeSettings.accent === acc.id;
                return (
                  <button
                    key={acc.id}
                    onClick={() => setAccent(acc.id)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                      active
                        ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50 text-zinc-900 dark:text-zinc-100 font-semibold ring-2 ring-indigo-500/20'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/70'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full shrink-0 flex items-center justify-center text-white shadow-sm"
                      style={{ backgroundColor: acc.colorHex }}
                    >
                      {active && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </span>
                    <span className="truncate">{acc.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Hintergrund- & Oberflächenstil */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2.5 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-500" />
              Hintergrund- & Oberflächen-Tönung
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SURFACE_OPTIONS.map((surf) => {
                const active = themeSettings.surface === surf.id;
                return (
                  <button
                    key={surf.id}
                    onClick={() => setSurface(surf.id)}
                    className={`text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                      active
                        ? 'border-indigo-500 bg-indigo-50/60 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                        : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                        {surf.label}
                      </div>
                      <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                        {surf.desc}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span
                        className="w-4 h-4 rounded-full border border-zinc-300 dark:border-zinc-700"
                        style={{ backgroundColor: surf.swatchLight }}
                        title="Heller Farbton"
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-zinc-300 dark:border-zinc-700"
                        style={{ backgroundColor: surf.swatchDark }}
                        title="Dunkler Farbton"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Daten & Lernstand Backup */}
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
              Daten & Lernstand-Sicherung
            </label>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={onExportBackup}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Lernstand als JSON exportieren
              </button>
              <button
                onClick={onTriggerImport}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                Backup-Datei importieren
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-zinc-50 dark:bg-zinc-900/90 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <span className="text-[11px] text-zinc-500">
            Änderungen werden sofort im Browser gespeichert
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
          >
            Fertig
          </button>
        </div>
      </div>
    </div>
  );
};
