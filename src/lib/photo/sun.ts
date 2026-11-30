// Sunrise, sunset, golden hour and blue hour from the sunrise equation (as used by
// NOAA-style calculators, accurate to about a minute away from the poles).

const RAD = Math.PI / 180;
const J2000 = 2451545;
const DAY_MS = 86400000;

const sin = (d: number) => Math.sin(d * RAD);
const cos = (d: number) => Math.cos(d * RAD);

/** Sun altitudes (degrees) that mark each event. Sunrise includes refraction and the solar disc. */
export const ALTITUDE = {
  sunrise: -0.833,
  goldenHigh: 6,
  goldenLow: -4,
  blueLow: -6,
} as const;

export interface Interval {
  start: Date;
  end: Date;
}

export interface SunDay {
  solarNoon: Date;
  sunrise: Date | null;
  sunset: Date | null;
  /** The sun never sets (true) or never rises (false) on this day; null otherwise. */
  polar: 'day' | 'night' | null;
  goldenMorning: Interval | null;
  goldenEvening: Interval | null;
  blueMorning: Interval | null;
  blueEvening: Interval | null;
  /** Compass bearing (degrees from north) where the sun rises and sets. */
  sunriseAzimuth: number | null;
  sunsetAzimuth: number | null;
  noonAltitude: number;
  dayLengthHours: number;
}

const fromJulian = (j: number) => new Date((j - 2440587.5) * DAY_MS);

/**
 * Sun events for a calendar date at a place. `date` is read as the local calendar day
 * (year, month, day) at that longitude; latitude north and longitude east are positive.
 */
export function sunDay(year: number, month: number, day: number, lat: number, lon: number): SunDay {
  const jdNoon = Date.UTC(year, month - 1, day, 12) / DAY_MS + 2440587.5;
  const n = Math.round(jdNoon - J2000);
  const meanNoon = n - lon / 360;
  const m = (357.5291 + 0.98560028 * meanNoon) % 360;
  const c = 1.9148 * sin(m) + 0.02 * sin(2 * m) + 0.0003 * sin(3 * m);
  const eclipticLon = (m + c + 180 + 102.9372) % 360;
  const transit = J2000 + meanNoon + 0.0053 * sin(m) - 0.0069 * sin(2 * eclipticLon);
  const decl = Math.asin(sin(eclipticLon) * sin(23.4397)) / RAD;

  // Hour angle (degrees) at which the sun is at `altitude`; ±Infinity if it never gets there.
  const hourAngle = (altitude: number) => {
    const x = (sin(altitude) - sin(lat) * sin(decl)) / (cos(lat) * cos(decl));
    if (x > 1) return -Infinity; // the sun never climbs this high
    if (x < -1) return Infinity; // the sun never sinks this low
    return Math.acos(x) / RAD;
  };
  const at = (altitude: number, rising: boolean) => {
    const w = hourAngle(altitude);
    if (!Number.isFinite(w)) return null;
    return fromJulian(transit + (rising ? -w : w) / 360);
  };
  const between = (a: Date | null, b: Date | null): Interval | null => (a && b ? { start: a, end: b } : null);

  const riseW = hourAngle(ALTITUDE.sunrise);
  const polar = riseW === Infinity ? 'day' : riseW === -Infinity ? 'night' : null;
  const sunrise = at(ALTITUDE.sunrise, true);
  const sunset = at(ALTITUDE.sunrise, false);

  // When the sun never reaches 6°, the golden hour runs from the -4° crossing to noon.
  const solarNoon = fromJulian(transit);
  const goldenTop = (rising: boolean) =>
    hourAngle(ALTITUDE.goldenHigh) === -Infinity ? solarNoon : at(ALTITUDE.goldenHigh, rising);

  let azimuth: number | null = null;
  if (!polar) {
    const x = (sin(decl) - sin(lat) * sin(ALTITUDE.sunrise)) / (cos(lat) * cos(ALTITUDE.sunrise));
    azimuth = Math.acos(Math.max(-1, Math.min(1, x))) / RAD;
  }

  return {
    solarNoon,
    sunrise,
    sunset,
    polar,
    goldenMorning: between(at(ALTITUDE.goldenLow, true), goldenTop(true)),
    goldenEvening: between(goldenTop(false), at(ALTITUDE.goldenLow, false)),
    blueMorning: between(at(ALTITUDE.blueLow, true), at(ALTITUDE.goldenLow, true)),
    blueEvening: between(at(ALTITUDE.goldenLow, false), at(ALTITUDE.blueLow, false)),
    sunriseAzimuth: azimuth,
    sunsetAzimuth: azimuth === null ? null : 360 - azimuth,
    noonAltitude: 90 - Math.abs(lat - decl),
    dayLengthHours: polar === 'day' ? 24 : polar === 'night' ? 0 : (2 * riseW) / 15,
  };
}

const COMPASS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];

export function compass(bearing: number): string {
  return COMPASS[Math.round((((bearing % 360) + 360) % 360) / 22.5) % 16];
}
