import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import Stage from './Stage';
import { useStepper, type StepMode } from './useStepper';

/**
 * Denah minimarket yang memperlihatkan 4 komponen IA satu per satu
 * (organization, labeling, navigation, search), lalu berubah menjadi UI app.
 * Lorong dan papan label memakai layoutId yang sama dengan baris kategori di app,
 * jadi penonton melihat bahwa struktur yang sama hanya berganti medium.
 */
const AISLES = [
  { id: 'minuman', label: 'Minuman', hue: '#22D3EE', items: 'Air, teh, susu UHT' },
  { id: 'snack', label: 'Snack', hue: '#FFB547', items: 'Keripik, biskuit' },
  { id: 'bumbu', label: 'Bumbu dapur', hue: '#FF5C7A', items: 'Kecap, saus, minyak' },
  { id: 'bayi', label: 'Kebutuhan bayi', hue: '#3DDC97', items: 'Popok, susu bubuk' },
  { id: 'rumah', label: 'Kebersihan', hue: '#8B7CFF', items: 'Sabun, tisu' },
];

const CAPTIONS = [
  'Pertanyaan: di minimarket, kecap ada di mana? Kebanyakan orang bisa menebak tanpa melihat denah.',
  'Pembeli berjalan langsung ke rak bumbu. Struktur toko cocok dengan cara mereka berpikir.',
  'Organization: barang dikelompokkan ke dalam kategori (lorong).',
  'Labeling: setiap kelompok diberi nama yang dipahami pembeli.',
  'Navigation: denah, jalur, dan posisi kasir membantu orang bergerak dan tahu sedang di mana.',
  'Search: kalau tidak ketemu, pembeli bertanya ke kasir. Jalan pintas langsung ke tujuan.',
  'Di app, keempatnya tetap ada: kategori, label menu, bottom navigation, dan search bar.',
];

