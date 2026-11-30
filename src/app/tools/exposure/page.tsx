import type { Metadata } from 'next';
import Link from 'next/link';
import ExposureTool from '@/components/tools/ExposureTool';
import { PageHeader } from '@/components/ui';
import { toolById } from '@/lib/tools';

const tool = toolById('exposure')!;
const description =
  'Pick the exposure your meter gives, then trade aperture, shutter and ISO without changing brightness.';

export const metadata: Metadata = { title: tool.name, description };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow={<Link href="/tools">Tools</Link>} title={tool.name}>
        {description}
      </PageHeader>
      <ExposureTool />
    </>
  );
}
