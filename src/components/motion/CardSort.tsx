import { useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import './motion.css';

/**
 * Card sorting mini (open sort). Peserta menyeret kartu ke grup dan memberi nama grup,
 * lalu membandingkan hasilnya dengan susunan "versi toko".
 * Tanpa mouse: klik/Enter pada kartu untuk memilih, lalu klik grup tujuan.
 */
type Item = { label: string; store: string };

const DEFAULT_ITEMS: Item[] = [
  { label: 'Air mineral', store: 'Minuman' },
  { label: 'Teh botol', store: 'Minuman' },
  { label: 'Susu UHT', store: 'Minuman' },
  { label: 'Mi instan', store: 'Makanan instan' },
  { label: 'Sarden kaleng', store: 'Makanan instan' },
  { label: 'Kecap', store: 'Bumbu dapur' },
  { label: 'Saus sambal', store: 'Bumbu dapur' },
  { label: 'Minyak goreng', store: 'Bumbu dapur' },
  { label: 'Popok', store: 'Kebutuhan bayi' },
  { label: 'Susu bubuk bayi', store: 'Kebutuhan bayi' },
  { label: 'Sabun cuci', store: 'Kebersihan' },
  { label: 'Tisu', store: 'Kebersihan' },
];

const POOL = '__pool';

export default function CardSort({
  items = DEFAULT_ITEMS,
  groups: groupCount = 5,
  title = 'Card sorting mini',
  figjam,
}: { items?: Item[]; groups?: number; title?: string; figjam?: string }) {
  const reduce = useReducedMotion();
  const spring = reduce ? { duration: 0 } : { type: 'spring' as const, stiffness: 420, damping: 34 };
  const initial = () => Object.fromEntries(items.map((i) => [i.label, POOL])) as Record<string, string>;
  const [place, setPlace] = useState<Record<string, string>>(initial);
  const [names, setNames] = useState<string[]>(() => Array.from({ length: groupCount }, (_, i) => `Grup ${i + 1}`));
  const [picked, setPicked] = useState<string | null>(null);
  const [compare, setCompare] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  // Dengan link FigJam, latihan dikerjakan di FigJam; area ini langsung menampilkan versi toko untuk pembahasan.
  const [view, setView] = useState<'empty' | 'store'>('empty');
  // Presentasi: layout mengirim 'cs:view' (empty/store) saat Lanjut/Kembali, jadi versi toko muncul setelah latihan.
  useEffect(() => {
    const el = rootRef.current; if (!el) return;
    const on = (e: Event) => { const v = (e as CustomEvent<string>).detail; if (v === 'store') showStore(); else showEmpty(); };
    el.addEventListener('cs:view', on);
    return () => el.removeEventListener('cs:view', on);
  });

  const move = (label: string, target: string) => { setPlace((p) => ({ ...p, [label]: target })); setPicked(null); };
  const dropAt = (label: string, x: number, y: number) => {
    const el = document.elementsFromPoint(x, y).find((e) => (e as HTMLElement).dataset?.group) as HTMLElement | undefined;
    if (el?.dataset.group) move(label, el.dataset.group);
  };

  // Skor: untuk setiap grup, kategori toko terbanyak dianggap "maksud" grup itu.
  const groupIds = names.map((_, i) => `g${i}`);
  const majority: Record<string, string> = {};
  groupIds.forEach((g) => {
    const counts: Record<string, number> = {};
    items.filter((i) => place[i.label] === g).forEach((i) => (counts[i.store] = (counts[i.store] ?? 0) + 1));
    majority[g] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '';
  });
  const placed = items.filter((i) => place[i.label] !== POOL);
  const match = placed.filter((i) => majority[place[i.label]] === i.store).length;

  const autoFill = () => {
    const stores = [...new Set(items.map((i) => i.store))];
    setPlace(Object.fromEntries(items.map((i) => [i.label, `g${Math.min(stores.indexOf(i.store), groupCount - 1)}`])));
    setNames(names.map((n, i) => stores[i] ?? n));
  };
  const showStore = () => { autoFill(); setCompare(false); setPicked(null); setView('store'); };
  const showEmpty = () => { setPlace(initial()); setCompare(false); setPicked(null); setNames(names.map((_, i) => `Grup ${i + 1}`)); setView('empty'); };

  const card = (i: Item) => {
    const ok = compare && place[i.label] !== POOL && majority[place[i.label]] === i.store;
    const bad = compare && place[i.label] !== POOL && !ok;
    return (
      <motion.button
        key={i.label}
        type="button"
        layoutId={`cs-${i.label}`}
        transition={spring}
        drag
        dragSnapToOrigin
        dragMomentum={false}
        whileDrag={{ scale: 1.06, zIndex: 20, boxShadow: '0 12px 30px rgb(0 0 0 / .45)' }}
        onDragEnd={(e) => {
          const pe = e as PointerEvent;
          dropAt(i.label, pe.clientX, pe.clientY);
        }}
        onClick={() => setPicked((p) => (p === i.label ? null : i.label))}
        className={`cs-card${picked === i.label ? ' is-picked' : ''}${ok ? ' is-ok' : ''}${bad ? ' is-bad' : ''}`}
        aria-pressed={picked === i.label}
      >
        {i.label}
        {compare && place[i.label] !== POOL && <span className="cs-store">toko: {i.store}</span>}
      </motion.button>
    );
  };

  return (
    <div className="mstage cs" ref={rootRef} data-view={view}>
      <div className="mstage-head"><p className="mstage-title">{title}</p></div>
      <LayoutGroup>
        <div className="cs-body">
          <div className="cs-pool" data-group={POOL} onClick={() => picked && move(picked, POOL)}>
            <p className="cs-label">Kartu ({items.filter((i) => place[i.label] === POOL).length})</p>
            <div className="cs-cards">{items.filter((i) => place[i.label] === POOL).map(card)}</div>
          </div>
          <div className="cs-groups" style={{ gridTemplateColumns: `repeat(${groupCount}, minmax(0, 1fr))` }}>
            {groupIds.map((g, gi) => (
              <div key={g} data-group={g} className={`cs-group${picked ? ' is-target' : ''}`}
                onClick={(e) => { if (picked && (e.target as HTMLElement).tagName !== 'INPUT') move(picked, g); }}>
                <input className="cs-name" value={names[gi]} aria-label={`Nama grup ${gi + 1}`}
                  onChange={(e) => setNames(names.map((n, k) => (k === gi ? e.target.value : n)))} />
                <div className="cs-cards">{items.filter((i) => place[i.label] === g).map(card)}</div>
              </div>
            ))}
          </div>
        </div>
      </LayoutGroup>
      <div className="mstage-footer">
        <div className="mstage-caption" aria-live="polite">
          <p>
            {compare
              ? <><span className="mstage-count">{match}/{placed.length}</span>kartu satu grup dengan susunan toko. Beda bukan berarti salah: itu tanda mental model yang berbeda.</>
              : picked
                ? <>Pilih grup tujuan untuk <b>{picked}</b>.</>
                : figjam && view === 'store'
                ? <>Ini <b>versi toko</b>. Bandingkan dengan hasil peserta di FigJam: di mana mereka menaruh Susu UHT dan Susu bubuk bayi?</>
                : figjam
                ? <>Mode kosong. Seret kartu untuk demo, atau buka FigJam untuk latihan peserta.</>
                : <>Seret kartu ke grup (atau klik kartu lalu klik grup). Ganti nama grup sesuai pikiranmu.</>}
          </p>
        </div>
        <div className="mstage-controls">
          {figjam ? (
            <div className="cs-seg" role="group" aria-label="Tampilan">
              <button type="button" className={`cs-btn${view === 'empty' ? ' is-on' : ''}`} aria-pressed={view === 'empty'} onClick={showEmpty}>Kosong</button>
              <button type="button" className={`cs-btn${view === 'store' ? ' is-on' : ''}`} aria-pressed={view === 'store'} onClick={showStore}>Versi toko</button>
            </div>
          ) : (
            <>
              <button type="button" className="cs-btn" onClick={showEmpty}>Reset</button>
              <button type="button" className="cs-btn" onClick={autoFill}>Contoh isi</button>
            </>
          )}
          {figjam && <a className="cs-btn is-primary" href={figjam} target="_blank" rel="noopener">Buka FigJam latihan ↗</a>}
{!figjam &&           <button type="button" className="cs-btn is-primary" onClick={() => setCompare((c) => !c)} disabled={!placed.length}>
            {compare ? 'Sembunyikan' : 'Bandingkan dengan versi toko'}
          </button>}
        </div>
      </div>
      <style>{`
        .cs-body { display: grid; grid-template-columns: 220px 1fr; gap: var(--space-md); padding: var(--space-lg); }
        .cs-pool, .cs-group { border: 1px dashed var(--color-outline); border-radius: var(--radius-md); padding: var(--space-sm); background: color-mix(in srgb, var(--color-bg) 45%, transparent); min-height: 160px; transition: border-color .2s, background-color .2s; }
        .cs-group.is-target { border-color: var(--color-primary); cursor: pointer; }
        .cs-group.is-target:hover { background: rgb(139 124 255 / .08); }
        .cs-label { margin: 0 0 8px; font-family: var(--font-label-md); font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--color-muted); }
        .cs-name { width: 100%; margin: 0 0 8px; padding: 4px 6px; border: 1px solid transparent; border-radius: 4px; background: transparent; color: var(--color-secondary); font-family: var(--font-label-md); font-size: 12px; }
        .cs-name:hover, .cs-name:focus { border-color: var(--color-outline); outline: none; background: var(--color-surface-overlay); }
        .cs-groups { display: grid; gap: var(--space-sm); }
        .cs-cards { display: flex; flex-wrap: wrap; gap: 6px; }
        .cs-group .cs-cards { flex-direction: column; flex-wrap: nowrap; }
        .cs-card { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 7px 10px; border-radius: var(--radius-sm); border: 1px solid var(--color-border); background: var(--color-surface-overlay); color: var(--color-text); font: inherit; font-size: 13px; text-align: left; cursor: grab; touch-action: none; user-select: none; }
        .cs-card:active { cursor: grabbing; }
        .cs-card.is-picked { border-color: var(--color-primary); box-shadow: 0 0 0 2px rgb(139 124 255 / .35); }
        .cs-card.is-ok { border-color: var(--color-success); }
        .cs-card.is-bad { border-color: var(--color-warning); }
        .cs-store { font-family: var(--font-label-md); font-size: 10px; color: var(--color-muted); }
        .cs-btn { display: inline-flex; align-items: center; text-decoration: none; font-family: var(--font-label-md); font-size: 12px; padding: 8px 12px; border-radius: var(--radius-md); border: 1px solid var(--color-border); background: var(--color-surface-overlay); color: var(--color-text); cursor: pointer; }
        .cs-seg { display: inline-flex; padding: 3px; gap: 3px; border: 1px solid var(--color-border); border-radius: var(--radius-md); }
        .cs-seg .cs-btn { border-color: transparent; background: none; color: var(--color-muted); }
        .cs-seg .cs-btn.is-on { background: var(--color-surface-overlay); border-color: var(--color-outline); color: var(--color-text); }
        .cs-btn.is-primary { background: var(--color-primary); border-color: var(--color-primary); color: var(--color-on-primary); }
        .cs-btn:disabled { opacity: .4; cursor: default; }
        @media (max-width: 860px) { .cs-body { grid-template-columns: 1fr; } .cs-groups { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }
        .reveal .cs .mstage-footer { flex-wrap: wrap; }
        .reveal .cs-body { grid-template-columns: 220px 1fr !important; padding: 16px; }
        .reveal .cs-pool, .reveal .cs-group { min-height: 120px; }
      `}</style>
    </div>
  );
}
