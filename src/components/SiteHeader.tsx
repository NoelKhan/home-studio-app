'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/planner', label: 'Planner' },
  { href: '/diagram', label: 'Lighting diagram' },
  { href: '/tools', label: 'Tools' },
  { href: '/studio', label: 'Studio' },
  { href: '/learn', label: 'Learn' },
];

export default function SiteHeader() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur print:hidden">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-semibold text-zinc-50">
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 text-amber-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden
          >
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 3v5.5M20.2 8.5l-4.8 2.6M18.4 18.4l-4-3.6M8 20.2l1.6-5.2M3.4 13.6l5.3-.6M5.6 5.6l4 3.6" />
          </svg>
          Home Studio
        </Link>
        <nav className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto text-sm" aria-label="Main">
          {LINKS.map((l) => {
            const active = path === l.href || path.startsWith(`${l.href}/`);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`shrink-0 rounded-md px-3 py-1.5 transition ${
                  active ? 'bg-zinc-800 text-zinc-50' : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
