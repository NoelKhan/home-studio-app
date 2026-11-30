// Top-down lighting diagrams: items placed in a room, measured in metres.
import { falloffStops, lightingRatio } from './photo/optics';
import { newId } from './planner';

export type ItemKind =
  | 'subject'
  | 'camera'
  | 'softbox'
  | 'umbrella'
  | 'strip'
  | 'speedlight'
  | 'ring'
  | 'reflector'
  | 'vflat'
  | 'window'
  | 'backdrop';

export const KINDS: Record<ItemKind, { label: string; light: boolean; w: number; h: number }> = {
  subject: { label: 'Subject', light: false, w: 0.5, h: 0.35 },
  camera: { label: 'Camera', light: false, w: 0.3, h: 0.2 },
  softbox: { label: 'Softbox', light: true, w: 0.8, h: 0.2 },
  umbrella: { label: 'Umbrella', light: true, w: 0.9, h: 0.3 },
  strip: { label: 'Strip box', light: true, w: 0.35, h: 0.2 },
  speedlight: { label: 'Speedlight', light: true, w: 0.2, h: 0.15 },
  ring: { label: 'Ring light', light: true, w: 0.45, h: 0.12 },
  reflector: { label: 'Reflector', light: false, w: 0.8, h: 0.1 },
  vflat: { label: 'V-flat', light: false, w: 1.2, h: 0.1 },
  window: { label: 'Window', light: true, w: 1.2, h: 0.12 },
  backdrop: { label: 'Backdrop', light: false, w: 2.2, h: 0.08 },
};

export interface Item {
  id: string;
  kind: ItemKind;
  x: number; // metres from the left wall
  y: number; // metres from the back wall
  rotation: number; // degrees; 0 faces down the room (towards the camera side)
  label: string;
  power: number; // lights only: stops relative to full power (0, -1, -2 ...)
}

export interface Diagram {
  id: string;
  name: string;
  width: number; // room width, m
  depth: number; // room depth, m
  items: Item[];
  /** Keep lights and reflectors pointed at the subject as things move. */
  autoAim: boolean;
  updatedAt: number;
}

export const DIAGRAM_FILE_VERSION = 1;

export function makeItem(kind: ItemKind, x: number, y: number, extra: Partial<Item> = {}): Item {
  return { id: newId('item'), kind, x, y, rotation: 0, label: KINDS[kind].label, power: 0, ...extra };
}

/** Bearing (degrees, 0 = +y) that points from `a` towards `b`. */
export function bearing(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return ((Math.atan2(-(b.x - a.x), b.y - a.y) * 180) / Math.PI + 360) % 360;
}

