import type { Metadata } from 'next';
import Link from 'next/link';
import { TimelapseTool } from '@/components/tools/OutputTools';
import { PageHeader } from '@/components/ui';
import { toolById } from '@/lib/tools';

const tool = toolById('timelapse')!;
const description = 'Work out shots, time and card space from the clip you want or the time you have.';

export const metadata: Metadata = { title: tool.name, description };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow={<Link href="/tools">Tools</Link>} title={tool.name}>
        {description}
      </PageHeader>
      <TimelapseTool />
    </>
  );
}