export default function StoreToApp({ title, height = 420, mode }: { title?: string; height?: number; mode?: StepMode }) {
  const stepper = useStepper(CAPTIONS.length, mode);
  const reduce = useReducedMotion();
  const s = stepper.step;
  const spring = reduce ? { duration: 0 } : { type: 'spring' as const, stiffness: 260, damping: 30 };
  const ease = reduce ? { duration: 0 } : { duration: 0.6, ease: [0.23, 1, 0.32, 1] as const };
  const isApp = s >= 6;

  // Posisi pembeli dalam % dari denah.
  const walk = s === 1;
  const shopper = walk
    ? { left: ['8%', '8%', '50%', '50%'], top: ['88%', '78%', '78%', '71%'] }
    : s > 1 ? { left: '50%', top: '71%' } : { left: '8%', top: '88%' };

  return (
    <Stage stepper={stepper} captions={CAPTIONS} title={title} height={height}>
      <LayoutGroup>
        <div className="s2a">
          {!isApp ? (
            <motion.div key="store" className="s2a-store" initial={false} animate={{ opacity: 1 }}>
              <span className="s2a-tag">Denah minimarket</span>
              <div className="s2a-aisles">
                {AISLES.map((a, i) => (
                  <motion.div key={a.id} layoutId={`aisle-${a.id}`} transition={spring} className="s2a-aisle"
                    style={{
                      borderColor: s >= 2 ? a.hue : 'var(--color-outline)',
                      background: s >= 2 ? `color-mix(in srgb, ${a.hue} 14%, transparent)` : 'rgb(255 255 255 / 0.02)',
                      boxShadow: s === 1 && a.id === 'bumbu' ? `0 0 0 2px ${a.hue}` : 'none',
                    }}>
                    <motion.span layoutId={`label-${a.id}`} transition={spring} className="s2a-sign"
                      initial={false} animate={{ opacity: s >= 3 ? 1 : 0, y: s >= 3 ? 0 : -6 }}>
                      {a.label}
                    </motion.span>
                    <span className="s2a-num">{i + 1}</span>
                    {Array.from({ length: 4 }, (_, k) => <span key={k} className="s2a-shelf" />)}
                  </motion.div>
                ))}
              </div>
              {/* navigation: jalur dan penanda */}
              <motion.svg className="s2a-routes" viewBox="0 0 100 100" preserveAspectRatio="none" initial={false} animate={{ opacity: s >= 4 ? 1 : 0 }} transition={ease}>
                <path d="M8 88 H92" stroke="var(--color-secondary)" strokeWidth="0.6" strokeDasharray="2 2" fill="none" vectorEffect="non-scaling-stroke" />
                <path d="M8 78 H92" stroke="var(--color-secondary)" strokeWidth="0.6" strokeDasharray="2 2" fill="none" vectorEffect="non-scaling-stroke" />
              </motion.svg>
              <motion.span className="s2a-you" initial={false} animate={{ opacity: s >= 4 ? 1 : 0 }} transition={ease}>📍 Kamu di sini</motion.span>
              <motion.span layoutId="nav" transition={spring} className="s2a-door">Pintu</motion.span>
              <motion.span className="s2a-kasir" layoutId="search" transition={spring}
                style={{ borderColor: s === 5 ? 'var(--color-primary)' : 'var(--color-outline)' }}>Kasir</motion.span>
              <motion.div className="s2a-bubble" initial={false} animate={{ opacity: s === 5 ? 1 : 0, scale: s === 5 ? 1 : 0.9 }} transition={ease}>
                “Kak, kecap di mana?” → <b>Lorong 3</b>
              </motion.div>
              <motion.div className="s2a-q" initial={false} animate={{ opacity: s === 0 ? 1 : 0 }} transition={ease}>Kecap di mana?</motion.div>
              <motion.span className="s2a-shopper" initial={false} animate={shopper}
                transition={walk && !reduce ? { duration: 1.8, ease: 'easeInOut', times: [0, 0.2, 0.6, 1] } : { duration: 0 }} />
            </motion.div>
          ) : (
            <motion.div key="app" className="s2a-app">
              <div className="s2a-phone">
                <motion.div layoutId="search" transition={spring} className="s2a-search">🔍 Cari “kecap”</motion.div>
                <p className="s2a-h">Kategori</p>
                {AISLES.map((a) => (
                  <motion.div key={a.id} layoutId={`aisle-${a.id}`} transition={spring} className="s2a-row" style={{ borderColor: a.hue }}>
                    <motion.span layoutId={`label-${a.id}`} transition={spring} className="s2a-rowlabel">{a.label}</motion.span>
                    <span className="s2a-rowitems">{a.items}</span>
                  </motion.div>
                ))}
                <motion.div layoutId="nav" transition={spring} className="s2a-bottomnav">
                  <span className="is-on">Beranda</span><span>Kategori</span><span>Keranjang</span><span>Akun</span>
                </motion.div>
              </div>
              <ul className="s2a-legend">
                <li><b>Organization</b> lorong → kategori</li>
                <li><b>Labeling</b> papan → nama kategori</li>
                <li><b>Navigation</b> denah → bottom nav</li>
                <li><b>Search</b> tanya kasir → search bar</li>
              </ul>
            </motion.div>
          )}
        </div>
      </LayoutGroup>
      <style>{`
        .s2a { position: absolute; inset: 0; padding: var(--space-lg); }
        .s2a-tag { position: absolute; top: 10px; left: 14px; z-index: 1; font-family: var(--font-label-md); font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--color-muted); }
        .s2a-store { position: absolute; inset: 20px 24px 20px; border: 1.5px solid var(--color-outline); border-radius: 12px; background: color-mix(in srgb, var(--color-bg) 50%, transparent); }
        .s2a-aisles { position: absolute; inset: 22% 6% 32% 6%; display: grid; grid-template-columns: repeat(5, 1fr); gap: 4%; }
        .s2a-aisle { position: relative; border: 1.5px solid; border-radius: 6px; display: flex; flex-direction: column; justify-content: flex-end; gap: 4px; padding: 6px; transition: background-color .4s, border-color .4s; }
        .s2a-shelf { height: 5px; border-radius: 2px; background: var(--color-outline); }
        .s2a-num { position: absolute; top: 6px; right: 8px; font-family: var(--font-label-md); font-size: 11px; color: var(--color-muted); }
        .s2a-sign { position: absolute; top: -26px; left: 50%; translate: -50% 0; white-space: nowrap; font-family: var(--font-label-md); font-size: 11px; padding: 2px 8px; border-radius: 4px; background: var(--color-surface-overlay); border: 1px solid var(--color-border); color: var(--color-text); }
        .s2a-routes { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
        .s2a-door, .s2a-kasir { position: absolute; bottom: -1px; font-family: var(--font-label-md); font-size: 11px; padding: 3px 10px; border: 1.5px solid var(--color-outline); border-radius: 6px 6px 0 0; background: var(--color-surface-raised); color: var(--color-muted); }
        .s2a-door { left: 3%; }
        .s2a-kasir { right: 4%; bottom: 8%; border-radius: 6px; color: var(--color-text); transition: border-color .3s; }
        .s2a-you { position: absolute; left: 10%; top: 62%; font-family: var(--font-label-md); font-size: 11px; color: var(--color-secondary); }
        .s2a-bubble { position: absolute; right: 4%; bottom: 22%; padding: 8px 12px; border-radius: 10px; background: var(--color-surface-overlay); border: 1px solid var(--color-primary); font-size: 13px; }
        .s2a-q { position: absolute; left: 50%; top: 5%; translate: -50% 0; font-family: var(--font-headline-md); font-size: 20px; color: var(--color-text); }
        .s2a-shopper { position: absolute; width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 999px; background: var(--color-secondary); box-shadow: 0 0 0 4px rgb(34 211 238 / .25), 0 0 16px rgb(34 211 238 / .6); }
        .s2a-app { position: absolute; inset: 8px 0; display: flex; align-items: center; justify-content: center; gap: 40px; }
        .s2a-phone { width: 250px; height: calc(100% - 16px); border: 1.5px solid var(--color-outline); border-radius: 26px; padding: 18px 14px 0; background: color-mix(in srgb, var(--color-bg) 60%, transparent); display: flex; flex-direction: column; gap: 6px; overflow: hidden; }
        .s2a-search { padding: 8px 12px; border-radius: 999px; border: 1px solid var(--color-primary); font-size: 12.5px; color: var(--color-muted); background: var(--color-surface-overlay); }
        .s2a-h { margin: 6px 2px 0; font-family: var(--font-label-md); font-size: 11px; color: var(--color-muted); text-transform: uppercase; letter-spacing: .08em; }
        .s2a-row { display: flex; flex-direction: column; padding: 4px 10px; border-left: 3px solid; border-radius: 6px; background: var(--color-surface-overlay); }
        .s2a-rowlabel { font-size: 13px; font-weight: 600; color: var(--color-text); }
        .s2a-rowitems { font-size: 11px; color: var(--color-muted); }
        .s2a-bottomnav { margin-top: auto; display: flex; justify-content: space-between; padding: 8px 6px 12px; border-top: 1px solid var(--color-border); font-family: var(--font-label-md); font-size: 10px; color: var(--color-muted); }
        .s2a-bottomnav .is-on { color: var(--color-primary); }
        .s2a-legend { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; font-size: 13.5px; color: var(--color-muted); }
        .s2a-legend b { display: block; color: var(--color-text); font-family: var(--font-label-md); font-size: 12px; font-weight: 500; }
        @media (max-width: 640px) { .s2a-legend { display: none; } .s2a-sign { font-size: 9px; } }
      `}</style>
    </Stage>
  );
}
