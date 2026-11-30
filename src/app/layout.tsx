import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Home Studio: plan, light and shoot', template: '%s · Home Studio' },
  description:
    'A photography workbench for small spaces: plan shoots, sketch lighting diagrams, work out exposure, depth of field and golden hour, and look things up in an 870-topic library.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 print:py-0">{children}</main>
        <footer className="border-t border-zinc-800/80 py-6 text-center text-xs text-zinc-500 print:hidden">
          Plans and diagrams are saved in this browser only. ·{' '}
          <Link href="/learn" className="hover:text-zinc-300">
            Library
          </Link>{' '}
          ·{' '}
          <Link href="/tools" className="hover:text-zinc-300">
            Tools
          </Link>
        </footer>
      </body>
    </html>
  );
}
