// Shoot plans: pure functions over plain data, so the planner UI only stores and renders.
import { PRESHOOT_CHECKLIST, SHOOT_TEMPLATES } from '@/data/shoot-templates';

export interface Place {
  name: string;
  lat: number;
  lon: number;
  timeZone: string;
}

export interface CheckItem {
  id: string;
  text: string;
  detail?: string;
  group?: string;
  done: boolean;
}

export interface Plan {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM, may be empty
  place: Place | null;
  templateId: string | null;
  cameraId: string;
  lightingSetup: string; // a LIGHTING_SETUPS name, or empty
  diagramId: string | null;
  backdrop: string;
  shots: CheckItem[];
  gear: CheckItem[];
  notes: string;
  updatedAt: number;
}

export const PLAN_FILE_VERSION = 1;

let counter = 0;
export function newId(prefix = 'id'): string {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function todayIso(now = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

/** A new plan, pre-filled from a shot-list template and the pre-shoot checklist. */
export function createPlan(templateId: string | null, cameraId: string, now = new Date()): Plan {
  const template = SHOOT_TEMPLATES.find((t) => t.id === templateId) ?? null;
  return {
    id: newId('plan'),
    title: template ? template.name : 'Untitled shoot',
    date: todayIso(now),
    startTime: '',
    place: null,
    templateId: template?.id ?? null,
    cameraId,
    lightingSetup: '',
    diagramId: null,
    backdrop: '',
    shots: (template?.shots ?? []).map((s) => ({
      id: newId('shot'),
      text: s.name,
      detail: [s.description, s.settings, s.notes].filter(Boolean).join(' · '),
      done: false,
    })),
    gear: PRESHOOT_CHECKLIST.map((c) => ({
      id: newId('gear'),
      text: c.item,
      detail: c.description,
      group: c.category,
      done: false,
    })),
    notes: template ? template.tips.map((t) => `- ${t}`).join('\n') : '',
    updatedAt: now.getTime(),
  };
}

export function updatePlan(plan: Plan, change: Partial<Omit<Plan, 'id'>>, now = Date.now()): Plan {
  return { ...plan, ...change, updatedAt: now };
}

type ListKey = 'shots' | 'gear';

export function addItem(plan: Plan, list: ListKey, text: string, group?: string): Plan {
  const trimmed = text.trim();
  if (!trimmed) return plan;
  const item: CheckItem = { id: newId(list), text: trimmed, done: false, ...(group ? { group } : {}) };
  return updatePlan(plan, { [list]: [...plan[list], item] });
}

export function toggleItem(plan: Plan, list: ListKey, id: string): Plan {
  return updatePlan(plan, { [list]: plan[list].map((i) => (i.id === id ? { ...i, done: !i.done } : i)) });
}

export function removeItem(plan: Plan, list: ListKey, id: string): Plan {
  return updatePlan(plan, { [list]: plan[list].filter((i) => i.id !== id) });
}

export function moveItem(plan: Plan, list: ListKey, id: string, by: -1 | 1): Plan {
  const items = [...plan[list]];
  const i = items.findIndex((x) => x.id === id);
  const j = i + by;
  if (i < 0 || j < 0 || j >= items.length) return plan;
  [items[i], items[j]] = [items[j], items[i]];
  return updatePlan(plan, { [list]: items });
}

export function progress(items: CheckItem[]): { done: number; total: number } {
  return { done: items.filter((i) => i.done).length, total: items.length };
}

export function duplicatePlan(plan: Plan, now = Date.now()): Plan {
  const fresh = (items: CheckItem[], prefix: string) => items.map((i) => ({ ...i, id: newId(prefix), done: false }));
  return {
    ...plan,
    id: newId('plan'),
    title: `${plan.title} (copy)`,
    shots: fresh(plan.shots, 'shot'),
    gear: fresh(plan.gear, 'gear'),
    updatedAt: now,
  };
}

/** Plans, newest first. */
export function sortPlans(plans: Plan[]): Plan[] {
  return [...plans].sort((a, b) => b.updatedAt - a.updatedAt);
}

export function exportPlans(plans: Plan[]): string {
  return JSON.stringify({ app: 'home-studio', kind: 'plans', version: PLAN_FILE_VERSION, plans }, null, 2);
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const str = (v: unknown, fallback = '') => (typeof v === 'string' ? v : fallback);

function readItems(v: unknown, prefix: string): CheckItem[] {
  if (!Array.isArray(v)) return [];
  return v.filter(isObj).flatMap((i) =>
    typeof i.text === 'string' && i.text.trim()
      ? [
          {
            id: newId(prefix),
            text: i.text,
            ...(typeof i.detail === 'string' ? { detail: i.detail } : {}),
            ...(typeof i.group === 'string' ? { group: i.group } : {}),
            done: i.done === true,
          },
        ]
      : []
  );
}

function readPlace(v: unknown): Place | null {
  if (!isObj(v)) return null;
  const { lat, lon } = v;
  if (typeof lat !== 'number' || typeof lon !== 'number' || Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
  return { name: str(v.name, 'Saved place'), lat, lon, timeZone: str(v.timeZone, 'UTC') };
}

/**
 * Read plans from an exported file. Every plan gets a fresh id so importing never
 * overwrites existing plans; invalid fields fall back to defaults.
 */
export function importPlans(text: string, fallbackCameraId: string, now = Date.now()): Plan[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('That file is not valid JSON.');
  }
  const list = isObj(data) && Array.isArray(data.plans) ? data.plans : Array.isArray(data) ? data : null;
  if (!list) throw new Error('No plans found in that file.');
  return list.filter(isObj).map((p) => ({
    id: newId('plan'),
    title: str(p.title, 'Imported shoot'),
    date: /^\d{4}-\d{2}-\d{2}$/.test(str(p.date)) ? str(p.date) : todayIso(new Date(now)),
    startTime: /^\d{2}:\d{2}$/.test(str(p.startTime)) ? str(p.startTime) : '',
    place: readPlace(p.place),
    templateId: typeof p.templateId === 'string' ? p.templateId : null,
    cameraId: str(p.cameraId, fallbackCameraId),
    lightingSetup: str(p.lightingSetup),
    diagramId: typeof p.diagramId === 'string' ? p.diagramId : null,
    backdrop: str(p.backdrop),
    shots: readItems(p.shots, 'shot'),
    gear: readItems(p.gear, 'gear'),
    notes: str(p.notes),
    updatedAt: now,
  }));
}
