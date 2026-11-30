'use client';

import { useState } from 'react';
import { SENSORS, circleOfConfusion } from '@/lib/photo/cameras';
import { APERTURES, formatAperture } from '@/lib/photo/exposure';
import { depthOfField } from '@/lib/photo/optics';
import { CameraPicker, useCamera } from '../pickers';
import { Card, CardTitle, Field, NumberInput, Select, Slider, Stat, buttonClass } from '../ui';

export const metres = (m: number) =>
  m === Infinity ? '∞' : m >= 10 ? `${m.toFixed(1)} m` : m >= 1 ? `${m.toFixed(2)} m` : `${(m * 100).toFixed(1)} cm`;

export default function DepthOfFieldTool() {
  const [camera] = useCamera();
  const sensor = SENSORS[camera.sensor];
  const [focal, setFocal] = useState(50);
  const [aperture, setAperture] = useState(2.8);
  const [distance, setDistance] = useState(2);

  const coc = circleOfConfusion(sensor);
  const d = depthOfField(focal, aperture, distance, coc);
  // Scale the bar to show the zone around the subject, out to twice the far limit.
  const span = Math.min(Math.max(distance * 2.5, d.farM === Infinity ? distance * 3 : d.farM * 1.3), 1000);
  const x = (m: number) => `${Math.min(100, (Math.min(m, span) / span) * 100)}%`;

  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
      <Card>
        <CardTitle>Settings</CardTitle>
        <div className="space-y-4">
          <CameraPicker />
          <Field label="Focal length (as marked on the lens)">
            <NumberInput value={focal} min={4} max={1200} onChange={setFocal} suffix="mm" />
          </Field>
          <Field label="Aperture">
            <Select
              value={aperture}
              onChange={setAperture}
              options={APERTURES.map((a) => ({ value: a, label: formatAperture(a) }))}
            />
          </Field>
          <Field label="Focus distance">
            <Slider value={distance} min={0.2} max={30} step={0.05} onChange={setDistance} format={metres} />
          </Field>
          <button
            type="button"
            className={buttonClass}
            onClick={() => setDistance(Math.round(d.hyperfocalM * 100) / 100)}
          >
            Focus at the hyperfocal distance
          </button>
          <p className="text-xs text-zinc-500">
            Circle of confusion {coc.toFixed(3)} mm for {sensor.name.toLowerCase()}.
          </p>
        </div>
      </Card>

      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat label="Near limit" value={metres(d.nearM)} />
          <Stat label="Far limit" value={metres(d.farM)} />
          <Stat label="Total depth of field" value={metres(d.totalM)} accent />
          <Stat
            label="Hyperfocal distance"
            value={metres(d.hyperfocalM)}
            hint={`Everything from ${metres(d.hyperfocalM / 2)} to ∞`}
          />
        </div>
        <Card>
          <CardTitle>What is sharp</CardTitle>
          <div className="relative h-16 rounded-lg bg-zinc-950 ring-1 ring-zinc-800">
            <div
              className="absolute inset-y-3 rounded bg-amber-400/25 ring-1 ring-amber-400/60"
              style={{ left: x(d.nearM), width: `calc(${x(d.farM)} - ${x(d.nearM)})` }}
            />
            <div className="absolute inset-y-1 w-0.5 bg-amber-300" style={{ left: x(distance) }} />
            <div className="absolute -bottom-6 -translate-x-1/2 text-xs text-amber-300" style={{ left: x(distance) }}>
              focus {metres(distance)}
            </div>
            <div className="absolute left-1 top-1 text-[10px] text-zinc-500">camera</div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-zinc-400">
            <p>
              In front of focus: <span className="text-zinc-100">{metres(d.inFrontM)}</span>
            </p>
            <p>
              Behind focus: <span className="text-zinc-100">{metres(d.behindM)}</span>
            </p>
          </div>
          <p className="mt-4 text-sm text-zinc-500">
            {d.totalM < 0.05
              ? 'Razor thin: focus on the nearest eye, and stop down if the face needs to be sharp ear to ear.'
              : d.farM === Infinity
                ? 'Everything from the near limit to the horizon is acceptably sharp: ideal for landscapes.'
                : 'Sharpness falls off gradually either side of these limits; they are where blur becomes visible in a normal-sized print.'}
          </p>
        </Card>
      </div>
    </div>
  );
}
