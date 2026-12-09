import { AnimatePresence, motion } from 'motion/react';
import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';
import { ArrowDefs, NodeShape, shapeStyles, type Shape } from './shapes';
import { PAPER, SketchDefs, SketchEls, SketchNotes, sketchStyles, type Annotation, type SketchEl } from './sketchKit';

/**
 * Klik satu langkah di flowchart, lalu sketsa screen untuk langkah itu "tergambar" di kertas,
 * lengkap dengan anotasi intent. Menunjukkan bahwa satu kotak di flow = satu sketsa screen.
 */
type Screen = { node: string; shape?: Shape; caption: string; els: SketchEl[]; notes: Annotation[] };

const SCREENS: Screen[] = [
  {
    node: 'Keranjang', caption: 'Langkah “Keranjang” di flow menjadi satu sketsa: data yang tampil (barang, jumlah, subtotal) dan satu aksi utama.',
    els: [
      { t: 'rect', x: 0, y: 0, w: 200, h: 360, r: 18 },
      { t: 'text', x: 16, y: 34, label: '← Keranjang', size: 14, bold: true },
      { t: 'img', x: 16, y: 56, w: 40, h: 40 }, { t: 'text', x: 64, y: 70, label: 'Kecap 520ml' }, { t: 'line', x: 64, y: 86, w: 50 },
      { t: 'rect', x: 140, y: 72, w: 46, h: 20, r: 10 }, { t: 'text', x: 148, y: 86, label: '–  2  +', size: 10 },
      { t: 'img', x: 16, y: 110, w: 40, h: 40 }, { t: 'text', x: 64, y: 124, label: 'Mi instan' }, { t: 'line', x: 64, y: 140, w: 40 },
      { t: 'rect', x: 140, y: 126, w: 46, h: 20, r: 10 }, { t: 'text', x: 148, y: 140, label: '–  5  +', size: 10 },
      { t: 'line', x: 16, y: 250, w: 168 },
      { t: 'text', x: 16, y: 280, label: 'Subtotal', size: 12 }, { t: 'text', x: 130, y: 280, label: 'Rp 38.500', size: 12, bold: true },
      { t: 'btn', x: 16, y: 300, w: 168, h: 36, label: 'Lanjut ke alamat' },
    ],
    notes: [
      { x: 186, y: 82, text: 'Jumlah maksimal = stok yang ada.' },
      { x: 184, y: 318, ny: 300, text: 'Nonaktif kalau keranjang kosong.' },
    ],
  },
  {
    node: 'Stok ada?', shape: 'decision', caption: 'Decision “Stok ada?” punya jalur “tidak”. Jalur itu juga butuh sketsa: apa yang user lihat saat stok habis?',
    els: [
      { t: 'rect', x: 0, y: 0, w: 200, h: 360, r: 18 },
      { t: 'text', x: 16, y: 34, label: '← Keranjang', size: 14, bold: true },
      { t: 'banner', x: 12, y: 48, w: 176, h: 26, label: '1 barang habis. Ganti atau hapus?' },
      { t: 'img', x: 16, y: 86, w: 40, h: 40 }, { t: 'text', x: 64, y: 100, label: 'Kecap 520ml' }, { t: 'text', x: 64, y: 116, label: 'Stok habis', size: 10 },
      { t: 'btn', x: 64, y: 130, w: 56, h: 20, label: 'Ganti' }, { t: 'btn', x: 126, y: 130, w: 56, h: 20, label: 'Hapus' },
      { t: 'img', x: 16, y: 164, w: 40, h: 40 }, { t: 'text', x: 64, y: 178, label: 'Mi instan' }, { t: 'line', x: 64, y: 194, w: 40 },
      { t: 'btn', x: 16, y: 300, w: 168, h: 36, label: 'Lanjut ke alamat', off: true },
    ],
    notes: [
      { x: 188, y: 60, text: 'Edge case dari flow: stok habis saat checkout.' },
      { x: 120, y: 140, ny: 150, text: 'Beri jalan keluar, jangan buntu.' },
      { x: 184, y: 318, ny: 290, text: 'Tetap nonaktif sampai user memilih.' },
    ],
  },
  {
    node: 'Isi alamat', caption: 'Langkah “Isi alamat”. Anotasi menghubungkan sketsa ke edge case “alamat di luar jangkauan”.',
    els: [
      { t: 'rect', x: 0, y: 0, w: 200, h: 360, r: 18 },
      { t: 'text', x: 16, y: 34, label: '← Alamat kirim', size: 14, bold: true },
      { t: 'img', x: 16, y: 50, w: 168, h: 100 }, { t: 'circle', x: 100, y: 100, r: 6 },
      { t: 'text', x: 16, y: 172, label: 'Alamat', size: 10 }, { t: 'rect', x: 16, y: 178, w: 168, h: 28 },
      { t: 'text', x: 16, y: 226, label: 'Catatan untuk kurir', size: 10 }, { t: 'rect', x: 16, y: 232, w: 168, h: 28 },
      { t: 'btn', x: 16, y: 300, w: 168, h: 36, label: 'Pilih pembayaran' },
    ],
    notes: [
      { x: 106, y: 100, text: 'Pin di peta mengisi alamat otomatis.' },
      { x: 184, y: 192, ny: 200, text: 'Cek jangkauan di sini, sebelum bayar. Di luar jangkauan → pesan + opsi ambil di toko.' },
    ],
  },
  {
    node: 'Bayar', caption: 'Langkah “Bayar”. Anotasi mencatat apa yang terjadi kalau pembayaran gagal.',
    els: [
      { t: 'rect', x: 0, y: 0, w: 200, h: 360, r: 18 },
      { t: 'text', x: 16, y: 34, label: '← Pembayaran', size: 14, bold: true },
      { t: 'circle', x: 26, y: 70, r: 6 }, { t: 'text', x: 40, y: 74, label: 'E-wallet' },
      { t: 'circle', x: 26, y: 102, r: 6 }, { t: 'text', x: 40, y: 106, label: 'Transfer bank (VA)' },
      { t: 'circle', x: 26, y: 134, r: 6 }, { t: 'text', x: 40, y: 138, label: 'Bayar di tempat' },
      { t: 'line', x: 16, y: 250, w: 168 },
      { t: 'text', x: 16, y: 280, label: 'Total', size: 12 }, { t: 'text', x: 130, y: 280, label: 'Rp 48.500', size: 12, bold: true },
      { t: 'btn', x: 16, y: 300, w: 168, h: 36, label: 'Bayar' },
    ],
    notes: [
      { x: 34, y: 70, ny: 80, text: 'Ingat metode terakhir yang dipakai.' },
      { x: 184, y: 318, ny: 280, text: 'Gagal bayar → kembali ke layar ini, keranjang tidak hilang.' },
    ],
  },
  {
    node: 'Status pesanan', shape: 'terminal', caption: 'Langkah terakhir. Sketsa cukup menjawab: apa yang user perlu tahu setelah selesai?',
    els: [
      { t: 'rect', x: 0, y: 0, w: 200, h: 360, r: 18 },
      { t: 'circle', x: 100, y: 80, r: 26 },
      { t: 'text', x: 100, y: 136, label: 'Pesanan diterima', size: 14, bold: true },
      { t: 'circle', x: 30, y: 176, r: 5 }, { t: 'text', x: 44, y: 180, label: 'Dikemas' },
      { t: 'circle', x: 30, y: 206, r: 5 }, { t: 'text', x: 44, y: 210, label: 'Dikirim' },
      { t: 'circle', x: 30, y: 236, r: 5 }, { t: 'text', x: 44, y: 240, label: 'Sampai' },
      { t: 'btn', x: 16, y: 300, w: 168, h: 36, label: 'Lacak pesanan' },
    ],
    notes: [
      { x: 52, y: 208, text: 'Status ikut berubah tanpa refresh.' },
      { x: 184, y: 318, ny: 290, text: 'Satu aksi utama saja.' },
    ],
  },
];

