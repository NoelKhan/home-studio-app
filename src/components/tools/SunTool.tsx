'use client';

import { useState } from 'react';
import { compass, sunDay } from '@/lib/photo/sun';
import { todayIso } from '@/lib/planner';
import { dateParts } from '@/lib/places';
import { PlacePicker, useSavedPlace } from '../pickers';
import SunTimeline from '../SunTimeline';
import { Card, CardTitle, Field, inputClass } from '../ui';

export default function SunTool() {
  const [place, setPlace, hydrated] = useSavedPlace();
  const [date, setDate] = useState<string | null>(null);
  // Today's date and local time formats are only known in the browser.
  if (!hydrated) return <div className="h-96 animate-pulse rounded-2xl bg-zinc-900" />;
  const day = sunDay(...dateParts(date ?? todayIso()), place.lat, place.lon);

  const facing = (bearing: number | null) => {
    if (bearing === null) return null;
    return compass(bearing);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
      <Card>
        <CardTitle>Where and when</CardTitle>
        <div className="space-y-4">
          <PlacePicker value={place} onChange={setPlace} />
          <Field label="Date">
            <input
              type="date"
              className={inputClass}
              value={date ?? todayIso()}
              onChange={(e) => e.target.value && setDate(e.target.value)}
            />
          </Field>
        </div>
      </Card>
      <div className="space-y-6">
        <Card>
          <CardTitle>{place.name}</CardTitle>
          <SunTimeline day={day} timeZone={place.timeZone} />
        </Card>
        <Card>
          <CardTitle>For a home studio</CardTitle>
          <div className="space-y-2 text-sm text-zinc-300">
            {day.sunriseAzimuth !== null && (
              <p>
                Morning golden light comes from the{' '}
                <strong className="text-zinc-50">{facing(day.sunriseAzimuth)}</strong> and evening light from the{' '}
                <strong className="text-zinc-50">{facing(day.sunsetAzimuth)}</strong>. Windows facing those directions
                get direct, warm, low-angle sun;
                {place.lat >= 0 ? ' north' : ' south'}-facing windows give soft, even light all day, the easiest for
                portraits.
              </p>
            )}
            <p>
              Golden hour here is when the sun is between 6° above and 4° below the horizon; blue hour runs from 4° to
              6° below. Light changes fast at both: set up 20 minutes early.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
