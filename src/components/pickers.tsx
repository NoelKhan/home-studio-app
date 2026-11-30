'use client';

import { useState } from 'react';
import { CAMERAS, DEFAULT_CAMERA_ID, SENSORS, findCamera, megapixels } from '@/lib/photo/cameras';
import type { Place } from '@/lib/planner';
import { CITIES, DEFAULT_PLACE, formatCoords, localTimeZone, timeZones } from '@/lib/places';
import { KEYS, useStored } from '@/lib/store';
import { Field, NumberInput, Select, buttonClass, inputClass } from './ui';

/** The camera the calculators assume, remembered across tools. */
export function useCamera() {
  const [id, setId] = useStored<string>(KEYS.camera, DEFAULT_CAMERA_ID);
  return [findCamera(id), setId] as const;
}

export function CameraPicker({ value, onChange }: { value?: string; onChange?: (id: string) => void }) {
  const [stored, setStored] = useCamera();
  const id = value ?? stored.id;
  const set = onChange ?? setStored;
  const body = findCamera(id);
  return (
    <Field label="Camera" hint={`${SENSORS[body.sensor].name} · ${megapixels(body).toFixed(1)} MP`}>
      <Select value={id} onChange={set} options={CAMERAS.map((c) => ({ value: c.id, label: c.name }))} />
    </Field>
  );
}

/** The place the sun calculator last used, shared with the home page. */
export function useSavedPlace() {
  return useStored<Place>(KEYS.place, DEFAULT_PLACE);
}

const CUSTOM = '__custom__';

export function PlacePicker({ value, onChange }: { value: Place; onChange: (p: Place) => void }) {
  const preset = CITIES.find((c) => c.name === value.name && c.lat === value.lat && c.lon === value.lon);
  const [custom, setCustom] = useState(!preset);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState('');

  const locate = () => {
    if (!navigator.geolocation) {
      setError('This browser cannot share its location.');
      return;
    }
    setLocating(true);
    setError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        setCustom(true);
        onChange({
          name: 'My location',
          lat: Number(pos.coords.latitude.toFixed(4)),
          lon: Number(pos.coords.longitude.toFixed(4)),
          timeZone: localTimeZone(),
        });
      },
      () => {
        setLocating(false);
        setError('Location permission was denied or unavailable.');
      },
      { timeout: 10000 }
    );
  };

  return (
    <div className="space-y-3">
      <Field label="Place" hint={`${formatCoords(value)} · times in ${value.timeZone.replace(/_/g, ' ')}`}>
        <div className="flex gap-2">
          <select
            className={inputClass}
            value={custom ? CUSTOM : value.name}
            onChange={(e) => {
              if (e.target.value === CUSTOM) {
                setCustom(true);
                return;
              }
              const city = CITIES.find((c) => c.name === e.target.value);
              if (city) {
                setCustom(false);
                onChange(city);
              }
            }}
          >
            {CITIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
            <option value={CUSTOM}>Custom coordinates…</option>
          </select>
          <button type="button" className={`${buttonClass} shrink-0`} onClick={locate} disabled={locating}>
            {locating ? 'Locating…' : 'Use my location'}
          </button>
        </div>
      </Field>
      {error && <p className="text-xs text-rose-300">{error}</p>}
      {custom && (
        <div className="grid grid-cols-2 gap-3">
          <Field label="Latitude (north +)">
            <NumberInput
              value={value.lat}
              min={-90}
              max={90}
              step={0.0001}
              onChange={(lat) =>
                onChange({
                  ...value,
                  name: value.name === 'My location' ? value.name : 'Custom place',
                  lat: Math.max(-90, Math.min(90, lat)),
                })
              }
            />
          </Field>
          <Field label="Longitude (east +)">
            <NumberInput
              value={value.lon}
              min={-180}
              max={180}
              step={0.0001}
              onChange={(lon) =>
                onChange({
                  ...value,
                  name: value.name === 'My location' ? value.name : 'Custom place',
                  lon: Math.max(-180, Math.min(180, lon)),
                })
              }
            />
          </Field>
          <div className="col-span-2">
            <Field label="Time zone">
              <select
                className={inputClass}
                value={value.timeZone}
                onChange={(e) => onChange({ ...value, timeZone: e.target.value })}
              >
                {timeZones().map((z) => (
                  <option key={z} value={z}>
                    {z.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </div>
      )}
    </div>
  );
}
