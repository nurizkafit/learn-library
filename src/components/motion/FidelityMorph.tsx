import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';
import { INK, PAPER } from './sketchKit';

/**
 * Screen yang sama dalam tiga tingkat fidelity: sketsa → lo-fi → mid-fi.
 * Struktur (urutan, isi, aksi) tidak berubah. Yang berubah hanya kerapian dan detail.
 */
const LEVELS = [
  { key: 'sketch', name: 'Sketsa', caption: 'Sketsa: cepat, murah, mudah dibuang. Cukup untuk menguji struktur dan alur. Fokus sesi ini ada di sini.' },
  { key: 'lofi', name: 'Lo-fi', caption: 'Lo-fi: kotak dan garis yang rapi. Struktur sama, tetapi waktu yang habis untuk merapikan mulai bertambah.' },
  { key: 'midfi', name: 'Mid-fi', caption: 'Mid-fi: teks asli, jarak dan perataan dipikirkan. Hi-fi (warna, font, gaya) dibahas di sesi visual design.' },
];

const ITEMS = [
  { name: 'Kecap 520ml', price: 'Rp 21.000', qty: 1 },
  { name: 'Mi instan goreng', price: 'Rp 3.500', qty: 5 },
];

export default function FidelityMorph({ title, height = 420, mode }: { title?: string; height?: number; mode?: StepMode }) {
  const stepper = useStepper(LEVELS.length, mode);
  const lv = LEVELS[stepper.step].key;

  return (
    <Stage stepper={stepper} captions={LEVELS.map((l) => l.caption)} title={title} height={height}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
        <filter id="fid-wobble"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="5" /><feDisplacementMap in="SourceGraphic" scale="3" /></filter>
      </svg>
      <div className={`fid fid-${lv}`}>
        <ol className="fid-scale">
          {LEVELS.map((l, i) => (
            <li key={l.key} className={i === stepper.step ? 'is-on' : ''}><button type="button" onClick={() => stepper.go(i)}>{l.name}</button></li>
          ))}
          <li className="is-later">Hi-fi<small>sesi berikutnya</small></li>
        </ol>
        <div className="fid-paper">
          <div className="fid-phone">
            <div className="fid-head"><span className="fid-txt">← Keranjang</span></div>
            {ITEMS.map((it) => (
              <div key={it.name} className="fid-row">
                <span className="fid-img" />
                <span className="fid-meta">
                  <span className="fid-name"><span className="fid-txt">{it.name}</span><span className="fid-bar" style={{ width: '70%' }} /></span>
                  <span className="fid-price"><span className="fid-txt">{it.price}</span><span className="fid-bar" style={{ width: '40%' }} /></span>
                </span>
                <span className="fid-qty"><span className="fid-txt">–&nbsp;{it.qty}&nbsp;+</span></span>
              </div>
            ))}
            <div className="fid-spacer" />
            <div className="fid-total"><span className="fid-txt">Subtotal</span><span className="fid-txt fid-strong">Rp 38.500</span></div>
            <div className="fid-btn"><span className="fid-txt">Lanjut ke alamat</span></div>
          </div>
        </div>
      </div>
      <style>{`
        .fid { position: absolute; inset: 0; display: grid; grid-template-columns: 150px 1fr; gap: var(--space-lg); padding: var(--space-lg); align-items: center; }
        .fid-scale { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; counter-reset: f; }
        .fid-scale li { position: relative; padding-left: 18px; font-family: var(--font-label-md); font-size: 12px; color: var(--color-muted); }
        .fid-scale li::before { content: ''; position: absolute; left: 0; top: 50%; width: 8px; height: 8px; margin-top: -4px; border-radius: 999px; background: var(--color-outline); transition: background-color .3s; }
        .fid-scale li.is-on::before { background: var(--color-primary); box-shadow: 0 0 10px var(--color-primary); }
        .fid-scale li.is-on button { color: var(--color-text); }
        .fid-scale button { all: unset; cursor: pointer; }
        .fid-scale small { display: block; font-size: 10px; opacity: .7; }
        .fid-scale .is-later { opacity: .5; }
        .fid-paper { height: 100%; display: grid; place-items: center; border-radius: 8px; transition: background-color .6s; }
        .fid-phone { width: 230px; height: calc(100% - 24px); max-height: 340px; display: flex; flex-direction: column; gap: 10px; padding: 16px; border-radius: 20px; border: 1.6px solid; transition: all .6s cubic-bezier(.23,1,.32,1); }
        .fid-head { font-size: 15px; font-weight: 700; }
        .fid-row { display: grid; grid-template-columns: 40px 1fr auto; gap: 10px; align-items: center; }
        .fid-img { width: 40px; height: 40px; border-radius: 4px; border: 1.4px solid; transition: all .6s; }
        .fid-meta { display: grid; gap: 4px; }
        .fid-name, .fid-price { position: relative; display: block; height: 14px; font-size: 12px; }
        .fid-price { font-size: 11px; }
        .fid-qty { font-size: 11px; padding: 2px 8px; border-radius: 999px; border: 1.2px solid; transition: all .6s; }
        .fid-spacer { flex: 1; }
        .fid-total { display: flex; justify-content: space-between; font-size: 12px; padding-top: 10px; border-top: 1.2px solid; transition: all .6s; }
        .fid-strong { font-weight: 700; }
        .fid-btn { display: grid; place-items: center; height: 36px; border-radius: 999px; border: 1.8px solid; font-size: 12px; font-weight: 700; transition: all .6s; }
        .fid-txt { transition: opacity .4s; }
        .fid-bar { position: absolute; left: 0; top: 3px; height: 8px; border-radius: 2px; background: #C9CCD3; opacity: 0; transition: opacity .4s; }

        /* sketsa */
        .fid-sketch .fid-paper { background: ${PAPER}; }
        .fid-sketch .fid-phone { color: ${INK}; border-color: ${INK}; background: transparent; filter: url(#fid-wobble); font-family: var(--font-body-md); }
        .fid-sketch .fid-img { border-color: ${INK}; background: linear-gradient(to top right, transparent calc(50% - 1px), ${INK} 50%, transparent calc(50% + 1px)), linear-gradient(to top left, transparent calc(50% - 1px), ${INK} 50%, transparent calc(50% + 1px)); }
        .fid-sketch .fid-qty, .fid-sketch .fid-total, .fid-sketch .fid-btn { border-color: ${INK}; }
        .fid-sketch .fid-row:nth-child(3) { translate: 4px 0; }

        /* lo-fi */
        .fid-lofi .fid-paper { background: #ECEEF2; }
        .fid-lofi .fid-phone { color: #5A606C; border-color: #9AA0AC; background: #FFFFFF; border-width: 1px; border-radius: 12px; }
        .fid-lofi .fid-img { border-color: #C9CCD3; background: #DDE0E6; border-radius: 2px; }
        .fid-lofi .fid-name .fid-txt, .fid-lofi .fid-price .fid-txt { opacity: 0; }
        .fid-lofi .fid-bar { opacity: 1; }
        .fid-lofi .fid-qty { border-color: #C9CCD3; }
        .fid-lofi .fid-total { border-color: #DDE0E6; }
        .fid-lofi .fid-btn { border-color: #9AA0AC; background: #DDE0E6; border-radius: 4px; }

        /* mid-fi */
        .fid-midfi .fid-paper { background: #E4E6EB; }
        .fid-midfi .fid-phone { color: #1C1F26; border-color: #C9CCD3; background: #FFFFFF; border-width: 1px; border-radius: 16px; gap: 14px; padding: 18px; font-family: var(--font-body-md); }
        .fid-midfi .fid-head { font-size: 17px; }
        .fid-midfi .fid-img { border-color: transparent; background: #E4E6EB; border-radius: 8px; }
        .fid-midfi .fid-price { color: #5A606C; }
        .fid-midfi .fid-qty { border-color: #C9CCD3; }
        .fid-midfi .fid-total { border-color: #E4E6EB; }
        .fid-midfi .fid-btn { border-color: #1C1F26; background: #1C1F26; color: #FFFFFF; border-radius: 10px; height: 42px; }
        @media (max-width: 600px) { .fid { grid-template-columns: 1fr; } .fid-scale { display: flex; gap: 14px; } }
      `}</style>
    </Stage>
  );
}
