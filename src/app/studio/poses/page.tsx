import type { Metadata } from 'next';
import Link from 'next/link';
import PoseBrowser from '@/components/PoseBrowser';
import { Card, PageHeader } from '@/components/ui';
import { SMALL_SPACE_POSES } from '@/data/poses';

export const metadata: Metadata = {
  title: 'Poses',
  description: 'Poses for portraits, headshots, couples and self-portraits in a small room.',
};

export default function PosesPage() {
  return (
    <>
      <PageHeader eyebrow={<Link href="/studio">Studio</Link>} title="Poses">
        Poses that flatter and fit in a small room. Add any of them to a shot list from the planner.
      </PageHeader>
      <PoseBrowser />
      <h2 className="mb-4 mt-12 text-xl font-semibold text-zinc-50">When space is tight</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SMALL_SPACE_POSES.map((p) => (
          <Card key={p.poseName}>
            <h3 className="font-semibold text-zinc-50">{p.poseName}</h3>
            <p className="mt-1 text-sm text-zinc-400">
              {p.reason}. {p.benefit}.
            </p>
            <p className="mt-2 text-xs text-zinc-500">{p.examples.join(' · ')}</p>
          </Card>
        ))}
      </div>
    </>
  );
}
