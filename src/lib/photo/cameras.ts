// Sensor formats and camera bodies used by the calculators.

export type SensorId = 'full-frame' | 'aps-c' | 'aps-c-canon' | 'mft' | 'one-inch' | 'medium-format';

export interface Sensor {
  id: SensorId;
  name: string;
  widthMm: number;
  heightMm: number;
}

export const SENSORS: Record<SensorId, Sensor> = {
  'full-frame': { id: 'full-frame', name: 'Full frame', widthMm: 36, heightMm: 24 },
  'aps-c': { id: 'aps-c', name: 'APS-C (Nikon, Sony, Fujifilm)', widthMm: 23.5, heightMm: 15.6 },
  'aps-c-canon': { id: 'aps-c-canon', name: 'APS-C (Canon)', widthMm: 22.3, heightMm: 14.9 },
  mft: { id: 'mft', name: 'Micro Four Thirds', widthMm: 17.3, heightMm: 13 },
  'one-inch': { id: 'one-inch', name: '1-inch', widthMm: 13.2, heightMm: 8.8 },
  'medium-format': { id: 'medium-format', name: 'Medium format (44×33)', widthMm: 43.8, heightMm: 32.9 },
};

const diagonal = (s: Sensor) => Math.hypot(s.widthMm, s.heightMm);

/** Crop factor relative to full frame (36×24 mm). */
export function cropFactor(sensor: Sensor): number {
  return diagonal(SENSORS['full-frame']) / diagonal(sensor);
}

/** Circle of confusion in mm: the usual 0.030 mm for full frame, scaled by crop factor. */
export function circleOfConfusion(sensor: Sensor): number {
  return 0.03 / cropFactor(sensor);
}

export interface CameraBody {
  id: string;
  name: string;
  sensor: SensorId;
  pixelWidth: number;
  pixelHeight: number;
}

export const CAMERAS: CameraBody[] = [
  { id: 'canon-550d', name: 'Canon EOS 550D / Rebel T2i', sensor: 'aps-c-canon', pixelWidth: 5184, pixelHeight: 3456 },
  { id: 'canon-r50', name: 'Canon EOS R50', sensor: 'aps-c-canon', pixelWidth: 6000, pixelHeight: 4000 },
  { id: 'canon-r6-ii', name: 'Canon EOS R6 Mark II', sensor: 'full-frame', pixelWidth: 6000, pixelHeight: 4000 },
  { id: 'canon-5d-iv', name: 'Canon EOS 5D Mark IV', sensor: 'full-frame', pixelWidth: 6720, pixelHeight: 4480 },
  { id: 'nikon-d750', name: 'Nikon D750', sensor: 'full-frame', pixelWidth: 6016, pixelHeight: 4016 },
  { id: 'nikon-z6-ii', name: 'Nikon Z6 II', sensor: 'full-frame', pixelWidth: 6048, pixelHeight: 4024 },
  { id: 'nikon-z50', name: 'Nikon Z50', sensor: 'aps-c', pixelWidth: 5568, pixelHeight: 3712 },
  { id: 'sony-a7-iv', name: 'Sony A7 IV', sensor: 'full-frame', pixelWidth: 7008, pixelHeight: 4672 },
  { id: 'sony-a6400', name: 'Sony A6400', sensor: 'aps-c', pixelWidth: 6000, pixelHeight: 4000 },
  { id: 'fuji-x-t5', name: 'Fujifilm X-T5', sensor: 'aps-c', pixelWidth: 7728, pixelHeight: 5152 },
  { id: 'fuji-x-s20', name: 'Fujifilm X-S20', sensor: 'aps-c', pixelWidth: 6240, pixelHeight: 4160 },
  { id: 'om-1', name: 'OM System OM-1', sensor: 'mft', pixelWidth: 5184, pixelHeight: 3888 },
  { id: 'sony-rx100-vii', name: 'Sony RX100 VII', sensor: 'one-inch', pixelWidth: 5472, pixelHeight: 3648 },
  { id: 'fuji-gfx-100s', name: 'Fujifilm GFX 100S', sensor: 'medium-format', pixelWidth: 11648, pixelHeight: 8736 },
];

export const DEFAULT_CAMERA_ID = 'canon-550d';

export function findCamera(id: string): CameraBody {
  return CAMERAS.find((c) => c.id === id) ?? CAMERAS[0];
}

export function megapixels(body: CameraBody): number {
  return (body.pixelWidth * body.pixelHeight) / 1e6;
}

/** Pixel pitch in micrometres. */
export function pixelPitch(body: CameraBody): number {
  return (SENSORS[body.sensor].widthMm * 1000) / body.pixelWidth;
}
