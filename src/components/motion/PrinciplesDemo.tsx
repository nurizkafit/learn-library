import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';

/**
 * Screen menu kantin yang diperbaiki satu prinsip per langkah (kumulatif):
 * berantakan → hierarchy → contrast → alignment → proximity → consistency.
 */
const STEPS = [
  { key: 'raw', name: 'Awal', caption: 'Awal: semua teks sama besar, jarak acak, warna terlalu banyak. Mata tidak tahu harus mulai dari mana.' },
  { key: 'hier', name: 'Hierarchy', caption: 'Hierarchy: nama stand dan nama menu dibuat lebih besar. Ukuran memberi tahu urutan baca.' },
  { key: 'contrast', name: 'Contrast', caption: 'Contrast: satu warna aksen hanya untuk aksi utama (Pesan). Info pendukung dibuat lebih redup.' },
  { key: 'align', name: 'Alignment', caption: 'Alignment: semua elemen mengikuti satu garis kiri. Layar terasa lebih tenang.' },
  { key: 'prox', name: 'Proximity', caption: 'Proximity: info satu menu didekatkan, jarak antar menu diperbesar. Kelompok terbaca tanpa garis.' },
  { key: 'consist', name: 'Consistency', caption: 'Consistency: tombol, radius, dan format harga sama di semua kartu. User cukup belajar sekali.' },
];

const MENU = [
  { name: 'Nasi ayam geprek', desc: 'Sambal bawang, lalapan', price: 'Rp 15.000', btn: 'Pesan', btnColor: '#FF5C7A', radius: 2 },
  { name: 'Mie goreng telur', desc: 'Pedas sedang', price: '13rb', btn: 'BELI', btnColor: '#3DDC97', radius: 14 },
  { name: 'Es teh manis', desc: 'Gelas besar', price: 'Rp8000', btn: '+ Pesan', btnColor: '#FFB547', radius: 6 },
];

export default function PrinciplesDemo({ title, height = 440, mode }: { title?: string; height?: number; mode?: StepMode }) {
  const stepper = useStepper(STEPS.length, mode);
  const s = stepper.step;
  const on = (k: string) => STEPS.findIndex((x) => x.key === k) <= s;
  const cls = ['pd', ...STEPS.slice(1).filter((x) => on(x.key)).map((x) => `pd-${x.key}`)].join(' ');

  return (
    <Stage stepper={stepper} captions={STEPS.map((x) => x.caption)} title={title} height={height}>
      <div className="pd-wrap">
        <ul className="pd-list">
          {STEPS.slice(1).map((x, i) => (
            <li key={x.key} className={on(x.key) ? 'is-on' : ''}>
              <button type="button" onClick={() => stepper.go(i + 1)}><span className="pd-check">{on(x.key) ? '✓' : ''}</span>{x.name}</button>
            </li>
          ))}
        </ul>
        <div className={cls}>
          <div className="pd-phone">
            <p className="pd-stand">Kantin Teknik · Stand Bu Sri</p>
            <p className="pd-meta">Buka 07.00–15.00 · Antre 6 menit</p>
            {MENU.map((m, i) => (
              <div key={m.name} className="pd-card" style={{ ['--off' as string]: `${[6, -4, 10][i]}px` }}>
                <p className="pd-name">{m.name}</p>
                <p className="pd-desc">{m.desc}</p>
                <div className="pd-row">
                  <span className="pd-price">{on('consist') ? `Rp ${['15.000', '13.000', '8.000'][i]}` : m.price}</span>
                  <span className="pd-btn" style={{
                    background: on('contrast') ? 'var(--pd-accent)' : m.btnColor,
                    borderRadius: on('consist') ? 10 : m.radius,
                  }}>{on('consist') ? 'Pesan' : m.btn}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        .pd-wrap { position: absolute; inset: 0; display: grid; grid-template-columns: 170px 1fr; gap: var(--space-lg); padding: var(--space-lg); align-items: center; }
        .pd-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        .pd-list button { all: unset; display: flex; align-items: center; gap: 10px; cursor: pointer; font-family: var(--font-label-md); font-size: 12.5px; color: var(--color-muted); }
        .pd-list .is-on button { color: var(--color-text); }
        .pd-check { display: grid; place-items: center; width: 18px; height: 18px; border-radius: 5px; border: 1px solid var(--color-outline); font-size: 11px; color: var(--color-on-primary); transition: background-color .3s, border-color .3s; }
        .pd-list .is-on .pd-check { background: var(--color-success); border-color: var(--color-success); }
        .pd { --pd-accent: #E8590C; height: 100%; display: grid; place-items: center; }
        .pd-phone { width: 280px; max-height: 100%; overflow: hidden; padding: 16px; border-radius: 22px; background: #FFFBF5; color: #1F1A17; font-family: var(--font-body-md); display: flex; flex-direction: column; }
        .pd-phone p { margin: 0; }
        .pd-phone, .pd-phone * { transition: all .55s cubic-bezier(.23,1,.32,1); }
        .pd-stand, .pd-meta, .pd-name, .pd-desc, .pd-price { font-size: 13px; line-height: 1.3; }
        .pd-stand { color: #2B59C3; }
        .pd-meta { color: #7B2CBF; margin: 9px 0 3px; }
        .pd-card { margin-top: 7px; padding: 5px 0; translate: var(--off) 0; border-top: 1px solid #E5DED3; }
        .pd-card:nth-of-type(2) { margin-top: 15px; }
        .pd-name { color: #1F1A17; }
        .pd-desc { color: #198754; margin-top: 8px; }
        .pd-row { display: flex; justify-content: space-between; align-items: center; margin-top: 3px; }
        .pd-price { color: #C1121F; }
        .pd-btn { font-size: 12px; font-weight: 700; padding: 5px 12px; color: #FFFFFF; }
        .pd-card:nth-of-type(odd) .pd-row { flex-direction: row-reverse; }

        .pd-hier .pd-stand { font-family: var(--font-headline-md); font-size: 19px; font-weight: 700; }
        .pd-hier .pd-name { font-size: 15px; font-weight: 700; }
        .pd-hier .pd-desc, .pd-hier .pd-meta { font-size: 12px; }
        .pd-contrast .pd-stand, .pd-contrast .pd-name, .pd-contrast .pd-price { color: #1F1A17; }
        .pd-contrast .pd-meta, .pd-contrast .pd-desc { color: #6B625B; }
        .pd-align .pd-card { translate: 0 0; }
        .pd-align .pd-card:nth-of-type(odd) .pd-row { flex-direction: row; }
        .pd-prox .pd-meta { margin: 2px 0 10px; }
        .pd-prox .pd-card { margin-top: 0; padding: 14px 0; border-top-color: #EFE9E0; }
        .pd-prox .pd-card:nth-of-type(2) { margin-top: 0; }
        .pd-prox .pd-desc { margin-top: 2px; }
        .pd-prox .pd-row { margin-top: 10px; }
        .pd-consist .pd-price { font-weight: 600; }
        @media (max-width: 640px) { .pd-wrap { grid-template-columns: 1fr; } .pd-list { display: none; } }
      `}</style>
    </Stage>
  );
}
