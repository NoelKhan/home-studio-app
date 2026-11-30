// Preset places for the sun calculator and planner, plus time formatting.
import type { Place } from './planner';

export const CITIES: Place[] = [
  { name: 'Amsterdam', lat: 52.3676, lon: 4.9041, timeZone: 'Europe/Amsterdam' },
  { name: 'Auckland', lat: -36.8485, lon: 174.7633, timeZone: 'Pacific/Auckland' },
  { name: 'Bangkok', lat: 13.7563, lon: 100.5018, timeZone: 'Asia/Bangkok' },
  { name: 'Barcelona', lat: 41.3874, lon: 2.1686, timeZone: 'Europe/Madrid' },
  { name: 'Berlin', lat: 52.52, lon: 13.405, timeZone: 'Europe/Berlin' },
  { name: 'Buenos Aires', lat: -34.6037, lon: -58.3816, timeZone: 'America/Argentina/Buenos_Aires' },
  { name: 'Cape Town', lat: -33.9249, lon: 18.4241, timeZone: 'Africa/Johannesburg' },
  { name: 'Chicago', lat: 41.8781, lon: -87.6298, timeZone: 'America/Chicago' },
  { name: 'Delhi', lat: 28.6139, lon: 77.209, timeZone: 'Asia/Kolkata' },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708, timeZone: 'Asia/Dubai' },
  { name: 'Dublin', lat: 53.3498, lon: -6.2603, timeZone: 'Europe/Dublin' },
  { name: 'Hong Kong', lat: 22.3193, lon: 114.1694, timeZone: 'Asia/Hong_Kong' },
  { name: 'Istanbul', lat: 41.0082, lon: 28.9784, timeZone: 'Europe/Istanbul' },
  { name: 'Jakarta', lat: -6.2088, lon: 106.8456, timeZone: 'Asia/Jakarta' },
  { name: 'Karachi', lat: 24.8607, lon: 67.0011, timeZone: 'Asia/Karachi' },
  { name: 'Lagos', lat: 6.5244, lon: 3.3792, timeZone: 'Africa/Lagos' },
  { name: 'Lisbon', lat: 38.7223, lon: -9.1393, timeZone: 'Europe/Lisbon' },
  { name: 'London', lat: 51.5074, lon: -0.1278, timeZone: 'Europe/London' },
  { name: 'Los Angeles', lat: 34.0522, lon: -118.2437, timeZone: 'America/Los_Angeles' },
  { name: 'Melbourne', lat: -37.8136, lon: 144.9631, timeZone: 'Australia/Melbourne' },
  { name: 'Mexico City', lat: 19.4326, lon: -99.1332, timeZone: 'America/Mexico_City' },
  { name: 'Mumbai', lat: 19.076, lon: 72.8777, timeZone: 'Asia/Kolkata' },
  { name: 'Nairobi', lat: -1.2921, lon: 36.8219, timeZone: 'Africa/Nairobi' },
  { name: 'New York', lat: 40.7128, lon: -74.006, timeZone: 'America/New_York' },
  { name: 'Paris', lat: 48.8566, lon: 2.3522, timeZone: 'Europe/Paris' },
  { name: 'Reykjavík', lat: 64.1466, lon: -21.9426, timeZone: 'Atlantic/Reykjavik' },
  { name: 'Rome', lat: 41.9028, lon: 12.4964, timeZone: 'Europe/Rome' },
  { name: 'San Francisco', lat: 37.7749, lon: -122.4194, timeZone: 'America/Los_Angeles' },
  { name: 'São Paulo', lat: -23.5505, lon: -46.6333, timeZone: 'America/Sao_Paulo' },
  { name: 'Seoul', lat: 37.5665, lon: 126.978, timeZone: 'Asia/Seoul' },
  { name: 'Singapore', lat: 1.3521, lon: 103.8198, timeZone: 'Asia/Singapore' },
  { name: 'Stockholm', lat: 59.3293, lon: 18.0686, timeZone: 'Europe/Stockholm' },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093, timeZone: 'Australia/Sydney' },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503, timeZone: 'Asia/Tokyo' },
  { name: 'Toronto', lat: 43.6532, lon: -79.3832, timeZone: 'America/Toronto' },
  { name: 'Vancouver', lat: 49.2827, lon: -123.1207, timeZone: 'America/Vancouver' },
];

export const DEFAULT_PLACE = CITIES.find((c) => c.name === 'London')!;

export function formatTime(d: Date | null, timeZone: string): string {
  if (!d) return '—';
  try {
    return new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', timeZone }).format(d);
  } catch {
    return new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(d);
  }
}

/** 24-hour HH:MM at a time zone, for comparing with <input type="time"> values. */
export function clock(d: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone }).format(
      d
    );
  } catch {
    return d.toISOString().slice(11, 16);
  }
}

export function formatCoords(p: { lat: number; lon: number }): string {
  const f = (v: number, pos: string, neg: string) => `${Math.abs(v).toFixed(3)}°${v >= 0 ? pos : neg}`;
  return `${f(p.lat, 'N', 'S')} ${f(p.lon, 'E', 'W')}`;
}

export function localTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

export function timeZones(): string[] {
  try {
    return Intl.supportedValuesOf('timeZone');
  } catch {
    return [...new Set(CITIES.map((c) => c.timeZone))].sort();
  }
}

/** Parse a YYYY-MM-DD date into its parts. */
export function dateParts(iso: string): [number, number, number] {
  const [y, m, d] = iso.split('-').map(Number);
  return [y, m, d];
}
