import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/ui';
import { TOOLS } from '@/lib/tools';

export const metadata: Metadata = { title: 'Tools', description: 'Photography calculators that run in your browser.' };

export default function ToolsPage() {
  return (
    <>
      <PageHeader eyebrow="Tools" title="Calculators for the shoot">
        Each one works offline in your browser, remembers your camera, and is backed by unit-tested maths.
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TOOLS.map((t) => (
          <Link
            key={t.id}
            href={`/tools/${t.id}`}
            className="group rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-amber-400/60 hover:bg-zinc-900"
          >
            <h2 className="font-semibold text-zinc-50 group-hover:text-amber-300">{t.name}</h2>
            <p className="mt-2 text-sm text-zinc-400">{t.blurb}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
