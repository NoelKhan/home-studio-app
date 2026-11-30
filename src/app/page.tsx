import Link from 'next/link';
import DiagramSvg from '@/components/diagram/DiagramSvg';
import TodayLight from '@/components/TodayLight';
import { buttonClass, primaryButtonClass } from '@/components/ui';
import { fromPreset, resolveAim } from '@/lib/diagram';
import { categories, topics } from '@/lib/library';
import { TOOLS } from '@/lib/tools';

export default function Home() {
  const all = topics();
  const cats = categories()
    .map((c) => ({ ...c, count: all.filter((t) => t.category === c.id).length }))
    .filter((c) => c.count > 0);
  const preview = resolveAim(fromPreset('three-point', 3.5, 3.6, 0));

  return (
    <div className="space-y-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-amber-400">Home Studio</p>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
            Plan the shoot. Light it. Nail the exposure.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-zinc-400">
            A photography workbench for small spaces: shoot plans with golden-hour times, lighting diagrams drawn to
            scale, honest calculators, and a library of {all.length} topics.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/planner" className={`${primaryButtonClass} px-5 py-2.5`}>
              Plan a shoot
            </Link>
            <Link href="/diagram" className={`${buttonClass} px-5 py-2.5`}>
              Sketch the lighting
            </Link>
          </div>
          <p className="mt-4 text-xs text-zinc-500">
            No account. Everything you make stays in this browser; back it up as a file whenever you like.
          </p>
        </div>
        <TodayLight />
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <Link
          href="/diagram"
          className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 transition hover:border-amber-400/60"
        >
          <DiagramSvg diagram={preview} className="block aspect-[16/10] w-full" />
          <div className="p-5">
            <h2 className="font-semibold text-zinc-50 group-hover:text-amber-300">Lighting diagrams, to scale</h2>
            <p className="mt-1 text-sm text-zinc-400">
              Drag lights around a room the size of yours. See every distance and the key-to-fill ratio from the
              inverse-square law, then export a PNG.
            </p>
          </div>
        </Link>
        <Link
          href="/planner"
          className="group flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-amber-400/60"
        >
          <h2 className="font-semibold text-zinc-50 group-hover:text-amber-300">Shoot plans you can tick off</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Start from a headshot, product, food or self-portrait shot list. Each plan keeps:
          </p>
          <ul className="mt-4 grid flex-1 gap-2 text-sm text-zinc-300 sm:grid-cols-2">
            {[
              'Sun times for the place and date',
              'A linked lighting diagram',
              'Camera, light and backdrop',
              'A shot list with poses',
              'A pre-shoot checklist',
              'Notes, print view, JSON backup',
            ].map((x) => (
              <li key={x} className="flex gap-2 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-2">
                <span className="text-amber-400" aria-hidden>
                  ✓
                </span>
                {x}
              </li>
            ))}
          </ul>
        </Link>
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-xl font-semibold text-zinc-50">Calculators</h2>
          <Link href="/tools" className="text-sm text-amber-300 hover:underline">
            All tools →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map((t) => (
            <Link
              key={t.id}
              href={`/tools/${t.id}`}
              className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition hover:border-zinc-600"
            >
              <div className="font-medium text-zinc-100 group-hover:text-amber-300">{t.name}</div>
              <div className="mt-1 text-sm text-zinc-500">{t.blurb}</div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-xl font-semibold text-zinc-50">Library</h2>
          <Link href="/learn" className="text-sm text-amber-300 hover:underline">
            Search {all.length} topics →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cats.map((c) => (
            <Link
              key={c.id}
              href={`/learn?c=${c.id}`}
              className="flex items-baseline justify-between rounded-xl border border-zinc-800 px-4 py-3 text-sm text-zinc-300 transition hover:border-zinc-600 hover:text-zinc-50"
            >
              {c.name}
              <span className="tabular-nums text-zinc-500">{c.count}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
