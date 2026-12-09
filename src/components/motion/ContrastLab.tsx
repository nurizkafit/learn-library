import { useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { useEffect } from 'react';
import './motion.css';

/**
 * Contrast checker live pada tombol "Pesan".
 * Rumus contrast ratio dan relative luminance mengikuti definisi WCAG 2.2.
 * - Teks normal: minimal 4.5:1 (SC 1.4.3)
 * - Teks besar: minimal 3:1 (SC 1.4.3)
 * - Batas komponen terhadap latar: minimal 3:1 (SC 1.4.11)
 */
function lum(hex: string) {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: string, b: string) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

const BUTTONS = ['#FFC400', '#F4A259', '#E8590C', '#C2410C', '#2BB673', '#15803D', '#2F6BFF', '#1C1C1C'];
const TEXTS = ['#FFFFFF', '#1C1C1C'];
const SURFACES = ['#FFFBF5', '#FFFFFF', '#1C1C1C'];

export default function ContrastLab({ title = 'Contrast checker: tombol “Pesan”' }: { title?: string }) {
  const reduce = useReducedMotion();
  const [btn, setBtn] = useState('#F4A259');
  const [txt, setTxt] = useState('#FFFFFF');
  const [surface, setSurface] = useState('#FFFBF5');
  const ratio = contrast(btn, txt);
  const edge = contrast(btn, surface);
  const mv = useMotionValue(ratio);
  const shown = useTransform(mv, (v) => v.toFixed(2));
  useEffect(() => {
    const c = animate(mv, ratio, reduce ? { duration: 0 } : { duration: 0.5, ease: [0.23, 1, 0.32, 1] });
    return () => c.stop();
  }, [ratio, mv, reduce]);

  const checks = [
    { label: 'Teks normal ≥ 4.5:1', ok: ratio >= 4.5, v: ratio },
    { label: 'Teks besar ≥ 3:1', ok: ratio >= 3, v: ratio },
    { label: 'Tombol vs latar ≥ 3:1', ok: edge >= 3, v: edge },
  ];

  const sw = (list: string[], cur: string, set: (c: string) => void, name: string) => (
    <div className="cl-sw" role="radiogroup" aria-label={name}>
      <span>{name}</span>
      {list.map((c) => (
        <button key={c} type="button" role="radio" aria-checked={c === cur} aria-label={c} onClick={() => set(c)} style={{ background: c }} />
      ))}
      <input type="color" value={cur} onChange={(e) => set(e.target.value.toUpperCase())} aria-label={`${name} custom`} />
    </div>
  );

  return (
    <div className="mstage cl">
      <p className="mstage-title">{title}</p>
      <div className="cl-body">
        <div className="cl-controls">
          {sw(BUTTONS, btn, setBtn, 'Tombol')}
          {sw(TEXTS, txt, setTxt, 'Teks')}
          {sw(SURFACES, surface, setSurface, 'Latar')}
        </div>
        <motion.div className="cl-preview" initial={false} animate={{ backgroundColor: surface }} transition={{ duration: reduce ? 0 : 0.4 }}>
          <p style={{ color: surface === '#1C1C1C' ? '#F7F5F2' : '#1F1A17' }}><b>Nasi ayam geprek</b><br /><small>Rp 15.000</small></p>
          <motion.span className="cl-btn" initial={false} animate={{ backgroundColor: btn, color: txt }} transition={{ duration: reduce ? 0 : 0.4 }}>Pesan</motion.span>
        </motion.div>
        <div className="cl-result">
          <p className="cl-ratio"><motion.span>{shown}</motion.span>:1</p>
          <ul>
            {checks.map((c) => (
              <li key={c.label} className={c.ok ? 'is-ok' : 'is-bad'}>
                <motion.span key={String(c.ok)} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="cl-ico">{c.ok ? '✓' : '✕'}</motion.span>
                {c.label}<small>{c.v.toFixed(2)}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mstage-footer">
        <div className="mstage-caption"><p>Coba tombol oranye muda dengan teks putih, lalu ganti teks menjadi gelap. Warna dari moodboard sering perlu digeser agar lolos.</p></div>
      </div>
      <style>{`
        .cl-body { display: grid; grid-template-columns: 220px 1fr 220px; gap: var(--space-lg); padding: var(--space-lg); align-items: center; background-image: radial-gradient(var(--color-outline) 1px, transparent 1px); background-size: 16px 16px; }
        .cl-controls { display: grid; gap: 14px; }
        .cl-sw { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
        .cl-sw > span { width: 100%; font-family: var(--font-label-md); font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--color-muted); }
        .cl-sw button { width: 22px; height: 22px; border-radius: 6px; border: 1px solid rgb(255 255 255 / .15); cursor: pointer; }
        .cl-sw button[aria-checked='true'] { outline: 2px solid var(--color-primary); outline-offset: 2px; }
        .cl-sw input { width: 26px; height: 24px; padding: 0; border: 0; background: none; cursor: pointer; }
        .cl-preview { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 22px; border-radius: 16px; border: 1px solid var(--color-border); }
        .cl-preview p { margin: 0; font-size: 15px; line-height: 1.4; }
        .cl-btn { padding: 10px 22px; border-radius: 10px; font-weight: 700; font-size: 15px; }
        .cl-ratio { margin: 0 0 8px; font-family: var(--font-label-md); font-size: 40px; font-variant-numeric: tabular-nums; }
        .cl-result ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        .cl-result li { display: grid; grid-template-columns: 22px 1fr auto; align-items: center; gap: 8px; font-size: 13px; }
        .cl-result small { font-family: var(--font-label-md); color: var(--color-muted); }
        .cl-ico { display: grid; place-items: center; width: 20px; height: 20px; border-radius: 999px; font-size: 11px; color: #0A0B0F; }
        .is-ok .cl-ico { background: var(--color-success); }
        .is-bad .cl-ico { background: var(--color-error); }
        @media (max-width: 860px) { .cl-body { grid-template-columns: 1fr; } }
        html.print-pdf .cl-body, .reveal .cl-body { grid-template-columns: 200px 1fr 200px; }
      `}</style>
    </div>
  );
}
