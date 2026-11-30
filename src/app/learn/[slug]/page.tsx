import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Card, PageHeader } from '@/components/ui';
import { type Section, categoryName, related, topic, topics } from '@/lib/library';
import { toolById } from '@/lib/tools';

export const dynamicParams = false;

export function generateStaticParams() {
  return topics().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = topic((await params).slug);
  return t ? { title: t.title, description: t.summary || `${t.title}: notes and reference tables.` } : {};
}

function SectionBody({ s }: { s: Section }) {
  const shortItems = s.items && s.items.every((i) => i.length < 48);
  return (
    <>
      {s.text?.map((p, i) => (
        <p key={i} className="mb-2 text-sm leading-6 text-zinc-300">
          {p}
        </p>
      ))}
      {s.items && (
        <ul className={`grid gap-x-6 gap-y-1.5 text-sm text-zinc-300 ${shortItems ? 'sm:grid-cols-2' : ''}`}>
          {s.items.map((item, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-400" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {s.table && (
        <div className="-mx-1 overflow-x-auto">
          <table className="w-full min-w-[28rem] text-sm">
            <thead>
              <tr className="border-b border-zinc-700 text-left">
                {s.table.columns.map((c) => (
                  <th key={c} className="px-1 py-2 pr-4 font-medium text-zinc-400">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.table.rows.map((r, i) => (
                <tr key={i} className="border-b border-zinc-800/70 align-top">
                  {r.map((cell, j) => (
                    <td key={j} className={`px-1 py-2 pr-4 ${j === 0 ? 'font-medium text-zinc-100' : 'text-zinc-300'}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = topic((await params).slug);
  if (!t) notFound();
  const tool = t.tool ? toolById(t.tool) : undefined;
  const more = related(t);
  return (
    <article>
      <PageHeader
        eyebrow={
          <>
            <Link href="/learn" className="hover:text-amber-300">
              Learn
            </Link>{' '}
            / {categoryName(t.category)}
          </>
        }
        title={
          <>
            {t.emoji && (
              <span className="mr-2" aria-hidden>
                {t.emoji}
              </span>
            )}
            {t.title}
          </>
        }
      >
        {t.summary}
      </PageHeader>

      {tool && (
        <Link
          href={`/tools/${tool.id}`}
          className="mb-8 flex items-center justify-between gap-4 rounded-2xl border border-amber-400/40 bg-amber-400/5 p-4 transition hover:bg-amber-400/10"
        >
          <span>
            <span className="block text-sm font-semibold text-amber-200">Work it out: {tool.name}</span>
            <span className="text-sm text-zinc-400">{tool.blurb}</span>
          </span>
          <span className="text-amber-300" aria-hidden>
            →
          </span>
        </Link>
      )}

      {t.sections.length > 0 && (
        <div className="columns-1 gap-5 lg:columns-2 [&>*]:mb-5 [&>*]:break-inside-avoid">
          {t.sections.map((s, i) => (
            <Card key={i}>
              <h2 className="mb-3 flex items-center gap-2 font-semibold text-zinc-50">
                {s.icon && <span aria-hidden>{s.icon}</span>}
                {s.heading}
              </h2>
              <SectionBody s={s} />
            </Card>
          ))}
        </div>
      )}

      {t.markdown && (
        <div className="prose-guide mt-6 max-w-3xl">
          <Markdown remarkPlugins={[remarkGfm]}>{t.markdown}</Markdown>
        </div>
      )}

      {more.length > 0 && (
        <nav className="mt-12 border-t border-zinc-800 pt-6" aria-label="Related topics">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
            More in {categoryName(t.category)}
          </h2>
          <div className="flex flex-wrap gap-2">
            {more.map((r) => (
              <Link
                key={r.slug}
                href={`/learn/${r.slug}`}
                className="rounded-full border border-zinc-800 px-3 py-1 text-sm text-zinc-300 hover:border-zinc-600 hover:text-zinc-50"
              >
                {r.emoji} {r.title}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </article>
  );
}
