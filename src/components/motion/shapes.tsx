import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

/**
 * Bentuk notasi flowchart yang dipakai bersama oleh diagram motion.
 * - terminal : start/end (pil)
 * - process  : proses/screen (persegi)
 * - decision : keputusan (belah ketupat)
 * - io       : input/output data (jajar genjang)
 * - screen   : screen app (persegi dengan bar atas)
 * - actor    : aktor/peran (lingkaran kecil + label)
 */
export type Shape = 'terminal' | 'process' | 'decision' | 'io' | 'screen' | 'actor' | 'event' | 'event-end' | 'gateway' | 'task' | 'text' | 'connector';
export type Tone = 'default' | 'error' | 'success' | 'accent';

export const SIZE: Record<Shape, { w: number; h: number }> = {
  terminal: { w: 150, h: 48 },
  process: { w: 164, h: 52 },
  decision: { w: 156, h: 86 },
  io: { w: 164, h: 52 },
  screen: { w: 124, h: 88 },
  actor: { w: 120, h: 44 },
  // BPMN dasar
  event: { w: 36, h: 36 },
  'event-end': { w: 36, h: 36 },
  gateway: { w: 48, h: 48 },
  task: { w: 160, h: 54 },
  // label tanpa bingkai (fase journey map, catatan)
  text: { w: 120, h: 28 },
  connector: { w: 28, h: 28 },
};

export const toneStroke = (tone: Tone = 'default', active = false) =>
  tone === 'error' ? 'var(--color-error)'
  : tone === 'success' ? 'var(--color-success)'
  : active || tone === 'accent' ? 'var(--color-primary)'
  : '#3B4152';

export function shapePath(shape: Shape, x: number, y: number) {
  const { w, h } = SIZE[shape];
  const l = x - w / 2, r = x + w / 2, t = y - h / 2, b = y + h / 2;
  switch (shape) {
    case 'terminal': return `M${l + h / 2} ${t} H${r - h / 2} A${h / 2} ${h / 2} 0 0 1 ${r - h / 2} ${b} H${l + h / 2} A${h / 2} ${h / 2} 0 0 1 ${l + h / 2} ${t} Z`;
    case 'decision': return `M${x} ${t} L${r} ${y} L${x} ${b} L${l} ${y} Z`;
    case 'gateway': return `M${x} ${t} L${r} ${y} L${x} ${b} L${l} ${y} Z`;
    case 'event': case 'event-end': case 'connector': return `M${x - w / 2} ${y} A${w / 2} ${h / 2} 0 1 0 ${x + w / 2} ${y} A${w / 2} ${h / 2} 0 1 0 ${x - w / 2} ${y} Z`;
    case 'task': return `M${l + 12} ${t} H${r - 12} Q${r} ${t} ${r} ${t + 12} V${b - 12} Q${r} ${b} ${r - 12} ${b} H${l + 12} Q${l} ${b} ${l} ${b - 12} V${t + 12} Q${l} ${t} ${l + 12} ${t} Z`;
    case 'io': return `M${l + 14} ${t} H${r} L${r - 14} ${b} H${l} Z`;
    default: return `M${l + 6} ${t} H${r - 6} Q${r} ${t} ${r} ${t + 6} V${b - 6} Q${r} ${b} ${r - 6} ${b} H${l + 6} Q${l} ${b} ${l} ${b - 6} V${t + 6} Q${l} ${t} ${l + 6} ${t} Z`;
  }
}

/** Titik di tepi bentuk a yang menghadap titik b. */
export function anchor(a: { x: number; y: number; shape?: Shape }, b: { x: number; y: number }) {
  const { w, h } = SIZE[a.shape ?? 'process'];
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (Math.abs(dy) * w > Math.abs(dx) * h) return { x: a.x, y: a.y + (Math.sign(dy) * h) / 2 };
  return { x: a.x + (Math.sign(dx) * w) / 2, y: a.y };
}

/** Jalur siku (orthogonal) antara dua node, cocok untuk flowchart. */
export function elbow(p1: { x: number; y: number }, p2: { x: number; y: number }) {
  if (Math.abs(p1.x - p2.x) < 2 || Math.abs(p1.y - p2.y) < 2) return `M${p1.x} ${p1.y} L${p2.x} ${p2.y}`;
  const mx = (p1.x + p2.x) / 2;
  return Math.abs(p2.x - p1.x) > Math.abs(p2.y - p1.y)
    ? `M${p1.x} ${p1.y} H${mx} V${p2.y} H${p2.x}`
    : `M${p1.x} ${p1.y} V${(p1.y + p2.y) / 2} H${p2.x} V${p2.y}`;
}

