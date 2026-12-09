import { motion, useReducedMotion } from 'motion/react';
import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';
import { anchor, ArrowDefs, elbow, NodeShape, Packet, SIZE, shapeStyles, type Shape, type Tone } from './shapes';

/**
 * Diagram yang tumbuh per langkah: node muncul, garis tergambar, node aktif menyala,
 * dan paket data bergerak di sepanjang garis. Mendukung notasi flowchart (shape).
 *
 * <FlowSequence client:visible
 *   nodes={[{ id: 'a', label: 'Mulai', x: 0, y: 0, shape: 'terminal' }, ...]}
 *   edges={[{ from: 'a', to: 'b', label: 'ya' }]}
 *   steps={[{ show: ['a'], active: ['a'], caption: '...' }, ...]} />
 *
 * `show` kumulatif. Node/edge dengan tone 'error' digambar merah (edge case).
 */
export type FlowNode = { id: string; label: string; x: number; y: number; shape?: Shape; tone?: Tone };
export type FlowEdge = { from: string; to: string; label?: string; tone?: Tone; straight?: boolean };
export type FlowStep = { show?: string[]; active?: string[]; flow?: [string, string]; caption?: string };

const EASE = [0.23, 1, 0.32, 1] as const;

export default function FlowSequence({
  nodes, edges, steps, title, height = 360, mode, tree = false,
}: {
  nodes: FlowNode[]; edges: FlowEdge[]; steps: FlowStep[]; title?: string; height?: number; mode?: StepMode;
  /** Mode pohon (site map): garis keluar dari bawah induk ke atas anak. */
  tree?: boolean;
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

  const pad = 28;
  const minX = Math.min(...nodes.map((n) => n.x - SIZE[n.shape ?? 'process'].w / 2)) - pad;
  const maxX = Math.max(...nodes.map((n) => n.x + SIZE[n.shape ?? 'process'].w / 2)) + pad;
  const minY = Math.min(...nodes.map((n) => n.y - SIZE[n.shape ?? 'process'].h / 2)) - pad;
  const maxY = Math.max(...nodes.map((n) => n.y + SIZE[n.shape ?? 'process'].h / 2)) + pad;
  const t = (d = 0) => (reduce ? { duration: 0 } : { duration: 0.5, ease: EASE, delay: d });

  return (
    <Stage stepper={stepper} captions={steps.map((s) => s.caption)} title={title} height={height}>
      <svg className="flowseq" viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`} width="100%" height="100%" role="img" aria-label={title ?? 'Diagram alur'}>
        <ArrowDefs id="fs-arrow" />
        {edges.map((e) => {
          const a = byId[e.from];
          const b = byId[e.to];
          const on = visible.has(e.from) && visible.has(e.to);
          const p1 = tree ? { x: a.x, y: a.y + SIZE[a.shape ?? 'process'].h / 2 } : anchor(a, b);
          const p2 = tree ? { x: b.x, y: b.y - SIZE[b.shape ?? 'process'].h / 2 } : anchor(b, a);
          const isFlow = flow && flow[0] === e.from && flow[1] === e.to;
          const color = e.tone === 'error' ? 'var(--color-error)' : isFlow ? 'var(--color-primary)' : 'var(--color-muted)';
          const marker = e.tone === 'error' ? 'url(#fs-arrow-error)' : isFlow ? 'url(#fs-arrow-primary)' : 'url(#fs-arrow)';
          const d = e.straight ? `M${p1.x} ${p1.y} L${p2.x} ${p2.y}`
            : tree ? (Math.abs(p1.x - p2.x) < 2 ? `M${p1.x} ${p1.y} V${p2.y}` : `M${p1.x} ${p1.y} V${p1.y + 18} H${p2.x} V${p2.y}`)
            : elbow(p1, p2);
          return (
            <g key={`${e.from}-${e.to}`}>
              <motion.path
                d={d} fill="none" stroke={color} strokeWidth={isFlow ? 2 : 1.25}
                strokeDasharray={e.tone === 'error' ? '5 4' : undefined}
                markerEnd={marker}
                initial={false}
                animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                transition={t(0.15)}
              />
              {e.label && (
                <motion.text initial={false} animate={{ opacity: on ? 1 : 0 }} transition={t(0.3)}
                  x={(p1.x + p2.x) / 2 + (Math.abs(p1.x - p2.x) < 2 ? 10 : 0)}
                  y={(p1.y + p2.y) / 2 - (Math.abs(p1.y - p2.y) < 2 ? 8 : 0)}
                  className="edge-label" textAnchor={Math.abs(p1.x - p2.x) < 2 ? 'start' : 'middle'}>{e.label}</motion.text>
              )}
              {isFlow && !reduce && <Packet key={`pkt-${step}`} d={d} />}
            </g>
          );
        })}
        {nodes.map((n) => {
          const on = visible.has(n.id);
          return (
            <motion.g key={n.id} initial={false} animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.85 }} transition={t()}
              style={{ transformOrigin: `${n.x}px ${n.y}px`, transformBox: 'view-box' }}>
              <NodeShape shape={n.shape} x={n.x} y={n.y} label={n.label} tone={n.tone} active={active.has(n.id)} />
            </motion.g>
          );
        })}
      </svg>
      <style>{`.flowseq { display: block; padding: var(--space-md); } ${shapeStyles}`}</style>
    </Stage>
  );
}
