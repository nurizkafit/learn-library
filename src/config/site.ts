export const locales = ['id', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'id';

export const site = {
  name: 'Learn',
  author: 'Nurizka',
  url: 'https://learn.nurizka.com',
  /**
   * Mesin untuk mode presentasi.
   * - 'reveal': Reveal.js (dipakai sekarang)
   * - 'native': komponen Astro sendiri (disiapkan, lihat src/components/slides/engines/native)
   */
  slidesEngine: 'reveal' as 'reveal' | 'native',
};
