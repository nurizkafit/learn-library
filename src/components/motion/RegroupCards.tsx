import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';

/**
 * Kartu yang sama berpindah kelompok di setiap langkah (layout animation).
 * Cocok untuk skema organisasi (alfabetis → topik → tugas), card sorting, atau
 * membandingkan dua struktur navigasi.
 *
 * <RegroupCards client:visible
 *   steps={[
 *     { caption: 'Alfabetis', groups: { 'A–M': ['Bayar', 'Kartu'], 'N–Z': ['Promo', 'Transfer'] } },
 *     { caption: 'Berdasarkan tugas', groups: { 'Kirim uang': ['Transfer', 'Bayar'], 'Lainnya': ['Kartu', 'Promo'] } },
 *   ]} />
 */
type RegroupStep = { caption?: string; groups: Record<string, string[]> };

export default function RegroupCards({
  steps,
  title,
  height = 340,
  mode,
}: {
  steps: RegroupStep[];
  title?: string;
  height?: number;
  mode?: StepMode;
}) {
  const stepper = useStepper(steps.length, mode);
  const reduce = useReducedMotion();
  const groups = steps[stepper.step].groups;
  const spring = reduce ? { duration: 0 } : { type: 'spring' as const, stiffness: 380, damping: 32 };

  return (
    <Stage stepper={stepper} captions={steps.map((s) => s.caption)} title={title} height={height}>
      <LayoutGroup>
        <div className="regroup" style={{ gridTemplateColumns: `repeat(${Object.keys(groups).length}, minmax(0, 1fr))` }}>
          {Object.entries(groups).map(([name, items]) => (
            <motion.div key={name} layout transition={spring} className="regroup-col">
              <motion.p layout="position" className="regroup-name">{name}</motion.p>
              {items.map((item) => (
                <motion.div key={item} layoutId={`regroup-${item}`} transition={spring} className="regroup-card">
                  {item}
                </motion.div>
              ))}
            </motion.div>
          ))}
        </div>
      </LayoutGroup>
      <style>{`
        .regroup { display: grid; gap: var(--space-md); padding: var(--space-lg); height: 100%; align-items: start; }
        .regroup-col { display: flex; flex-direction: column; gap: var(--space-sm); padding: var(--space-md); border: 1px dashed var(--color-outline); border-radius: var(--radius-md); background: color-mix(in srgb, var(--color-bg) 40%, transparent); min-height: 120px; }
        .regroup-name { margin: 0 0 var(--space-xs); font-family: var(--font-label-md); font-size: var(--text-label-md); letter-spacing: var(--tracking-label-md); text-transform: uppercase; color: var(--color-secondary); }
        .regroup-card { padding: var(--space-sm) var(--space-md); background: var(--color-surface-overlay); border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-size: var(--text-body-sm); }
      `}</style>
    </Stage>
  );
}
