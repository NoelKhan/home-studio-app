import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, PageHeader, Pill } from '@/components/ui';
import { BACKGROUND_OPTIONS, DIY_BACKDROPS, SPACE_OPTIMIZATION } from '@/data/backgrounds';

export const metadata: Metadata = {
  title: 'Backdrops',
  description: 'Backdrops for a home studio: bought, DIY and natural, with cost and space.',
};

const TYPE = { physical: 'Bought', virtual: 'Digital', natural: 'Natural' } as const;
const humanize = (k: string) => k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());

export default function BackdropsPage() {
  return (
    <>
      <PageHeader eyebrow={<Link href="/studio">Studio</Link>} title="Backdrops">
        What to put behind the subject, what it costs, and how much room it takes.
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BACKGROUND_OPTIONS.map((b) => (
          <Card key={b.name}>
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-semibold text-zinc-50">{b.name}</h2>
              <Pill tone={b.diy ? 'amber' : 'zinc'}>{b.diy ? 'DIY' : TYPE[b.type]}</Pill>
            </div>
            <p className="mt-2 text-sm text-zinc-400">{b.description}</p>
            <p className="mt-3 text-xs text-zinc-500">
              {[b.cost, b.dimensions, `${b.spaceRequired} space`].filter(Boolean).join(' · ')}
            </p>
          </Card>
        ))}
      </div>
      <h2 className="mb-4 mt-12 text-xl font-semibold text-zinc-50">Make your own</h2>
      <div className="grid gap-5 lg:grid-cols-2">
        {Object.values(DIY_BACKDROPS).map((d) => (
          <Card key={d.name}>
            <h3 className="font-semibold text-zinc-50">{d.name}</h3>
            <p className="mt-1 text-xs text-zinc-500">
              {d.cost} · {d.timeToMake} · lasts {d.durability.toLowerCase()}
            </p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">You need</h4>
                <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-300">
                  {d.materials.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">Steps</h4>
                <ol className="list-decimal space-y-1 pl-5 text-sm text-zinc-300">
                  {d.instructions.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <h2 className="mb-4 mt-12 text-xl font-semibold text-zinc-50">Making the most of a small space</h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(SPACE_OPTIMIZATION).map(([k, tips]) => (
          <Card key={k}>
            <h3 className="font-semibold text-zinc-50">{humanize(k)}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-300">
              {(tips as string[]).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </>
  );
}
