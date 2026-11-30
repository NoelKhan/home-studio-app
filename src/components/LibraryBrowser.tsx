'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useDeferredValue, useMemo, useState } from 'react';
import type { Category, SearchEntry } from '@/lib/library';
import { inputClass } from './ui';

const PAGE = 48;

type Props = { entries: SearchEntry[]; categories: (Category & { count: number })[]; initialCategory?: string | null };

/** Reads ?c=<category> so home-page tiles can open a category. Render inside <Suspense>. */
export function LibraryBrowserFromUrl(props: Props) {
  const c = useSearchParams().get('c');
  return <LibraryBrowser {...props} initialCategory={props.categories.some((x) => x.id === c) ? c : null} />;
}

export default function LibraryBrowser({ entries, categories, initialCategory = null }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(initialCategory);
  const [limit, setLimit] = useState(PAGE);
  const q = useDeferredValue(query.trim().toLowerCase());

  const results = useMemo(() => {
    const words = q.split(/\s+/).filter(Boolean);
    const scored = entries
      .filter((e) => !category || e.category === category)
      .map((e) => {
        if (!words.length) return { e, score: 0 };
        const title = e.title.toLowerCase();
        let score = 0;
        for (const w of words) {
          if (title.startsWith(w)) score += 6;
          else if (title.includes(w)) score += 4;
          else if (e.terms.includes(w)) score += 2;
          else if (e.summary.toLowerCase().includes(w)) score += 1;
          else return { e, score: -1 };
        }
        return { e, score };
      })
      .filter((x) => x.score >= 0);
    if (words.length) scored.sort((a, b) => b.score - a.score || a.e.title.localeCompare(b.e.title));
    return scored.map((x) => x.e);
  }, [entries, q, category]);

  const names = Object.fromEntries(categories.map((c) => [c.id, c.name]));

  return (
    <div>
      <div className="sticky top-14 z-30 -mx-4 bg-zinc-950/90 px-4 pb-4 pt-2 backdrop-blur">
        <input
          type="search"
          className={`${inputClass} py-3 text-base`}
          placeholder={`Search ${entries.length} topics: “window light”, “Milky Way”, “model release”…`}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(PAGE);
          }}
          autoFocus
          aria-label="Search the library"
        />
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Categories">
          {[{ id: null, name: 'All', count: entries.length }, ...categories].map((c) => (
            <button
              key={c.id ?? 'all'}
              type="button"
              role="tab"
              aria-selected={category === c.id}
              onClick={() => {
                setCategory(c.id);
                setLimit(PAGE);
              }}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs transition ${
                category === c.id
                  ? 'border-amber-400 bg-amber-400/10 text-amber-200'
                  : 'border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
              }`}
            >
              {c.name} <span className="text-zinc-500">{c.count}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="mb-4 text-sm text-zinc-500" aria-live="polite">
        {results.length === entries.length
          ? `${results.length} topics`
          : `${results.length} of ${entries.length} topics`}
      </p>

      {results.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-zinc-800 p-10 text-center text-zinc-400">
          Nothing matches “{query}”. Try a broader word.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.slice(0, limit).map((e) => (
            <li key={e.slug}>
              <Link
                href={`/learn/${e.slug}`}
                className="flex h-full flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition hover:border-zinc-600 hover:bg-zinc-900"
              >
                <span className="flex items-start gap-2 font-medium text-zinc-100">
                  {e.emoji && <span aria-hidden>{e.emoji}</span>}
                  {e.title}
                </span>
                {e.summary && <span className="mt-1 line-clamp-2 text-sm text-zinc-400">{e.summary}</span>}
                <span className="mt-auto pt-3 text-xs text-zinc-500">{names[e.category]}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {results.length > limit && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setLimit((l) => l + PAGE * 2)}
            className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-800"
          >
            Show more ({results.length - limit} left)
          </button>
        </div>
      )}
    </div>
  );
}
