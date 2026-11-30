'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { BACKGROUND_OPTIONS } from '@/data/backgrounds';
import { LIGHTING_SETUPS } from '@/data/lighting';
import { POSE_DATABASE } from '@/data/poses';
import { SHOOT_TEMPLATES } from '@/data/shoot-templates';
import { resolveAim } from '@/lib/diagram';
import { sunDay, type SunDay } from '@/lib/photo/sun';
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
  updatePlan,
  type CheckItem,
  type Plan,
} from '@/lib/planner';
import { DEFAULT_PLACE, clock, dateParts, formatTime } from '@/lib/places';
import { KEYS, useStored } from '@/lib/store';
import DiagramSvg from '../diagram/DiagramSvg';
import { useDiagrams } from '../diagram/DiagramEditor';
import { CameraPicker, PlacePicker, useCamera, useSavedPlace } from '../pickers';
import SunTimeline from '../SunTimeline';
import { Card, CardTitle, Field, Pill, Select, buttonClass, inputClass, primaryButtonClass } from '../ui';

const NO_PLANS: Plan[] = [];

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Which kind of light a start time falls in, for a nudge in the plan header. */
function lightAt(day: SunDay, time: string, timeZone: string): string | null {
  if (!time) return null;
  const inside = (i: { start: Date; end: Date } | null) =>
    !!i && clock(i.start, timeZone) <= time && time <= clock(i.end, timeZone);
  if (inside(day.goldenMorning) || inside(day.goldenEvening)) return 'golden hour';
  if (inside(day.blueMorning) || inside(day.blueEvening)) return 'blue hour';
  return null;
}

function Checklist({
  items,
  onToggle,
  onRemove,
  onMove,
  onAdd,
  placeholder,
  grouped = false,
}: {
  items: CheckItem[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onMove: (id: string, by: -1 | 1) => void;
  onAdd: (text: string) => void;
  placeholder: string;
  grouped?: boolean;
}) {
  const [text, setText] = useState('');
  const groups = grouped ? [...new Set(items.map((i) => i.group ?? 'Other'))] : [null];
  return (
    <div>
      {groups.map((g) => (
        <div key={g ?? 'all'} className="mb-3 break-inside-avoid">
          {g && <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">{g}</h3>}
          <ul className="space-y-1">
            {items
              .filter((i) => !grouped || (i.group ?? 'Other') === g)
              .map((i) => (
                <li key={i.id} className="group flex items-start gap-3 rounded-lg px-2 py-1.5 hover:bg-zinc-800/50">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 shrink-0 accent-amber-400"
                    checked={i.done}
                    onChange={() => onToggle(i.id)}
                    aria-label={i.text}
                  />
                  <div className="min-w-0 flex-1">
                    <div className={`text-sm ${i.done ? 'text-zinc-500 line-through' : 'text-zinc-100'}`}>{i.text}</div>
                    {i.detail && <div className="text-xs text-zinc-500">{i.detail}</div>}
                  </div>
                  <div className="flex shrink-0 gap-1 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 print:hidden">
                    <button
                      type="button"
                      className="rounded px-1.5 text-zinc-400 hover:bg-zinc-700"
                      onClick={() => onMove(i.id, -1)}
                      aria-label={`Move ${i.text} up`}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="rounded px-1.5 text-zinc-400 hover:bg-zinc-700"
                      onClick={() => onMove(i.id, 1)}
                      aria-label={`Move ${i.text} down`}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="rounded px-1.5 text-rose-300 hover:bg-zinc-700"
                      onClick={() => onRemove(i.id)}
                      aria-label={`Remove ${i.text}`}
                    >
                      ✕
                    </button>
                  </div>
                </li>
              ))}
          </ul>
        </div>
      ))}
      <form
        className="mt-2 flex gap-2 print:hidden"
        onSubmit={(e) => {
          e.preventDefault();
          onAdd(text);
          setText('');
        }}
      >
        <input
          className={inputClass}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
        />
        <button type="submit" className={buttonClass} disabled={!text.trim()}>
          Add
        </button>
      </form>
    </div>
  );
}

function NewPlan({ onCreate }: { onCreate: (templateId: string | null) => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SHOOT_TEMPLATES.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onCreate(t.id)}
          className="group rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 text-left transition hover:border-amber-400/60"
        >
          <div className="font-semibold text-zinc-50 group-hover:text-amber-300">{t.name}</div>
          <div className="mt-1 text-sm text-zinc-400">{t.description}</div>
          <div className="mt-3 flex gap-2">
            <Pill>{t.shots.length} shots</Pill>
            <Pill>{t.duration}</Pill>
          </div>
        </button>
      ))}
      <button
        type="button"
        onClick={() => onCreate(null)}
        className="flex min-h-36 items-center justify-center rounded-2xl border border-dashed border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-100"
      >
        + Blank plan
      </button>
    </div>
  );
}

