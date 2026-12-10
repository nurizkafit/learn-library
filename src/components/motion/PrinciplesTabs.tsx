import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';

/**
 * Lima prinsip, satu tab per prinsip. Setiap tab: contoh "sebelum" vs "sesudah" di kartu menu kantin.
 */
const STEPS = [
  { key: 'hier', name: 'Hierarchy', caption: 'Hierarchy: Sebelum, semua teks sama besar. Sesudah, nama menu paling besar sehingga dibaca pertama.' },
  { key: 'contrast', name: 'Contrast', caption: 'Contrast: Sebelum, tiga tombol sama mencolok. Sesudah, hanya Pesan yang berwarna.' },
  { key: 'align', name: 'Alignment', caption: 'Alignment: Sebelum, teks tengah, kiri, dan kanan bercampur. Sesudah, semua mengikuti satu garis kiri.' },
  { key: 'prox', name: 'Proximity', caption: 'Proximity: Sebelum, jarak semua baris sama. Sesudah, info satu menu rapat dan antar menu renggang.' },
  { key: 'consist', name: 'Consistency', caption: 'Consistency: Sebelum, label tombol, radius, dan format harga berbeda. Sesudah, semuanya seragam.' },
];

function Card({ k, good }: { k: string; good: boolean }) {
  if (k === 'hier') return good
    ? <div className="pt-card"><p className="pt-h1">Nasi ayam geprek</p><p className="pt-s">Stand Bu Sri</p><p className="pt-s">Rp 15.000</p></div>
    : <div className="pt-card"><p>Nasi ayam geprek</p><p>Stand Bu Sri</p><p>Rp 15.000</p></div>;
  if (k === 'contrast') return good
    ? <div className="pt-card pt-row"><span className="pt-gb">Simpan</span><span className="pt-gb">Bagikan</span><span className="pt-ob">Pesan</span></div>
    : <div className="pt-card pt-row"><span className="pt-ob" style={{ background: '#2B59C3' }}>Simpan</span><span className="pt-ob" style={{ background: '#198754' }}>Bagikan</span><span className="pt-ob">Pesan</span></div>;
  if (k === 'align') return good
    ? <div className="pt-card pt-guide"><p className="pt-b">Es teh manis</p><p className="pt-s">Stand Minuman</p><p className="pt-s">Rp 5.000</p><span className="pt-ob sm">Pesan</span></div>
    : <div className="pt-card"><p className="pt-b" style={{ alignSelf: 'center' }}>Es teh manis</p><p className="pt-s" style={{ paddingLeft: 26 }}>Stand Minuman</p><p className="pt-s" style={{ alignSelf: 'flex-end' }}>Rp 5.000</p><span className="pt-ob sm" style={{ alignSelf: 'center' }}>Pesan</span></div>;
  if (k === 'prox') return good
    ? <div className="pt-card" style={{ gap: 22 }}><div><p className="pt-b">Nasi ayam geprek</p><p className="pt-s">Rp 15.000</p></div><div><p className="pt-b">Es teh manis</p><p className="pt-s">Rp 5.000</p></div></div>
    : <div className="pt-card" style={{ gap: 12 }}><p className="pt-b">Nasi ayam geprek</p><p className="pt-s">Rp 15.000</p><p className="pt-b">Es teh manis</p><p className="pt-s">Rp 5.000</p></div>;
  return good
    ? <div className="pt-cons">{['Nasi ayam geprek|Rp 15.000', 'Mie goreng|Rp 12.000', 'Es teh manis|Rp 5.000'].map((x) => <div key={x} className="pt-card"><p className="pt-b">{x.split('|')[0]}</p><p className="pt-s">{x.split('|')[1]}</p><span className="pt-ob sm">Pesan</span></div>)}</div>
    : <div className="pt-cons">{[['Nasi ayam geprek', 'Rp 15.000', 'Pesan', 4], ['Mie goreng', '12rb', 'BELI', 999], ['Es teh manis', 'Rp5000', '+ Pesan', 0]].map(([n, p, b, r]) => <div key={n as string} className="pt-card"><p className="pt-b">{n}</p><p className="pt-s">{p}</p><span className="pt-ob sm" style={{ borderRadius: r as number }}>{b}</span></div>)}</div>;
}

export default function PrinciplesTabs({ title, height = 400, mode }: { title?: string; height?: number; mode?: StepMode }) {
  const stepper = useStepper(STEPS.length, mode);
  const cur = STEPS[stepper.step];
  return (
    <Stage stepper={stepper} captions={STEPS.map((x) => x.caption)} title={title} height={height}>
      <div className="pt-wrap" key={cur.key}>
        <div className="pt-col"><p className="pt-tag bad">Sebelum</p><Card k={cur.key} good={false} /></div>
        <div className="pt-col"><p className="pt-tag good">Sesudah · {cur.name}</p><Card k={cur.key} good /></div>
      </div>
      <style>{`
        .pt-wrap { position: absolute; inset: 0; display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); padding: var(--space-lg); align-content: center; animation: pt-in .4s cubic-bezier(.23,1,.32,1) both; }
        @keyframes pt-in { from { opacity: 0; translate: 0 8px; } }
        .pt-col { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
        .pt-tag { margin: 0; font-family: var(--font-label-md); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; }
        .pt-tag.bad { color: var(--color-error, #F26D6D); } .pt-tag.good { color: var(--color-success, #3DDC97); }
        .pt-card { padding: 20px 22px; border-radius: 10px; background: #FFFDF8; color: #222; display: flex; flex-direction: column; gap: 4px; font-size: 15px; position: relative; font-family: var(--font-body-md); }
        .pt-card p { margin: 0; }
        .pt-row { flex-direction: row; gap: 8px; justify-content: center; align-items: center; min-height: 96px; }
        .pt-h1 { font-size: 22px; font-weight: 700; }
        .pt-b { font-weight: 700; }
        .pt-s { color: #6b6257; font-size: 14px; }
        .pt-gb { padding: 7px 14px; border-radius: 7px; background: #ECE7DF; color: #555; font-size: 14px; }
        .pt-ob { padding: 7px 14px; border-radius: 7px; background: #E8590C; color: #fff; font-weight: 600; font-size: 14px; }
        .pt-ob.sm { align-self: flex-start; margin-top: 6px; padding: 4px 12px; font-size: 13px; }
        .pt-guide::before { content: ""; position: absolute; left: 12px; top: 4px; bottom: 4px; border-left: 1.5px dashed #2A9D8F; }
        .pt-cons { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        .pt-cons .pt-card { padding: 14px; font-size: 13px; }
        @media (max-width: 640px) { .pt-wrap { grid-template-columns: 1fr; } }
      `}</style>
    </Stage>
  );
}
