import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { CodeBlock } from '../content/types';

function highlightLine(line: string, lang: CodeBlock['language']): React.ReactNode {
  // Comment detection
  if (
    (lang === 'c' && (line.trim().startsWith('//') || line.trim().startsWith('/*') || line.trim().startsWith('*'))) ||
    (lang === 'python' && line.trim().startsWith('#')) ||
    (lang === 'arm' && line.trim().startsWith(';'))
  ) {
    return <span className="text-zinc-500 italic">{line}</span>;
  }

  // Split inline comment for C, Python, ARM
  let codePart = line;
  let commentPart = '';

  if (lang === 'c' && line.includes('//')) {
    const idx = line.indexOf('//');
    codePart = line.slice(0, idx);
    commentPart = line.slice(idx);
  } else if (lang === 'python' && line.includes('#')) {
    const idx = line.indexOf('#');
    codePart = line.slice(0, idx);
    commentPart = line.slice(idx);
  } else if (lang === 'arm' && line.includes(';')) {
    const idx = line.indexOf(';');
    codePart = line.slice(0, idx);
    commentPart = line.slice(idx);
  }

  const tokenRegex =
    /(".*?"|\b(?:function|if|then|else|while|do|for|return|end|int|float|void|char|include|printf|print|swap|mod|push|pop|sub|subs|add|adds|mov|movs|movw|ldr|str|strb|ldmia|lsl|cmp|bge|bne|beq|bl|bx|swi|b)\b|\b(?:r[0-7]|sp|lr|pc)\b|#?-?\b(?:0x[0-9a-fA-F]+|0b[01]+|\d+)\b)/gi;

  const tokens = codePart.split(tokenRegex);

  const keywords = new Set([
    'function', 'if', 'then', 'else', 'while', 'do', 'for', 'return', 'end',
    'int', 'float', 'void', 'char', 'include', 'printf', 'print', 'swap', 'mod',
    'push', 'pop', 'sub', 'subs', 'add', 'adds', 'mov', 'movs', 'movw',
    'ldr', 'str', 'strb', 'ldmia', 'lsl', 'cmp', 'bge', 'bne', 'beq', 'bl', 'bx', 'swi', 'b'
  ]);

  const registers = new Set(['r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'sp', 'lr', 'pc']);

  return (
    <>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        const lower = tok.toLowerCase();
        if (tok.startsWith('"') && tok.endsWith('"')) {
          return (
            <span key={i} className="text-emerald-400">
              {tok}
            </span>
          );
        }
        if (keywords.has(lower)) {
          return (
            <span key={i} className="font-semibold text-indigo-400">
              {tok}
            </span>
          );
        }
        if (registers.has(lower)) {
          return (
            <span key={i} className="text-amber-300">
              {tok}
            </span>
          );
        }
        if (/^#?-?(?:0x[0-9a-fA-F]+|0b[01]+|\d+)$/.test(tok)) {
          return (
            <span key={i} className="text-sky-300">
              {tok}
            </span>
          );
        }
        return <React.Fragment key={i}>{tok}</React.Fragment>;
      })}
      {commentPart && <span className="text-zinc-500 italic">{commentPart}</span>}
    </>
  );
}

export function CodeViewer({ block }: { block: CodeBlock }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(block.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const lines = block.code.split('\n');

  const langLabel: Record<CodeBlock['language'], string> = {
    c: 'C (GCC / C11)',
    python: 'Python 3',
    arm: 'ARM Thumb Assembler',
    pseudocode: 'Algorithmus / Pseudocode',
    text: 'Herleitung / Beweis'
  };

  return (
    <div className="my-3.5 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-sm print:border-zinc-300">
      <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/90 px-3.5 py-2 text-xs text-zinc-400">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-indigo-400" />
          <span className="font-medium text-zinc-200">{block.title || langLabel[block.language]}</span>
          <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] uppercase text-zinc-400">
            {block.language}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="no-print flex items-center gap-1 rounded px-2 py-1 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 transition-colors"
          title="Code kopieren"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Kopiert' : 'Kopieren'}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed">
        <code>
          {lines.map((line, idx) => (
            <div key={idx} className="table-row">
              <span className="table-cell select-none pr-4 text-right text-zinc-600">
                {idx + 1}
              </span>
              <span className="table-cell whitespace-pre">
                {highlightLine(line, block.language)}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
