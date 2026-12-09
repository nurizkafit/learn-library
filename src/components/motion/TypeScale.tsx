import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './motion.css';

/**
 * Playground type scale: ubah base size, rasio, dan pasangan font.
 * Setiap ukuran = base × rasio^n. Kartu menu kantin ikut berubah.
 */
const RATIOS = [
  { v: 1.125, name: 'Major second' },
  { v: 1.2, name: 'Minor third' },
  { v: 1.25, name: 'Major third' },
  { v: 1.333, name: 'Perfect fourth' },
  { v: 1.5, name: 'Perfect fifth' },
];
const PAIRS = [
  { name: 'Host Grotesk + Figtree', head: 'var(--font-headline-md)', body: 'var(--font-body-md)' },
  { name: 'Figtree + Figtree', head: 'var(--font-body-md)', body: 'var(--font-body-md)' },
  { name: 'Georgia + Figtree', head: 'Georgia, serif', body: 'var(--font-body-md)' },
];
const ROLES = [
  { key: 'caption', n: -1, sample: 'Antre 6 menit' },
  { key: 'body', n: 0, sample: 'Sambal bawang, lalapan' },
  { key: 'label', n: 0, sample: 'Pesan', weight: 700 },
  { key: 'subheading', n: 1, sample: 'Nasi ayam geprek' },
  { key: 'heading', n: 2, sample: 'Stand Bu Sri' },
];

export default function TypeScale({ title = 'Type scale playground' }: { title?: string }) {
  const reduce = useReducedMotion();
  const [base, setBase] = useState(16);
  const [ratio, setRatio] = useState(1.25);
  const [pair, setPair] = useState(0);
  const size = (n: number) => Math.round(base * Math.pow(ratio, n) * 10) / 10;
  const t = reduce ? { duration: 0 } : { duration: 0.45, ease: [0.23, 1, 0.32, 1] as const };
  const f = PAIRS[pair];

  return (
    <div className="mstage tsc">
      <p className="mstage-title">{title}</p>
      <div className="tsc-controls">
        <label>Base <b>{base}px</b>
          <input type="range" min={14} max={20} step={1} value={base} onChange={(e) => setBase(+e.target.value)} />
        </label>
        <label>Rasio
          <select value={ratio} onChange={(e) => setRatio(+e.target.value)}>
            {RATIOS.map((r) => <option key={r.v} value={r.v}>{r.v} · {r.name}</option>)}
          </select>
        </label>
        <label>Font
          <select value={pair} onChange={(e) => setPair(+e.target.value)}>
            {PAIRS.map((p, i) => <option key={p.name} value={i}>{p.name}</option>)}
          </select>
        </label>
      </div>
      <div className="tsc-body">
        <ul className="tsc-scale">
          {[...ROLES].reverse().map((r) => (
            <li key={r.key}>
              <span className="tsc-role">{r.key}</span>
              <motion.span className="tsc-bar" initial={false} animate={{ width: size(r.n) * 6 }} transition={t} />
              <span className="tsc-px">{size(r.n)}px</span>
              <span className="tsc-formula">{base}×{ratio}<sup>{r.n}</sup></span>
            </li>
          ))}
        </ul>
        <div className="tsc-card">
          <motion.p initial={false} animate={{ fontSize: size(2) }} transition={t} style={{ fontFamily: f.head, fontWeight: 700 }}>Stand Bu Sri</motion.p>
          <motion.p initial={false} animate={{ fontSize: size(-1) }} transition={t} className="tsc-muted" style={{ fontFamily: f.body }}>Antre 6 menit · buka sampai 15.00</motion.p>
          <div className="tsc-item">
            <motion.p initial={false} animate={{ fontSize: size(1) }} transition={t} style={{ fontFamily: f.head, fontWeight: 600 }}>Nasi ayam geprek</motion.p>
            <motion.p initial={false} animate={{ fontSize: size(0) }} transition={t} className="tsc-muted" style={{ fontFamily: f.body }}>Sambal bawang, lalapan</motion.p>
            <div className="tsc-row">
              <motion.span initial={false} animate={{ fontSize: size(0) }} transition={t} style={{ fontFamily: f.body, fontWeight: 600 }}>Rp 15.000</motion.span>
              <motion.span initial={false} animate={{ fontSize: size(0) }} transition={t} className="tsc-btn" style={{ fontFamily: f.body }}>Pesan</motion.span>
            </div>
          </div>
        </div>
      </div>
      <div className="mstage-footer">
        <div className="mstage-caption"><p>Rasio kecil (1.125–1.2) cocok untuk layar kecil yang padat. Rasio besar memberi kontras lebih kuat antar level.</p></div>
      </div>
      <style>{`
        .tsc-controls { display: flex; flex-wrap: wrap; gap: var(--space-lg); padding: var(--space-md) var(--space-lg) 0; font-family: var(--font-label-md); font-size: 12px; color: var(--color-muted); }
        .tsc-controls label { display: grid; gap: 6px; }
        .tsc-controls b { color: var(--color-text); font-weight: 500; }
        .tsc-controls select, .tsc-controls input { accent-color: var(--color-primary); }
        .tsc-controls select { background: var(--color-surface-overlay); color: var(--color-text); border: 1px solid var(--color-border); border-radius: 6px; padding: 5px 8px; font: inherit; }
        .tsc-body { display: grid; grid-template-columns: 1fr 300px; gap: var(--space-lg); padding: var(--space-lg); align-items: center; background-image: radial-gradient(var(--color-outline) 1px, transparent 1px); background-size: 16px 16px; }
        .tsc-scale { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
        .tsc-scale li { display: grid; grid-template-columns: 90px 1fr 56px 86px; align-items: center; gap: 10px; font-family: var(--font-label-md); font-size: 12px; }
        .tsc-role { color: var(--color-muted); }
        .tsc-bar { height: 10px; border-radius: 999px; background: linear-gradient(90deg, var(--color-primary), var(--color-secondary)); max-width: 100%; }
        .tsc-px { color: var(--color-text); text-align: right; font-variant-numeric: tabular-nums; }
        .tsc-formula { color: var(--color-muted); }
        .tsc-card { background: #FFFBF5; color: #1F1A17; border-radius: 16px; padding: 18px; display: grid; gap: 4px; }
        .tsc-card p { margin: 0; line-height: 1.25; }
        .tsc-muted { color: #6B625B; }
        .tsc-item { margin-top: 12px; padding-top: 12px; border-top: 1px solid #EFE9E0; display: grid; gap: 4px; }
        .tsc-row { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; }
        .tsc-btn { background: #E8590C; color: #fff; padding: 5px 14px; border-radius: 10px; font-weight: 700; }
        @media (max-width: 760px) { .tsc-body { grid-template-columns: 1fr; } .tsc-scale li { grid-template-columns: 80px 1fr 50px; } .tsc-formula { display: none; } }
      `}</style>
    </div>
  );
}
