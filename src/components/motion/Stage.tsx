import { useEffect, useRef, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { useStepper } from './useStepper';
import './motion.css';

/**
 * Bingkai bersama untuk primitive motion: area animasi, keterangan per langkah,
 * kontrol prev/next, dan perilaku scroll/slide dari useStepper.
 */
export default function Stage({
  stepper,
  captions,
  title,
  height = 360,
  children,
}: {
  stepper: ReturnType<typeof useStepper>;
  captions: (string | undefined)[];
  title?: string;
  height?: number;
  children: ReactNode;
}) {
  const { step, total, next, prev, go, mode, rootRef, fragmentsRef, onKeyDown } = stepper;

  const steps = captions.map((c, i) => splitCaption(c, i));
  const cur = steps[step];
  const nextStep = steps[step + 1];
  const pad = (n: number) => String(n).padStart(2, '0');

  // Reader langkah demi langkah: kirim keadaan ke luar, dan terima perintah pindah langkah.
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    (el as unknown as { mstageSteps: typeof steps }).mstageSteps = steps;
    el.dataset.step = String(step);
    el.dataset.total = String(total);
    el.dispatchEvent(new CustomEvent('mstage:state', { bubbles: true, detail: { step, total, steps } }));
    // mode ikut: saat mode berganti (hybrid → click), elemen .mstage dibuat ulang.
  }, [step, total, mode]);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    (el as unknown as { mstageSteps: typeof steps }).mstageSteps = steps;
    const onGo = (e: Event) => go((e as CustomEvent<{ to: number }>).detail.to);
    el.addEventListener('mstage:go', onGo);
    return () => el.removeEventListener('mstage:go', onGo);
  }, [go, steps]);

  const frame = (
    <div ref={boxRef} className="mstage" tabIndex={mode === 'slides' ? -1 : 0} onKeyDown={onKeyDown} aria-roledescription="animasi bertahap">
      <div className="mstage-head">
        <p className="mstage-title">{title ?? 'Diagram'}</p>
        <span className="mstage-meta">{total} langkah</span>
        {mode !== 'slides' && (
          <button
            type="button"
            className="mstage-icon"
            aria-label="Layar penuh"
            title="Layar penuh"
            onClick={(e) => {
              const el = (e.currentTarget as HTMLElement).closest('.mstage') as HTMLElement | null;
              if (document.fullscreenElement) document.exitFullscreen();
              else el?.requestFullscreen?.();
            }}
          >⤢</button>
        )}
      </div>
      <div className="mstage-main">
        <div className="mstage-canvas" style={{ height }}>{children}</div>
        <aside className="mstage-panel" aria-live="polite">
          <p className="mstage-stepno">Langkah {pad(step + 1)} / {pad(total)}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              className="mstage-stepbody"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <h4 className="mstage-steptitle">{cur?.title}</h4>
              {cur?.body && <p className="mstage-steptext">{cur.body}</p>}
            </motion.div>
          </AnimatePresence>
          {mode !== 'slides' && (
            <div className="mstage-nav">
              <button type="button" className="mstage-btn" onClick={prev} disabled={step === 0}>← Kembali</button>
              <button type="button" className="mstage-btn is-primary" onClick={next} disabled={step === total - 1}>
                {nextStep ? <>Lanjut: <span>{nextStep.title}</span></> : 'Selesai'} →
              </button>
            </div>
          )}
        </aside>
      </div>
      <ol className="mstage-stepper" aria-label="Langkah">
        {steps.map((s, i) => (
          <li key={i} className={i < step ? 'is-done' : i === step ? 'is-active' : ''}>
            <button type="button" onClick={() => go(i)} tabIndex={mode === 'slides' ? -1 : 0} aria-current={i === step ? 'step' : undefined}>
              <span className="mstage-num">{i + 1}</span>
              <span className="mstage-label">{s.title}</span>
            </button>
          </li>
        ))}
      </ol>
      {mode === 'slides' && (
        <div ref={fragmentsRef} hidden>
          {Array.from({ length: total - 1 }, (_, i) => <span key={i} className="fragment" />)}
        </div>
      )}
    </div>
  );

  if (mode === 'hybrid') {
    return (
      <div ref={rootRef} className="mstage-scroll" style={{ height: `calc(${total * 55}vh + ${height}px)` }}>
        <div className="mstage-sticky" style={{ top: `max(72px, calc(50vh + 28px - ${(height + 140) / 2}px))` }}>{frame}</div>
      </div>
    );
  }
  return <div ref={rootRef}>{frame}</div>;
}

/** Pecah keterangan "Judul: isi" atau "Judul. isi" menjadi judul langkah dan teks. */
function splitCaption(c: string | undefined, i: number) {
  const text = (c ?? '').trim();
  const m = text.match(/^([^:.]{3,52})[:.](?:\s+|$)([\s\S]*)$/);
  const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  if (m) return { title: m[1].trim(), body: cap(m[2].trim()) };
  return { title: `Langkah ${i + 1}`, body: text };
}
