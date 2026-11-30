import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, PageHeader, Pill, TextLink } from '@/components/ui';
import { EQUIPMENT_ASSESSMENT, HOME_STUDIO_ACCESSORIES, RECOMMENDED_LENSES } from '@/data/equipment';

export const metadata: Metadata = {
  title: 'Gear',
  description: 'Lenses and accessories for a home studio, and what to buy first.',
};

export default function GearPage() {
  const tiers = Object.entries(EQUIPMENT_ASSESSMENT.budgetTiers);
  return (
    <>
      <PageHeader
        eyebrow={<Link href="/studio">Studio</Link>}
        title="Gear"
        actions={<TextLink href="/tools/lens">Check a lens fits your room →</TextLink>}
      >
        Written around a Canon APS-C body (the EOS 550D), but the advice carries over: one fast prime, one soft light
        source and a reflector go a long way.
      </PageHeader>
      <div className="grid gap-5 md:grid-cols-3">
        {tiers.map(([name, t]) => (
          <Card key={name}>
            <div className="flex items-baseline justify-between">
              <h2 className="font-semibold capitalize text-zinc-50">{name}</h2>
              <span className="text-sm tabular-nums text-amber-300">{t.cost}</span>
            </div>
            <p className="mt-1 text-sm text-zinc-400">{t.description}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-300">
              {t.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
      <h2 className="mb-4 mt-12 text-xl font-semibold text-zinc-50">Lenses</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {RECOMMENDED_LENSES.map((l) => (
          <Card key={l.name}>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-zinc-50">{l.name}</h3>
              {l.recommendation && <Pill tone="amber">recommended</Pill>}
            </div>
            <p className="mt-2 text-sm text-zinc-400">{l.useCase}</p>
            <p className="mt-3 text-xs text-zinc-500">
              {l.focalLength} · {l.maxAperture} · focuses to {l.minFocusDistance} m · {l.weight} g · {l.price}
            </p>
          </Card>
        ))}
      </div>
      <h2 className="mb-4 mt-12 text-xl font-semibold text-zinc-50">Accessories</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {HOME_STUDIO_ACCESSORIES.map((a) => (
          <Card key={a.name}>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-zinc-50">{a.name}</h3>
              {a.essential && <Pill tone="emerald">essential</Pill>}
            </div>
            <p className="mt-2 text-sm text-zinc-400">{a.description}</p>
            <p className="mt-3 text-xs text-zinc-500">
              {a.category} · {a.spaceRequired} space · {a.price}
            </p>
          </Card>
        ))}
      </div>
    </>
  );
}
