'use client';

import Link from 'next/link';
import { sunDay } from '@/lib/photo/sun';
import { todayIso } from '@/lib/planner';
import { dateParts, formatTime } from '@/lib/places';
import { useSavedPlace } from './pickers';
import SunTimeline from './SunTimeline';

export default function TodayLight() {
  const [place, , hydrated] = useSavedPlace();
  // Today's date and local time formats are only known in the browser.
  if (!hydrated) return <div className="h-44 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/60" />;
  const day = sunDay(...dateParts(todayIso()), place.lat, place.lon);
  const tz = place.timeZone;
  return (
    <Link
      href="/tools/sun"
      className="block rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-amber-400/60"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Today’s light</h2>
        <span className="text-xs text-zinc-500">{place.name}</span>
      </div>
      <div>
        <div className="mt-3 grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-zinc-500">Evening golden hour</div>
            <div className="text-xl font-semibold tabular-nums text-amber-300">
              {day.goldenEvening
                ? `${formatTime(day.goldenEvening.start, tz)}–${formatTime(day.goldenEvening.end, tz)}`
                : '—'}
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-500">Sunrise · sunset</div>
            <div className="text-xl font-semibold tabular-nums text-zinc-50">
              {formatTime(day.sunrise, tz)} · {formatTime(day.sunset, tz)}
            </div>
          </div>
        </div>
        <div className="mt-4">
          <SunTimeline day={day} timeZone={tz} compact />
        </div>
      </div>
    </Link>
  );
}
