'use client';

import {
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  KINDS,
  PRESETS,
  aims,
  clampToRoom,
  emptyDiagram,
  exportDiagrams,
  fromPreset,
  importDiagrams,
  lightReport,
  makeItem,
  resolveAim,
  type Diagram,
  type Item,
  type ItemKind,
} from '@/lib/diagram';
import { newId } from '@/lib/planner';
import { KEYS, useStored } from '@/lib/store';
import {
  Card,
  CardTitle,
  Field,
  NumberInput,
  Pill,
  Select,
  Slider,
  buttonClass,
  inputClass,
  primaryButtonClass,
} from '../ui';
import DiagramSvg, { PAD } from './DiagramSvg';

const NO_DIAGRAMS: Diagram[] = [];
const PALETTE: ItemKind[] = [
  'softbox',
  'umbrella',
  'strip',
  'speedlight',
  'ring',
  'window',
  'reflector',
  'vflat',
  'backdrop',
  'camera',
  'subject',
];
const POWERS = [0, -1, -2, -3, -4, -5, -6, -7].map((p) => ({
  value: p,
  label: p === 0 ? 'Full power' : `1/${2 ** -p} (−${-p} stops)`,
}));

function download(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const fileName = (d: Diagram, ext: string) =>
  `${
    d.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'diagram'
  }.${ext}`;

export function useDiagrams() {
  return useStored<Diagram[]>(KEYS.diagrams, NO_DIAGRAMS);
}

export default function DiagramEditor({ initialId }: { initialId?: string | null }) {
  const [diagrams, setDiagrams, hydrated] = useDiagrams();
  const [currentId, setCurrentId] = useState<string | null>(initialId ?? null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ id: string; dx: number; dy: number; x: number; y: number } | null>(null);
  const [showDistances, setShowDistances] = useState(true);
  const [message, setMessage] = useState('');
  const svgRef = useRef<SVGSVGElement>(null);
  const exportRef = useRef<SVGSVGElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const stored = diagrams.find((d) => d.id === currentId) ?? diagrams[0] ?? null;

  const save = (next: Diagram) =>
    setDiagrams((list) => list.map((d) => (d.id === next.id ? { ...next, updatedAt: Date.now() } : d)));
  const add = (d: Diagram) => {
    setDiagrams((list) => [d, ...list]);
    setCurrentId(d.id);
    setSelectedId(null);
  };

  if (!hydrated) return <div className="h-96 animate-pulse rounded-2xl bg-zinc-900" />;

  if (!stored) {
    return (
      <div>
        <p className="mb-4 text-zinc-400">
          Start from a classic setup and move things to match your room, or start empty.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRESETS.map((p) => {
            const preview = fromPreset(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => add(fromPreset(p.id))}
                className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 text-left transition hover:border-amber-400/60"
              >
                <DiagramSvg diagram={resolveAim(preview)} showDistances={false} className="aspect-[4/4] w-full" />
                <div className="p-4">
                  <div className="font-semibold text-zinc-50 group-hover:text-amber-300">{p.name}</div>
                  <div className="mt-1 text-sm text-zinc-400">{p.description}</div>
                </div>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => add(emptyDiagram())}
            className="flex min-h-48 items-center justify-center rounded-2xl border border-dashed border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-100"
          >
            + Empty room
          </button>
        </div>
      </div>
    );
  }

  // What is drawn: the stored diagram plus any drag in progress, with auto-aim applied.
  const working: Diagram = drag
    ? { ...stored, items: stored.items.map((i) => (i.id === drag.id ? { ...i, x: drag.x, y: drag.y } : i)) }
    : stored;
  const drawn = resolveAim(working);
  const selected = drawn.items.find((i) => i.id === selectedId) ?? null;
  const report = lightReport(drawn);

  const toRoom = (e: { clientX: number; clientY: number }) => {
    const svg = svgRef.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return { x: 0, y: 0 };
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };

  const onItemPointerDown = (e: ReactPointerEvent, item: Item) => {
    e.preventDefault();
    e.stopPropagation();
    svgRef.current?.setPointerCapture(e.pointerId);
    const p = toRoom(e);
    setSelectedId(item.id);
    setDrag({ id: item.id, dx: p.x - item.x, dy: p.y - item.y, x: item.x, y: item.y });
  };
  const onPointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!drag) return;
    const p = toRoom(e);
    setDrag({ ...drag, ...clampToRoom(stored, p.x - drag.dx, p.y - drag.dy) });
  };
  const onPointerUp = () => {
    if (!drag) return;
    const moved = stored.items.find((i) => i.id === drag.id);
    if (moved && (moved.x !== drag.x || moved.y !== drag.y)) save(resolveAim(working));
    setDrag(null);
  };

  const updateItem = (id: string, change: Partial<Item>) =>
    save({ ...stored, items: stored.items.map((i) => (i.id === id ? { ...i, ...change } : i)) });
  const removeItem = (id: string) => {
    save({ ...stored, items: stored.items.filter((i) => i.id !== id) });
    setSelectedId(null);
  };
  const addItem = (kind: ItemKind) => {
    const subject = stored.items.find((i) => i.kind === 'subject');
    const spot = clampToRoom(
      stored,
      (subject?.x ?? stored.width / 2) + ((stored.items.length % 5) - 2) * 0.35,
      Math.min(stored.depth - 0.3, (subject?.y ?? stored.depth / 2) + 0.9)
    );
    const item = makeItem(kind, spot.x, spot.y, kind === 'camera' ? { rotation: 180 } : {});
    save({ ...stored, items: [...stored.items, item] });
    setSelectedId(item.id);
  };

  const onItemKeyDown = (e: ReactKeyboardEvent, item: Item) => {
    const step = e.shiftKey ? 0.25 : 0.05;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    if (moves[e.key]) {
      e.preventDefault();
      const [dx, dy] = moves[e.key];
      setSelectedId(item.id);
      save(
        resolveAim({
          ...stored,
          items: stored.items.map((i) => (i.id === item.id ? { ...i, ...clampToRoom(stored, i.x + dx, i.y + dy) } : i)),
        })
      );
    } else if (e.key === '[' || e.key === ']') {
      e.preventDefault();
      updateItem(item.id, { rotation: (item.rotation + (e.key === ']' ? 15 : 345)) % 360 });
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      removeItem(item.id);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedId(item.id);
    }
  };

  const exportSvg = () => {
    if (!exportRef.current) return;
    const markup = new XMLSerializer().serializeToString(exportRef.current);
    download(fileName(drawn, 'svg'), new Blob([markup], { type: 'image/svg+xml' }));
  };
  const exportPng = () => {
    if (!exportRef.current) return;
    const markup = new XMLSerializer().serializeToString(exportRef.current);
    const img = new Image();
    const url = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml' }));
    img.onload = () => {
      const scale = 300; // pixels per metre
      const canvas = document.createElement('canvas');
      canvas.width = Math.round((drawn.width + 2 * PAD) * scale);
      canvas.height = Math.round((drawn.depth + 2 * PAD) * scale);
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((b) => b && download(fileName(drawn, 'png'), b), 'image/png');
    };
    img.src = url;
  };
  const importFile = async (file: File) => {
    try {
      const list = importDiagrams(await file.text());
      setDiagrams((cur) => [...list, ...cur]);
      if (list[0]) setCurrentId(list[0].id);
      setMessage(`Imported ${list.length} diagram${list.length === 1 ? '' : 's'}.`);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Could not import that file.');
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
      <div className="space-y-4">
        <div className="overflow-hidden rounded-2xl border border-zinc-800">
          <DiagramSvg
            ref={svgRef}
            diagram={drawn}
            selectedId={selectedId}
            showDistances={showDistances}
            className="block max-h-[75vh] w-full select-none"
            onItemPointerDown={onItemPointerDown}
            onItemKeyDown={onItemKeyDown}
            onBackgroundPointerDown={() => setSelectedId(null)}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
          />
        </div>
        <div className="hidden" aria-hidden>
          <DiagramSvg ref={exportRef} diagram={drawn} showDistances={showDistances} />
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          <span>
            Drag to move. Keyboard: Tab to an item, arrows nudge 5 cm (Shift: 25 cm), [ and ] rotate, Delete removes.
          </span>
        </div>
        <Card>
          <CardTitle>Add to the room</CardTitle>
          <div className="flex flex-wrap gap-2">
            {PALETTE.map((k) => (
              <button key={k} type="button" className={buttonClass} onClick={() => addItem(k)}>
                + {KINDS[k].label}
              </button>
            ))}
          </div>
        </Card>
        {report.length > 0 && (
          <Card>
            <CardTitle aside={<span className="text-xs text-zinc-500">inverse-square law, similar lights</span>}>
              Light at the subject
            </CardTitle>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800 text-left text-xs text-zinc-500">
                  <th className="py-2 font-medium">Light</th>
                  <th className="py-2 font-medium">Distance</th>
                  <th className="py-2 font-medium">vs key</th>
                  <th className="py-2 font-medium">Ratio</th>
                </tr>
              </thead>
              <tbody>
                {report.map((r) => (
                  <tr key={r.id} className="border-b border-zinc-800/60">
                    <td className="py-2 text-zinc-100">
                      {r.label} {r.isKey && <Pill tone="amber">key</Pill>}
                    </td>
                    <td className="py-2 tabular-nums text-zinc-300">{r.distanceM.toFixed(2)} m</td>
                    <td className="py-2 tabular-nums text-zinc-300">
                      {r.isKey ? '—' : `${r.stopsFromKey.toFixed(1)} stops`}
                    </td>
                    <td className="py-2 tabular-nums text-zinc-300">{r.isKey ? '—' : `${r.ratio.toFixed(1)}:1`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-zinc-500">
              A 2:1 key-to-fill ratio looks soft and open, 4:1 is classic portrait contrast, 8:1 and beyond is dramatic.
              Move a light twice as far away and it loses two stops.
            </p>
          </Card>
        )}
      </div>

      <div className="space-y-4">
        <Card>
          <CardTitle>Setup</CardTitle>
          <div className="space-y-3">
            <Field label="Name">
              <input
                className={inputClass}
                value={stored.name}
                onChange={(e) => save({ ...stored, name: e.target.value })}
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Room width">
                <NumberInput
                  value={stored.width}
                  min={1}
                  max={30}
                  step={0.1}
                  suffix="m"
                  onChange={(w) =>
                    save({
                      ...stored,
                      width: Math.min(30, Math.max(1, w)),
                      items: stored.items.map((i) => ({ ...i, x: Math.min(i.x, w) })),
                    })
                  }
                />
              </Field>
              <Field label="Room depth">
                <NumberInput
                  value={stored.depth}
                  min={1}
                  max={30}
                  step={0.1}
                  suffix="m"
                  onChange={(dep) =>
                    save({
                      ...stored,
                      depth: Math.min(30, Math.max(1, dep)),
                      items: stored.items.map((i) => ({ ...i, y: Math.min(i.y, dep) })),
                    })
                  }
                />
              </Field>
            </div>
            <label className="flex items-center gap-2 text-sm text-zinc-300">
              <input
                type="checkbox"
                className="accent-amber-400"
                checked={stored.autoAim}
                onChange={(e) => save(resolveAim({ ...stored, autoAim: e.target.checked }))}
              />
              Keep lights aimed at the subject
            </label>
            <label className="flex items-center gap-2 text-sm text-zinc-300">
              <input
                type="checkbox"
                className="accent-amber-400"
                checked={showDistances}
                onChange={(e) => setShowDistances(e.target.checked)}
              />
              Show distances
            </label>
          </div>
        </Card>

        {selected && (
          <Card>
            <CardTitle aside={<span className="text-xs text-zinc-500">{KINDS[selected.kind].label}</span>}>
              Selected
            </CardTitle>
            <div className="space-y-3">
              <Field label="Label">
                <input
                  className={inputClass}
                  value={selected.label}
                  maxLength={40}
                  onChange={(e) => updateItem(selected.id, { label: e.target.value })}
                />
              </Field>
              {!(stored.autoAim && aims(selected)) && (
                <Field label="Rotation">
                  <Slider
                    value={selected.rotation}
                    min={0}
                    max={359}
                    step={1}
                    onChange={(r) => updateItem(selected.id, { rotation: r })}
                    format={(v) => `${v}°`}
                  />
                </Field>
              )}
              {KINDS[selected.kind].light && selected.kind !== 'window' && (
                <Field label="Power">
                  <Select
                    value={selected.power}
                    onChange={(p) => updateItem(selected.id, { power: p })}
                    options={POWERS}
                  />
                </Field>
              )}
              <p className="text-xs tabular-nums text-zinc-500">
                {selected.x.toFixed(2)} m from the left wall, {selected.y.toFixed(2)} m from the back wall
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className={buttonClass}
                  onClick={() => {
                    const copy = {
                      ...selected,
                      id: newId('item'),
                      ...clampToRoom(stored, selected.x + 0.3, selected.y + 0.3),
                    };
                    save({ ...stored, items: [...stored.items, copy] });
                    setSelectedId(copy.id);
                  }}
                >
                  Duplicate
                </button>
                <button
                  type="button"
                  className={`${buttonClass} text-rose-300`}
                  onClick={() => removeItem(selected.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </Card>
        )}

        <Card>
          <CardTitle>Saved setups</CardTitle>
          <div className="space-y-3">
            <Select
              value={stored.id}
              onChange={(id) => {
                setCurrentId(id);
                setSelectedId(null);
              }}
              options={diagrams.map((d) => ({ value: d.id, label: d.name || 'Untitled' }))}
            />
            <div className="flex flex-wrap gap-2">
              <select
                className={`${inputClass} w-auto flex-1`}
                value=""
                onChange={(e) =>
                  e.target.value && add(e.target.value === 'empty' ? emptyDiagram() : fromPreset(e.target.value))
                }
              >
                <option value="">New from…</option>
                {PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
                <option value="empty">Empty room</option>
              </select>
              <button
                type="button"
                className={buttonClass}
                onClick={() =>
                  add({
                    ...stored,
                    id: newId('diagram'),
                    name: `${stored.name} (copy)`,
                    items: stored.items.map((i) => ({ ...i, id: newId('item') })),
                  })
                }
              >
                Duplicate
              </button>
              <button
                type="button"
                className={`${buttonClass} text-rose-300`}
                onClick={() => {
                  if (!confirm(`Delete “${stored.name}”? This cannot be undone.`)) return;
                  setDiagrams((list) => list.filter((d) => d.id !== stored.id));
                  setCurrentId(null);
                  setSelectedId(null);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </Card>

        <Card>
          <CardTitle>Export</CardTitle>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={primaryButtonClass} onClick={exportPng}>
              PNG
            </button>
            <button type="button" className={buttonClass} onClick={exportSvg}>
              SVG
            </button>
            <button
              type="button"
              className={buttonClass}
              onClick={() =>
                download('lighting-diagrams.json', new Blob([exportDiagrams(diagrams)], { type: 'application/json' }))
              }
            >
              Back up all (JSON)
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
            <p className="mt-3 text-sm text-zinc-400" role="status">
              {message}
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}
