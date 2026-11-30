'use client';

import { useState } from 'react';
import { APERTURES, ISOS, formatAperture } from '@/lib/photo/exposure';
import {
  FLASH_POWERS,
  PRINT_SIZES,
  flashAperture,
  flashDistance,
  flashPower,
  formatDuration,
  formatPower,
  maxPrint,
  printDpi,
  printQuality,
  timelapseFromClip,
  timelapseFromShoot,
} from '@/lib/photo/output';
import { CameraPicker, useCamera } from '../pickers';
import { Card, CardTitle, Field, NumberInput, Pill, Select, Stat } from '../ui';

export function FlashTool() {
  const [gn, setGn] = useState(43);
  const [iso, setIso] = useState(100);
  const [distance, setDistance] = useState(2);
  const [aperture, setAperture] = useState(5.6);
  const [power, setPower] = useState(1 / 4);

  const needed = flashPower(gn, distance, aperture, iso);
  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
      <Card>
        <CardTitle>Flash</CardTitle>
        <div className="space-y-4">
          <Field
            label="Guide number (metres, ISO 100)"
            hint="Printed on the flash; quote it at the zoom you use. Pop-up flashes are about 13."
          >
            <NumberInput value={gn} min={5} max={120} onChange={setGn} />
          </Field>
          <Field label="ISO">
            <Select
              value={iso}
              onChange={setIso}
              options={ISOS.filter((i) => i <= 6400).map((i) => ({ value: i, label: `ISO ${i}` }))}
            />
          </Field>
          <Field label="Flash to subject">
            <NumberInput value={distance} min={0.2} max={50} step={0.1} onChange={setDistance} suffix="m" />
          </Field>
          <Field label="Aperture">
            <Select
              value={aperture}
              onChange={setAperture}
              options={APERTURES.map((a) => ({ value: a, label: formatAperture(a) }))}
            />
          </Field>
          <Field label="Power">
            <Select
              value={power}
              onChange={setPower}
              options={FLASH_POWERS.map((p) => ({ value: p, label: formatPower(p) }))}
            />
          </Field>
        </div>
      </Card>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat
            label={`Power for ${formatAperture(aperture)} at ${distance} m`}
            value={needed === null ? 'Out of range' : formatPower(nearestPower(needed))}
            accent
            hint={needed === null ? 'Open up, raise ISO or move closer' : `exactly 1/${(1 / needed).toFixed(1)}`}
          />
          <Stat
            label={`Aperture at ${formatPower(power)} power`}
            value={formatAperture(flashAperture(gn, distance, iso, power))}
          />
          <Stat
            label={`Reach at ${formatAperture(aperture)}, ${formatPower(power)}`}
            value={`${flashDistance(gn, aperture, iso, power).toFixed(1)} m`}
          />
        </div>
        <Card>
          <CardTitle>Notes</CardTitle>
          <ul className="list-disc space-y-2 pl-5 text-sm text-zinc-300">
            <li>
              Guide numbers assume a bare flash in a normal room. Softboxes and umbrellas cost one to two stops;
              bouncing off a ceiling, two to three.
            </li>
            <li>
              Each halving of power is one stop: 1/2 to 1/4 needs the aperture one stop wider, or the flash at 0.7× the
              distance.
            </li>
            <li>
              Keep the shutter at or below your camera&apos;s sync speed (usually 1/160 to 1/250) unless you use
              high-speed sync.
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

const nearestPower = (p: number) =>
  FLASH_POWERS.reduce((best, x) => (Math.abs(Math.log2(x / p)) < Math.abs(Math.log2(best / p)) ? x : best));

const QUALITY_TONE = { excellent: 'emerald', good: 'sky', 'viewing distance': 'amber', low: 'rose' } as const;

export function PrintTool() {
  const [camera] = useCamera();
  const [crop, setCrop] = useState(100);
  const w = Math.round((camera.pixelWidth * crop) / 100);
  const h = Math.round((camera.pixelHeight * crop) / 100);
  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
      <Card>
        <CardTitle>Image</CardTitle>
        <div className="space-y-4">
          <CameraPicker />
          <Field label="Crop (width kept)" hint={`${w} × ${h} px, ${((w * h) / 1e6).toFixed(1)} MP`}>
            <NumberInput
              value={crop}
              min={10}
              max={100}
              onChange={(v) => setCrop(Math.max(10, Math.min(100, v)))}
              suffix="%"
            />
          </Field>
        </div>
        <div className="mt-5 grid gap-3">
          {[300, 240, 150].map((dpi) => {
            const m = maxPrint(w, h, dpi);
            return (
              <Stat
                key={dpi}
                label={`Largest print at ${dpi} DPI`}
                value={`${m.widthIn.toFixed(1)} × ${m.heightIn.toFixed(1)} in`}
                hint={`${(m.widthIn * 2.54).toFixed(0)} × ${(m.heightIn * 2.54).toFixed(0)} cm`}
              />
            );
          })}
        </div>
      </Card>
      <Card>
        <CardTitle>Standard sizes</CardTitle>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
              <th className="py-2 font-medium">Print</th>
              <th className="py-2 font-medium">DPI</th>
              <th className="py-2 font-medium">Quality</th>
            </tr>
          </thead>
          <tbody>
            {PRINT_SIZES.map((s) => {
              const dpi = printDpi(w, h, s.w, s.h);
              const q = printQuality(dpi);
              return (
                <tr key={s.name} className="border-b border-zinc-800/60">
                  <td className="py-2 text-zinc-200">{s.name}</td>
                  <td className="py-2 tabular-nums text-zinc-300">{Math.round(dpi)}</td>
                  <td className="py-2">
                    <Pill tone={QUALITY_TONE[q]}>{q}</Pill>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-zinc-500">
          300 DPI holds up to close inspection; 240 is what most labs need; 150 is fine for large prints seen from a few
          steps back. DPI here assumes the image fills the print, cropping the long side if the shapes differ.
        </p>
      </Card>
    </div>
  );
}

const SUBJECTS = [
  { name: 'Fast clouds, traffic', interval: 1 },
  { name: 'Clouds, crowds', interval: 3 },
  { name: 'Sunset or sunrise', interval: 5 },
  { name: 'Day to night', interval: 10 },
  { name: 'Stars (with 20–25 s exposures)', interval: 30 },
  { name: 'Plants growing, building work', interval: 600 },
];

export function TimelapseTool() {
  const [mode, setMode] = useState<'clip' | 'shoot'>('clip');
  const [clip, setClip] = useState(15);
  const [shootMin, setShootMin] = useState(60);
  const [fps, setFps] = useState(24);
  const [gap, setGap] = useState(5);
  const [mb, setMb] = useState(25);
  const t = mode === 'clip' ? timelapseFromClip(clip, fps, gap, mb) : timelapseFromShoot(shootMin * 60, fps, gap, mb);
  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
      <Card>
        <CardTitle>Plan</CardTitle>
        <div className="space-y-4">
          <Field label="Start from">
            <Select
              value={mode}
              onChange={setMode}
              options={[
                { value: 'clip', label: 'The clip length I want' },
                { value: 'shoot', label: 'The time I can shoot for' },
              ]}
            />
          </Field>
          {mode === 'clip' ? (
            <Field label="Clip length">
              <NumberInput value={clip} min={1} max={3600} onChange={setClip} suffix="s" />
            </Field>
          ) : (
            <Field label="Shooting time">
              <NumberInput value={shootMin} min={1} max={10000} onChange={setShootMin} suffix="min" />
            </Field>
          )}
          <Field label="Playback frame rate">
            <Select
              value={fps}
              onChange={setFps}
              options={[24, 25, 30, 60].map((f) => ({ value: f, label: `${f} fps` }))}
            />
          </Field>
          <Field label="Interval between shots">
            <NumberInput value={gap} min={0.5} max={3600} step={0.5} onChange={setGap} suffix="s" />
          </Field>
          <Field label="File size per shot" hint="About 25 MB for an 18–24 MP RAW, 6–10 MB for a large JPEG.">
            <NumberInput value={mb} min={1} max={200} onChange={setMb} suffix="MB" />
          </Field>
        </div>
      </Card>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat label="Shots" value={t.frames} />
          <Stat label="Shooting time" value={formatDuration(t.shootSeconds)} accent={mode === 'clip'} />
          <Stat label="Clip length" value={formatDuration(t.clipSeconds)} accent={mode === 'shoot'} />
          <Stat label="Card space" value={`${t.storageGb.toFixed(1)} GB`} />
        </div>
        <Card>
          <CardTitle>Typical intervals</CardTitle>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {SUBJECTS.map((s) => (
              <button
                key={s.name}
                type="button"
                onClick={() => setGap(s.interval)}
                className={`flex justify-between rounded-lg px-3 py-1.5 text-left text-sm hover:bg-zinc-800 ${gap === s.interval ? 'bg-zinc-800 text-zinc-50' : 'text-zinc-300'}`}
              >
                <span>{s.name}</span>
                <span className="tabular-nums text-zinc-500">{formatDuration(s.interval)}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-zinc-500">
            Use manual exposure, focus and white balance so frames don&apos;t flicker. For smooth motion, keep the
            shutter around half the interval (an ND filter helps in daylight).
          </p>
        </Card>
      </div>
    </div>
  );
}
