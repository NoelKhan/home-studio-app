import type { Metadata } from 'next';
import Link from 'next/link';
import SunTool from '@/components/tools/SunTool';
import { PageHeader } from '@/components/ui';
import { toolById } from '@/lib/tools';

const tool = toolById('sun')!;
const description = 'Golden hour, blue hour, sunrise and sunset for any place and date, worked out in your browser.';

export const metadata: Metadata = { title: tool.name, description };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow={<Link href="/tools">Tools</Link>} title={tool.name}>
        {description}
      </PageHeader>
      <SunTool />
    </>
  );
}
