import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">404</p>
      <h1 className="mt-2 text-3xl font-bold text-zinc-50">Nothing here</h1>
      <p className="mt-3 text-zinc-400">
        Old topic pages moved into the{' '}
        <Link href="/learn" className="text-amber-300 hover:underline">
          library
        </Link>
        ; search there for what you were after.
      </p>
    </div>
  );
}
