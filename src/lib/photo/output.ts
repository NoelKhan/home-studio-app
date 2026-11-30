// Flash, print size and time-lapse arithmetic.

/** Flash power fractions from full power down, one stop apart. */
export const FLASH_POWERS = [1, 1 / 2, 1 / 4, 1 / 8, 1 / 16, 1 / 32, 1 / 64, 1 / 128];

export function formatPower(p: number): string {
  return p >= 1 ? '1/1' : `1/${Math.round(1 / p)}`;
}

// Guide numbers are quoted in metres at ISO 100 and full power: GN = distance × f-number.
const effectiveGn = (gn: number, iso: number, power: number) => gn * Math.sqrt(iso / 100) * Math.sqrt(power);

/** Aperture for correct exposure at `distanceM`. */
export function flashAperture(gn: number, distanceM: number, iso: number, power = 1): number {
  return effectiveGn(gn, iso, power) / distanceM;
}

/** Furthest subject distance (m) the flash can light at this aperture. */
export function flashDistance(gn: number, aperture: number, iso: number, power = 1): number {
  return effectiveGn(gn, iso, power) / aperture;
}

/** Power fraction (0–1] needed at this distance and aperture, or null if beyond full power. */
export function flashPower(gn: number, distanceM: number, aperture: number, iso: number): number | null {
  const p = ((aperture * distanceM) / (gn * Math.sqrt(iso / 100))) ** 2;
  return p > 1 ? null : p;
}

export const PRINT_SIZES = [
  { name: '4×6 in', w: 6, h: 4 },
  { name: '5×7 in', w: 7, h: 5 },
  { name: '8×10 in', w: 10, h: 8 },
  { name: '8.5×11 in (Letter)', w: 11, h: 8.5 },
  { name: 'A4 (8.3×11.7 in)', w: 11.7, h: 8.3 },
  { name: '11×14 in', w: 14, h: 11 },
  { name: 'A3 (11.7×16.5 in)', w: 16.5, h: 11.7 },
  { name: '16×20 in', w: 20, h: 16 },
  { name: '20×30 in', w: 30, h: 20 },
  { name: '24×36 in', w: 36, h: 24 },
];

/** Effective DPI when an image fills a print (cropping as needed), either orientation. */
export function printDpi(pixelW: number, pixelH: number, printW: number, printH: number): number {
  const [pl, ps] = [Math.max(pixelW, pixelH), Math.min(pixelW, pixelH)];
  const [il, is] = [Math.max(printW, printH), Math.min(printW, printH)];
  return Math.min(pl / il, ps / is);
}

export type PrintQuality = 'excellent' | 'good' | 'viewing distance' | 'low';

export function printQuality(dpi: number): PrintQuality {
  if (dpi >= 300) return 'excellent';
  if (dpi >= 240) return 'good';
  if (dpi >= 150) return 'viewing distance';
  return 'low';
}

/** Largest print (inches) at a given DPI without upscaling. */
export function maxPrint(pixelW: number, pixelH: number, dpi: number) {
  return { widthIn: pixelW / dpi, heightIn: pixelH / dpi };
}

export interface Timelapse {
  frames: number;
  clipSeconds: number;
  shootSeconds: number;
  storageGb: number;
}

/** Plan from the clip you want: how long to shoot and how much card space it needs. */
export function timelapseFromClip(clipSeconds: number, fps: number, intervalS: number, mbPerFrame: number): Timelapse {
  const frames = Math.ceil(clipSeconds * fps);
  return {
    frames,
    clipSeconds: frames / fps,
    shootSeconds: frames * intervalS,
    storageGb: (frames * mbPerFrame) / 1000,
  };
}

/** Plan from the time you have: how long the clip will be. */
export function timelapseFromShoot(
  shootSeconds: number,
  fps: number,
  intervalS: number,
  mbPerFrame: number
): Timelapse {
  const frames = Math.floor(shootSeconds / intervalS);
  return {
    frames,
    clipSeconds: frames / fps,
    shootSeconds: frames * intervalS,
    storageGb: (frames * mbPerFrame) / 1000,
  };
}

export function formatDuration(seconds: number): string {
  const s = Math.round(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h) return m ? `${h}h ${m}m` : `${h}h`;
  if (m) return r ? `${m}m ${r}s` : `${m}m`;
  return `${r}s`;
}
