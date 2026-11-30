'use client';
// Draws a lighting diagram as SVG in metres. Colours are attributes, not classes, so an
// exported SVG or PNG looks the same outside the app.
import { forwardRef, type PointerEvent as ReactPointerEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { KINDS, type Diagram, type Item, distance } from '@/lib/diagram';

const C = {
  bg: '#0b0b0e',
  floor: '#141418',
  grid: '#25252c',
  gridMajor: '#33333c',
  wall: '#71717a',
  text: '#d4d4d8',
  muted: '#8b8b95',
  light: '#fbbf24',
  lightFill: '#3a2f12',
  window: '#7dd3fc',
  subject: '#e4e4e7',
  camera: '#a1a1aa',
  reflector: '#f4f4f5',
  vflat: '#18181b',
  backdrop: '#52525b',
  select: '#fbbf24',
};

export const PAD = 0.45;

function Shape({ item }: { item: Item }) {
  const k = KINDS[item.kind];
  const w = k.w;
  const h = k.h;
  const beam = (spread: number, length: number, colour: string) => (
    <path
      d={`M ${-w / 2} ${h / 2} L ${w / 2} ${h / 2} L ${w / 2 + spread} ${h / 2 + length} L ${-w / 2 - spread} ${h / 2 + length} Z`}
      fill={`url(#beam-${colour === C.window ? 'window' : 'light'})`}
    />
  );
  switch (item.kind) {
    case 'subject':
      return (
        <g>
          <ellipse rx={0.25} ry={0.13} fill="#3f3f46" stroke={C.subject} strokeWidth={0.015} />
          <circle r={0.1} fill={C.subject} />
          <path d="M -0.035 0.09 L 0 0.16 L 0.035 0.09 Z" fill={C.subject} />
        </g>
      );
    case 'camera':
      return (
        <g>
          <rect
            x={-0.15}
            y={-0.1}
            width={0.3}
            height={0.17}
            rx={0.02}
            fill="#27272a"
            stroke={C.camera}
            strokeWidth={0.015}
          />
          <rect x={-0.06} y={0.07} width={0.12} height={0.1} fill={C.camera} />
        </g>
      );
    case 'window':
      return (
        <g>
          {beam(0.5, 1.6, C.window)}
          <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#0c4a6e" stroke={C.window} strokeWidth={0.02} />
          <line x1={0} y1={-h / 2} x2={0} y2={h / 2} stroke={C.window} strokeWidth={0.015} />
        </g>
      );
    case 'reflector':
      return (
        <rect
          x={-w / 2}
          y={-h / 2}
          width={w}
          height={h}
          rx={h / 2}
          fill={C.reflector}
          stroke="#a1a1aa"
          strokeWidth={0.01}
        />
      );
    case 'vflat':
      return <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={C.vflat} stroke="#52525b" strokeWidth={0.015} />;
    case 'backdrop':
      return <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={C.backdrop} stroke="#a1a1aa" strokeWidth={0.01} />;
    case 'umbrella':
      return (
        <g>
          {beam(0.6, 1.4, C.light)}
          <path
            d={`M ${-w / 2} ${h / 2} Q 0 ${-h} ${w / 2} ${h / 2} Z`}
            fill={C.lightFill}
            stroke={C.light}
            strokeWidth={0.02}
          />
          <line x1={0} y1={-h / 2} x2={0} y2={-h / 2 - 0.2} stroke={C.light} strokeWidth={0.015} />
        </g>
      );
    case 'ring':
      return (
        <g>
          {beam(0.25, 1.2, C.light)}
          <rect
            x={-w / 2}
            y={-h / 2}
            width={w}
            height={h}
            rx={h / 2}
            fill="none"
            stroke={C.light}
            strokeWidth={0.035}
          />
        </g>
      );
    default: {
      // softbox, strip box, speedlight: a box that is wider at the front
      const spread = item.kind === 'speedlight' ? 0.3 : item.kind === 'strip' ? 0.15 : 0.45;
      return (
        <g>
          {beam(spread, item.kind === 'speedlight' ? 1.3 : 1.5, C.light)}
          <path
            d={`M ${-w / 2} ${h / 2} L ${w / 2} ${h / 2} L ${w * 0.2} ${-h / 2} L ${-w * 0.2} ${-h / 2} Z`}
            fill={C.lightFill}
            stroke={C.light}
            strokeWidth={0.02}
          />
        </g>
      );
    }
  }
}

/** How far below an item's centre its label goes: half its height once rotated, plus a gap. */
function labelOffset(item: Item): number {
  const { w, h } = KINDS[item.kind];
  const r = (item.rotation * Math.PI) / 180;
  return (Math.abs(Math.cos(r)) * h + Math.abs(Math.sin(r)) * w) / 2 + 0.14;
}

const powerLabel = (stops: number) => (stops >= 0 ? '' : ` · 1/${2 ** -stops}`);

export interface DiagramSvgProps {
  diagram: Diagram;
  selectedId?: string | null;
  showDistances?: boolean;
  className?: string;
  onItemPointerDown?: (e: ReactPointerEvent, item: Item) => void;
  onItemKeyDown?: (e: ReactKeyboardEvent, item: Item) => void;
  onBackgroundPointerDown?: () => void;
  onPointerMove?: (e: ReactPointerEvent<SVGSVGElement>) => void;
  onPointerUp?: (e: ReactPointerEvent<SVGSVGElement>) => void;
}

const DiagramSvg = forwardRef<SVGSVGElement, DiagramSvgProps>(function DiagramSvg(
  {
    diagram: d,
    selectedId,
    showDistances = true,
    className,
    onItemPointerDown,
    onItemKeyDown,
    onBackgroundPointerDown,
    onPointerMove,
    onPointerUp,
  },
  ref
) {
  const subject = d.items.find((i) => i.kind === 'subject');
  const interactive = Boolean(onItemPointerDown);
  const gridLines = [];
  for (let x = 0.5; x < d.width; x += 0.5)
    gridLines.push(
      <line
        key={`x${x}`}
        x1={x}
        y1={0}
        x2={x}
        y2={d.depth}
        stroke={x % 1 === 0 ? C.gridMajor : C.grid}
        strokeWidth={0.008}
      />
    );
  for (let y = 0.5; y < d.depth; y += 0.5)
    gridLines.push(
      <line
        key={`y${y}`}
        x1={0}
        y1={y}
        x2={d.width}
        y2={y}
        stroke={y % 1 === 0 ? C.gridMajor : C.grid}
        strokeWidth={0.008}
      />
    );
  // Draw backdrops and flats first, lights' beams under the subject.
  const order: Record<string, number> = { backdrop: 0, vflat: 1, window: 2, reflector: 3, subject: 5, camera: 6 };
  const items = [...d.items].sort((a, b) => (order[a.kind] ?? 4) - (order[b.kind] ?? 4));

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`${-PAD} ${-PAD} ${d.width + 2 * PAD} ${d.depth + 2 * PAD}`}
      className={className}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      style={{ touchAction: interactive ? 'none' : undefined, fontFamily: 'ui-sans-serif, system-ui, sans-serif' }}
      role={interactive ? 'application' : 'img'}
      aria-label={`${d.name}: lighting diagram, room ${d.width} by ${d.depth} metres`}
    >
      <defs>
        <linearGradient id="beam-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.light} stopOpacity="0.35" />
          <stop offset="1" stopColor={C.light} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="beam-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.window} stopOpacity="0.3" />
          <stop offset="1" stopColor={C.window} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x={-PAD} y={-PAD} width={d.width + 2 * PAD} height={d.depth + 2 * PAD} fill={C.bg} />
      <rect x={0} y={0} width={d.width} height={d.depth} fill={C.floor} onPointerDown={onBackgroundPointerDown} />
      {gridLines}
      <rect x={0} y={0} width={d.width} height={d.depth} fill="none" stroke={C.wall} strokeWidth={0.03} />
      <text x={d.width / 2} y={-0.15} textAnchor="middle" fontSize={0.12} fill={C.muted}>
        back wall · {d.width} m
      </text>
      <text
        x={-0.15}
        y={d.depth / 2}
        textAnchor="middle"
        fontSize={0.12}
        fill={C.muted}
        transform={`rotate(-90 ${-0.15} ${d.depth / 2})`}
      >
        {d.depth} m
      </text>

      {showDistances &&
        subject &&
        d.items
          .filter((i) => KINDS[i.kind].light || i.kind === 'camera')
          .map((i) => {
            const m = distance(i, subject);
            if (m < 0.2) return null;
            return (
              <g key={`dist-${i.id}`} pointerEvents="none">
                <line
                  x1={i.x}
                  y1={i.y}
                  x2={subject.x}
                  y2={subject.y}
                  stroke={i.kind === 'camera' ? C.camera : C.light}
                  strokeOpacity={0.45}
                  strokeWidth={0.012}
                  strokeDasharray="0.05 0.05"
                />
                <text
                  x={(i.x + subject.x) / 2}
                  y={(i.y + subject.y) / 2 - 0.05}
                  textAnchor="middle"
                  fontSize={0.1}
                  fill={C.text}
                >
                  {m.toFixed(2)} m
                </text>
              </g>
            );
          })}

      {items.map((item) => {
        const selected = item.id === selectedId;
        const k = KINDS[item.kind];
        return (
          <g key={item.id}>
            <g
              transform={`translate(${item.x} ${item.y}) rotate(${item.rotation})`}
              onPointerDown={onItemPointerDown ? (e) => onItemPointerDown(e, item) : undefined}
              onKeyDown={onItemKeyDown ? (e) => onItemKeyDown(e, item) : undefined}
              tabIndex={interactive ? 0 : undefined}
              role={interactive ? 'button' : undefined}
              aria-label={
                interactive
                  ? `${item.label} (${k.label})${subject && item !== subject ? `, ${distance(item, subject).toFixed(1)} m from subject` : ''}`
                  : undefined
              }
              aria-pressed={interactive ? selected : undefined}
              style={{ cursor: interactive ? 'grab' : undefined, outline: 'none' }}
            >
              {selected && (
                <circle
                  r={Math.max(k.w, k.h) / 2 + 0.08}
                  fill="none"
                  stroke={C.select}
                  strokeWidth={0.015}
                  strokeDasharray="0.04 0.03"
                />
              )}
              <Shape item={item} />
              {/* a larger invisible hit area for small items */}
              <circle r={Math.max(0.18, Math.max(k.w, k.h) / 2)} fill="transparent" />
            </g>
            <text
              x={item.x}
              y={item.y + labelOffset(item)}
              textAnchor="middle"
              fontSize={0.1}
              fill={selected ? C.select : C.text}
              pointerEvents="none"
            >
              {item.label}
              {k.light ? powerLabel(item.power) : ''}
            </text>
          </g>
        );
      })}
    </svg>
  );
});

export default DiagramSvg;
