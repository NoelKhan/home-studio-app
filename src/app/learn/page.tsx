import type { Metadata } from 'next';
import { Suspense } from 'react';
import LibraryBrowser, { LibraryBrowserFromUrl } from '@/components/LibraryBrowser';
import { PageHeader } from '@/components/ui';
import { categories, searchIndex } from '@/lib/library';

export const metadata: Metadata = {
  title: 'Learn',
  description: 'A searchable library of photography techniques, genres, gear, editing and business topics.',
};

export default function LearnPage() {
  const entries = searchIndex();
  const counts = categories()
    .map((c) => ({ ...c, count: entries.filter((e) => e.category === c.id).length }))
    .filter((c) => c.count > 0);
  return (
    <>
      <PageHeader eyebrow="Library" title="Learn">
        Techniques, genres, gear, light, editing and the business side, gathered from years of notes into one place.
      </PageHeader>
      <Suspense fallback={<LibraryBrowser entries={entries} categories={counts} />}>
        <LibraryBrowserFromUrl entries={entries} categories={counts} />
      </Suspense>
    </>
  );
}
