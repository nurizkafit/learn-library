import { useCallback, useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'motion/react';

/**
 * Status langkah bersama untuk semua primitive motion.
 *
 * mode:
 * - 'hybrid' : (default di web) langkah ikut scroll, dan tombol/keyboard juga bisa dipakai.
 *              Klik tombol menggulir halaman ke posisi langkah itu, jadi keduanya selalu sinkron.
 * - 'click'  : hanya tombol prev/next dan keyboard, tanpa scroll (untuk animasi kecil).
 * - 'slides' : otomatis di dalam deck presentasi. Komponen membuat .fragment tersembunyi,
 *              satu per langkah; klik/panah di presentasi memajukan animasi.
 */
export type StepMode = 'hybrid' | 'click';

export function useStepper(total: number, preferred: StepMode = 'hybrid') {
  const rootRef = useRef<HTMLDivElement>(null);
  const fragmentsRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<StepMode | 'slides'>(preferred);

  useEffect(() => {
    const printPdf = /print-pdf/.test(location.search);
    if (printPdf || matchMedia('print').matches) {
      // PDF dan cetak memakai state akhir animasi, supaya isinya lengkap.
      setMode('click');
      setStep(total - 1);
    } else if (rootRef.current?.closest('.reveal')) setMode('slides');
    else if (rootRef.current?.closest('.lesson')) setMode('click');
  }, [total]);

  const clamp = useCallback((n: number) => Math.max(0, Math.min(total - 1, n)), [total]);

  // Hybrid: progress scroll 0..1 dipetakan ke langkah.
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (mode === 'hybrid') setStep(clamp(Math.floor(p * total * 0.999)));
  });

  const go = useCallback(
    (n: number) => {
      const target = clamp(n);
      const el = rootRef.current;
      if (mode === 'hybrid' && el) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        const range = el.offsetHeight - window.innerHeight;
        const y = top + (range * (target + 0.5)) / total;
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      }
      setStep(target);
    },
    [clamp, mode, total],
  );
  const next = useCallback(() => go(step + 1), [go, step]);
  const prev = useCallback(() => go(step - 1), [go, step]);

  // Slides: hitung fragment yang tampil.
  useEffect(() => {
    if (mode !== 'slides' || !fragmentsRef.current) return;
    const frags = [...fragmentsRef.current.querySelectorAll('.fragment')];
    const read = () => setStep(clamp(frags.filter((f) => f.classList.contains('visible')).length));
    const mo = new MutationObserver(read);
    frags.forEach((f) => mo.observe(f, { attributes: true, attributeFilter: ['class'] }));
    (window as unknown as { Reveal?: { sync?: () => void } }).Reveal?.sync?.();
    read();
    return () => mo.disconnect();
  }, [mode, clamp]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (mode === 'slides') return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); next(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prev(); }
  };

  return { step, total, next, prev, go, mode, rootRef, fragmentsRef, onKeyDown };
}
