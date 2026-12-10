import { motion, useReducedMotion } from 'motion/react';
import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';
import { anchor, ArrowDefs, elbow, NodeShape, Packet, SIZE, shapeStyles, type Shape, type Tone } from './shapes';

/**
 * Satu set node yang berpindah posisi dan bentuk di setiap "view".
 * Dipakai untuk:
 * - "lihat sebagai": proses yang sama digambar sebagai task flow, flowchart, swimlane, BPMN, journey map, wireflow;
 * - flowchart yang bertambah edge case lalu terbelah menjadi swimlane.
 *
 * Node yang tidak ada di sebuah view akan menghilang. Edge digambar ulang di setiap view.
 * `trace` = urutan id node; paket data berjalan di sepanjang jalur itu (misalnya happy path).
 */
export type MorphNode = { x: number; y: number; shape?: Shape; label?: string; tone?: Tone; active?: boolean };
export type MorphEdge = { from: string; to: string; label?: string; tone?: Tone; straight?: boolean };
export type MorphLane = { label: string; y: number; h: number };
export type MorphView = {
  tab?: string;
  caption?: string;
  nodes: Record<string, MorphNode>;
  edges?: MorphEdge[];
  lanes?: MorphLane[];
  /** Journey map: titik emosi [nodeId, nilai -1..1] */
  emotions?: [string, number][];
  trace?: string[];
};

const EASE = [0.23, 1, 0.32, 1] as const;

