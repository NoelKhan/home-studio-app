'use client';

import { useState } from 'react';
import { SENSORS, cropFactor, pixelPitch } from '@/lib/photo/cameras';
import { APERTURES, formatAperture, formatShutter, ISOS, nearest, shutterFor } from '@/lib/photo/exposure';
import { npfRule, rule500 } from '@/lib/photo/optics';
import { CameraPicker, useCamera } from '../pickers';
import { Card, CardTitle, Field, NumberInput, Select, Stat } from '../ui';

const MILKY_WAY_EV = -7;

export default function StarsTool() {
  const [camera] = useCamera();
  const sensor = SENSORS[camera.sensor];
  const [focal, setFocal] = useState(14);
  const [aperture, setAperture] = useState(2.8);

  const pitch = pixelPitch(camera);
  const r500 = rule500(focal, sensor);
  const npf = npfRule(focal, aperture, pitch);
  const limit = Math.min(npf, r500);
  // ISO that exposes a dark-sky Milky Way at the NPF time.
  const iso = nearest(ISOS, (100 * (aperture * aperture)) / limit / 2 ** MILKY_WAY_EV);
  const check = shutterFor(MILKY_WAY_EV, aperture, iso);

  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
      <Card>
        <CardTitle>Lens and camera</CardTitle>
        <div className="space-y-4">
          <CameraPicker />
          <Field label="Focal length">
            <NumberInput value={focal} min={4} max={600} onChange={setFocal} suffix="mm" />
          </Field>
          <Field label="Aperture">
            <Select
              value={aperture}
              onChange={setAperture}
              options={APERTURES.filter((a) => a <= 8).map((a) => ({ value: a, label: formatAperture(a) }))}
            />
          </Field>
          <p className="text-xs text-zinc-500">
            Pixel pitch {pitch.toFixed(2)} µm, crop {cropFactor(sensor).toFixed(2)}×.
          </p>
        </div>
      </Card>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="NPF rule (sharper)" value={formatShutter(npf)} accent hint="Pin-sharp stars at 100% view" />
          <Stat label="500 rule (classic)" value={formatShutter(r500)} hint="Fine for web-sized images" />
          <Stat
            label="Starting ISO for the Milky Way"
            value={`ISO ${iso}`}
            hint={`at ${formatAperture(aperture)}, ${formatShutter(Math.min(check, limit))}`}
          />
        </div>
        <Card>
          <CardTitle>How to use it</CardTitle>
          <ul className="list-disc space-y-2 pl-5 text-sm text-zinc-300">
            <li>Focus manually on a bright star using magnified live view, then tape the focus ring.</li>
            <li>Use the NPF time as your longest exposure; go shorter rather than longer.</li>
            <li>
              Shoot RAW, turn off long-exposure noise reduction if you plan to stack, and use a 2-second timer or
              remote.
            </li>
            <li>
              Need more light? Open the aperture or raise ISO, not the shutter time. Stacking several frames cuts noise
              further.
            </li>
            <li>
              Plan for a moonless night away from city lights; check the moon phase and the sun times tool for full
              darkness (sun below −18°).
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
