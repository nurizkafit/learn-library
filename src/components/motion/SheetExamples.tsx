import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';

/**
 * Contoh isi moodboard sheet: keyword, visual style, shape. Satu tab per bagian.
 */
const STEPS = [
  { key: 'kw', caption: 'Keyword: Pilih 3 kata sifat. Kata pertama paling menentukan warna utama.' },
  { key: 'style', caption: 'Visual style: Pilih satu gaya yang paling cocok dengan keyword. Tulis alasannya di sheet.' },
  { key: 'shape', caption: 'Shape: Pilih bentuk sudut, ikon, dan garis. Bentuk ikut membawa kesan.' },
  { key: 'layout', caption: 'Layout: Pilih cara konten disusun di layar utama. AI memakai pilihan ini untuk contoh screen.' },
  { key: 'scale', caption: 'Scale: Pilih rasio type scale dan dasar spacing. Rasio kecil terasa tenang, rasio besar terasa berani. Golden ratio sangat kontras, lebih cocok untuk landing page daripada app padat.' },
  { key: 'imagery', caption: 'Imagery: Pilih jenis gambar yang dipakai di app. Satu jenis saja supaya app terasa konsisten.' },
];

const IMAGERY = [
  { n: 'Photo-realism', d: 'nyata, meyakinkan', bg: 'radial-gradient(circle at 70% 30%, #FFE9C7 0 10%, transparent 30%), linear-gradient(160deg, #8DA9C4 0%, #4A6A8A 45%, #2E3B2F 46%, #1E2A1F 100%)' },
  { n: 'Flat', d: 'ramah, ringan', bg: 'radial-gradient(circle at 50% 45%, #E8590C 0 24%, transparent 25%), linear-gradient(#FFD166 0 0) 50% 80%/70% 10% no-repeat, #FFF3E6' },
  { n: 'Illustrative', d: 'hangat, punya karakter', bg: 'radial-gradient(ellipse at 30% 70%, #F4A6B8 0 22%, transparent 23%), radial-gradient(ellipse at 68% 40%, #7CC6B6 0 20%, transparent 21%), radial-gradient(circle at 45% 30%, #FFD166 0 10%, transparent 11%), #FDF1E7' },
  { n: '3D', d: 'playful, modern', bg: 'radial-gradient(circle at 42% 40%, #FFE0C2 0 4%, #FF9F5A 14%, #C2410C 30%, transparent 31%), #FFE8D6' },
  { n: 'Line art', d: 'rapi, minimal', line: true, bg: '#F7F5F0' },
];

const LAYOUTS = [
  { n: 'Grid', d: 'rapi, setara', cells: 'grid' },
  { n: 'Bento', d: 'campur prioritas', cells: 'bento' },
  { n: 'Asimetris', d: 'dinamis, berani', cells: 'asym' },
  { n: 'Split', d: 'dua fokus', cells: 'split' },
  { n: 'Satu kolom', d: 'tenang, fokus', cells: 'single' },
];

const SCALES = [
  { n: '1.125', d: 'Major second · rapat, tenang' },
  { n: '1.25', d: 'Major third · seimbang' },
  { n: '1.333', d: 'Perfect fourth · berani' },
  { n: '1.618', d: 'Golden ratio · dramatis' },
];

const KEYWORDS = [
  ['cepat', 'ramah', 'murah', 'segar'],
  ['premium', 'tenang', 'rapi', 'tegas'],
  ['playful', 'hangat', 'modern', 'tradisional'],
];

