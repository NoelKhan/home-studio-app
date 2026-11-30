import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/ui';
import { BACKGROUND_OPTIONS } from '@/data/backgrounds';
import { HOME_STUDIO_ACCESSORIES, RECOMMENDED_LENSES } from '@/data/equipment';
import { LIGHTING_SETUPS } from '@/data/lighting';
import { POSE_DATABASE } from '@/data/poses';

export const metadata: Metadata = {
  title: 'Studio',
  description: 'Lighting setups, poses, backdrops and gear for shooting at home.',
};

const SECTIONS = [
  {
    href: '/studio/lighting',
    title: 'Lighting setups',
    count: `${LIGHTING_SETUPS.length} setups`,
    blurb: 'Window light, ring lights, one- and two-light setups, with placement, distances and modifiers.',
  },
  {
    href: '/studio/poses',
    title: 'Poses',
    count: `${POSE_DATABASE.length} poses`,
    blurb: 'Portrait, headshot, couple and self-portrait poses that work in a small room.',
  },
  {
    href: '/studio/backdrops',
    title: 'Backdrops',
    count: `${BACKGROUND_OPTIONS.length} options`,
    blurb: 'Seamless paper, fabric, DIY walls and what each needs in space and money.',
  },
  {
    href: '/studio/gear',
    title: 'Gear',
    count: `${RECOMMENDED_LENSES.length + HOME_STUDIO_ACCESSORIES.length} items`,
    blurb: 'Lenses and accessories worth buying first, by budget tier.',
  },
];

export default function StudioPage() {
  return (
    <>
      <PageHeader eyebrow="Studio" title="Shooting at home">
        The original home-studio guide, built around a small apartment, a window and one or two lights.
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="group rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:border-amber-400/60"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-lg font-semibold text-zinc-50 group-hover:text-amber-300">{s.title}</h2>
              <span className="text-xs text-zinc-500">{s.count}</span>
            </div>
            <p className="mt-2 text-sm text-zinc-400">{s.blurb}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
