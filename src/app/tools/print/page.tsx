import type { Metadata } from 'next';
import Link from 'next/link';
import { PrintTool } from '@/components/tools/OutputTools';
import { PageHeader } from '@/components/ui';
import { toolById } from '@/lib/tools';

const tool = toolById('print')!;
const description = 'How large each camera’s files print at gallery, lab and poster quality.';

export const metadata: Metadata = { title: tool.name, description };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow={<Link href="/tools">Tools</Link>} title={tool.name}>
        {description}
      </PageHeader>
      <PrintTool />
    </>
  );
}
