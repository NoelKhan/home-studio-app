// The learning library: ~870 topics migrated from the old one-page-per-topic app,
// stored as data and rendered by one template. Read at build time only.
import fs from 'node:fs';
import path from 'node:path';

export interface Section {
  heading: string;
  icon?: string;
  text?: string[];
  items?: string[];
  table?: { columns: string[]; rows: string[][] };
}

export interface Topic {
  slug: string;
  title: string;
  emoji: string;
  summary: string;
  category: string;
  sections: Section[];
  markdown?: string;
  tool?: string;
  aliases?: string[];
}

export interface Category {
  id: string;
  name: string;
}

interface Library {
  categories: Category[];
  topics: Topic[];
}

let cache: Library | null = null;

function load(): Library {
  cache ??= JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/content/library.json'), 'utf8')) as Library;
  return cache;
}

export const categories = () => load().categories;
export const topics = () => load().topics;
export const topic = (slug: string) => topics().find((t) => t.slug === slug || t.aliases?.includes(slug));
export const categoryName = (id: string) => categories().find((c) => c.id === id)?.name ?? 'Library';

/** Neighbouring topics in the same category, for "keep reading". */
export function related(t: Topic, count = 6): Topic[] {
  const same = topics().filter((x) => x.category === t.category);
  const i = same.findIndex((x) => x.slug === t.slug);
  const out: Topic[] = [];
  for (let k = 1; out.length < count && k < same.length; k++) {
    const next = same[(i + k) % same.length];
    if (next.slug !== t.slug) out.push(next);
  }
  return out;
}

/** A trimmed list for client-side search. */
export function searchIndex() {
  return topics().map((t) => ({
    slug: t.slug,
    title: t.title,
    emoji: t.emoji,
    summary: t.summary.length > 140 ? `${t.summary.slice(0, 137)}…` : t.summary,
    category: t.category,
    terms: [t.slug, ...(t.aliases ?? []), ...t.sections.map((s) => s.heading)].join(' ').toLowerCase(),
  }));
}

export type SearchEntry = ReturnType<typeof searchIndex>[number];