export default function Planner() {
  const [plans, setPlans, hydrated] = useStored<Plan[]>(KEYS.plans, NO_PLANS);
  const [diagrams] = useDiagrams();
  const [camera] = useCamera();
  const [savedPlace] = useSavedPlace();
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  if (!hydrated) return <div className="h-96 animate-pulse rounded-2xl bg-zinc-900" />;

  const sorted = sortPlans(plans);
  const plan = creating ? null : (plans.find((p) => p.id === currentId) ?? sorted[0] ?? null);

  const save = (next: Plan) => setPlans((list) => list.map((p) => (p.id === next.id ? next : p)));
  const create = (templateId: string | null) => {
    const p = { ...createPlan(templateId, camera.id), place: savedPlace ?? DEFAULT_PLACE };
    setPlans((list) => [p, ...list]);
    setCurrentId(p.id);
    setCreating(false);
  };
  const importFile = async (file: File) => {
    try {
      const list = importPlans(await file.text(), camera.id);
      setPlans((cur) => [...list, ...cur]);
      if (list[0]) setCurrentId(list[0].id);
      setCreating(false);
      setMessage(`Imported ${list.length} plan${list.length === 1 ? '' : 's'}.`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Could not import that file.');
    }
  };

  const sidebar = (
    <aside className="space-y-3 print:hidden">
      <button type="button" className={`${primaryButtonClass} w-full`} onClick={() => setCreating(true)}>
        + New plan
      </button>
      <nav className="space-y-1" aria-label="Saved plans">
        {sorted.map((p) => {
          const s = progress(p.shots);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setCurrentId(p.id);
                setCreating(false);
              }}
              className={`w-full rounded-lg px-3 py-2 text-left transition ${p.id === plan?.id ? 'bg-zinc-800' : 'hover:bg-zinc-900'}`}
            >
              <div className="truncate text-sm font-medium text-zinc-100">{p.title || 'Untitled shoot'}</div>
              <div className="text-xs text-zinc-500">
                {p.date} · {s.done}/{s.total} shots
              </div>
            </button>
          );
        })}
      </nav>
      <div className="flex flex-wrap gap-2 border-t border-zinc-800 pt-3">
        <button
          type="button"
          className={buttonClass}
          onClick={() => download('shoot-plans.json', exportPlans(plans))}
          disabled={!plans.length}
        >
          Back up
        </button>
        <button type="button" className={buttonClass} onClick={() => fileRef.current?.click()}>
          Import
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void importFile(f);
            e.target.value = '';
          }}
        />
      </div>
      {message && (
        <p className="text-xs text-zinc-400" role="status">
          {message}
        </p>
      )}
    </aside>
  );

  if (!plan) {
    return (
      <div className={plans.length ? 'grid gap-6 lg:grid-cols-[16rem_1fr] print:block' : ''}>
        {plans.length > 0 && sidebar}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-zinc-100">Start a plan from a shot list</h2>
          <NewPlan onCreate={create} />
        </div>
      </div>
    );
  }

  const set = (change: Partial<Plan>) => save(updatePlan(plan, change));
  const place = plan.place ?? savedPlace ?? DEFAULT_PLACE;
  const day = sunDay(...dateParts(plan.date), place.lat, place.lon);
  const light = lightAt(day, plan.startTime, place.timeZone);
  const setup = LIGHTING_SETUPS.find((l) => l.name === plan.lightingSetup);
  const backdrop = BACKGROUND_OPTIONS.find((b) => b.name === plan.backdrop);
  const diagram = diagrams.find((d) => d.id === plan.diagramId);
  const template = SHOOT_TEMPLATES.find((t) => t.id === plan.templateId);
  const poses = POSE_DATABASE.filter(
    (p) => !template || p.genre.some((g) => g === template.genre || (template.genre === 'food' && g === 'product'))
  );
  const shots = progress(plan.shots);
  const gear = progress(plan.gear);

  return (
    <div className="grid gap-6 lg:grid-cols-[16rem_1fr] print:block">
      {sidebar}
      <div className="min-w-0 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <input
              className="w-full rounded-lg bg-transparent px-1 text-2xl font-bold text-zinc-50 outline-none ring-amber-400/40 focus:ring-1 print:text-black"
              value={plan.title}
              onChange={(e) => set({ title: e.target.value })}
              aria-label="Plan title"
            />
            <div className="mt-2 flex flex-wrap items-center gap-2 px-1">
              <input
                type="date"
                className={`${inputClass} w-auto`}
                value={plan.date}
                onChange={(e) => e.target.value && set({ date: e.target.value })}
                aria-label="Shoot date"
              />
              <input
                type="time"
                className={`${inputClass} w-auto`}
                value={plan.startTime}
                onChange={(e) => set({ startTime: e.target.value })}
                aria-label="Start time"
              />
              {light && <Pill tone={light === 'golden hour' ? 'amber' : 'sky'}>starts in {light}</Pill>}
              <Pill tone={shots.done === shots.total && shots.total ? 'emerald' : 'zinc'}>
                {shots.done}/{shots.total} shots
              </Pill>
              <Pill tone={gear.done === gear.total && gear.total ? 'emerald' : 'zinc'}>
                {gear.done}/{gear.total} checklist
              </Pill>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 print:hidden">
            <button type="button" className={buttonClass} onClick={() => window.print()}>
              Print
            </button>
            <button
              type="button"
              className={buttonClass}
              onClick={() => {
                const copy = duplicatePlan(plan);
                setPlans((list) => [copy, ...list]);
                setCurrentId(copy.id);
              }}
            >
              Duplicate
            </button>
            <button
              type="button"
              className={`${buttonClass} text-rose-300`}
              onClick={() => {
                if (!confirm(`Delete “${plan.title}”? This cannot be undone.`)) return;
                setPlans((list) => list.filter((p) => p.id !== plan.id));
                setCurrentId(null);
              }}
            >
              Delete
            </button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <CardTitle>Light on the day</CardTitle>
            <div className="space-y-4">
              <div className="print:hidden">
                <PlacePicker value={place} onChange={(p) => set({ place: p })} />
              </div>
              <SunTimeline day={day} timeZone={place.timeZone} compact />
              <dl className="grid grid-cols-2 gap-2 text-sm">
                <dt className="text-zinc-400">Golden hour (evening)</dt>
                <dd className="text-right tabular-nums text-zinc-100">
                  {day.goldenEvening
                    ? `${formatTime(day.goldenEvening.start, place.timeZone)}–${formatTime(day.goldenEvening.end, place.timeZone)}`
                    : '—'}
                </dd>
                <dt className="text-zinc-400">Golden hour (morning)</dt>
                <dd className="text-right tabular-nums text-zinc-100">
                  {day.goldenMorning
                    ? `${formatTime(day.goldenMorning.start, place.timeZone)}–${formatTime(day.goldenMorning.end, place.timeZone)}`
                    : '—'}
                </dd>
                <dt className="text-zinc-400">Sunrise · sunset</dt>
                <dd className="text-right tabular-nums text-zinc-100">
                  {formatTime(day.sunrise, place.timeZone)} · {formatTime(day.sunset, place.timeZone)}
                </dd>
              </dl>
              <Link href="/tools/sun" className="text-xs text-amber-300 hover:underline print:hidden">
                Full sun times →
              </Link>
            </div>
          </Card>

          <Card>
            <CardTitle>Setup</CardTitle>
            <div className="space-y-4">
              <CameraPicker value={plan.cameraId} onChange={(cameraId) => set({ cameraId })} />
              <Field label="Lighting" hint={setup?.description}>
                <Select
                  value={plan.lightingSetup}
                  onChange={(lightingSetup) => set({ lightingSetup })}
                  options={[
                    { value: '', label: 'Not chosen yet' },
                    ...LIGHTING_SETUPS.map((l) => ({ value: l.name, label: l.name })),
                  ]}
                />
              </Field>
              <Field
                label="Backdrop"
                hint={backdrop ? `${backdrop.description}${backdrop.cost ? ` · ${backdrop.cost}` : ''}` : undefined}
              >
                <Select
                  value={plan.backdrop}
                  onChange={(b) => set({ backdrop: b })}
                  options={[
                    { value: '', label: 'Not chosen yet' },
                    ...BACKGROUND_OPTIONS.map((b) => ({ value: b.name, label: b.name })),
                  ]}
                />
              </Field>
              <Field label="Lighting diagram">
                <Select
                  value={plan.diagramId ?? ''}
                  onChange={(id) => set({ diagramId: id || null })}
                  options={[
                    { value: '', label: diagrams.length ? 'None' : 'No saved diagrams yet' },
                    ...diagrams.map((d) => ({ value: d.id, label: d.name })),
                  ]}
                />
              </Field>
              {diagram ? (
                <Link
                  href={`/diagram?id=${encodeURIComponent(diagram.id)}`}
                  className="block overflow-hidden rounded-xl border border-zinc-800 transition hover:border-amber-400/60"
                  aria-label={`Edit diagram ${diagram.name}`}
                >
                  <DiagramSvg diagram={resolveAim(diagram)} className="block max-h-72 w-full" />
                </Link>
              ) : (
                <Link href="/diagram" className="text-xs text-amber-300 hover:underline print:hidden">
                  Sketch a lighting diagram →
                </Link>
              )}
            </div>
          </Card>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <CardTitle
              aside={
                <span className="text-xs tabular-nums text-zinc-500">
                  {shots.done}/{shots.total}
                </span>
              }
            >
              Shot list
            </CardTitle>
            <Checklist
              items={plan.shots}
              onToggle={(id) => save(toggleItem(plan, 'shots', id))}
              onRemove={(id) => save(removeItem(plan, 'shots', id))}
              onMove={(id, by) => save(moveItem(plan, 'shots', id, by))}
              onAdd={(text) => save(addItem(plan, 'shots', text))}
              placeholder="Add a shot…"
            />
            {poses.length > 0 && (
              <div className="mt-4 print:hidden">
                <select
                  className={inputClass}
                  value=""
                  onChange={(e) => {
                    const pose = POSE_DATABASE.find((p) => p.id === e.target.value);
                    if (!pose) return;
                    const withPose = addItem(plan, 'shots', pose.name);
                    const last = withPose.shots.at(-1)!;
                    save(
                      updatePlan(withPose, {
                        shots: withPose.shots.map((s) => (s.id === last.id ? { ...s, detail: pose.description } : s)),
                      })
                    );
                  }}
                  aria-label="Add a pose from the pose guide"
                >
                  <option value="">Add a pose from the pose guide…</option>
                  {poses.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </Card>
          <Card>
            <CardTitle
              aside={
                <span className="text-xs tabular-nums text-zinc-500">
                  {gear.done}/{gear.total}
                </span>
              }
            >
              Before you start
            </CardTitle>
            <Checklist
              grouped
              items={plan.gear}
              onToggle={(id) => save(toggleItem(plan, 'gear', id))}
              onRemove={(id) => save(removeItem(plan, 'gear', id))}
              onMove={(id, by) => save(moveItem(plan, 'gear', id, by))}
              onAdd={(text) => save(addItem(plan, 'gear', text, 'Extra'))}
              placeholder="Add to the checklist…"
            />
          </Card>
        </div>

        <Card>
          <CardTitle>Notes</CardTitle>
          <textarea
            className={`${inputClass} min-h-32 font-mono`}
            value={plan.notes}
            onChange={(e) => set({ notes: e.target.value })}
            placeholder="Concept, mood, references, the client's must-have shots…"
          />
        </Card>
      </div>
    </div>
  );
}
