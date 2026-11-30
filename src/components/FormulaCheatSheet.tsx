import React, { useState, useMemo } from 'react';
import { FormulaItem } from '../content/types';
import { RichText, FormulaBlock } from './RichText';
import { Search, BookOpen, Sparkles, Filter, Copy, Check } from 'lucide-react';

interface FormulaCheatSheetProps {
  formulas: FormulaItem[];
}

export const FormulaCheatSheet: React.FC<FormulaCheatSheetProps> = ({ formulas }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    formulas.forEach((f) => set.add(f.category));
    return ['all', ...Array.from(set)];
  }, [formulas]);

  const filteredFormulas = useMemo(() => {
    return formulas.filter((f) => {
      if (selectedCategory !== 'all' && f.category !== selectedCategory) return false;
      if (!searchTerm.trim()) return true;
      const q = searchTerm.toLowerCase();
      return (
        f.title.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
        f.latex.toLowerCase().includes(q) ||
        (f.example && f.example.toLowerCase().includes(q))
      );
    });
  }, [formulas, selectedCategory, searchTerm]);

  const handleCopyLatex = (f: FormulaItem) => {
    navigator.clipboard.writeText(f.latex);
    setCopiedId(f.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Search & Filter Header */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400">
              <BookOpen className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                Integrierte Formelsammlung & Cheat-Sheet
              </h3>
              <p className="text-xs text-zinc-500">
                Kompakte mathematische Sätze, Ableitungsregeln, Grenzwerte und Theoreme.
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
            {filteredFormulas.length} Formeln gefunden
          </span>
        </div>

        {/* Input & Categories */}
        <div className="flex flex-col sm:flex-row gap-2 pt-1">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Formel, Begriff oder Satz suchen (z. B. Kettenregel, l'Hospital, geometrisch)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {cat === 'all' ? 'Alle Kategorien' : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Formulas */}
      {filteredFormulas.length === 0 ? (
        <div className="text-center py-12 px-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-500 text-xs">
          Keine passenden Formeln gefunden.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFormulas.map((f) => (
            <div
              key={f.id}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col justify-between hover:border-indigo-500/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 rounded-md">
                    {f.category}
                  </span>
                  <button
                    onClick={() => handleCopyLatex(f)}
                    className="p-1 rounded-md text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    title="LaTeX kopieren"
                  >
                    {copiedId === f.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                  {f.title}
                </h4>

                {/* KaTeX Math Box */}
                <FormulaBlock formula={f.latex} />

                {/* Explanation text */}
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
                  <RichText content={f.description} />
                </p>
              </div>

              {f.example && (
                <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">Beispiel: </span>
                  <RichText content={f.example} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
