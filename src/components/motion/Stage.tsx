import type { ReactNode } from 'react';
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
  const caption = captions[step];

  const frame = (
    <div className="mstage" tabIndex={mode === 'slides' ? -1 : 0} onKeyDown={onKeyDown} aria-roledescription="animasi bertahap">
      {title && <p className="mstage-title">{title}</p>}
      <div className="mstage-canvas" style={{ height }}>{children}</div>
      <div className="mstage-footer">
        <div className="mstage-caption" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={step}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            >
              <span className="mstage-count">{String(step + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}</span>
              {caption}
            </motion.p>
          </AnimatePresence>
        </div>
        {mode !== 'slides' && (
          <div className="mstage-controls">
            <div className="mstage-dots" role="tablist">
              {Array.from({ length: total }, (_, i) => (
                <button key={i} type="button" role="tab" aria-selected={i === step} aria-label={`Langkah ${i + 1}`} onClick={() => go(i)} />
              ))}
            </div>
            <button
              type="button"
              className="mstage-btn"
              aria-label="Layar penuh"
              title="Layar penuh"
              onClick={(e) => {
                const el = (e.currentTarget as HTMLElement).closest('.mstage') as HTMLElement | null;
                if (document.fullscreenElement) document.exitFullscreen();
                else el?.requestFullscreen?.();
              }}
            >⤢</button>
            <button type="button" className="mstage-btn" onClick={prev} disabled={step === 0} aria-label="Sebelumnya">←</button>
            <button type="button" className="mstage-btn is-primary" onClick={next} disabled={step === total - 1} aria-label="Selanjutnya">→</button>
          </div>
        )}
      </div>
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
