import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';

/**
 * Moodboard → style tile → comp untuk app kantin. Satu tab per tahap.
 * Bahan yang sama (oranye, font tebal, tombol Pesan) terlihat bergerak dari referensi ke layar.
 */
const STEPS = [
  { key: 'mood', name: 'Moodboard', caption: 'Moodboard: Kumpulan gambar dari luar. Di sini kita menangkap rasa, belum memilih font atau kode warna.' },
  { key: 'tile', name: 'Style tile', caption: 'Style tile: Kita memilih bahan sendiri dari moodboard: keyword, font, warna, dan bentuk tombol. Belum ada layar.' },
  { key: 'comp', name: 'Comp', caption: 'Comp: Bahan dari style tile disusun menjadi satu layar lengkap. Ini paling konkret, tetapi paling lama dibuat.' },
];

const MOOD = [
  { bg: 'linear-gradient(135deg,#E8590C,#FFB347)', t: 'Kemasan makanan', take: 'warna oranye' },
  { bg: 'repeating-linear-gradient(0deg,#1F2937 0 18px,#F5F1EA 18px 20px)', t: 'Papan menu', take: 'teks tebal' },
  { bg: 'radial-gradient(circle at 30% 30%,#FFD166,#B5651D)', t: 'Interior kafe', take: 'kuning hangat' },
  { bg: 'linear-gradient(45deg,#2A9D8F 50%,#F5F1EA 50%)', t: 'Poster', take: 'sudut membulat' },
  { bg: 'linear-gradient(180deg,#264653,#E76F51)', t: 'Foto jalanan', take: 'suasana ramai' },
  { bg: 'repeating-radial-gradient(circle,#E8590C 0 4px,#FFF3E6 4px 12px)', t: 'Pola taplak', take: 'krem lembut' },
];

