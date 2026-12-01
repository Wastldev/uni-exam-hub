import React from 'react';
import katex from 'katex';

function renderMathToHtml(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return tex;
  }
}

export function FormulaBlock({ formula }: { formula: string }) {
  const html = renderMathToHtml(formula, true);
  return (
    <div
      className="my-3 overflow-x-auto rounded-lg border border-indigo-500/20 bg-indigo-500/[0.04] dark:bg-indigo-500/[0.07] px-4 py-3 text-center text-sm md:text-base"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function renderInlineWithMath(text: string): React.ReactNode[] {
  // Split by $$...$$ first, then $...$, then **...**, then `...`, then *...*
  const tokenRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+?\*\*|`[^`]+?`|\*[^*\n]+?\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
      const tex = part.slice(2, -2);
      return (
        <span
          key={idx}
          className="my-2 block overflow-x-auto py-1 text-center"
          dangerouslySetInnerHTML={{ __html: renderMathToHtml(tex, true) }}
        />
      );
    }

    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      const tex = part.slice(1, -1);
      return (
        <span
          key={idx}
          className="inline-block align-middle px-0.5"
          dangerouslySetInnerHTML={{ __html: renderMathToHtml(tex, false) }}
        />
      );
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      const inner = part.slice(2, -2);
      return (
        <strong key={idx} className="font-semibold text-zinc-900 dark:text-zinc-100">
          {renderInlineWithMath(inner)}
        </strong>
      );
    }

    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      const inner = part.slice(1, -1);
      return (
        <code
          key={idx}
          className="rounded bg-zinc-200/80 dark:bg-zinc-800 px-1.5 py-0.5 font-mono text-[0.85em] text-indigo-700 dark:text-indigo-300"
        >
          {inner}
        </code>
      );
    }

    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      const inner = part.slice(1, -1);
      return (
        <em key={idx} className="italic text-zinc-800 dark:text-zinc-200">
          {renderInlineWithMath(inner)}
        </em>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function RichText({ content, className }: { content: string; className?: string }) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let listItems: { indent: boolean; content: string }[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    elements.push(
      <ul key={`list-${keyPrefix}`} className="my-2.5 space-y-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        {listItems.map((item, i) => (
          <li
            key={i}
            className={`flex items-start gap-2 ${item.indent ? 'ml-5 text-[13.5px]' : ''}`}
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500/80" />
            <span className="flex-1 min-w-0 break-words">{renderInlineWithMath(item.content)}</span>
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trimEnd();

    if (!line.trim()) {
      flushList(String(index));
      return;
    }

    if (line.startsWith('### ')) {
      flushList(String(index));
      elements.push(
        <h4
          key={index}
          className="mt-4 mb-1.5 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          {renderInlineWithMath(line.slice(4))}
        </h4>
      );
      return;
    }

    if (line.startsWith('> ')) {
      flushList(String(index));
      elements.push(
        <blockquote
          key={index}
          className="my-2.5 border-l-2 border-indigo-500 bg-indigo-500/[0.04] dark:bg-indigo-500/[0.06] py-2 pl-3.5 pr-3 text-sm italic text-zinc-700 dark:text-zinc-300 rounded-r-md"
        >
          {renderInlineWithMath(line.slice(2))}
        </blockquote>
      );
      return;
    }

    const subBulletMatch = line.match(/^\s{2,}[-*]\s+(.*)$/) || line.match(/^\s{2,}\d+\.\s+(.*)$/);
    if (subBulletMatch) {
      listItems.push({ indent: true, content: subBulletMatch[1] });
      return;
    }

    const bulletMatch = line.match(/^[-*]\s+(.*)$/) || line.match(/^\d+\.\s+(.*)$/);
    if (bulletMatch) {
      listItems.push({ indent: false, content: bulletMatch[1] });
      return;
    }

    flushList(String(index));
    elements.push(
      <p key={index} className="my-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        {renderInlineWithMath(line)}
      </p>
    );
  });

  flushList('end');

  return <div className={className}>{elements}</div>;
}
