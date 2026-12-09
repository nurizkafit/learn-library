import { Tabs } from '@base-ui/react/tabs';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import clsx from 'clsx';
import './StepFlow.css';

/**
 * Alur bertahap yang bisa diklik atau dinavigasi dengan keyboard (panah kiri/kanan).
 * base-ui: aksesibilitas tab. motion: transisi isi panel.
 *
 * Pakai di MDX: <StepFlow client:visible steps={[{ title: '...', body: '...' }]} />
 */
type Step = { title: string; body: string };

export default function StepFlow({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <Tabs.Root className="stepflow" value={active} onValueChange={(v) => setActive(Number(v))}>
      <Tabs.List className="stepflow-track" aria-label="Langkah">
        {steps.map((s, i) => (
          <Tabs.Tab key={s.title} value={i} className={clsx('stepflow-tab', i < active && 'is-done')}>
            <span className="stepflow-num">{i + 1}</span> {s.title}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
        >
          <Tabs.Panel value={active} className="stepflow-panel" keepMounted>
            <strong>{steps[active].title}</strong>
            <p>{steps[active].body}</p>
          </Tabs.Panel>
        </motion.div>
      </AnimatePresence>
    </Tabs.Root>
  );
}
