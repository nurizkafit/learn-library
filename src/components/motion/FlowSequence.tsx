import { motion, useReducedMotion } from 'motion/react';
import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';

/**
 * Diagram yang tumbuh per langkah: node muncul, garis tergambar, node aktif menyala,
 * dan paket data bergerak di sepanjang garis. Cocok untuk user flow, sitemap, alur request.
 *
 * <FlowSequence client:visible
 *   nodes={[{ id: 'a', label: 'Beranda', x: 0, y: 0 }, ...]}
 *   edges={[{ from: 'a', to: 'b' }]}
 *   steps={[
 *     { show: ['a'], active: ['a'], caption: 'Pengguna masuk ke beranda.' },
 *     { show: ['b'], active: ['b'], flow: ['a', 'b'], caption: '...' },
 *   ]} />
 *
 * `show` bersifat kumulatif: node yang sudah muncul tetap tampil di langkah berikutnya.
 */
type FlowNode = { id: string; label: string; x: number; y: number; kind?: 'default' | 'accent' };
type FlowEdge = { from: string; to: string; label?: string };
type FlowStep = { show?: string[]; active?: string[]; flow?: [string, string]; caption?: string };

const W = 150;
const H = 48;
const EASE = [0.23, 1, 0.32, 1] as const;

function anchor(a: FlowNode, b: FlowNode) {
  // Titik di tepi kotak a yang menghadap b.
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (Math.abs(dy) * W > Math.abs(dx) * H) return { x: a.x, y: a.y + (Math.sign(dy) * H) / 2 };
  return { x: a.x + (Math.sign(dx) * W) / 2, y: a.y };
}

export default function FlowSequence({
  nodes,
  edges,
  steps,
  title,
  height = 360,
  mode,
}: {
  nodes: FlowNode[];
  edges: FlowEdge[];
  steps: FlowStep[];
  title?: string;
  height?: number;
  mode?: StepMode;
}) {
  const stepper = useStepper(steps.length, mode);
  const reduce = useReducedMotion();
  const { step } = stepper;

  const visible = new Set<string>();
  steps.slice(0, step + 1).forEach((s) => (s.show ?? []).forEach((id) => visible.add(id)));
  if (!steps.some((s) => s.show)) nodes.forEach((n) => visible.add(n.id));
  const active = new Set(steps[step].active ?? []);
  const flow = steps[step].flow;

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const xs = nodes.map((n) => n.x);
  const ys = nodes.map((n) => n.y);
  const pad = 24;
  const vb = [Math.min(...xs) - W / 2 - pad, Math.min(...ys) - H / 2 - pad, Math.max(...xs) - Math.min(...xs) + W + pad * 2, Math.max(...ys) - Math.min(...ys) + H + pad * 2];

  const t = (d = 0) => (reduce ? { duration: 0 } : { duration: 0.45, ease: EASE, delay: d });

  return (
    <Stage stepper={stepper} captions={steps.map((s) => s.caption)} title={title} height={height}>
      <svg className="flowseq" viewBox={vb.join(' ')} width="100%" height="100%" role="img" aria-label={title ?? 'Diagram alur'}>
        <defs>
          <marker id="flowseq-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--color-muted)" />
          </marker>
        </defs>

        {edges.map((e) => {
          const a = byId[e.from];
          const b = byId[e.to];
          const on = visible.has(e.from) && visible.has(e.to);
          const p1 = anchor(a, b);
          const p2 = anchor(b, a);
          const isFlow = flow && flow[0] === e.from && flow[1] === e.to;
          return (
            <g key={`${e.from}-${e.to}`}>
              <motion.path
                d={`M${p1.x} ${p1.y} L${p2.x} ${p2.y}`}
                fill="none"
                stroke={isFlow ? 'var(--color-primary)' : 'var(--color-muted)'}
                strokeWidth={isFlow ? 2 : 1.25}
                markerEnd="url(#flowseq-arrow)"
                initial={false}
                animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                transition={t(0.1)}
              />
              {e.label && on && (
                <text x={(p1.x + p2.x) / 2} y={(p1.y + p2.y) / 2 - 6} className="flowseq-edge-label" textAnchor="middle">{e.label}</text>
              )}
              {isFlow && !reduce && (
                <motion.circle
                  key={`pkt-${step}`}
                  r={5}
                  fill="var(--color-secondary)"
                  initial={{ cx: p1.x, cy: p1.y, opacity: 0 }}
                  animate={{ cx: [p1.x, p2.x], cy: [p1.y, p2.y], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 1.4, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.3, times: [0, 1] }}
                  style={{ filter: 'drop-shadow(0 0 6px var(--color-secondary))' }}
                />
              )}
            </g>
          );
        })}

        {nodes.map((n) => {
          const on = visible.has(n.id);
          const isActive = active.has(n.id);
          return (
            <motion.g
              key={n.id}
              initial={false}
              animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.85 }}
              transition={t()}
              style={{ transformOrigin: `${n.x}px ${n.y}px`, transformBox: 'view-box' }}
            >
              <motion.rect
                x={n.x - W / 2}
                y={n.y - H / 2}
                width={W}
                height={H}
                rx={6}
                fill="var(--color-surface-overlay)"
                initial={false}
                animate={{
                  stroke: isActive ? 'var(--color-primary)' : 'var(--color-outline)',
                  strokeWidth: isActive ? 2 : 1,
                }}
                transition={t()}
                style={{ filter: isActive ? 'drop-shadow(0 0 12px rgb(139 124 255 / 0.45))' : 'none' }}
              />
              <text x={n.x} y={n.y + 5} textAnchor="middle" className={`flowseq-label${isActive ? ' is-active' : ''}`}>{n.label}</text>
            </motion.g>
          );
        })}
      </svg>
      <style>{`
        .flowseq { display: block; padding: var(--space-md); }
        .flowseq-label { font-family: var(--font-label-md); font-size: 13px; fill: var(--color-muted); transition: fill 200ms; }
        .flowseq-label.is-active { fill: var(--color-text); }
        .flowseq-edge-label { font-family: var(--font-label-md); font-size: 11px; fill: var(--color-muted); }
      `}</style>
    </Stage>
  );
}
