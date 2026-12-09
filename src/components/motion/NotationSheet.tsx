import { ArrowDefs, NodeShape, shapeStyles, type Shape } from './shapes';

/**
 * Cheat sheet notasi: simbol flowchart, swimlane, dan BPMN dasar.
 * Statis (bisa dirender tanpa JavaScript) supaya ramah cetak dan PDF.
 */
type Item = { shape?: Shape; label: string; name: string; desc: string; draw?: 'arrow' | 'dashed' | 'lane' | 'pool' };

const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: 'Flowchart',
    items: [
      { shape: 'terminal', label: 'Mulai', name: 'Terminal', desc: 'Titik mulai atau selesai.' },
      { shape: 'process', label: 'Halaman produk', name: 'Proses / screen', desc: 'Satu langkah atau satu layar.' },
      { shape: 'io', label: 'Isi alamat', name: 'Input / aksi user', desc: 'Data masuk: isi form, tekan tombol.' },
      { shape: 'decision', label: 'Stok ada?', name: 'Decision', desc: 'Pertanyaan ya/tidak. Minimal dua jalur keluar.' },
      { shape: 'connector', label: 'A', name: 'Connector', desc: 'Sambungan ke bagian lain dengan huruf yang sama.' },
      { label: '', name: 'Panah', desc: 'Arah alur. Putus-putus = jalur alternatif / gagal.', draw: 'arrow' },
    ],
  },
  {
    title: 'Swimlane',
    items: [
      { label: 'User', name: 'Lane', desc: 'Satu baris = satu aktor. Langkah ditaruh di lane pelakunya.', draw: 'lane' },
      { label: '', name: 'Perpindahan lane', desc: 'Panah yang menyeberang lane = serah terima antar aktor.', draw: 'dashed' },
    ],
  },
  {
    title: 'BPMN dasar',
    items: [
      { shape: 'event', label: 'Start event', name: 'Start event', desc: 'Lingkaran tipis: proses dimulai.' },
      { shape: 'event-end', label: 'End event', name: 'End event', desc: 'Lingkaran tebal: proses selesai.' },
      { shape: 'task', label: 'Kemas pesanan', name: 'Task', desc: 'Pekerjaan yang dilakukan seseorang atau sistem.' },
      { shape: 'gateway', label: 'Gateway', name: 'Gateway (exclusive)', desc: 'Percabangan: hanya satu jalur yang diambil.' },
      { label: 'Toko', name: 'Pool & lane', desc: 'Pool = organisasi/proses. Lane = peran di dalamnya.', draw: 'pool' },
    ],
  },
];

function Glyph({ item }: { item: Item }) {
  const vb = '-90 -50 180 100';
  return (
    <svg viewBox={vb} width="100%" height="96" aria-hidden>
      <ArrowDefs id="ns-arrow" />
      {item.shape && <NodeShape shape={item.shape} x={0} y={item.shape === 'event' || item.shape === 'event-end' || item.shape === 'gateway' ? -10 : 0} label={item.label} active />}
      {item.draw === 'arrow' && (
        <>
          <path d="M-70 -14 H60" stroke="var(--color-muted)" strokeWidth={1.5} markerEnd="url(#ns-arrow)" />
          <path d="M-70 16 H60" stroke="var(--color-error)" strokeWidth={1.5} strokeDasharray="5 4" markerEnd="url(#ns-arrow-error)" />
        </>
      )}
      {item.draw === 'lane' && (
        <>
          <rect x={-86} y={-40} width={172} height={36} rx={6} fill="rgb(139 124 255 / .05)" stroke="var(--color-outline)" strokeDasharray="4 4" />
          <rect x={-86} y={2} width={172} height={36} rx={6} fill="rgb(139 124 255 / .05)" stroke="var(--color-outline)" strokeDasharray="4 4" />
          <text x={-78} y={-18} className="lane-label">User</text>
          <text x={-78} y={24} className="lane-label">Sistem</text>
        </>
      )}
      {item.draw === 'dashed' && (
        <>
          <rect x={-86} y={-40} width={172} height={36} rx={6} fill="none" stroke="var(--color-outline)" strokeDasharray="4 4" />
          <rect x={-86} y={2} width={172} height={36} rx={6} fill="none" stroke="var(--color-outline)" strokeDasharray="4 4" />
          <rect x={-60} y={-32} width={44} height={20} rx={4} fill="var(--color-surface-overlay)" stroke="var(--color-primary)" />
          <rect x={20} y={10} width={44} height={20} rx={4} fill="var(--color-surface-overlay)" stroke="var(--color-primary)" />
          <path d="M-16 -22 H2 V20 H18" fill="none" stroke="var(--color-primary)" strokeWidth={1.5} markerEnd="url(#ns-arrow-primary)" />
        </>
      )}
      {item.draw === 'pool' && (
        <>
          <rect x={-86} y={-42} width={172} height={84} rx={4} fill="none" stroke="var(--color-muted)" />
          <line x1={-62} x2={-62} y1={-42} y2={42} stroke="var(--color-muted)" />
          <line x1={-62} x2={86} y1={0} y2={0} stroke="var(--color-outline)" />
          <text x={-74} y={4} className="lane-label" transform="rotate(-90 -74 0)" textAnchor="middle">Toko</text>
          <text x={-54} y={-24} className="lane-label">Kasir</text>
          <text x={-54} y={20} className="lane-label">Gudang</text>
        </>
      )}
    </svg>
  );
}

export default function NotationSheet() {
  return (
    <div className="nsheet">
      {GROUPS.map((g) => (
        <section key={g.title}>
          <h3>{g.title}</h3>
          <div className="nsheet-grid">
            {g.items.map((it) => (
              <figure key={it.name} className="nsheet-card">
                <Glyph item={it} />
                <figcaption><b>{it.name}</b><span>{it.desc}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
      <style>{`
        .nsheet { display: grid; gap: var(--space-lg); margin: var(--space-lg) 0; }
        .nsheet h3 { margin: 0 0 var(--space-sm); }
        .nsheet-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: var(--space-sm); }
        .nsheet-card { margin: 0; padding: var(--space-sm); border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-surface-raised); transition: border-color .2s, transform .2s; break-inside: avoid; }
        .nsheet-card:hover { border-color: var(--color-primary); transform: translateY(-2px); }
        .nsheet-card figcaption { display: grid; gap: 2px; padding: 4px 4px 2px; font-size: 13px; }
        .nsheet-card figcaption span { color: var(--color-muted); }
        .lane-label { font-family: var(--font-label-md); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; fill: var(--color-secondary); }
        ${shapeStyles}
        @media print { .nsheet-grid { grid-template-columns: repeat(3, 1fr); } }
      `}</style>
    </div>
  );
}
