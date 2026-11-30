'use client';

import type { Interval, SunDay } from '@/lib/photo/sun';
import { compass } from '@/lib/photo/sun';
import { formatTime } from '@/lib/places';

/** Hours since local midnight at `timeZone` (0–24). */
function localHours(d: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone,
  }).formatToParts(d);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return get('hour') + get('minute') / 60;
}

const pct = (h: number) => `${Math.max(0, Math.min(100, (h / 24) * 100))}%`;

function Band({ from, to, className, tz }: { from: Date; to: Date; className: string; tz: string }) {
  let a = localHours(from, tz);
  let b = localHours(to, tz);
  if (b < a) [a, b] = from < to ? [a, 24] : [0, b]; // crosses local midnight
  return (
    <div className={`absolute inset-y-0 ${className}`} style={{ left: pct(a), width: `calc(${pct(b)} - ${pct(a)})` }} />
  );
}

const range = (i: Interval | null, tz: string) => (i ? `${formatTime(i.start, tz)} – ${formatTime(i.end, tz)}` : '—');

export default function SunTimeline({
  day,
  timeZone,
  compact = false,
}: {
  day: SunDay;
  timeZone: string;
  compact?: boolean;
}) {
  const tz = timeZone;
  const daylight =
    day.polar === 'day'
      ? {
          from: new Date(day.solarNoon.getTime() - 12 * 3600e3),
          to: new Date(day.solarNoon.getTime() + 12 * 3600e3 - 1),
        }
      : day.goldenMorning && day.goldenEvening
        ? { from: day.goldenMorning.end, to: day.goldenEvening.start }
        : null;

  const rows = [
    { label: 'Blue hour', value: range(day.blueMorning, tz), dot: 'bg-sky-500' },
    { label: 'Golden hour', value: range(day.goldenMorning, tz), dot: 'bg-amber-400' },
    { label: 'Sunrise', value: formatTime(day.sunrise, tz), dot: 'bg-orange-400' },
    {
      label: 'Solar noon',
      value: `${formatTime(day.solarNoon, tz)} · sun at ${day.noonAltitude.toFixed(0)}°`,
      dot: 'bg-yellow-200',
    },
    { label: 'Sunset', value: formatTime(day.sunset, tz), dot: 'bg-orange-400' },
    { label: 'Golden hour', value: range(day.goldenEvening, tz), dot: 'bg-amber-400' },
    { label: 'Blue hour', value: range(day.blueEvening, tz), dot: 'bg-sky-500' },
  ];

  return (
    <div>
      <div
        className="print-colors relative h-8 overflow-hidden rounded-lg bg-zinc-950 ring-1 ring-zinc-800"
        role="img"
        aria-label="Light through the day"
      >
        {daylight && <Band from={daylight.from} to={daylight.to} className="bg-sky-200/25" tz={tz} />}
        {day.blueMorning && (
          <Band from={day.blueMorning.start} to={day.blueMorning.end} className="bg-sky-600/70" tz={tz} />
        )}
        {day.blueEvening && (
          <Band from={day.blueEvening.start} to={day.blueEvening.end} className="bg-sky-600/70" tz={tz} />
        )}
        {day.goldenMorning && (
          <Band from={day.goldenMorning.start} to={day.goldenMorning.end} className="bg-amber-400/80" tz={tz} />
        )}
        {day.goldenEvening && (
          <Band from={day.goldenEvening.start} to={day.goldenEvening.end} className="bg-amber-400/80" tz={tz} />
        )}
        {[6, 12, 18].map((h) => (
          <div key={h} className="absolute inset-y-0 w-px bg-zinc-700/70" style={{ left: pct(h) }} />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-zinc-500 tabular-nums">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      {day.polar && (
        <p className="mt-3 rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-sm text-zinc-300">
          {day.polar === 'day'
            ? 'Midnight sun: the sun does not set on this day.'
            : 'Polar night: the sun does not rise on this day.'}
        </p>
      )}

      {!compact && (
        <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          {rows.map((r, i) => (
            <div key={i} className="flex items-center justify-between gap-3 border-b border-zinc-800/70 py-1.5">
              <dt className="flex items-center gap-2 text-zinc-400">
                <span className={`h-2 w-2 rounded-full ${r.dot}`} />
                {r.label}
              </dt>
              <dd className="tabular-nums text-zinc-100">{r.value}</dd>
            </div>
          ))}
          <div className="flex items-center justify-between gap-3 border-b border-zinc-800/70 py-1.5">
            <dt className="text-zinc-400">Day length</dt>
            <dd className="tabular-nums text-zinc-100">
              {Math.floor(day.dayLengthHours)}h {Math.round((day.dayLengthHours % 1) * 60)}m
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 border-b border-zinc-800/70 py-1.5">
            <dt className="text-zinc-400">Sun rises / sets</dt>
            <dd className="tabular-nums text-zinc-100">
              {day.sunriseAzimuth === null
                ? '—'
                : `${compass(day.sunriseAzimuth)} ${day.sunriseAzimuth.toFixed(0)}° / ${compass(day.sunsetAzimuth!)} ${day.sunsetAzimuth!.toFixed(0)}°`}
            </dd>
          </div>
        </dl>
      )}
    </div>
  );
}
