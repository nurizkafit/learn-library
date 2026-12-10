import { motion, useReducedMotion } from 'motion/react';

/**
 * Primitive untuk menggambar sketsa wireframe "di kertas" (SVG).
 * Koordinat dalam viewBox ponsel 200 x 360.
 */
export type SketchEl =
  | { t: 'rect'; x: number; y: number; w: number; h: number; r?: number }
  | { t: 'img'; x: number; y: number; w: number; h: number }
  | { t: 'line'; x: number; y: number; w: number }
  | { t: 'text'; x: number; y: number; label: string; size?: number; bold?: boolean }
  | { t: 'btn'; x: number; y: number; w: number; h: number; label: string; off?: boolean }
  | { t: 'circle'; x: number; y: number; r: number }
  | { t: 'banner'; x: number; y: number; w: number; h: number; label: string };

export type Annotation = { x: number; y: number; text: string; ny?: number };

export const PAPER = '#F3EFE6';
export const INK = '#2A2A2E';
export const RED = '#D9363E';

export function SketchDefs({ id }: { id: string }) {
  return (
    <defs>
      <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" />
        <feDisplacementMap in="SourceGraphic" scale="2.6" />
      </filter>
      <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10" fill="none" stroke={RED} strokeWidth="1.6" />
      </marker>
    </defs>
  );
}

/** Menggambar elemen sketsa dengan efek "digambar" (stroke tergambar berurutan). */
export function SketchEls({ els, k, draw = true, ox = 0, oy = 0 }: { els: SketchEl[]; k: string; draw?: boolean; ox?: number; oy?: number }) {
  const reduce = useReducedMotion();
  const tr = (i: number) => (reduce || !draw ? { duration: 0 } : { duration: 0.45, delay: 0.05 + i * 0.06, ease: 'easeOut' as const });
  const ink = { stroke: INK, strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round' as const };
  return (
    <g transform={`translate(${ox} ${oy})`}>
      {els.map((e, i) => {
        const key = `${k}-${i}`;
        const anim = { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: tr(i) };
        const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: tr(i + 2) };
        switch (e.t) {
          case 'rect': return <motion.rect key={key} x={e.x} y={e.y} width={e.w} height={e.h} rx={e.r ?? 4} {...ink} {...anim} />;
          case 'img': return (
            <g key={key}>
              <motion.rect x={e.x} y={e.y} width={e.w} height={e.h} rx={3} {...ink} {...anim} />
              <motion.path d={`M${e.x} ${e.y} L${e.x + e.w} ${e.y + e.h} M${e.x + e.w} ${e.y} L${e.x} ${e.y + e.h}`} {...ink} strokeWidth={1} {...anim} />
            </g>
          );
          case 'line': return <motion.path key={key} d={`M${e.x} ${e.y} q${e.w / 4} -3 ${e.w / 2} 0 t${e.w / 2} 0`} {...ink} strokeWidth={1.3} {...anim} />;
          case 'text': return <motion.text key={key} x={e.x} y={e.y} className="sk-text" style={{ fontSize: e.size ?? 11, fontWeight: e.bold ? 700 : 500 }} {...fade}>{e.label}</motion.text>;
          case 'btn': return (
            <g key={key}>
              <motion.rect x={e.x} y={e.y} width={e.w} height={e.h} rx={e.h / 2} {...ink} strokeWidth={2} strokeDasharray={e.off ? '4 3' : undefined} {...anim} />
              <motion.text x={e.x + e.w / 2} y={e.y + e.h / 2 + 4} textAnchor="middle" className="sk-text" style={{ fontSize: 11, fontWeight: 700, opacity: e.off ? 0.5 : 1 }} {...fade}>{e.label}</motion.text>
            </g>
          );
          case 'circle': return <motion.circle key={key} cx={e.x} cy={e.y} r={e.r} {...ink} {...anim} />;
          case 'banner': return (
            <g key={key}>
              <motion.rect x={e.x} y={e.y} width={e.w} height={e.h} rx={4} stroke={RED} strokeWidth={1.6} fill="rgb(217 54 62 / .08)" {...anim} />
              <motion.text x={e.x + 8} y={e.y + e.h / 2 + 4} className="sk-text" style={{ fontSize: 10, fill: RED, fontWeight: 600 }} {...fade}>{e.label}</motion.text>
            </g>
          );
        }
      })}
    </g>
  );
}

/** Catatan intent di samping sketsa, dengan panah ke elemen. */
export function SketchNotes({ notes, k, id, ox, noteX }: { notes: Annotation[]; k: string; id: string; ox: number; noteX: number }) {
  const reduce = useReducedMotion();
  return (
    <g>
      {notes.map((n, i) => {
        const ny = n.ny ?? n.y;
        const tr = reduce ? { duration: 0 } : { duration: 0.5, delay: 0.7 + i * 0.25 };
        return (
          <g key={`${k}-n${i}`}>
            <motion.path d={`M${noteX - 6} ${ny} C${noteX - 40} ${ny} ${ox + n.x + 30} ${n.y} ${ox + n.x + 4} ${n.y}`}
              fill="none" stroke={RED} strokeWidth={1.4} markerEnd={`url(#${id}-arrow)`}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={tr} />
            <motion.foreignObject x={noteX} y={ny - 16} width={170} height={60} initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} transition={tr}>
              <p className="sk-note">{n.text}</p>
            </motion.foreignObject>
          </g>
        );
      })}
    </g>
  );
}

export const sketchStyles = `
  .sk-text { font-family: var(--font-body-md); fill: ${INK}; }
  .sk-note { margin: 0; font-family: var(--font-body-md); font-size: 10.5px; line-height: 1.3; color: ${RED}; font-style: italic; }
`;
