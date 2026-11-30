import type { Metadata } from 'next';
import Link from 'next/link';
import { FlashTool } from '@/components/tools/OutputTools';
import { PageHeader } from '@/components/ui';
import { toolById } from '@/lib/tools';

const tool = toolById('flash')!;
const description = 'Use a flash’s guide number to find the power, aperture or distance for a correct exposure.';

export const metadata: Metadata = { title: tool.name, description };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow={<Link href="/tools">Tools</Link>} title={tool.name}>
        {description}
      </PageHeader>
      <FlashTool />
    </>
  );
}
