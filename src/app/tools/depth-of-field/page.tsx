import type { Metadata } from 'next';
import Link from 'next/link';
import DepthOfFieldTool from '@/components/tools/DepthOfFieldTool';
import { PageHeader } from '@/components/ui';
import { toolById } from '@/lib/tools';

const tool = toolById('depth-of-field')!;
const description = 'How much of the scene is sharp at your focal length, aperture and focus distance.';

export const metadata: Metadata = { title: tool.name, description };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow={<Link href="/tools">Tools</Link>} title={tool.name}>
        {description}
      </PageHeader>
      <DepthOfFieldTool />
    </>
  );
}
