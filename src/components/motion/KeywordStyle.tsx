import { useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import './motion.css';

/**
 * Pilih 3 brand keyword, lalu moodboard dan style tile berubah.
 * Keyword pertama menentukan warna utama, keyword kedua warna pendukung,
 * dan gabungan ketiganya menentukan font, radius, dan suasana.
 */
type Trait = { color: string; soft: string; font: 'grotesk' | 'rounded' | 'serif'; radius: number; mood: string; texture: string };

const KEYWORDS: Record<string, Trait> = {
  cepat: { color: '#F2542D', soft: '#FFE3D6', font: 'grotesk', radius: 6, mood: 'gerak, diagonal, tegas', texture: 'repeating-linear-gradient(120deg, #F2542D 0 6px, transparent 6px 18px)' },
  ramah: { color: '#F4A259', soft: '#FFF1DE', font: 'rounded', radius: 18, mood: 'hangat, senyum, bulat', texture: 'radial-gradient(circle at 30% 30%, #F4A259 0 18%, transparent 19%), radial-gradient(circle at 70% 65%, #F6C177 0 22%, transparent 23%)' },
  murah: { color: '#FFC400', soft: '#FFF6CC', font: 'grotesk', radius: 4, mood: 'promo, label harga, kontras', texture: 'repeating-linear-gradient(45deg, #FFC400 0 10px, #1D1D1D 10px 14px)' },
  segar: { color: '#2BB673', soft: '#DFF7EA', font: 'rounded', radius: 14, mood: 'sayur, air, cahaya pagi', texture: 'radial-gradient(circle at 50% 120%, #2BB673 0 40%, transparent 41%), linear-gradient(#DFF7EA, #F3FFF8)' },
  premium: { color: '#B08D57', soft: '#F3ECE0', font: 'serif', radius: 2, mood: 'gelap, emas, lega', texture: 'linear-gradient(135deg, #1C1A17 0 60%, #B08D57 60% 62%, #1C1A17 62%)' },
  playful: { color: '#9B5DE5', soft: '#F1E6FF', font: 'rounded', radius: 24, mood: 'stiker, warna cerah, miring', texture: 'radial-gradient(circle at 20% 30%, #F15BB5 0 12%, transparent 13%), radial-gradient(circle at 75% 40%, #00BBF9 0 14%, transparent 15%), radial-gradient(circle at 45% 80%, #FEE440 0 12%, transparent 13%)' },
  tenang: { color: '#5B8E7D', soft: '#E6F0EC', font: 'grotesk', radius: 12, mood: 'ruang kosong, warna redup', texture: 'linear-gradient(180deg, #E6F0EC 0 55%, #BCD4CB 55% 100%)' },
  modern: { color: '#2F6BFF', soft: '#E3ECFF', font: 'grotesk', radius: 10, mood: 'grid, bersih, satu aksen', texture: 'linear-gradient(#2F6BFF22 1px, transparent 1px) 0 0 / 14px 14px, linear-gradient(90deg, #2F6BFF22 1px, transparent 1px) 0 0 / 14px 14px' },
  tradisional: { color: '#8C4A2F', soft: '#F5E6DA', font: 'serif', radius: 4, mood: 'kayu, batik, rempah', texture: 'repeating-radial-gradient(circle at 50% 50%, #8C4A2F 0 2px, transparent 2px 10px)' },
};

const FONTS = {
  grotesk: { family: 'var(--font-headline-md)', name: 'Grotesk (mis. Host Grotesk)' },
  rounded: { family: 'var(--font-body-md)', name: 'Humanist/rounded (mis. Figtree)' },
  serif: { family: 'Georgia, "Times New Roman", serif', name: 'Serif (mis. Georgia)' },
};

export default function KeywordStyle({ initial = ['cepat', 'ramah', 'murah'], title = 'Keyword → moodboard → style tile' }: { initial?: string[]; title?: string }) {
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState<string[]>(initial);
  const t = reduce ? { duration: 0 } : { duration: 0.55, ease: [0.23, 1, 0.32, 1] as const };
  const spring = reduce ? { duration: 0 } : { type: 'spring' as const, stiffness: 380, damping: 30 };

  const toggle = (k: string) =>
    setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : p.length >= 3 ? [...p.slice(1), k] : [...p, k]));

  const traits = picked.map((k) => KEYWORDS[k]);
  const main = traits[0] ?? KEYWORDS.modern;
  const second = traits[1] ?? main;
  const third = traits[2] ?? second;
  const fontVotes = traits.reduce<Record<string, number>>((a, x) => ((a[x.font] = (a[x.font] ?? 0) + 1), a), {});
  const fontKey = (Object.entries(fontVotes).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'grotesk') as keyof typeof FONTS;
  const radius = Math.round(traits.reduce((a, x) => a + x.radius, 0) / Math.max(1, traits.length));
  const font = FONTS[fontKey];

  const tiles = [
    { k: 'c1', style: { background: main.color }, label: main.color },
    { k: 'tx1', style: { background: main.texture, backgroundColor: main.soft }, label: main.mood },
    { k: 'type', style: { background: second.soft, color: '#1C1C1C', fontFamily: font.family }, label: 'Aa', big: true },
    { k: 'tx2', style: { background: second.texture, backgroundColor: second.soft }, label: second.mood },
    { k: 'c2', style: { background: second.color }, label: second.color },
    { k: 'shape', style: { background: third.soft }, label: `radius ${radius}px`, shape: true },
    { k: 'tx3', style: { background: third.texture, backgroundColor: third.soft }, label: third.mood },
    { k: 'c3', style: { background: third.color }, label: third.color },
    { k: 'n', style: { background: '#F7F5F2', color: '#1C1C1C' }, label: 'netral' },
  ];

  return (
    <div className="mstage kws">
      <p className="mstage-title">{title}</p>
      <div className="kws-chips" role="group" aria-label="Brand keyword">
        {Object.keys(KEYWORDS).map((k) => {
          const i = picked.indexOf(k);
          return (
            <button key={k} type="button" aria-pressed={i >= 0} onClick={() => toggle(k)} className="kws-chip">
              {i >= 0 && <motion.span layoutId={`kws-${k}`} className="kws-chip-bg" style={{ background: KEYWORDS[k].color }} transition={spring} />}
              <span className="kws-chip-txt">{i >= 0 && <b>{i + 1}</b>}{k}</span>
            </button>
          );
        })}
      </div>
      <div className="kws-body">
        <div>
          <p className="kws-h">Moodboard</p>
          <LayoutGroup>
            <div className="kws-board">
              {tiles.map((tile, i) => (
                <motion.div key={tile.k} layout transition={spring} className={`kws-tile${i === 0 ? ' is-big' : ''}`}
                  initial={false} animate={{ borderRadius: Math.min(radius, 16) }} style={{ ...tile.style, transition: 'background-color .5s, color .5s' }}>
                  {tile.big ? <span className="kws-aa" style={{ fontFamily: font.family }}>Aa</span> : null}
                  {tile.shape ? <motion.span className="kws-shape" initial={false} animate={{ borderRadius: radius, background: third.color }} transition={t} /> : null}
                  <span className="kws-cap">{tile.label}</span>
                </motion.div>
              ))}
            </div>
          </LayoutGroup>
        </div>
        <div>
          <p className="kws-h">Style tile</p>
          <motion.div className="kws-tilecard" initial={false} animate={{ background: main.soft }} transition={t}>
            <p className="kws-words">{picked.length ? picked.join(' · ') : 'pilih keyword'}</p>
            <motion.p className="kws-title" initial={false} animate={{ color: '#1C1C1C' }} style={{ fontFamily: font.family }}>Kantin Teknik</motion.p>
            <p className="kws-body-txt" style={{ fontFamily: fontKey === 'serif' ? FONTS.rounded.family : font.family }}>Pesan dari kelas, ambil saat siap.</p>
            <div className="kws-swatches">
              {[main.color, second.color, third.color, '#1C1C1C', '#F7F5F2'].map((c, i) => (
                <motion.span key={i} initial={false} animate={{ background: c }} transition={{ ...t, delay: reduce ? 0 : i * 0.05 }} />
              ))}
            </div>
            <div className="kws-ui">
              <motion.span className="kws-btn" initial={false} animate={{ background: main.color, borderRadius: radius }} transition={t}>Pesan</motion.span>
              <motion.span className="kws-badge" initial={false} animate={{ borderColor: second.color, color: '#1C1C1C', borderRadius: radius }} transition={t}>Siap diambil</motion.span>
            </div>
            <p className="kws-font">Font: {font.name}</p>
          </motion.div>
        </div>
      </div>
      <div className="mstage-footer">
        <div className="mstage-caption"><p>Pilih maksimal 3 keyword. Urutan penting: keyword 1 = warna utama. Ini hanya contoh arah, bukan aturan.</p></div>
      </div>
      <style>{`
        .kws-chips { display: flex; flex-wrap: wrap; gap: 6px; padding: var(--space-md) var(--space-lg) 0; }
        .kws-chip { position: relative; border: 1px solid var(--color-border); background: var(--color-surface-overlay); color: var(--color-text); border-radius: 999px; padding: 6px 12px; cursor: pointer; font-family: var(--font-label-md); font-size: 12px; }
        .kws-chip[aria-pressed='true'] { color: #111; border-color: transparent; }
        .kws-chip-bg { position: absolute; inset: 0; border-radius: 999px; }
        .kws-chip-txt { position: relative; display: inline-flex; gap: 6px; align-items: center; }
        .kws-chip-txt b { display: grid; place-items: center; width: 16px; height: 16px; border-radius: 999px; background: #111; color: #fff; font-size: 10px; }
        .kws-body { display: grid; grid-template-columns: 1.3fr 1fr; gap: var(--space-lg); padding: var(--space-lg); background-image: radial-gradient(var(--color-outline) 1px, transparent 1px); background-size: 16px 16px; }
        .kws-h { margin: 0 0 8px; font-family: var(--font-label-md); font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--color-muted); }
        .kws-board { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 74px; gap: 8px; }
        .kws-tile { position: relative; overflow: hidden; display: grid; place-items: center; }
        .kws-tile.is-big { grid-column: span 2; grid-row: span 2; }
        .kws-cap { position: absolute; left: 6px; bottom: 5px; right: 6px; font-family: var(--font-label-md); font-size: 9.5px; color: #111; background: rgb(255 255 255 / .75); padding: 1px 5px; border-radius: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .kws-aa { font-size: 34px; font-weight: 700; color: #1C1C1C; }
        .kws-shape { width: 38px; height: 38px; }
        .kws-tilecard { padding: var(--space-lg); border-radius: 12px; color: #1C1C1C; display: grid; gap: 10px; }
        .kws-tilecard p { margin: 0; }
        .kws-words { font-family: var(--font-label-md); font-size: 11px; text-transform: uppercase; letter-spacing: .08em; opacity: .7; }
        .kws-title { font-size: 26px; font-weight: 700; line-height: 1.1; }
        .kws-body-txt { font-size: 14px; }
        .kws-swatches { display: flex; gap: 6px; }
        .kws-swatches span { width: 32px; height: 32px; border-radius: 8px; border: 1px solid rgb(0 0 0 / .08); }
        .kws-ui { display: flex; gap: 10px; align-items: center; }
        .kws-btn { padding: 9px 18px; color: #111; font-weight: 700; font-size: 13px; }
        .kws-badge { padding: 4px 10px; border: 1.5px solid; font-size: 12px; }
        .kws-font { font-family: var(--font-label-md); font-size: 11px; opacity: .7; }
        @media (max-width: 760px) { .kws-body { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
