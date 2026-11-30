// Depth of field, lens angle of view, star-trail limits and light falloff.
import { cropFactor, type Sensor } from './cameras';

export interface DepthOfField {
  hyperfocalM: number;
  nearM: number;
  farM: number; // Infinity when focused at or past the hyperfocal distance
  totalM: number;
  inFrontM: number;
  behindM: number;
}

/** Thin-lens depth of field. Focal length and CoC in mm, subject distance in metres. */
export function depthOfField(focalMm: number, aperture: number, distanceM: number, cocMm: number): DepthOfField {
  const f = focalMm;
  const s = distanceM * 1000;
  const h = (f * f) / (aperture * cocMm) + f;
  const near = (s * (h - f)) / (h + s - 2 * f);
  const far = s >= h ? Infinity : (s * (h - f)) / (h - s);
  return {
    hyperfocalM: h / 1000,
    nearM: near / 1000,
    farM: far / 1000,
    totalM: (far - near) / 1000,
    inFrontM: (s - near) / 1000,
    behindM: (far - s) / 1000,
  };
}

const degrees = (r: number) => (r * 180) / Math.PI;

export interface AngleOfView {
  horizontal: number;
  vertical: number;
  diagonal: number;
}

export function angleOfView(focalMm: number, sensor: Sensor): AngleOfView {
  const a = (size: number) => degrees(2 * Math.atan(size / (2 * focalMm)));
  return {
    horizontal: a(sensor.widthMm),
    vertical: a(sensor.heightMm),
    diagonal: a(Math.hypot(sensor.widthMm, sensor.heightMm)),
  };
}

/** Full-frame equivalent focal length. */
export function equivalentFocal(focalMm: number, sensor: Sensor): number {
  return focalMm * cropFactor(sensor);
}

/** Width and height (m) of the scene covered at a distance. */
export function fieldOfView(focalMm: number, sensor: Sensor, distanceM: number) {
  return {
    widthM: (sensor.widthMm * distanceM) / focalMm,
    heightM: (sensor.heightMm * distanceM) / focalMm,
  };
}

/** The 500 rule: longest exposure (s) before stars visibly trail. */
export function rule500(focalMm: number, sensor: Sensor): number {
  return 500 / (focalMm * cropFactor(sensor));
}

/**
 * The simplified NPF rule, (35·N + 30·p) / f, which accounts for aperture and pixel
 * pitch (µm) and suits modern high-resolution sensors better than the 500 rule.
 */
export function npfRule(focalMm: number, aperture: number, pixelPitchUm: number): number {
  return (35 * aperture + 30 * pixelPitchUm) / focalMm;
}

/**
 * Inverse-square falloff: how many stops brighter light at distance `nearM` is than
 * the same light at `farM`.
 */
export function falloffStops(nearM: number, farM: number): number {
  return 2 * Math.log2(farM / nearM);
}

/** Lighting ratio (key:fill) for a difference in stops, e.g. 1 stop is 2:1. */
export function lightingRatio(stops: number): number {
  return 2 ** stops;
}