const STYLES = [
  { n: 'Minimalis', k: 'tenang, rapi, premium', css: { background: '#FAFAF7', color: '#1F2937', borderRadius: 8, border: '1px solid #E5E5E0' }, btn: { background: '#1F2937', color: '#fff', borderRadius: 6 } },
  { n: 'Flat', k: 'cepat, ramah, modern', css: { background: '#FFF3E6', color: '#1F2937', borderRadius: 10 }, btn: { background: '#E8590C', color: '#fff', borderRadius: 8 } },
  { n: 'Neo-brutalism', k: 'playful, tegas, muda', css: { background: '#FFE66D', color: '#111', borderRadius: 4, border: '2.5px solid #111', boxShadow: '4px 4px 0 #111' }, btn: { background: '#FF6B6B', color: '#111', borderRadius: 4, border: '2.5px solid #111' } },
  { n: 'Glassmorphism', k: 'modern, premium, tenang', css: { background: 'linear-gradient(135deg,#8B7CFF55,#22D3EE33)', color: '#fff', borderRadius: 14, border: '1px solid #ffffff55' }, btn: { background: '#ffffff33', color: '#fff', borderRadius: 999, border: '1px solid #ffffff66' } },
  { n: 'Claymorphism', k: 'playful, ramah, hangat', css: { background: '#FFD6E0', color: '#5B2333', borderRadius: 22, boxShadow: 'inset -4px -4px 8px #0000001a, inset 4px 4px 8px #ffffff99' }, btn: { background: '#FF8FAB', color: '#fff', borderRadius: 999 } },
  { n: 'Retro', k: 'tradisional, hangat, unik', css: { background: '#F4E3C1', color: '#3D2B1F', borderRadius: 2, border: '2px double #3D2B1F', fontFamily: 'Georgia, serif' }, btn: { background: '#B5651D', color: '#F4E3C1', borderRadius: 2 } },
];

const SHAPES = [
  { n: 'Tajam', d: 'radius 0–2px · tegas, formal', r: 2 },
  { n: 'Lembut', d: 'radius 8–12px · ramah, aman', r: 12 },
  { n: 'Pill', d: 'radius penuh · playful, santai', r: 999 },
];

