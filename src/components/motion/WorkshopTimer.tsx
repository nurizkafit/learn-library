import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './motion.css';

/**
 * Timer workshop per fase. Pemateri menekan Mulai; fase berikutnya berjalan otomatis
 * saat waktu habis. Bisa juga dipakai di mode presentasi.
 */
type Phase = { label: string; minutes: number; detail?: string };

export default function WorkshopTimer({ phases, title = 'Timer workshop' }: { phases: Phase[]; title?: string }) {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(phases[0].minutes * 60);
  const [running, setRunning] = useState(false);
  const total = phases[idx].minutes * 60;

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (!running || left > 0) return;
    if (idx + 1 < phases.length) { setIdx(idx + 1); setLeft(phases[idx + 1].minutes * 60); }
    else setRunning(false);
  }, [left, running, idx, phases]);

  const go = (i: number) => { setIdx(i); setLeft(phases[i].minutes * 60); };
  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');
  const R = 86, C = 2 * Math.PI * R;
  const sum = phases.reduce((a, p) => a + p.minutes, 0);

  return (
    <div className="mstage wtimer">
      <div className="mstage-head"><p className="mstage-title">{title} · {sum} menit</p></div>
      <div className="wt-body">
        <div className="wt-ring">
          <svg viewBox="0 0 200 200" width="200" height="200">
            <circle cx="100" cy="100" r={R} fill="none" stroke="var(--color-outline)" strokeWidth="8" />
            <motion.circle cx="100" cy="100" r={R} fill="none" stroke={left < 30 && running ? 'var(--color-warning)' : 'var(--color-primary)'} strokeWidth="8" strokeLinecap="round"
              strokeDasharray={C} initial={false} animate={{ strokeDashoffset: C * (1 - left / total) }}
              transition={reduce ? { duration: 0 } : { duration: 0.9, ease: 'linear' }} transform="rotate(-90 100 100)"
              style={{ filter: 'drop-shadow(0 0 8px rgb(139 124 255 / .5))' }} />
          </svg>
          <div className="wt-time"><b>{mm}:{ss}</b><span>{phases[idx].label}</span></div>
        </div>
        <ol className="wt-list">
          {phases.map((p, i) => (
            <li key={i} className={i === idx ? 'is-on' : i < idx ? 'is-done' : ''}>
              {i === idx && <motion.span layoutId={`wt-${title}`} className="wt-hl" transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 34 }} />}
              <button type="button" onClick={() => go(i)}>
                <span className="wt-min">{p.minutes}'</span>
                <span><b>{p.label}</b>{p.detail && <small>{p.detail}</small>}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="mstage-footer">
        <div className="mstage-caption"><p>Fase {idx + 1} dari {phases.length}. Fase berikutnya mulai otomatis saat waktu habis.</p></div>
        <div className="mstage-controls">
          <button type="button" className="cs-btn" onClick={() => { setRunning(false); go(0); }}>Reset</button>
          <button type="button" className="cs-btn" onClick={() => idx + 1 < phases.length && go(idx + 1)}>Fase berikutnya</button>
          <button type="button" className="cs-btn is-primary" onClick={() => setRunning((r) => !r)}>{running ? 'Jeda' : 'Mulai'}</button>
        </div>
      </div>
      <style>{`
        .wt-body { display: grid; grid-template-columns: 220px 1fr; gap: var(--space-lg); align-items: center; padding: var(--space-lg); }
        .wt-ring { position: relative; width: 200px; height: 200px; }
        .wt-time { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }
        .wt-time b { font-family: var(--font-label-md); font-size: 40px; font-weight: 500; font-variant-numeric: tabular-nums; }
        .wt-time span { font-size: 12px; color: var(--color-muted); max-width: 130px; }
        .wt-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
        .wt-list li { position: relative; border-radius: var(--radius-md); }
        .wt-list button { all: unset; position: relative; display: grid; grid-template-columns: 44px 1fr; gap: 10px; width: 100%; box-sizing: border-box; padding: 8px 12px; cursor: pointer; }
        .wt-hl { position: absolute; inset: 0; border-radius: var(--radius-md); background: rgb(139 124 255 / .14); border: 1px solid rgb(139 124 255 / .4); }
        .wt-min { font-family: var(--font-label-md); color: var(--color-primary); }
        .wt-list b { display: block; font-weight: 600; font-size: 14px; }
        .wt-list small { display: block; color: var(--color-muted); font-size: 12.5px; }
        .wt-list .is-done { opacity: .5; }
        .cs-btn { font-family: var(--font-label-md); font-size: 12px; padding: 8px 12px; border-radius: var(--radius-md); border: 1px solid var(--color-border); background: var(--color-surface-overlay); color: var(--color-text); cursor: pointer; }
        .cs-btn.is-primary { background: var(--color-primary); border-color: var(--color-primary); color: var(--color-on-primary); }
        @media (max-width: 640px) { .wt-body { grid-template-columns: 1fr; justify-items: center; } }
      `}</style>
    </div>
  );
}
