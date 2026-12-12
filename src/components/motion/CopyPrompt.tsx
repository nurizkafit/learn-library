import { useState } from 'react';
import './motion.css';

/** Kotak prompt dengan tombol salin. Dipakai di workshop (prompt moodboard sheet → DESIGN.md). */
export default function CopyPrompt({ title, text }: { title: string; text: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1800); } catch { /* clipboard ditolak */ }
  };
  return (
    <div className="mstage cprompt">
      <div className="mstage-head"><p className="mstage-title">{title}</p><button type="button" className="cp-btn" onClick={copy}>{done ? 'Tersalin ✓' : 'Salin prompt'}</button></div>
      <pre className="cp-pre"><code>{text}</code></pre>
      <style>{`
        .cprompt { display: flex; flex-direction: column; min-height: 0; }
        .cp-btn { margin-left: auto; padding: 6px 14px; border-radius: 8px; border: 0; background: var(--color-primary); color: var(--color-on-primary); font-family: var(--font-label-md); font-size: 12px; cursor: pointer; }
        .cp-pre { margin: 0; padding: var(--space-lg); overflow: auto; max-height: 560px; font-family: var(--font-label-md); font-size: 12.5px; line-height: 1.6; white-space: pre-wrap; color: var(--color-text); background: color-mix(in srgb, var(--color-bg) 55%, transparent); }
      `}</style>
    </div>
  );
}
