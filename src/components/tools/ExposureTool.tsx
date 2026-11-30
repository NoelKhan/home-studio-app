'use client';

import { useState } from 'react';
import {
  APERTURES,
  ISOS,
  ND_FILTERS,
  SCENES,
  SHUTTERS,
  ev100,
  formatAperture,
  formatShutter,
  ndShutter,
  nearest,
  shutterFor,
} from '@/lib/photo/exposure';
import { Card, CardTitle, Field, Pill, Select, Stat } from '../ui';

const FULL_STOPS = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22];

export default function ExposureTool() {
  const [aperture, setAperture] = useState(8);
  const [shutter, setShutter] = useState(1 / 125);
  const [iso, setIso] = useState(100);
  const [keepIso, setKeepIso] = useState(100);
  const [nd, setNd] = useState(10);

  const ev = ev100({ aperture, shutter, iso });
  const applyScene = (sceneEv: number) => setShutter(nearest(SHUTTERS, shutterFor(sceneEv, aperture, iso)));

  const ndTime = ndShutter(shutter, nd);

  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
      <div className="space-y-6">
        <Card>
          <CardTitle>Your metered exposure</CardTitle>
          <div className="space-y-3">
            <Field label="Aperture">
              <Select
                value={aperture}
                onChange={setAperture}
                options={APERTURES.map((a) => ({ value: a, label: formatAperture(a) }))}
              />
            </Field>
            <Field label="Shutter speed">
              <Select
                value={shutter}
                onChange={setShutter}
                options={SHUTTERS.map((s) => ({ value: s, label: formatShutter(s) }))}
              />
            </Field>
            <Field label="ISO">
              <Select value={iso} onChange={setIso} options={ISOS.map((i) => ({ value: i, label: `ISO ${i}` }))} />
            </Field>
          </div>
          <div className="mt-4">
            <Stat label="Exposure value (EV at ISO 100)" value={ev.toFixed(1)} accent />
          </div>
        </Card>
        <Card>
          <CardTitle>No meter? Start from the scene</CardTitle>
          <div className="space-y-1.5">
            {SCENES.map((s) => (
              <button
                key={s.name}
                type="button"
                onClick={() => applyScene(s.ev)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-sm transition hover:bg-zinc-800 ${
                  Math.abs(s.ev - ev) < 0.5 ? 'bg-zinc-800 text-zinc-50' : 'text-zinc-300'
                }`}
              >
                <span>{s.name}</span>
                <span className="tabular-nums text-zinc-500">EV {s.ev}</span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-zinc-500">Picks the shutter speed for that scene at your aperture and ISO.</p>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardTitle
            aside={
              <div className="w-36">
                <Select
                  value={keepIso}
                  onChange={setKeepIso}
                  options={ISOS.map((i) => ({ value: i, label: `at ISO ${i}` }))}
                />
              </div>
            }
          >
            Same exposure, other settings
          </CardTitle>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
                  <th className="py-2 font-medium">Aperture</th>
                  <th className="py-2 font-medium">Shutter</th>
                  <th className="py-2 font-medium">Exact</th>
                  <th className="py-2 font-medium">Notes</th>
                </tr>
              </thead>
              <tbody>
                {FULL_STOPS.map((a) => {
                  const exact = shutterFor(ev, a, keepIso);
                  const snapped = nearest(SHUTTERS, exact);
                  const outside = exact < 1 / 8000 || exact > 30;
                  const notes = [
                    exact > 1 / 60 && exact <= 30 ? 'tripod' : null,
                    exact > 30 ? 'bulb mode' : null,
                    exact < 1 / 8000 ? 'too bright: add ND' : null,
                    a <= 2 ? 'shallow focus' : a >= 11 ? 'deep focus' : null,
                  ].filter(Boolean);
                  return (
                    <tr
                      key={a}
                      className={`border-b border-zinc-800/60 ${a === aperture && keepIso === iso ? 'text-amber-300' : 'text-zinc-200'}`}
                    >
                      <td className="py-2 tabular-nums">{formatAperture(a)}</td>
                      <td className="py-2 font-semibold tabular-nums">{outside ? '—' : formatShutter(snapped)}</td>
                      <td className="py-2 tabular-nums text-zinc-500">{formatShutter(exact)}</td>
                      <td className="py-2">
                        <div className="flex flex-wrap gap-1">
                          {notes.map((n) => (
                            <Pill key={n!} tone={n === 'too bright: add ND' ? 'rose' : 'zinc'}>
                              {n}
                            </Pill>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardTitle>Add an ND filter</CardTitle>
          <div className="grid gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-end">
            <Field label="Filter">
              <Select
                value={nd}
                onChange={setNd}
                options={ND_FILTERS.map((f) => ({ value: f.stops, label: `${f.name}, ${f.stops} stops` }))}
              />
            </Field>
            <Stat label="Without filter" value={formatShutter(shutter)} />
            <Stat
              label="With filter"
              value={formatShutter(ndTime)}
              accent
              hint={ndTime > 30 ? 'Use bulb mode and a remote' : undefined}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
