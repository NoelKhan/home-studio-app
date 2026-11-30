'use client';

import { useState } from 'react';
import { POSE_DATABASE } from '@/data/poses';
import type { ShootGenre } from '@/types';
import { Card, Pill } from './ui';

const GENRES: ShootGenre[] = ['portrait', 'headshot', 'couple', 'self-portrait', 'lifestyle', 'product'];
const LEVEL = { beginner: 'emerald', intermediate: 'amber', advanced: 'rose' } as const;

export default function PoseBrowser() {
  const [genre, setGenre] = useState<ShootGenre | null>(null);
  const poses = genre ? POSE_DATABASE.filter((p) => p.genre.includes(genre)) : POSE_DATABASE;
  return (
    <>
      <div className="mb-5 flex flex-wrap gap-1.5" role="tablist" aria-label="Genre">
        {[null, ...GENRES].map((g) => {
          const count = g ? POSE_DATABASE.filter((p) => p.genre.includes(g)).length : POSE_DATABASE.length;
          if (!count) return null;
          return (
            <button
              key={g ?? 'all'}
              type="button"
              role="tab"
              aria-selected={genre === g}
              onClick={() => setGenre(g)}
              className={`rounded-full border px-3 py-1 text-xs capitalize transition ${genre === g ? 'border-amber-400 bg-amber-400/10 text-amber-200' : 'border-zinc-800 text-zinc-400 hover:text-zinc-200'}`}
            >
              {g ?? 'All'} <span className="text-zinc-500">{count}</span>
            </button>
          );
        })}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {poses.map((p) => (
          <Card key={p.id}>
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-semibold text-zinc-50">{p.name}</h2>
              <Pill tone={LEVEL[p.difficulty]}>{p.difficulty}</Pill>
            </div>
            <p className="mt-2 text-sm text-zinc-400">{p.description}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-300">
              {p.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs capitalize text-zinc-500">
              {p.genre.join(', ')} · {p.spaceRequired} space
            </p>
          </Card>
        ))}
      </div>
    </>
  );
}