function Mood() {
  return (
    <div className="stt-mood">
      {MOOD.map((m) => (
        <figure key={m.t} className="stt-mt">
          <div className="stt-mimg" style={{ background: m.bg }} />
          <figcaption><b>{m.t}</b><span>ambil: {m.take}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}

function Tile() {
  return (
    <div className="stt-tile">
      <section className="stt-sec kw"><p className="stt-lb">1 · Keyword</p><div className="stt-kw"><em>cepat</em><em>ramah</em><em>murah</em></div></section>
      <section className="stt-sec"><p className="stt-lb">2 · Font</p><p className="stt-aa">Aa</p><p className="stt-h">Judul tebal</p><p className="stt-b">Teks isi biasa</p></section>
      <section className="stt-sec"><p className="stt-lb">3 · Warna</p><div className="stt-sw">{[['#E8590C', 'aksi'], ['#FFD166', 'sorot'], ['#1F2937', 'teks'], ['#F5F1EA', 'latar']].map(([c, n]) => <span key={c}><i style={{ background: c }} />{n}</span>)}</div></section>
      <section className="stt-sec"><p className="stt-lb">4 · Elemen UI</p><div className="stt-ui"><span className="stt-btn">Pesan</span><span className="stt-badge">Siap diambil</span><span className="stt-btn ghost">Simpan</span></div></section>
    </div>
  );
}

function Comp() {
  return (
    <div className="stt-phone">
      <p className="stt-ph-t">Kantin Teknik</p>
      <p className="stt-ph-s">Antre 6 menit</p>
      {[['Nasi ayam geprek', 'Rp 15.000', true], ['Mie goreng telur', 'Rp 12.000', false], ['Es teh manis', 'Rp 5.000', false]].map(([n, p, ready]) => (
        <div key={n as string} className="stt-ph-row">
          <div><p className="stt-ph-n">{n}</p><p className="stt-ph-p">{p}</p>{ready && <span className="stt-badge sm">Siap diambil</span>}</div>
          <span className="stt-btn sm">Pesan</span>
        </div>
      ))}
    </div>
  );
}

export default function StyleTileTabs({ title, height = 420, mode }: { title?: string; height?: number; mode?: StepMode }) {
  const stepper = useStepper(STEPS.length, mode);
  const cur = STEPS[stepper.step];
  return (
    <Stage stepper={stepper} captions={STEPS.map((x) => x.caption)} title={title} height={height}>
      <div className="stt-wrap">
        <div className="stt-view" key={cur.key}>
          {cur.key === 'mood' && <Mood />}
          {cur.key === 'tile' && <Tile />}
          {cur.key === 'comp' && <Comp />}
        </div>
        <div className="stt-axis" aria-hidden="true">
          <span>abstrak · cepat dibuat</span>
          <div className="stt-track">
            {STEPS.map((s, i) => <b key={s.key} className={i === stepper.step ? 'on' : i < stepper.step ? 'past' : ''} style={{ left: `${i * 50}%` }}><i />{s.name}</b>)}
          </div>
          <span>konkret · lama dibuat</span>
        </div>
      </div>
      <style>{`
        .stt-wrap { position: absolute; inset: 0; display: flex; flex-direction: column; padding: var(--space-md) var(--space-lg) var(--space-md); gap: var(--space-md); }
        .stt-view { flex: 1; min-height: 0; display: grid; place-items: center; animation: stt-in .4s cubic-bezier(.23,1,.32,1) both; }
        @keyframes stt-in { from { opacity: 0; translate: 0 8px; } }
        .stt-mood { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: min(100%, 520px); }
        .stt-mt { margin: 0; border-radius: 8px; overflow: hidden; background: #FFFDF8; }
        .stt-mimg { height: 62px; }
        .stt-mt figcaption { padding: 6px 9px 8px; display: flex; flex-direction: column; gap: 1px; color: #222; font-size: 12.5px; }
        .stt-mt figcaption span { color: #B5651D; font-family: var(--font-label-md); font-size: 10.5px; }
        .stt-tile { width: min(100%, 540px); background: #F5F1EA; color: #1F2937; border-radius: 12px; padding: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .stt-sec { border: 1.5px dashed #CDBFAE; border-radius: 8px; padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
        .stt-sec p { margin: 0; }
        .stt-lb { font-family: var(--font-label-md); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; color: #B5651D; margin-bottom: 4px !important; }
        .stt-kw { display: flex; gap: 6px; flex-wrap: wrap; }
        .stt-kw em { font-style: normal; padding: 3px 10px; border: 1.5px solid #E8590C; border-radius: 999px; color: #E8590C; font-size: 13px; }
        .stt-aa { font-size: 34px; font-weight: 800; line-height: 1; }
        .stt-h { font-weight: 700; font-size: 15px; }
        .stt-b { font-size: 13px; color: #6b6257; }
        .stt-sw { display: flex; gap: 8px; }
        .stt-sw span { display: flex; flex-direction: column; align-items: center; gap: 3px; font-size: 11px; color: #6b6257; }
        .stt-sw i { width: 36px; height: 36px; border-radius: 7px; border: 1px solid #0001; }
        .stt-ui { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
        .stt-btn { padding: 6px 14px; border-radius: 8px; background: #E8590C; color: #fff; font-weight: 600; font-size: 13px; }
        .stt-btn.ghost { background: none; color: #E8590C; border: 1.5px solid #E8590C; }
        .stt-btn.sm { padding: 5px 12px; font-size: 12px; }
        .stt-badge { padding: 3px 10px; border-radius: 999px; background: #FFD166; color: #1F2937; font-size: 12px; }
        .stt-badge.sm { display: inline-block; margin-top: 4px; font-size: 10.5px; padding: 2px 8px; }
        .stt-phone { width: 250px; background: #F5F1EA; color: #1F2937; border-radius: 22px; padding: 18px 16px; border: 6px solid #2a2d36; display: flex; flex-direction: column; gap: 2px; }
        .stt-phone p { margin: 0; }
        .stt-ph-t { font-weight: 800; font-size: 18px; }
        .stt-ph-s { font-size: 12px; color: #6b6257; margin-bottom: 6px !important; }
        .stt-ph-row { display: flex; justify-content: space-between; align-items: center; padding: 9px 0; border-top: 1px solid #E2D9CC; }
        .stt-ph-n { font-weight: 700; font-size: 14px; }
        .stt-ph-p { font-size: 12px; color: #6b6257; }
        .stt-axis { flex: none; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 14px; font-family: var(--font-label-md); font-size: 10.5px; color: var(--color-muted); }
        .stt-track { position: relative; height: 34px; margin: 0 40px; border-top: 1.5px solid var(--color-border); top: 8px; }
        .stt-track b { position: absolute; top: -6px; translate: -50% 0; display: flex; flex-direction: column; align-items: center; gap: 4px; font-weight: 400; white-space: nowrap; transition: color .2s; }
        .stt-track i { width: 10px; height: 10px; border-radius: 999px; background: var(--color-surface, #1b1d24); border: 1.5px solid var(--color-outline); transition: background .2s, border-color .2s; }
        .stt-track b.past i { background: var(--color-outline); }
        .stt-track b.on { color: var(--color-text); }
        .stt-track b.on i { background: var(--color-primary); border-color: var(--color-primary); }
      `}</style>
    </Stage>
  );
}
