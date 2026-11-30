import type { Metadata } from 'next';
import DiagramEditor from '@/components/diagram/DiagramEditor';
import { PageHeader } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Lighting diagram',
  description: 'Sketch a lighting setup to scale in your room, see the key-to-fill ratio, and export it as PNG or SVG.',
};

export default async function DiagramPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  return (
    <>
      <PageHeader eyebrow="Lighting diagram" title="Sketch the setup to scale">
        Lay out lights, modifiers and the camera in a room the size of yours. Distances and lighting ratios update as
        you drag.
      </PageHeader>
      <DiagramEditor initialId={typeof id === 'string' ? id : null} />
    </>
  );
}
