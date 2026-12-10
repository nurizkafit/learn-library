import { motion, useReducedMotion } from 'motion/react';
import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';

/**
 * Komponen contoh (kartu + tombol) yang berubah mengikuti token di setiap langkah,
 * dengan panel token yang menyorot nilai yang berubah. Cocok untuk materi design token,
 * skala spacing/radius, tema, dan konsistensi komponen.
 *
 * <TokenMorph client:visible steps={[
 *   { caption: 'Tanpa sistem', tokens: { radius: '0px', padding: '8px', primary: '#3366ff', font: 'serif' } },
 *   { caption: 'Pakai token', tokens: { radius: '10px', padding: '20px', primary: '#8B7CFF', font: 'var(--font-heading)' } },
 * ]} />
 */
type Tokens = { radius: string; padding: string; primary: string; surface?: string; font?: string; gap?: string; shadow?: string; label?: string; icon?: string };
type Preview = { title: string; desc: string; action: string; dark?: boolean };
type MorphStep = { caption?: string; tokens: Tokens };

export default function TokenMorph({
  steps,
  title,
  height = 340,
  mode,
  preview = { title: 'Judul kartu', desc: 'Deskripsi singkat komponen.', action: 'Aksi utama' },
}: {
  preview?: Preview;
  steps: MorphStep[];
  title?: string;
  height?: number;
  mode?: StepMode;
}) {
  const stepper = useStepper(steps.length, mode);
  const reduce = useReducedMotion();
  const cur = steps[stepper.step].tokens;
  const prev = steps[Math.max(0, stepper.step - 1)].tokens;
  const t = reduce ? { duration: 0 } : { duration: 0.5, ease: [0.23, 1, 0.32, 1] as const };

  return (
    <Stage stepper={stepper} captions={steps.map((s) => s.caption)} title={title} height={height}>
      <div className="tmorph">
        <div className="tmorph-preview">
          <motion.div
            className="tmorph-card"
            initial={false}
            animate={{ borderRadius: cur.radius, padding: cur.padding, backgroundColor: cur.surface ?? 'var(--color-surface-overlay)', gap: cur.gap ?? '12px', boxShadow: cur.shadow ?? '0 0 0 0 rgb(0 0 0 / 0)' }}
            style={{ color: preview.dark ? '#1F1A17' : undefined }}
            transition={t}
          >
            <motion.strong initial={false} animate={{ fontFamily: cur.font ?? 'inherit' }} style={{ fontFamily: cur.font }}>{cur.icon && <span className="tmorph-icon" aria-hidden>{cur.icon}</span>}{preview.title}</motion.strong>
            <span className={preview.dark ? '' : 'muted'} style={preview.dark ? { color: '#6B625B' } : undefined}>{preview.desc}</span>
            <motion.button type="button" tabIndex={-1} initial={false} animate={{ backgroundColor: cur.primary, borderRadius: cur.radius }} transition={t} className="tmorph-btn">
              {cur.label ?? preview.action}
            </motion.button>
          </motion.div>
        </div>
        <dl className="tmorph-tokens">
          {Object.entries(cur).map(([k, v]) => {
            const changed = (prev as Record<string, string | undefined>)[k] !== v && stepper.step > 0;
            return (
              <div key={k} className={changed ? 'is-changed' : ''}>
                <dt>{k}</dt>
                <motion.dd key={`${k}-${v}`} initial={changed && !reduce ? { opacity: 0, x: 6 } : false} animate={{ opacity: 1, x: 0 }} transition={t}>{v}</motion.dd>
              </div>
            );
          })}
        </dl>
      </div>
      <style>{`
        .tmorph { display: grid; grid-template-columns: 1fr 240px; height: 100%; }
        .tmorph-preview { display: grid; place-items: center; padding: var(--space-lg); }
        .tmorph-card { display: flex; flex-direction: column; width: 280px; border: 1px solid var(--color-border); }
        .tmorph-icon { margin-right: 8px; }
        .tmorph-btn { align-self: flex-start; border: 0; padding: 8px 14px; color: #0A0B0F; font-family: var(--font-label-md); font-size: var(--text-label-md); cursor: default; }
        .tmorph-tokens { margin: 0; padding: var(--space-md); border-left: 1px solid var(--color-border); background: color-mix(in srgb, var(--color-bg) 40%, transparent); font-family: var(--font-code); font-size: 13px; overflow: auto; }
        .tmorph-tokens div { display: flex; justify-content: space-between; gap: var(--space-sm); padding: 6px 8px; border-radius: var(--radius-sm); transition: background-color 300ms; }
        .tmorph-tokens dt { color: var(--color-muted); }
        .tmorph-tokens dd { margin: 0; color: var(--color-text); text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 130px; }
        .tmorph-tokens .is-changed { background: rgb(139 124 255 / 0.14); }
        .tmorph-tokens .is-changed dd { color: var(--color-primary); }
        @media (max-width: 700px) { .tmorph { grid-template-columns: 1fr; } .tmorph-tokens { border-left: 0; border-top: 1px solid var(--color-border); } }
      `}</style>
    </Stage>
  );
}
