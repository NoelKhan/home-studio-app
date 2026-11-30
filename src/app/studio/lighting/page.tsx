import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, PageHeader, Pill, TextLink } from '@/components/ui';
import { APARTMENT_LIGHTING_GUIDE, LIGHTING_SETUPS } from '@/data/lighting';

export const metadata: Metadata = {
  title: 'Lighting setups',
  description: 'Home-studio lighting setups with placement, modifiers and difficulty.',
};

const SIZES: Record<string, string> = { studio: 'Studio flat', oneBedroom: 'One bedroom', twoBedroom: 'Two bedrooms' };
const DIFFICULTY = { easy: 'emerald', moderate: 'amber', advanced: 'rose' } as const;

export default function LightingPage() {
  return (
    <>
      <PageHeader
        eyebrow={<Link href="/studio">Studio</Link>}
        title="Lighting setups"
        actions={<TextLink href="/diagram">Sketch one to scale →</TextLink>}
      >
        From free window light to two-light portraits. Each lists where the light goes, how far away, and what shapes
        it.
      </PageHeader>
      <div className="grid gap-5 lg:grid-cols-2">
        {LIGHTING_SETUPS.map((s) => (
          <Card key={s.name}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h2 className="text-lg font-semibold text-zinc-50">{s.name}</h2>
              <div className="flex gap-1.5">
                <Pill tone={DIFFICULTY[s.difficulty]}>{s.difficulty}</Pill>
                <Pill>{s.style.replace('-', ' ')}</Pill>
              </div>
            </div>
            <p className="mt-2 text-sm text-zinc-400">{s.description}</p>
            <div className="mt-4 space-y-2">
              {s.placement.map((p, i) => (
                <div key={i} className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-3 text-sm">
                  <div className="font-medium text-zinc-100">{p.position}</div>
                  <div className="text-zinc-400">
                    {p.distance} · {p.angle}
                  </div>
                  {p.notes && <div className="mt-1 text-xs text-zinc-500">{p.notes}</div>}
                </div>
              ))}
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              <dt className="text-zinc-500">Equipment</dt>
              <dd className="text-zinc-300">{s.equipment.join(', ')}</dd>
              <dt className="text-zinc-500">Modifiers</dt>
              <dd className="text-zinc-300">{s.modifiers.join(', ')}</dd>
              <dt className="text-zinc-500">Colour</dt>
              <dd className="text-zinc-300">{s.colorTemperature}</dd>
              <dt className="text-zinc-500">Space</dt>
              <dd className="text-zinc-300">{s.spaceRequired}</dd>
            </dl>
          </Card>
        ))}
      </div>
      <h2 className="mb-4 mt-12 text-xl font-semibold text-zinc-50">By apartment size</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {Object.entries(APARTMENT_LIGHTING_GUIDE.studioSize).map(([k, v]) => (
          <Card key={k}>
            <h3 className="font-semibold text-zinc-50">{SIZES[k] ?? k}</h3>
            <p className="mt-1 text-sm text-zinc-400">{v.recommendation}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-300">
              {v.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </>
  );
}