export function distance(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

export function aimAt(item: Item, target: { x: number; y: number }): Item {
  return { ...item, rotation: Math.round(bearing(item, target)) };
}

export function clampToRoom(d: Diagram, x: number, y: number): { x: number; y: number } {
  const r = (v: number) => Math.round(v * 20) / 20; // 5 cm steps
  return { x: r(Math.min(d.width, Math.max(0, x))), y: r(Math.min(d.depth, Math.max(0, y))) };
}

export interface LightReading {
  id: string;
  label: string;
  distanceM: number;
  /** Stops relative to the brightest light at the subject (0 for the key, negative for the rest). */
  stopsFromKey: number;
  /** key:this ratio, e.g. 4 means the key is 4× brighter. */
  ratio: number;
  isKey: boolean;
}

/**
 * How bright each light is at the subject, from its power setting and the inverse-square law.
 * Assumes lights of the same kind and modifier; the key is the brightest one at the subject.
 */
export function lightReport(d: Diagram): LightReading[] {
  const subject = d.items.find((i) => i.kind === 'subject');
  const lights = d.items.filter((i) => KINDS[i.kind].light);
  if (!subject || !lights.length) return [];
  const level = lights.map((l) => {
    const dist = Math.max(distance(l, subject), 0.1);
    return { l, dist, stops: l.power - falloffStops(1, dist) };
  });
  const key = Math.max(...level.map((x) => x.stops));
  return level
    .map(({ l, dist, stops }) => ({
      id: l.id,
      label: l.label,
      distanceM: dist,
      stopsFromKey: stops - key,
      ratio: lightingRatio(key - stops),
      isKey: stops === key,
    }))
    .sort((a, b) => b.stopsFromKey - a.stopsFromKey);
}

type PresetBuilder = (w: number, d: number) => Item[];

/** Classic setups placed in a room of the given size, subject in the middle third. */
export const PRESETS: { id: string; name: string; description: string; build: PresetBuilder }[] = [
  {
    id: 'window-reflector',
    name: 'Window light + reflector',
    description: 'Free, soft light: window at 45°, white card opposite to fill the shadows.',
    build: (w, d) => {
      const s = { x: w / 2, y: d * 0.45 };
      return [
        makeItem('backdrop', w / 2, 0.15),
        makeItem('subject', s.x, s.y),
        makeItem('window', 0.06, s.y + 0.6, { rotation: 270, label: 'Window' }),
        makeItem('reflector', w / 2 + 0.9, s.y + 0.3, { label: 'White reflector' }),
        makeItem('camera', w / 2, Math.min(d - 0.3, s.y + 2.2), { rotation: 180 }),
      ];
    },
  },
  {
    id: 'rembrandt',
    name: 'Rembrandt (one light)',
    description: 'Key high and 45° to the side; a small triangle of light under the far eye.',
    build: (w, d) => {
      const s = { x: w / 2, y: d * 0.45 };
      return [
        makeItem('backdrop', w / 2, 0.15),
        makeItem('subject', s.x, s.y),
        makeItem('softbox', s.x - 1.0, s.y + 1.0, { label: 'Key' }),
        makeItem('camera', w / 2, Math.min(d - 0.3, s.y + 2.2), { rotation: 180 }),
      ];
    },
  },
  {
    id: 'clamshell',
    name: 'Clamshell beauty',
    description: 'Key above and in front, fill or reflector below: shadowless, flattering portraits.',
    build: (w, d) => {
      const s = { x: w / 2, y: d * 0.45 };
      return [
        makeItem('backdrop', w / 2, 0.15),
        makeItem('subject', s.x, s.y),
        makeItem('softbox', s.x, s.y + 0.8, { label: 'Key (above)' }),
        makeItem('reflector', s.x, s.y + 0.55, { label: 'Fill (below)' }),
        makeItem('camera', w / 2, Math.min(d - 0.3, s.y + 1.8), { rotation: 180 }),
      ];
    },
  },
  {
    id: 'split',
    name: 'Split light',
    description: 'One light at 90°: half the face lit, half in shadow. Moody and dramatic.',
    build: (w, d) => {
      const s = { x: w / 2, y: d * 0.45 };
      return [
        makeItem('backdrop', w / 2, 0.15),
        makeItem('subject', s.x, s.y),
        makeItem('strip', s.x - 1.1, s.y, { label: 'Key' }),
        makeItem('vflat', s.x + 0.9, s.y, { rotation: 90, label: 'Black V-flat' }),
        makeItem('camera', w / 2, Math.min(d - 0.3, s.y + 2.2), { rotation: 180 }),
      ];
    },
  },
  {
    id: 'three-point',
    name: 'Three-point',
    description: 'Key, a fill one stop down, and a rim light behind to separate the subject.',
    build: (w, d) => {
      const s = { x: w / 2, y: d * 0.45 };
      return [
        makeItem('backdrop', w / 2, 0.15),
        makeItem('subject', s.x, s.y),
        makeItem('softbox', s.x - 1.0, s.y + 1.0, { label: 'Key' }),
        makeItem('umbrella', s.x + 1.2, s.y + 1.3, { label: 'Fill', power: -1 }),
        makeItem('strip', s.x + 0.8, s.y - 0.7, { label: 'Rim', power: -1 }),
        makeItem('camera', w / 2, Math.min(d - 0.3, s.y + 2.4), { rotation: 180 }),
      ];
    },
  },
  {
    id: 'product-table',
    name: 'Product on a table',
    description: 'Softbox overhead-side, card fill and a sweep behind the product.',
    build: (w, d) => {
      const s = { x: w / 2, y: d * 0.4 };
      return [
        makeItem('backdrop', w / 2, s.y - 0.4, { label: 'Paper sweep' }),
        makeItem('subject', s.x, s.y, { label: 'Product' }),
        makeItem('softbox', s.x - 0.7, s.y + 0.3, { label: 'Key' }),
        makeItem('reflector', s.x + 0.5, s.y + 0.2, { label: 'Foam card' }),
        makeItem('camera', w / 2, s.y + 1.2, { rotation: 180 }),
      ];
    },
  },
];

/** A diagram from a preset, with every light aimed at the subject. */
export function fromPreset(presetId: string, width = 3.5, depth = 4, now = Date.now()): Diagram {
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const items = preset.build(width, depth);
  const subject = items.find((i) => i.kind === 'subject');
  return {
    id: newId('diagram'),
    name: preset.name,
    width,
    depth,
    autoAim: true,
    items: items.map((i) =>
      subject && (KINDS[i.kind].light || i.kind === 'reflector') && i.kind !== 'window' ? aimAt(i, subject) : i
    ),
    updatedAt: now,
  };
}

export function emptyDiagram(width = 3.5, depth = 4, now = Date.now()): Diagram {
  return {
    id: newId('diagram'),
    name: 'Untitled setup',
    width,
    depth,
    autoAim: true,
    items: [makeItem('subject', width / 2, depth * 0.45)],
    updatedAt: now,
  };
}

/** Whether an item turns to face the subject when auto-aim is on. */
export const aims = (i: Item) => (KINDS[i.kind].light && i.kind !== 'window') || i.kind === 'reflector';

/** The diagram as drawn: with auto-aim on, aiming items face the subject. */
export function resolveAim(d: Diagram): Diagram {
  const subject = d.items.find((i) => i.kind === 'subject');
  if (!d.autoAim || !subject) return d;
  return { ...d, items: d.items.map((i) => (aims(i) && distance(i, subject) > 0.01 ? aimAt(i, subject) : i)) };
}

export function exportDiagrams(diagrams: Diagram[]): string {
  return JSON.stringify({ app: 'home-studio', kind: 'diagrams', version: DIAGRAM_FILE_VERSION, diagrams }, null, 2);
}

const num = (v: unknown, lo: number, hi: number, fallback: number) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : fallback;

/** Read diagrams from an exported file, giving each a fresh id. */
export function importDiagrams(text: string, now = Date.now()): Diagram[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('That file is not valid JSON.');
  }
  const list =
    typeof data === 'object' && data && Array.isArray((data as { diagrams?: unknown }).diagrams)
      ? (data as { diagrams: unknown[] }).diagrams
      : null;
  if (!list) throw new Error('No diagrams found in that file.');
  return list.flatMap((raw) => {
    if (typeof raw !== 'object' || !raw) return [];
    const d = raw as Record<string, unknown>;
    const width = num(d.width, 1, 30, 3.5);
    const depth = num(d.depth, 1, 30, 4);
    const items = (Array.isArray(d.items) ? d.items : []).flatMap((x) => {
      const i = x as Record<string, unknown>;
      if (typeof i !== 'object' || !i || typeof i.kind !== 'string' || !(i.kind in KINDS)) return [];
      return [
        makeItem(i.kind as ItemKind, num(i.x, 0, width, width / 2), num(i.y, 0, depth, depth / 2), {
          rotation: num(i.rotation, 0, 360, 0),
          label: typeof i.label === 'string' ? i.label.slice(0, 40) : KINDS[i.kind as ItemKind].label,
          power: num(i.power, -8, 0, 0),
        }),
      ];
    });
    return [
      {
        id: newId('diagram'),
        name: typeof d.name === 'string' ? d.name : 'Imported setup',
        width,
        depth,
        autoAim: d.autoAim !== false,
        items,
        updatedAt: now,
      },
    ];
  });
}
