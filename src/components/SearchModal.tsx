import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, BookOpen, HelpCircle, Layers, Code2, Calculator, ArrowRight } from 'lucide-react';
import { Subject } from '../content/types';

export interface SearchResultItem {
  id: string;
  subjectId: string;
  subjectName: string;
  topicId: string;
  topicNumber: number;
  topicTitle: string;
  category: 'section' | 'formula' | 'code' | 'flashcard' | 'quiz';
  title: string;
  snippet: string;
  targetTab: 'sheet' | 'flashcards' | 'quiz';
  sectionId?: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  subjects: Subject[];
  onSelectResult: (result: SearchResultItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  subjects,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  const allItems = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];

    for (const subject of subjects) {
      for (const topic of subject.topics) {
        // Sections
        for (const sec of topic.sections) {
          items.push({
            id: `${topic.id}-sec-${sec.id}`,
            subjectId: subject.id,
            subjectName: subject.shortName,
            topicId: topic.id,
            topicNumber: topic.number,
            topicTitle: topic.title,
            category: 'section',
            title: sec.title,
            snippet: `${sec.content} ${sec.keyTakeaway || ''}`.slice(0, 220),
            targetTab: 'sheet',
            sectionId: sec.id,
          });

          if (sec.formula) {
            items.push({
              id: `${topic.id}-form-${sec.id}`,
              subjectId: subject.id,
              subjectName: subject.shortName,
              topicId: topic.id,
              topicNumber: topic.number,
              topicTitle: topic.title,
              category: 'formula',
              title: `Formel: ${sec.title}`,
              snippet: sec.formula,
              targetTab: 'sheet',
              sectionId: sec.id,
            });
          }

          if (sec.codeBlocks) {
            for (const c of sec.codeBlocks) {
              items.push({
                id: `${topic.id}-code-${sec.id}-${c.title || c.language}`,
                subjectId: subject.id,
                subjectName: subject.shortName,
                topicId: topic.id,
                topicNumber: topic.number,
                topicTitle: topic.title,
                category: 'code',
                title: `Code (${c.language}): ${c.title || sec.title}`,
                snippet: c.code.slice(0, 140),
                targetTab: 'sheet',
                sectionId: sec.id,
              });
            }
          }
        }

        // Flashcards
        for (const fc of topic.flashcards) {
          items.push({
            id: `${topic.id}-fc-${fc.id}`,
            subjectId: subject.id,
            subjectName: subject.shortName,
            topicId: topic.id,
            topicNumber: topic.number,
            topicTitle: topic.title,
            category: 'flashcard',
            title: fc.question,
            snippet: fc.answer,
            targetTab: 'flashcards',
          });
        }

        // Quiz
        for (const q of topic.quiz) {
          items.push({
            id: `${topic.id}-quiz-${q.id}`,
            subjectId: subject.id,
            subjectName: subject.shortName,
            topicId: topic.id,
            topicNumber: topic.number,
            topicTitle: topic.title,
            category: 'quiz',
            title: q.question,
            snippet: q.explanation,
            targetTab: 'quiz',
          });
        }
      }
    }

    return items;
  }, [subjects]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);

    const terms = q.split(/\s+/);
    return allItems
      .filter((item) => {
        const haystack = `${item.topicTitle} ${item.title} ${item.snippet}`.toLowerCase();
        return terms.every((t) => haystack.includes(t));
      })
      .slice(0, 25);
  }, [query, allItems]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        onSelectResult(results[selectedIndex]);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex, onSelectResult, onClose]);

  if (!isOpen) return null;

  const getCategoryIcon = (cat: SearchResultItem['category']) => {
    switch (cat) {
      case 'section':
        return <BookOpen className="w-4 h-4 text-indigo-500" />;
      case 'formula':
        return <Calculator className="w-4 h-4 text-emerald-500" />;
      case 'code':
        return <Code2 className="w-4 h-4 text-amber-500" />;
      case 'flashcard':
        return <Layers className="w-4 h-4 text-violet-500" />;
      case 'quiz':
        return <HelpCircle className="w-4 h-4 text-rose-500" />;
    }
  };

  const getCategoryLabel = (cat: SearchResultItem['category']) => {
    switch (cat) {
      case 'section':
        return 'Lernzettel';
      case 'formula':
        return 'Formel';
      case 'code':
        return 'Code';
      case 'flashcard':
        return 'Flashcard';
      case 'quiz':
        return 'Quizfrage';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div
        className="fixed inset-0 bg-zinc-950/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden z-10">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800">
          <Search className="w-5 h-5 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Suche nach Begriffen, Formeln (z.B. IEEE 754, KV-Diagramm, Zweierkomplement, Mealy, C-Code)..."
            className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded border border-zinc-200 dark:border-zinc-700">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800/60">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-zinc-500">
              Keine Treffer für <span className="font-semibold">„{query}“</span> gefunden.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  onSelectResult(item);
                  onClose();
                }}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`w-full text-left px-4 py-3 flex items-start gap-3.5 transition-colors ${
                  idx === selectedIndex
                    ? 'bg-indigo-50/80 dark:bg-indigo-950/40'
                    : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/40'
                }`}
              >
                <div className="mt-0.5 p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 shrink-0">
                  {getCategoryIcon(item.category)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                      {item.subjectName} · Kap. {item.topicNumber}
                    </span>
                    <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                      {getCategoryLabel(item.category)}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mt-1 truncate">
                    {item.title.replace(/\$/g, '')}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 line-clamp-1">
                    {item.snippet.replace(/[$#*`]/g, '')}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0 self-center" />
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900/90 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500">
          <div className="flex items-center gap-3">
            <span>
              <strong className="font-mono">↑↓</strong> Navigieren
            </span>
            <span>
              <strong className="font-mono">↵</strong> Öffnen
            </span>
          </div>
          <span>{allItems.length} durchsuchbare Wissenseinheiten</span>
        </div>
      </div>
    </div>
  );
};