export default function SheetExamples({ title, height = 420, mode, only }: { title?: string; height?: number; mode?: StepMode; only?: string[] }) {
  const list = only ? STEPS.filter((x) => only.includes(x.key)) : STEPS;
  const stepper = useStepper(list.length, mode);
  const cur = list[stepper.step].key;
  return (
    <Stage stepper={stepper} captions={list.map((x) => x.caption)} title={title} height={height}>
      <div className="sx-wrap" key={cur}>
        {cur === 'kw' && (
          <div className="sx-kw">
            {KEYWORDS.map((row, i) => <div key={i} className="sx-kwrow">{row.map((w) => <span key={w}>{w}</span>)}</div>)}
            <p className="sx-note">Contoh untuk app kantin: <b>cepat · ramah · murah</b></p>
          </div>
        )}
        {cur === 'style' && (
          <div className="sx-styles">
            {STYLES.map((s) => (
              <figure key={s.n} className="sx-style">
                <div className="sx-card" style={s.css as React.CSSProperties}>
                  <p className="sx-ct">Nasi ayam geprek</p>
                  <span className="sx-btn" style={s.btn as React.CSSProperties}>Pesan</span>
                </div>
                <figcaption><b>{s.n}</b><span>{s.k}</span></figcaption>
              </figure>
            ))}
          </div>
        )}
        {cur === 'shape' && (
          <div className="sx-shape">
            <div className="sx-row">
              {SHAPES.map((s) => (
                <figure key={s.n} className="sx-sh">
                  <div className="sx-shbox"><span className="sx-shbtn" style={{ borderRadius: s.r }}>Pesan</span><span className="sx-shcard" style={{ borderRadius: Math.min(s.r, 20) }} /></div>
                  <figcaption><b>{s.n}</b><span>{s.d}</span></figcaption>
                </figure>
              ))}
            </div>
            <div className="sx-row sm">
              <figure className="sx-sh"><div className="sx-icons"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M16 16l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg></div><figcaption><b>Ikon outline</b><span>ringan, modern</span></figcaption></figure>
              <figure className="sx-sh"><div className="sx-icons"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="currentColor" /><path d="M16 16l4 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" fill="currentColor" /></svg></div><figcaption><b>Ikon filled</b><span>tegas, mudah dikenali</span></figcaption></figure>
              <figure className="sx-sh"><div className="sx-icons"><span className="sx-line thin" /><span className="sx-line thick" /></div><figcaption><b>Garis</b><span>tipis = halus, tebal = berani</span></figcaption></figure>
            </div>
          </div>
        )}
        {cur === 'imagery' && (
          <div className="sx-scale">
          <div className="sx-row five">
            {IMAGERY.map((m) => (
              <figure key={m.n} className="sx-sh">
                <div className="sx-img" style={{ background: m.bg }}>{m.line && <svg viewBox="0 0 48 36" width="72" height="54"><path d="M4 30l12-14 8 9 6-6 14 11M4 30h40" fill="none" stroke="#1F2937" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="35" cy="9" r="4" fill="none" stroke="#1F2937" strokeWidth="1.6" /></svg>}</div>
                <figcaption><b>{m.n}</b><span>{m.d}</span></figcaption>
              </figure>
            ))}
          </div>
          <p className="sx-note">Pilih Photo-realism? Tentukan juga gaya fotonya: <b>lifestyle · studio · flat lay · close-up · candid · hitam putih</b></p>
          </div>
        )}
        {cur === 'layout' && (
          <div className="sx-row five">
            {LAYOUTS.map((l) => (
              <figure key={l.n} className="sx-sh">
                <div className={`sx-phone ${l.cells}`}>{Array.from({ length: ({ grid: 6, bento: 4, asym: 3, split: 4, single: 3 } as Record<string, number>)[l.cells] }).map((_, i) => <i key={i} />)}</div>
                <figcaption><b>{l.n}</b><span>{l.d}</span></figcaption>
              </figure>
            ))}
          </div>
        )}
        {cur === 'scale' && (
          <div className="sx-scale">
            <div className="sx-row four">
              {SCALES.map((sc) => {
                const r = Number(sc.n);
                return (
                  <figure key={sc.n} className="sx-sh">
                    <div className="sx-ts">{[2, 1, 0].map((k) => <span key={k} style={{ fontSize: Math.round(14 * r ** k) }}>Aa</span>)}</div>
                    <figcaption><b>Rasio {sc.n}</b><span>{sc.d}</span></figcaption>
                  </figure>
                );
              })}
            </div>
            <div className="sx-row two">
              {[[4, '4 · 8 · 12 · 16 · 24 · 32', 'rapat, banyak info'], [8, '8 · 16 · 24 · 32 · 48', 'lega, tenang']].map(([b, seq, d]) => (
                <figure key={b} className="sx-sh">
                  <div className="sx-sp">{String(seq).split(' · ').map((v) => <i key={v} style={{ width: Number(v) * 1.6 }} />)}</div>
                  <figcaption><b>Spacing dasar {b}px</b><span>{seq} · {d}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
      <style>{`
        .sx-row.four { grid-template-columns: repeat(4, 1fr); width: 100%; max-width: 600px; }
        .sx-row.five { grid-template-columns: repeat(5, 1fr); width: 100%; max-width: 620px; }
        .sx-img { height: 130px; border-radius: 10px; display: grid; place-items: center; }
        .sx-row.two { grid-template-columns: 1fr 1fr; }
        .sx-phone { height: 84px; border-radius: 10px; border: 3px solid #2a2d36; background: #F5F1EA; padding: 6px; box-sizing: border-box; display: grid; gap: 4px; }
        .sx-phone i { background: #D9CDBD; border-radius: 3px; }
        .sx-phone.grid { grid-template-columns: repeat(3, 1fr); grid-template-rows: 1fr 1fr; }
        .sx-phone.bento { grid-template-columns: 2fr 1fr; grid-template-rows: 1.4fr 1fr; }
        .sx-phone.bento i:first-child { background: #E8590C; }
        .sx-phone.bento i:nth-child(3) { grid-column: 1; } .sx-phone.bento i:nth-child(4) { grid-column: 2; }
        .sx-phone.asym { grid-template-columns: 2.4fr 1fr; grid-template-rows: 1fr 1.5fr; }
        .sx-phone.asym i:first-child { grid-row: span 2; background: #E8590C; }
        .sx-phone.split { grid-template-columns: 1fr 1fr; grid-template-rows: repeat(3, 1fr); }
        .sx-phone.split i:first-child { grid-row: span 3; background: #E8590C; }
        .sx-phone.single { grid-template-rows: 2fr 1fr 1fr; padding: 6px 18%; }
        .sx-phone.single i:first-child { background: #E8590C; }
        .sx-scale { display: flex; flex-direction: column; gap: 22px; width: 100%; max-width: 580px; }
        .sx-ts { height: 96px; border-radius: 10px; background: #F5F1EA; color: #1F2937; display: flex; align-items: baseline; justify-content: center; gap: 8px; padding-bottom: 18px; box-sizing: border-box; align-content: end; flex-wrap: nowrap; }
        .sx-ts span { font-weight: 700; line-height: 1; align-self: flex-end; }
        .sx-sp { height: 64px; border-radius: 10px; background: #F5F1EA; display: flex; align-items: center; justify-content: center; gap: 5px; }
        .sx-sp i { height: 18px; background: #8B7CFF; border-radius: 2px; }
        .sx-wrap { position: absolute; inset: 0; display: grid; place-items: center; padding: var(--space-md) var(--space-lg); animation: sx-in .4s cubic-bezier(.23,1,.32,1) both; }
        @keyframes sx-in { from { opacity: 0; translate: 0 8px; } }
        .sx-kw { display: flex; flex-direction: column; gap: 12px; align-items: center; }
        .sx-kwrow { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
        .sx-kwrow span { padding: 7px 16px; border-radius: 999px; border: 1.5px solid var(--color-outline); font-size: 15px; }
        .sx-note { margin: 10px 0 0; color: var(--color-muted); font-size: 14px; }
        .sx-note b { color: var(--color-text); }
        .sx-styles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px 12px; width: 100%; max-width: 600px; }
        .sx-style { margin: 0; display: flex; flex-direction: column; gap: 6px; }
        .sx-card { padding: 14px; display: flex; flex-direction: column; gap: 10px; align-items: flex-start; min-height: 86px; box-sizing: border-box; }
        .sx-ct { margin: 0; font-weight: 700; font-size: 13.5px; }
        .sx-btn { padding: 5px 14px; font-size: 12px; font-weight: 600; }
        .sx-style figcaption, .sx-sh figcaption { display: flex; flex-direction: column; gap: 1px; font-size: 13px; }
        .sx-style figcaption span, .sx-sh figcaption span { color: var(--color-muted); font-family: var(--font-label-md); font-size: 10.5px; }
        .sx-shape { display: flex; flex-direction: column; gap: 22px; width: 100%; max-width: 580px; }
        .sx-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        .sx-sh { margin: 0; display: flex; flex-direction: column; gap: 8px; }
        .sx-shbox { height: 96px; border-radius: 10px; background: #F5F1EA; display: flex; align-items: center; justify-content: center; gap: 12px; }
        .sx-row.sm .sx-shbox, .sx-icons { height: 64px; }
        .sx-shbtn { padding: 7px 16px; background: #E8590C; color: #fff; font-weight: 600; font-size: 13px; }
        .sx-shcard { width: 44px; height: 52px; background: #fff; border: 1.5px solid #CDBFAE; }
        .sx-icons { border-radius: 10px; background: #F5F1EA; color: #1F2937; display: flex; align-items: center; justify-content: center; gap: 16px; }
        .sx-icons svg { width: 28px; height: 28px; }
        .sx-line { width: 44px; background: #1F2937; border-radius: 2px; }
        .sx-line.thin { height: 1.5px; } .sx-line.thick { height: 5px; }
      `}</style>
    </Stage>
  );
}