export default function MorphDiagram({
  labels, views, title, height = 400, mode, tabs = false,
}: {
  /** Label default per id node. */
  labels: Record<string, string>;
  views: MorphView[];
  title?: string;
  height?: number;
  mode?: StepMode;
  tabs?: boolean;
}) {
  const stepper = useStepper(views.length, mode);
  const reduce = useReducedMotion();
  const view = views[stepper.step];
  const t = (d = 0) => (reduce ? { duration: 0 } : { duration: 0.6, ease: EASE, delay: d });

  // viewBox per view, dianimasikan saat berpindah view.
  const pad = 30;
  const bounds = (v: MorphView) => {
    const ns = Object.values(v.nodes);
    let x0 = Math.min(...ns.map((n) => n.x - SIZE[n.shape ?? 'process'].w / 2)) - pad;
    const x1 = Math.max(...ns.map((n) => n.x + SIZE[n.shape ?? 'process'].w / 2)) + pad;
    let y0 = Math.min(...ns.map((n) => n.y - SIZE[n.shape ?? 'process'].h / 2)) - pad;
    let y1 = Math.max(...ns.map((n) => n.y + SIZE[n.shape ?? 'process'].h / 2 + (['event', 'event-end', 'gateway'].includes(n.shape ?? '') ? 22 : 0))) + pad;
    if (v.emotions) y1 = Math.max(y1, Math.max(...ns.map((n) => n.y)) + 130);
    if (v.lanes?.length) {
      x0 -= 100;
      v.lanes.forEach((l) => { y0 = Math.min(y0, l.y - 6); y1 = Math.max(y1, l.y + l.h + 6); });
    }
    // jaga rasio minimum agar diagram pendek tidak terlalu besar
    const w = x1 - x0;
    const h = Math.max(y1 - y0, w / 3.2);
    const cy = (y0 + y1) / 2;
    return { minX: x0, minY: cy - h / 2, maxX: x1, maxY: cy + h / 2 };
  };
  const { minX, minY, maxX, maxY } = bounds(view);

  const pos = (id: string) => ({ ...view.nodes[id], shape: view.nodes[id]?.shape ?? 'process' });
  const edgePath = (e: MorphEdge) => {
    const a = pos(e.from), b = pos(e.to);
    const p1 = anchor(a, b), p2 = anchor(b, a);
    return { d: e.straight ? `M${p1.x} ${p1.y} L${p2.x} ${p2.y}` : elbow(p1, p2), p1, p2 };
  };
  const traceD = view.trace
    ? view.trace.slice(1).map((id, i) => {
        const e = (view.edges ?? []).find((x) => x.from === view.trace![i] && x.to === id);
        return e ? edgePath(e).d : '';
      }).join(' ')
    : '';
  const laneLeft = minX + 6;
  const laneRight = maxX - 6;

  // Kurva emosi journey map
  const emo = view.emotions?.map(([id, v]) => ({ x: view.nodes[id].x, y: view.nodes[id].y + 70 - v * 40, v })) ?? [];
  const emoD = emo.length > 1 ? emo.map((p, i) => {
    if (i === 0) return `M${p.x} ${p.y}`;
    const prev = emo[i - 1];
    const mx = (prev.x + p.x) / 2;
    return `C${mx} ${prev.y} ${mx} ${p.y} ${p.x} ${p.y}`;
  }).join(' ') : '';

  return (
    <Stage stepper={stepper} captions={views.map((v) => v.caption)} title={title} height={height}>
      {tabs && (
        <div className="morph-tabs" role="tablist">
          {views.map((v, i) => (
            <button key={i} type="button" role="tab" aria-selected={i === stepper.step} onClick={() => stepper.go(i)}>
              {i === stepper.step && <motion.span layoutId={`morph-tab-${title ?? ''}`} className="morph-tab-bg" transition={t()} />}
              <span className="morph-tab-txt">{v.tab ?? `View ${i + 1}`}</span>
            </button>
          ))}
        </div>
      )}
      <motion.svg className="morph" initial={false} animate={{ viewBox: `${minX} ${minY} ${maxX - minX} ${maxY - minY}` }} transition={t()}
        viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`} width="100%" height="100%" role="img" aria-label={view.tab ?? title}>
        <ArrowDefs id="md-arrow" />
        {/* lanes */}
        {(views.flatMap((v) => v.lanes ?? []).filter((l, i, arr) => arr.findIndex((x) => x.label === l.label) === i)).map((l) => {
          const cur = view.lanes?.find((x) => x.label === l.label);
          return (
            <motion.g key={`lane-${l.label}`} initial={false} animate={{ opacity: cur ? 1 : 0 }} transition={t(cur ? 0.2 : 0)}>
              <motion.rect rx={8} initial={false}
                animate={{ x: laneLeft, width: laneRight - laneLeft, y: (cur ?? l).y, height: (cur ?? l).h }} transition={t()}
                fill="rgb(139 124 255 / 0.04)" stroke="var(--color-outline)" strokeDasharray="4 4" />
              <motion.text initial={false} animate={{ x: laneLeft + 14, y: (cur ?? l).y + 22 }} transition={t()} className="lane-label">{l.label}</motion.text>
            </motion.g>
          );
        })}
        {/* edges: digambar ulang per view */}
        {(view.edges ?? []).map((e) => {
          if (!view.nodes[e.from] || !view.nodes[e.to]) return null;
          const { d, p1, p2 } = edgePath(e);
          const color = e.tone === 'error' ? 'var(--color-error)' : e.tone === 'accent' ? 'var(--color-primary)' : 'var(--color-muted)';
          const marker = e.tone === 'error' ? 'url(#md-arrow-error)' : e.tone === 'accent' ? 'url(#md-arrow-primary)' : 'url(#md-arrow)';
          const vertical = Math.abs(p1.x - p2.x) < 2;
          return (
            <g key={`${stepper.step}-${e.from}-${e.to}`}>
              <motion.path d={d} fill="none" stroke={color} strokeWidth={1.4} markerEnd={marker}
                strokeDasharray={e.tone === 'error' ? '5 4' : undefined}
                initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={t(0.35)} />
              {e.label && (
                <motion.text initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={t(0.6)}
                  x={(p1.x + p2.x) / 2 + (vertical ? 8 : 0)} y={(p1.y + p2.y) / 2 - (vertical ? 0 : 7)}
                  className="edge-label" textAnchor={vertical ? 'start' : 'middle'}
                  style={e.tone === 'error' ? { fill: 'var(--color-error)' } : undefined}>{e.label}</motion.text>
              )}
            </g>
          );
        })}
        {traceD && !reduce && <Packet key={`trace-${stepper.step}`} d={traceD} duration={Math.max(1.6, view.trace!.length * 0.55)} />}
        {/* emosi */}
        {emoD && (
          <g key={`emo-${stepper.step}`}>
            <motion.path d={emoD} fill="none" stroke="var(--color-secondary)" strokeWidth={2}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={reduce ? { duration: 0 } : { duration: 1, ease: EASE, delay: 0.5 }} />
            {emo.map((p, i) => (
              <motion.g key={i} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={t(0.6 + i * 0.08)}
                style={{ transformOrigin: `${p.x}px ${p.y}px`, transformBox: 'view-box' }}>
                <circle cx={p.x} cy={p.y} r={11} fill="var(--color-surface-overlay)" stroke={p.v < 0 ? 'var(--color-error)' : p.v > 0.3 ? 'var(--color-success)' : 'var(--color-warning)'} strokeWidth={1.5} />
                <text x={p.x} y={p.y + 4} textAnchor="middle" className="emo-face">{p.v < 0 ? '☹' : p.v > 0.3 ? '☺' : '–'}</text>
              </motion.g>
            ))}
          </g>
        )}
        {/* nodes */}
        {Object.keys(labels).map((id) => {
          const n = view.nodes[id];
          const last = n ?? views.slice(0, stepper.step).reverse().find((v) => v.nodes[id])?.nodes[id] ?? views.find((v) => v.nodes[id])?.nodes[id];
          if (!last) return null;
          return (
            <motion.g key={id} initial={false} animate={{ x: last.x, y: last.y, opacity: n ? 1 : 0, scale: n ? 1 : 0.85 }} transition={t()}>
              <NodeShape key={last.shape ?? 'process'} shape={last.shape} x={0} y={0} label={last.label ?? labels[id]} tone={last.tone} active={last.active} />
            </motion.g>
          );
        })}
      </motion.svg>
      <style>{`
        .morph { display: block; padding: var(--space-md); padding-top: 52px; }
        .morph-tabs { position: absolute; top: 12px; left: 50%; transform: translateX(-50%); display: flex; gap: 2px; padding: 3px; border-radius: 999px; background: color-mix(in srgb, var(--color-bg) 70%, transparent); border: 1px solid var(--color-border); z-index: 2; max-width: calc(100% - 24px); overflow-x: auto; }
        .morph-tabs button { position: relative; border: 0; background: none; padding: 5px 12px; border-radius: 999px; cursor: pointer; font-family: var(--font-label-md); font-size: 12px; color: var(--color-muted); white-space: nowrap; }
        .morph-tabs button[aria-selected='true'] { color: var(--color-on-primary); }
        .morph-tab-bg { position: absolute; inset: 0; border-radius: 999px; background: var(--color-primary); }
        .morph-tab-txt { position: relative; }
        .lane-label { font-family: var(--font-label-md); font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; fill: var(--color-secondary); }
        .emo-face { font-size: 13px; fill: var(--color-text); }
        .reveal .morph-tabs { pointer-events: none; }
        ${shapeStyles}
      `}</style>
    </Stage>
  );
}
