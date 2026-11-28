import fs from 'node:fs';
import path from 'node:path';
import type { ReactNode } from 'react';
import Navigation from '@/components/Navigation';

// This topic's content is written as Markdown (guide.md, read at build time)
// and rendered by a small formatter covering what the guide uses: headings,
// lists, tables, code blocks, horizontal rules and **bold**.

type Block =
  | { kind: 'heading'; level: number; text: string }
  | { kind: 'rule' }
  | { kind: 'code'; text: string }
  | { kind: 'list'; ordered: boolean; items: string[] }
  | { kind: 'table'; rows: string[][] }
  | { kind: 'paragraph'; text: string };

function parse(markdown: string): Block[] {
  const lines = markdown.split('\n');
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (trimmed === '') {
      i++;
    } else if (trimmed.startsWith('```')) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) code.push(lines[i++]);
      i++;
      blocks.push({ kind: 'code', text: code.join('\n') });
    } else if (/^#{1,6} /.test(trimmed)) {
      const level = trimmed.indexOf(' ');
      blocks.push({ kind: 'heading', level, text: trimmed.slice(level + 1) });
      i++;
    } else if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push({ kind: 'rule' });
      i++;
    } else if (trimmed.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells);
        i++;
      }
      blocks.push({ kind: 'table', rows });
    } else if (/^([-*]|\d+\.) /.test(trimmed)) {
      const ordered = /^\d+\. /.test(trimmed);
      const items: string[] = [];
      while (i < lines.length && /^\s*([-*]|\d+\.) /.test(lines[i])) {
        items.push(lines[i].trim().replace(/^([-*]|\d+\.) /, ''));
        i++;
      }
      blocks.push({ kind: 'list', ordered, items });
    } else {
      const text: string[] = [];
      while (i < lines.length && lines[i].trim() !== '' && !/^(#{1,6} |```|\||[-*] |\d+\. |-{3,}$)/.test(lines[i].trim())) {
        text.push(lines[i].trim());
        i++;
      }
      blocks.push({ kind: 'paragraph', text: text.join(' ') });
    }
  }
  return blocks;
}

function inline(text: string): ReactNode[] {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .map((part, i) =>
      part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
    );
}

const HEADING_CLASS: Record<number, string> = {
  1: 'text-4xl font-bold mt-2 mb-4',
  2: 'text-2xl font-semibold mt-10 mb-3',
  3: 'text-xl font-semibold mt-6 mb-2',
};

function render(block: Block, key: number): ReactNode {
  switch (block.kind) {
    case 'heading': {
      const Tag = `h${Math.min(block.level, 6)}` as 'h1';
      return (
        <Tag key={key} className={HEADING_CLASS[block.level] ?? 'text-lg font-semibold mt-4 mb-2'}>
          {inline(block.text)}
        </Tag>
      );
    }
    case 'rule':
      return <hr key={key} className="my-8 border-gray-700" />;
    case 'code':
      return (
        <pre key={key} className="my-4 overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm">
          <code>{block.text}</code>
        </pre>
      );
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul';
      return (
        <List key={key} className={`my-3 space-y-1 pl-6 ${block.ordered ? 'list-decimal' : 'list-disc'}`}>
          {block.items.map((item, i) => (
            <li key={i}>{inline(item)}</li>
          ))}
        </List>
      );
    }
    case 'table':
      return (
        <div key={key} className="my-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className={r === 0 ? 'font-semibold' : ''}>
                  {row.map((cell, c) => (
                    <td key={c} className="border border-gray-700 px-3 py-2">
                      {inline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return (
        <p key={key} className="my-3 leading-relaxed">
          {inline(block.text)}
        </p>
      );
  }
}

export default function FoodPhotographyPage() {
  const markdown = fs.readFileSync(path.join(process.cwd(), 'src/app/food-photography/guide.md'), 'utf8');
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <Navigation />
      <article className="mx-auto max-w-4xl px-6 py-12">{parse(markdown).map(render)}</article>
    </div>
  );
}