export default function FlowToSketch({ title, height = 440, mode }: { title?: string; height?: number; mode?: StepMode }) {
  const stepper = useStepper(SCREENS.length, mode);
  const s = SCREENS[stepper.step];
  const ys = [36, 120, 206, 280, 354];
  const id = 'fts-sketch';
  const ox = 270, oy = 24, noteX = 490;

  return (
    <Stage stepper={stepper} captions={SCREENS.map((x) => x.caption)} title={title} height={height}>
      <svg viewBox="0 0 700 400" width="100%" height="100%" className="fts" role="img" aria-label={`Sketsa screen ${s.node}`}>
        <ArrowDefs id="fts-arrow" />
        <SketchDefs id={id} />
        {/* flow kecil */}
        {ys.slice(1).map((y, i) => (
          <g key={i}>
            <line x1={100} x2={100} y1={ys[i] + (SCREENS[i].shape === 'decision' ? 38 : 24)} y2={y - (SCREENS[i + 1].shape === 'decision' ? 38 : 24) - 2}
              stroke="var(--color-muted)" strokeWidth={1.3} markerEnd="url(#fts-arrow)" />
            {i === 1 && <text x={108} y={ys[1] + 56} className="edge-label">ya</text>}
          </g>
        ))}
        <path d={`M166 ${ys[1]} H196`} stroke="var(--color-error)" strokeDasharray="4 3" strokeWidth={1.3} markerEnd="url(#fts-arrow-error)" />
        <text x={168} y={ys[1] - 14} className="edge-label" style={{ fill: 'var(--color-error)' }}>tidak</text>
        {SCREENS.map((x, i) => (
          <g key={x.node} onClick={() => stepper.go(i)} style={{ cursor: 'pointer' }}>
            <NodeShape shape={x.shape} x={100} y={ys[i]} label={x.node} active={i === stepper.step} />
          </g>
        ))}
        {/* penghubung flow → kertas */}
        <motion.path initial={false} animate={{ d: `M178 ${ys[stepper.step]} C220 ${ys[stepper.step]} 220 200 ${ox - 18} 200` }}
          stroke="var(--color-primary)" strokeWidth={1.5} fill="none" strokeDasharray="3 4" transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }} />
        {/* kertas */}
        <rect x={ox - 20} y={6} width={432} height={388} rx={6} fill={PAPER} style={{ filter: 'drop-shadow(0 10px 24px rgb(0 0 0 / .45))' }} />
        <AnimatePresence mode="wait">
          <motion.g key={stepper.step} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
            <g filter={`url(#${id})`}><SketchEls els={s.els} k={`s${stepper.step}`} ox={ox} oy={oy} /></g>
            <SketchNotes notes={s.notes.map((n) => ({ ...n, y: n.y + oy, ny: (n.ny ?? n.y) + oy }))} k={`s${stepper.step}`} id={id} ox={ox} noteX={noteX} />
          </motion.g>
        </AnimatePresence>
      </svg>
      <style>{`.fts { display: block; padding: var(--space-sm) var(--space-md); } ${shapeStyles} ${sketchStyles}`}</style>
    </Stage>
  );
}
