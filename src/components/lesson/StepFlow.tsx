import { useState } from 'react';

/**
 * Contoh komponen interaktif (island). Menampilkan alur bertahap yang bisa diklik.
 * Pakai di MDX: <StepFlow client:visible steps={[{ title: '...', body: '...' }]} />
 */
type Step = { title: string; body: string };

export default function StepFlow({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="stepflow">
      <ol className="stepflow-track">
        {steps.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              aria-current={i === active ? 'step' : undefined}
              onClick={() => setActive(i)}
            >
              {i + 1}. {s.title}
            </button>
          </li>
        ))}
      </ol>
      <div className="stepflow-panel" aria-live="polite">
        <strong>{steps[active].title}</strong>
        <p>{steps[active].body}</p>
      </div>
      <style>{`
        .stepflow { border: 1px solid var(--color-border); border-radius: var(--radius); padding: var(--space-4); margin: var(--space-6) 0; }
        .stepflow-track { display: flex; flex-wrap: wrap; gap: var(--space-2); list-style: none; padding: 0; margin: 0 0 var(--space-4); }
        .stepflow-track button { font: inherit; padding: var(--space-2) var(--space-3); border-radius: var(--radius); border: 1px solid var(--color-border); background: var(--color-surface); color: var(--color-text); cursor: pointer; }
        .stepflow-track button[aria-current] { background: var(--color-accent); color: var(--color-accent-contrast); border-color: var(--color-accent); }
      `}</style>
    </div>
  );
}
