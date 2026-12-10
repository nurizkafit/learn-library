import { motion, useReducedMotion } from 'motion/react';
import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';
import { Packet } from './shapes';

/**
 * Primitive → semantic → komponen. Ubah satu nilai primitive, dan perubahan
 * mengalir lewat semantic ke semua komponen yang memakainya.
 */
const CAPTIONS = [
  'Primitive: daftar nilai mentah. Namanya menjelaskan nilai (brand-500), bukan kegunaan.',
  'Semantic: nama peran yang menunjuk ke primitive. “action-primary” memakai brand-500.',
  'Komponen memakai semantic, bukan nilai langsung. Tombol tidak tahu warna aslinya apa.',
  'Ganti palet brand dari oranye ke hijau. Perubahan mengalir ke semua komponen sekaligus.',
  'Ganti radius-md dari 8 ke 20. Tombol dan kartu ikut berubah, tanpa disentuh satu per satu.',
];

const EASE = [0.23, 1, 0.32, 1] as const;

export default function TokenCascade({ title, height = 420, mode }: { title?: string; height?: number; mode?: StepMode }) {
  const stepper = useStepper(CAPTIONS.length, mode);
  const reduce = useReducedMotion();
  const s = stepper.step;
  const t = (d = 0) => (reduce ? { duration: 0 } : { duration: 0.55, ease: EASE, delay: d });

  const brand500 = s >= 3 ? '#2BB673' : '#E8590C';
  const brand100 = s >= 3 ? '#DFF7EA' : '#FFE3D6';
  const radius = s >= 4 ? 20 : 8;

  const prims = [
    { id: 'brand-100', v: brand100, color: brand100 },
    { id: 'brand-500', v: brand500, color: brand500 },
    { id: 'brand-700', v: s >= 3 ? '#15803D' : '#C2410C', color: s >= 3 ? '#15803D' : '#C2410C' },
    { id: 'neutral-50', v: '#FFFBF5', color: '#FFFBF5' },
    { id: 'neutral-900', v: '#1F1A17', color: '#1F1A17' },
    { id: 'radius-md', v: `${radius}`, color: '' },
  ];
  const sems = [
    { id: 'bg', ref: 'neutral-50' },
    { id: 'text-primary', ref: 'neutral-900' },
    { id: 'action-primary', ref: 'brand-500' },
    { id: 'action-subtle', ref: 'brand-100' },
    { id: 'radius-control', ref: 'radius-md' },
  ];
  const comps = [
    { id: 'button', y: 70, uses: ['action-primary', 'radius-control'] },
    { id: 'badge', y: 160, uses: ['action-primary', 'action-subtle'] },
    { id: 'card', y: 280, uses: ['bg', 'text-primary', 'radius-control'] },
  ];
  const py = (i: number) => 44 + i * 56;
  const sy = (i: number) => 72 + i * 62;
  const P1 = { x: 20, w: 200 }, S1 = { x: 320, w: 240 }, C1 = 640;

  const changed = s === 3 ? ['brand-100', 'brand-500'] : s === 4 ? ['radius-md'] : [];
  const semChanged = sems.filter((x) => changed.includes(x.ref)).map((x) => x.id);

  const curve = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;

  return (
    <Stage stepper={stepper} captions={CAPTIONS} title={title} height={height}>
      <svg viewBox="0 0 900 380" width="100%" height="100%" className="tc" role="img" aria-label="Alur token primitive ke semantic ke komponen">
        {['Primitive', 'Semantic', 'Komponen'].map((h, i) => (
          <motion.text key={h} x={[P1.x, S1.x, C1][i]} y={18} className="tc-h" initial={false} animate={{ opacity: s >= i ? 1 : 0.2 }}>{h}</motion.text>
        ))}
        {/* garis primitive → semantic */}
        {sems.map((x, i) => {
          const pi = prims.findIndex((p) => p.id === x.ref);
          const d = curve(P1.x + P1.w, py(pi), S1.x, sy(i));
          const hot = changed.includes(x.ref);
          return (
            <g key={`ps-${x.id}`}>
              <motion.path d={d} fill="none" stroke={hot ? 'var(--color-primary)' : 'var(--color-outline)'} strokeWidth={hot ? 2 : 1.3}
                initial={false} animate={{ pathLength: s >= 1 ? 1 : 0, opacity: s >= 1 ? 1 : 0 }} transition={t(0.1 + i * 0.05)} />
              {hot && !reduce && <Packet key={`pk-${s}-${x.id}`} d={d} />}
            </g>
          );
        })}
        {/* garis semantic → komponen */}
        {comps.flatMap((c) => c.uses.map((u) => {
          const si = sems.findIndex((x) => x.id === u);
          const d = curve(S1.x + S1.w, sy(si), C1, c.y);
          const hot = semChanged.includes(u);
          return (
            <g key={`sc-${u}-${c.id}`}>
              <motion.path d={d} fill="none" stroke={hot ? 'var(--color-primary)' : 'var(--color-outline)'} strokeWidth={hot ? 2 : 1.3}
                initial={false} animate={{ pathLength: s >= 2 ? 1 : 0, opacity: s >= 2 ? 1 : 0 }} transition={t(0.15)} />
              {hot && !reduce && <Packet key={`pk2-${s}-${u}-${c.id}`} d={d} duration={1.2} />}
            </g>
          );
        }))}
        {/* primitive */}
        {prims.map((p, i) => (
          <g key={p.id} transform={`translate(${P1.x} ${py(i) - 18})`}>
            <motion.rect width={P1.w} height={36} rx={8} fill="var(--color-surface-overlay)" initial={false}
              animate={{ stroke: changed.includes(p.id) ? 'var(--color-primary)' : 'var(--color-outline)' }} />
            {p.color ? <motion.rect x={8} y={8} width={20} height={20} rx={5} initial={false} animate={{ fill: p.color }} transition={t(0.05)} stroke="rgb(255 255 255 / .15)" />
              : <motion.rect x={8} y={8} width={20} height={20} initial={false} animate={{ rx: Math.min(radius, 10) }} fill="none" stroke="var(--color-muted)" transition={t()} />}
            <text x={38} y={23} className="tc-name">{p.id}</text>
            <text x={P1.w - 10} y={23} className="tc-val" textAnchor="end">{p.v}</text>
          </g>
        ))}
        {/* semantic */}
        {sems.map((x, i) => (
          <motion.g key={x.id} initial={false} animate={{ opacity: s >= 1 ? 1 : 0, x: s >= 1 ? 0 : -10 }} transition={t(0.2 + i * 0.05)}>
            <g transform={`translate(${S1.x} ${sy(i) - 18})`}>
              <motion.rect width={S1.w} height={36} rx={8} fill="var(--color-surface-overlay)" initial={false}
                animate={{ stroke: semChanged.includes(x.id) ? 'var(--color-primary)' : 'var(--color-outline)' }} />
              <text x={12} y={23} className="tc-name">{x.id}</text>
              <text x={S1.w - 10} y={23} className="tc-val" textAnchor="end">→ {x.ref}</text>
            </g>
          </motion.g>
        ))}
        {/* komponen */}
        <motion.g initial={false} animate={{ opacity: s >= 2 ? 1 : 0 }} transition={t(0.3)}>
          <foreignObject x={C1} y={40} width={250} height={330}>
            <div className="tc-comps">
              <motion.span className="tc-btn" initial={false} animate={{ backgroundColor: brand500, borderRadius: radius }} transition={t(0.9)}>Pesan</motion.span>
              <motion.span className="tc-badge" initial={false} animate={{ backgroundColor: brand100, color: brand500 }} transition={t(0.9)}>Siap diambil</motion.span>
              <motion.div className="tc-card" initial={false} animate={{ borderRadius: radius }} transition={t(0.9)}>
                <b>Nasi ayam geprek</b>
                <span>Rp 15.000</span>
                <motion.span className="tc-btn is-sm" initial={false} animate={{ backgroundColor: brand500, borderRadius: radius }} transition={t(0.9)}>Pesan</motion.span>
              </motion.div>
            </div>
          </foreignObject>
        </motion.g>
      </svg>
      <style>{`
        .tc { display: block; padding: var(--space-md); }
        .tc-h { font-family: var(--font-label-md); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; fill: var(--color-secondary); }
        .tc-name { font-family: var(--font-label-md); font-size: 12.5px; fill: var(--color-text); }
        .tc-val { font-family: var(--font-label-md); font-size: 11px; fill: var(--color-muted); }
        .tc-comps { display: flex; flex-direction: column; align-items: flex-start; gap: 0; height: 100%; }
        .tc-btn { display: inline-block; padding: 10px 26px; color: #fff; font-weight: 700; font-size: 15px; font-family: var(--font-body-md); }
        .tc-btn.is-sm { padding: 6px 16px; font-size: 13px; align-self: flex-end; }
        .tc-badge { display: inline-block; margin-top: 56px; padding: 5px 12px; border-radius: 999px; font-size: 13px; font-weight: 600; font-family: var(--font-body-md); }
        .tc-card { margin-top: 56px; width: 220px; padding: 14px; background: #FFFBF5; color: #1F1A17; display: grid; gap: 4px; font-family: var(--font-body-md); font-size: 14px; }
        .tc-card span:not(.tc-btn) { color: #6B625B; font-size: 13px; }
      `}</style>
    </Stage>
  );
}
