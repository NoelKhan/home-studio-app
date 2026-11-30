// Exposure value maths. EV100 is the exposure value referenced to ISO 100:
// EV100 = log2(N² / t) - log2(ISO / 100).

/** Third-stop f-numbers as cameras display them. */
export const APERTURES = [
  1, 1.1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.5, 2.8, 3.2, 3.5, 4, 4.5, 5, 5.6, 6.3, 7.1, 8, 9, 10, 11, 13, 14, 16, 18, 20,
  22, 25, 29, 32,
];

/** Third-stop shutter speeds in seconds, 1/8000 s to 30 s. */
export const SHUTTERS = [
  ...[
    8000, 6400, 5000, 4000, 3200, 2500, 2000, 1600, 1250, 1000, 800, 640, 500, 400, 320, 250, 200, 160, 125, 100, 80,
    60, 50, 40, 30, 25, 20, 15, 13, 10, 8, 6, 5, 4,
  ].map((d) => 1 / d),
  0.3,
  0.4,
  0.5,
  0.6,
  0.8,
  1,
  1.3,
  1.6,
  2,
  2.5,
  3.2,
  4,
  5,
  6,
  8,
  10,
  13,
  15,
  20,
  25,
  30,
];

export const ISOS = [
  50, 64, 80, 100, 125, 160, 200, 250, 320, 400, 500, 640, 800, 1000, 1250, 1600, 2000, 2500, 3200, 4000, 5000, 6400,
  8000, 10000, 12800, 16000, 25600, 51200,
];

export interface Exposure {
  aperture: number;
  shutter: number; // seconds
  iso: number;
}

export function ev100({ aperture, shutter, iso }: Exposure): number {
  return Math.log2((aperture * aperture) / shutter) - Math.log2(iso / 100);
}

/** Shutter time (s) that gives exposure value `ev` (at ISO 100) with this aperture and ISO. */
export function shutterFor(ev: number, aperture: number, iso: number): number {
  return (aperture * aperture) / 2 ** (ev + Math.log2(iso / 100));
}

/** Aperture that gives exposure value `ev` (at ISO 100) with this shutter time and ISO. */
export function apertureFor(ev: number, shutter: number, iso: number): number {
  return Math.sqrt(shutter * 2 ** (ev + Math.log2(iso / 100)));
}

/** ISO that gives exposure value `ev` (at ISO 100) with this aperture and shutter time. */
export function isoFor(ev: number, aperture: number, shutter: number): number {
  return 100 * 2 ** (Math.log2((aperture * aperture) / shutter) - ev);
}

/** The value in `scale` closest to `value` in stops (log2 distance). */
export function nearest(scale: number[], value: number): number {
  let best = scale[0];
  for (const v of scale) if (Math.abs(Math.log2(v / value)) < Math.abs(Math.log2(best / value))) best = v;
  return best;
}

/** Stops between two exposures: positive when `b` is brighter than `a`. */
export function stopsBetween(a: Exposure, b: Exposure): number {
  return ev100(a) - ev100(b);
}

/** Shutter time after adding an ND filter of `stops` stops. */
export function ndShutter(baseShutter: number, stops: number): number {
  return baseShutter * 2 ** stops;
}

export const ND_FILTERS = [
  { name: 'ND2 (0.3)', stops: 1 },
  { name: 'ND4 (0.6)', stops: 2 },
  { name: 'ND8 (0.9)', stops: 3 },
  { name: 'ND16 (1.2)', stops: 4 },
  { name: 'ND64 (1.8)', stops: 6 },
  { name: 'ND400 (2.6)', stops: 8.6 },
  { name: 'ND1000 (3.0)', stops: 10 },
  { name: 'ND32000 (4.5)', stops: 15 },
];

/** Typical scene brightness at ISO 100, from the standard exposure value tables. */
export const SCENES = [
  { name: 'Snow or sand in full sun', ev: 16 },
  { name: 'Full sun, hard shadows ("sunny 16")', ev: 15 },
  { name: 'Hazy sun, soft shadows', ev: 14 },
  { name: 'Bright overcast, no shadows', ev: 13 },
  { name: 'Heavy overcast or open shade', ev: 12 },
  { name: 'Sunset, golden hour', ev: 11 },
  { name: 'Just after sunset', ev: 9 },
  { name: 'Bright window light indoors', ev: 8 },
  { name: 'Floodlit buildings, bright street', ev: 7 },
  { name: 'Home interior, lamps', ev: 5 },
  { name: 'Candlelit close-up', ev: 4 },
  { name: 'Landscape under a full moon', ev: -3 },
  { name: 'Milky Way, dark sky', ev: -7 },
];

/** Shutter time as photographers write it: 1/125, 0.6s, 2s, 1m 30s. */
export function formatShutter(t: number): string {
  if (t >= 60) {
    const m = Math.floor(t / 60);
    const s = Math.round(t - m * 60);
    return s ? `${m}m ${s}s` : `${m}m`;
  }
  if (t >= 1) return `${Number(t.toFixed(t < 10 ? 1 : 0))}s`;
  const d = 1 / t;
  if (Math.abs(d - Math.round(d)) / d < 0.03 || d >= 10) return `1/${Math.round(d)}`;
  return `${Number(t.toFixed(1))}s`;
}

export function formatAperture(n: number): string {
  return `f/${Number(n.toFixed(n < 10 ? 1 : 0))}`;
}
