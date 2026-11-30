import { describe, expect, it } from 'vitest';
import { PRESHOOT_CHECKLIST, SHOOT_TEMPLATES } from '@/data/shoot-templates';
import {
  KINDS,
  PRESETS,
  aimAt,
  bearing,
  clampToRoom,
  emptyDiagram,
  exportDiagrams,
  fromPreset,
  importDiagrams,
  lightReport,
  makeItem,
  resolveAim,
} from './diagram';
import {
  addItem,
  createPlan,
  duplicatePlan,
  exportPlans,
  importPlans,
  moveItem,
  progress,
  removeItem,
  sortPlans,
  toggleItem,
} from './planner';

const now = new Date('2025-05-04T10:00:00');

describe('planner', () => {
  it('starts a plan from a template', () => {
    const t = SHOOT_TEMPLATES[0];
    const p = createPlan(t.id, 'canon-550d', now);
    expect(p.title).toBe(t.name);
    expect(p.date).toBe('2025-05-04');
    expect(p.shots.map((s) => s.text)).toEqual(t.shots.map((s) => s.name));
    expect(p.gear).toHaveLength(PRESHOOT_CHECKLIST.length);
    expect(p.notes.split('\n')).toHaveLength(t.tips.length);
    expect(createPlan(null, 'canon-550d', now).shots).toEqual([]);
  });

  it('edits checklists without mutating the plan', () => {
    const p = createPlan(SHOOT_TEMPLATES[0].id, 'canon-550d', now);
    const first = p.shots[0].id;
    const toggled = toggleItem(p, 'shots', first);
    expect(toggled.shots[0].done).toBe(true);
    expect(p.shots[0].done).toBe(false);
    expect(progress(toggled.shots)).toEqual({ done: 1, total: p.shots.length });

    const added = addItem(p, 'shots', '  Wide establishing shot ');
    expect(added.shots.at(-1)!.text).toBe('Wide establishing shot');
    expect(addItem(p, 'shots', '   ')).toBe(p);

    const moved = moveItem(p, 'shots', first, 1);
    expect(moved.shots[1].id).toBe(first);
    expect(moveItem(p, 'shots', first, -1)).toBe(p);
    expect(removeItem(p, 'shots', first).shots.some((s) => s.id === first)).toBe(false);
  });

  it('duplicates with fresh ids and empty checkboxes', () => {
    const p = toggleItem(createPlan(SHOOT_TEMPLATES[1].id, 'canon-550d', now), 'gear', 'missing');
    const done = toggleItem(p, 'shots', p.shots[0].id);
    const copy = duplicatePlan(done);
    expect(copy.id).not.toBe(done.id);
    expect(copy.shots.every((s) => !s.done)).toBe(true);
    expect(copy.shots[0].id).not.toBe(done.shots[0].id);
  });

  it('round-trips through export and import', () => {
    const a = createPlan(SHOOT_TEMPLATES[0].id, 'canon-550d', now);
    const b = {
      ...createPlan(null, 'sony-a7-iv', now),
      place: { name: 'Home', lat: 51.5, lon: -0.12, timeZone: 'Europe/London' },
    };
    const back = importPlans(exportPlans([a, b]), 'canon-550d');
    expect(back).toHaveLength(2);
    expect(back[0].title).toBe(a.title);
    expect(back[0].id).not.toBe(a.id);
    expect(back[0].shots.map((s) => s.text)).toEqual(a.shots.map((s) => s.text));
    expect(back[1].place).toEqual(b.place);
    expect(back[1].cameraId).toBe('sony-a7-iv');
  });

  it('rejects bad files and repairs bad fields', () => {
    expect(() => importPlans('not json', 'x')).toThrow(/valid JSON/);
    expect(() => importPlans('{"hello":1}', 'x')).toThrow(/No plans/);
    const [p] = importPlans(
      JSON.stringify([{ title: 7, date: 'soon', place: { lat: 200, lon: 0 }, shots: [{ text: '' }, { text: 'Ok' }] }]),
      'cam'
    );
    expect(p.title).toBe('Imported shoot');
    expect(p.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(p.place).toBeNull();
    expect(p.shots.map((s) => s.text)).toEqual(['Ok']);
    expect(p.cameraId).toBe('cam');
  });

  it('sorts newest first', () => {
    const a = { ...createPlan(null, 'c', now), updatedAt: 1 };
    const b = { ...createPlan(null, 'c', now), updatedAt: 2 };
    expect(sortPlans([a, b]).map((p) => p.updatedAt)).toEqual([2, 1]);
  });
});

describe('lighting diagram', () => {
  it('measures bearings the way SVG rotates', () => {
    const o = { x: 0, y: 0 };
    expect(bearing(o, { x: 0, y: 1 })).toBeCloseTo(0);
    expect(bearing(o, { x: -1, y: 0 })).toBeCloseTo(90);
    expect(bearing(o, { x: 0, y: -1 })).toBeCloseTo(180);
    expect(bearing(o, { x: 1, y: 0 })).toBeCloseTo(270);
    expect(aimAt(makeItem('softbox', 1, 1), { x: 2, y: 1 }).rotation).toBe(270);
  });

  it('keeps items inside the room on a 5 cm grid', () => {
    const d = emptyDiagram(3, 4);
    expect(clampToRoom(d, -1, 2.333)).toEqual({ x: 0, y: 2.35 });
    expect(clampToRoom(d, 9, 9)).toEqual({ x: 3, y: 4 });
  });

  it('builds every preset with a subject and a camera', () => {
    for (const p of PRESETS) {
      const d = fromPreset(p.id, 3.5, 4);
      expect(d.items.filter((i) => i.kind === 'subject')).toHaveLength(1);
      expect(d.items.some((i) => i.kind === 'camera')).toBe(true);
      for (const i of d.items) {
        expect(i.x).toBeGreaterThanOrEqual(0);
        expect(i.x).toBeLessThanOrEqual(3.5);
        expect(i.y).toBeGreaterThanOrEqual(0);
        expect(i.y).toBeLessThanOrEqual(4);
      }
    }
  });

  it('reports lighting ratios from distance and power', () => {
    const d = emptyDiagram(4, 4);
    const subject = d.items[0];
    d.items.push(
      makeItem('softbox', subject.x - 1, subject.y, { label: 'Key' }),
      makeItem('umbrella', subject.x + 2, subject.y, { label: 'Fill' }), // twice as far: 2 stops down
      makeItem('strip', subject.x, subject.y - 1, { label: 'Rim', power: -1 }), // same distance, half power
      makeItem('reflector', subject.x, subject.y + 1) // not a light source
    );
    const r = lightReport(d);
    expect(r.map((x) => x.label)).toEqual(['Key', 'Rim', 'Fill']);
    expect(r[0]).toMatchObject({ isKey: true, stopsFromKey: 0, ratio: 1 });
    expect(r[1].stopsFromKey).toBeCloseTo(-1);
    expect(r[2].stopsFromKey).toBeCloseTo(-2);
    expect(r[2].ratio).toBeCloseTo(4);
    expect(lightReport(emptyDiagram())).toEqual([]);
    expect(Object.values(KINDS).filter((k) => k.light).length).toBeGreaterThan(3);
  });

  it('aims lights at the subject only when auto-aim is on', () => {
    const d = emptyDiagram(4, 4);
    const subject = d.items[0];
    d.items.push(makeItem('softbox', subject.x + 1, subject.y), makeItem('camera', subject.x, subject.y + 2));
    expect(resolveAim(d).items[1].rotation).toBe(90);
    expect(resolveAim(d).items[2].rotation).toBe(0); // cameras are not aimed
    expect(resolveAim({ ...d, autoAim: false }).items[1].rotation).toBe(0);
  });

  it('round-trips diagrams and drops unknown items', () => {
    const d = fromPreset('three-point');
    const [back] = importDiagrams(exportDiagrams([d]));
    expect(back.items.map((i) => i.kind)).toEqual(d.items.map((i) => i.kind));
    expect(back.id).not.toBe(d.id);
    const [bad] = importDiagrams(
      JSON.stringify({
        diagrams: [
          {
            width: 99,
            items: [
              { kind: 'laser', x: 1, y: 1 },
              { kind: 'softbox', x: 50, y: -3 },
            ],
          },
        ],
      })
    );
    expect(bad.width).toBe(30);
    expect(bad.items).toHaveLength(1);
    expect(bad.items[0]).toMatchObject({ kind: 'softbox', x: 30, y: 0 });
    expect(() => importDiagrams('[]')).toThrow(/No diagrams/);
  });
});
