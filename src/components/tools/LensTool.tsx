'use client';

import { useState } from 'react';
import { SENSORS, cropFactor } from '@/lib/photo/cameras';
import { angleOfView, equivalentFocal, fieldOfView } from '@/lib/photo/optics';
import { CameraPicker, useCamera } from '../pickers';
import { metres } from './DepthOfFieldTool';
import { Card, CardTitle, Field, NumberInput, Pill, Select, Stat } from '../ui';

const FRAMINGS = [
  { id: 'full', name: 'Full length, standing', heightM: 2.0 },
  { id: 'three-quarter', name: 'Three-quarter (knees up)', heightM: 1.3 },
  { id: 'half', name: 'Half body (waist up)', heightM: 0.9 },
  { id: 'head-shoulders', name: 'Head and shoulders', heightM: 0.55 },
  { id: 'tight', name: 'Tight headshot', heightM: 0.35 },
  { id: 'product', name: 'Product, 30 cm', heightM: 0.4 },
];

const COMMON = [14, 18, 24, 35, 50, 85, 105, 135, 200];

export default function LensTool() {
  const [camera] = useCamera();
  const sensor = SENSORS[camera.sensor];
  const [focal, setFocal] = useState(50);
  const [distance, setDistance] = useState(3);
  const [framing, setFraming] = useState('full');
  const [room, setRoom] = useState(4);
  const [portrait, setPortrait] = useState(true);

  const aov = angleOfView(focal, sensor);
  const fov = fieldOfView(focal, sensor, distance);
  const frame = FRAMINGS.find((f) => f.id === framing)!;
  // Distance needed so the framing fills the long (portrait) or short (landscape) side.
  const side = portrait ? sensor.widthMm : sensor.heightMm;
  const needed = (frame.heightM * focal) / side;
  const space = room - 0.5; // leave room behind the camera to stand
  const longestFit = (space * side) / frame.heightM;

  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
      <Card>
        <CardTitle>Lens</CardTitle>
        <div className="space-y-4">
          <CameraPicker />
          <Field label="Focal length" hint={`Crop factor ${cropFactor(sensor).toFixed(2)}×`}>
            <NumberInput value={focal} min={4} max={1200} onChange={setFocal} suffix="mm" />
          </Field>
          <div className="flex flex-wrap gap-1.5">
            {COMMON.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFocal(f)}
                className={`rounded-md border px-2 py-1 text-xs tabular-nums ${f === focal ? 'border-amber-400 text-amber-300' : 'border-zinc-700 text-zinc-400 hover:text-zinc-100'}`}
              >
                {f}mm
              </button>
            ))}
          </div>
          <Field label="Subject distance">
            <NumberInput value={distance} min={0.1} max={10000} step={0.1} onChange={setDistance} suffix="m" />
          </Field>
        </div>
      </Card>

      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="Full-frame equivalent" value={`${equivalentFocal(focal, sensor).toFixed(0)} mm`} accent />
          <Stat
            label="Angle of view"
            value={`${aov.horizontal.toFixed(0)}° × ${aov.vertical.toFixed(0)}°`}
            hint={`${aov.diagonal.toFixed(0)}° diagonal`}
          />
          <Stat
            label={`Frame at ${metres(distance)}`}
            value={`${metres(fov.widthM)} × ${metres(fov.heightM)}`}
            hint="width × height (landscape)"
          />
        </div>

        <Card>
          <CardTitle>Will it fit in my room?</CardTitle>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Shot">
              <Select
                value={framing}
                onChange={setFraming}
                options={FRAMINGS.map((f) => ({ value: f.id, label: f.name }))}
              />
            </Field>
            <Field label="Room length available">
              <NumberInput value={room} min={1} max={50} step={0.1} onChange={setRoom} suffix="m" />
            </Field>
            <Field label="Orientation">
              <Select
                value={portrait ? 'p' : 'l'}
                onChange={(v) => setPortrait(v === 'p')}
                options={[
                  { value: 'p', label: 'Portrait (vertical)' },
                  { value: 'l', label: 'Landscape' },
                ]}
              />
            </Field>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <span className="text-zinc-400">Camera-to-subject distance needed:</span>
            <span className="text-xl font-semibold tabular-nums text-zinc-50">{metres(needed)}</span>
            {needed <= space ? (
              <Pill tone="emerald">fits, with {metres(space - needed)} to spare</Pill>
            ) : (
              <Pill tone="rose">needs {metres(needed - space)} more room</Pill>
            )}
          </div>
          <p className="mt-3 text-sm text-zinc-500">
            Allows half a metre behind the camera for you. In this room the longest lens that frames a{' '}
            {frame.name.toLowerCase()} is about <span className="text-zinc-200">{Math.floor(longestFit)} mm</span>;
            anything wider works too, but wide lenses close up distort faces (stay above about{' '}
            {Math.round(50 / cropFactor(sensor))} mm on this camera for portraits).
          </p>
        </Card>
      </div>
    </div>
  );
}
