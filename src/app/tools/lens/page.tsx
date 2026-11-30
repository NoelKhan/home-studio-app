import type { Metadata } from 'next';
import Link from 'next/link';
import LensTool from '@/components/tools/LensTool';
import { PageHeader } from '@/components/ui';
import { toolById } from '@/lib/tools';

const tool = toolById('lens')!;
const description = 'What a focal length sees on your camera, and the distance a shot needs in a small room.';

export const metadata: Metadata = { title: tool.name, description };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow={<Link href="/tools">Tools</Link>} title={tool.name}>
        {description}
      </PageHeader>
      <LensTool />
    </>
  );
}
