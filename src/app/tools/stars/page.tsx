import type { Metadata } from 'next';
import Link from 'next/link';
import StarsTool from '@/components/tools/StarsTool';
import { PageHeader } from '@/components/ui';
import { toolById } from '@/lib/tools';

const tool = toolById('stars')!;
const description = 'The longest exposure before stars start to trail, and a starting ISO for the Milky Way.';

export const metadata: Metadata = { title: tool.name, description };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow={<Link href="/tools">Tools</Link>} title={tool.name}>
        {description}
      </PageHeader>
      <StarsTool />
    </>
  );
}