export function NodeShape({
  shape = 'process', x, y, label, active, tone, dim,
}: { shape?: Shape; x: number; y: number; label: string; active?: boolean; tone?: Tone; dim?: boolean }) {
  const { w, h } = SIZE[shape];
  const stroke = toneStroke(tone, active);
  return (
    <g opacity={dim ? 0.35 : 1} style={{ transition: 'opacity 300ms' }}>
      {shape === 'text' ? (
        <text x={x} y={y + 4} className={`shape-label is-phase${active ? ' is-active' : ''}`} textAnchor="middle">{label}</text>
      ) : shape === 'actor' ? (
        <>
          <circle cx={x - w / 2 + 14} cy={y} r={10} fill="var(--color-surface-overlay)" stroke={stroke} />
          <text x={x - w / 2 + 32} y={y + 4} className="shape-label" textAnchor="start">{label}</text>
        </>
      ) : (
        <>
          <motion.path
            d={shapePath(shape, x, y)}
            fill="var(--color-surface-overlay)"
            initial={false}
            animate={{ stroke, strokeWidth: shape === 'event-end' ? 3.5 : active ? 2 : 1.2 }}
            style={{ filter: active ? 'drop-shadow(0 0 12px rgb(139 124 255 / 0.45))' : 'none' }}
          />
          {shape === 'gateway' && <text x={x} y={y + 6} textAnchor="middle" className="shape-mark">×</text>}
          {shape === 'connector' && <text x={x} y={y + 4} textAnchor="middle" className="shape-label is-active">{label}</text>}
          {shape === 'screen' && <line x1={x - w / 2} x2={x + w / 2} y1={y - h / 2 + 14} y2={y - h / 2 + 14} stroke={stroke} strokeWidth={1} />}
          {shape !== 'connector' && (() => {
            const below = shape === 'event' || shape === 'event-end' || shape === 'gateway';
            const ty = below ? y + h / 2 + 19 : y + 4 + (shape === 'screen' ? 6 : 0);
            return (
              <text x={x} y={ty} className={`shape-label${active ? ' is-active' : ''}`} textAnchor="middle">
                {label.split('\n').map((line, i, arr) => (
                  <tspan key={i} x={x} dy={i === 0 ? (below ? 0 : -(arr.length - 1) * 8) : 17}>{line}</tspan>
                ))}
              </text>
            );
          })()}
        </>
      )}
    </g>
  );
}

export const shapeStyles = `
  .shape-label { font-family: var(--font-body-md); font-size: 15px; font-weight: 500; fill: var(--color-muted); transition: fill 200ms; }
  .shape-label.is-active { fill: var(--color-text); }
  .shape-label.is-phase { font-family: var(--font-label-md); font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; fill: var(--color-secondary); }
  .shape-mark { font-family: var(--font-label-md); font-size: 18px; fill: var(--color-muted); }
  .edge-label { font-family: var(--font-label-md); font-size: 13px; fill: var(--color-muted); paint-order: stroke; stroke: var(--color-surface-raised); stroke-width: 4px; }
`;

export function ArrowDefs({ id = 'arrow' }: { id?: string }) {
  return (
    <defs>
      {[['', 'var(--color-muted)'], ['-primary', 'var(--color-primary)'], ['-error', 'var(--color-error)']].map(([suffix, color]) => (
        <marker key={suffix} id={`${id}${suffix}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={color} />
        </marker>
      ))}
    </defs>
  );
}

/** Titik (paket data/token) yang berjalan berulang di sepanjang path SVG. */
export function Packet({ d, color = 'var(--color-secondary)', duration = 1.4, r = 5 }: { d: string; color?: string; duration?: number; r?: number }) {
  const ref = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      const path = ref.current, c = dot.current;
      if (path && c) {
        const total = path.getTotalLength();
        const cycle = (duration + 0.3) * 1000;
        const p = Math.min(1, ((now - start) % cycle) / (duration * 1000));
        const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const pt = path.getPointAtLength(eased * total);
        c.setAttribute('cx', String(pt.x));
        c.setAttribute('cy', String(pt.y));
        c.setAttribute('opacity', String(p >= 1 ? 0 : Math.min(1, p * 8, (1 - p) * 8)));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [d, duration]);
  return (
    <g>
      <path ref={ref} d={d} fill="none" stroke="none" />
      <circle ref={dot} r={r} fill={color} style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
    </g>
  );
}
