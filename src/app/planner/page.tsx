import type { Metadata } from 'next';
import Planner from '@/components/planner/Planner';
import { PageHeader } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Shoot planner',
  description: 'Plan a shoot: date, light, setup, shot list and checklist, saved in your browser and printable.',
};

export default function PlannerPage() {
  return (
    <>
      <PageHeader eyebrow="Planner" title="Plan the shoot">
        Pick a shot list, check the light for the day, link a lighting diagram, and tick things off on the day. Print it
        or keep it on your phone.
      </PageHeader>
      <Planner />
    </>
  );
}
