import { defaultLocale, type Locale } from '@/config/site';

const ui = {
  id: {
    'catalog.title': 'Materi',
    'course.start': 'Mulai belajar',
    'course.chapters': 'Daftar bab',
    'course.slides': 'Mode presentasi',
    'course.pdf': 'Unduh PDF',
    'course.chapterUnit': 'bab',
    'lesson.prev': 'Sebelumnya',
    'lesson.next': 'Selanjutnya',
    'sources.title': 'Sumber',
    'draft': 'Draf',
  },
  en: {
    'catalog.title': 'Courses',
    'course.start': 'Start learning',
    'course.chapters': 'Chapters',
    'course.slides': 'Presentation mode',
    'course.pdf': 'Download PDF',
    'course.chapterUnit': 'chapters',
    'lesson.prev': 'Previous',
    'lesson.next': 'Next',
    'sources.title': 'Sources',
    'draft': 'Draft',
  },
} as const;

export type UIKey = keyof (typeof ui)['id'];

export function useT(locale: Locale) {
  return (key: UIKey) => ui[locale]?.[key] ?? ui[defaultLocale][key];
}

/** Ambil teks bertingkat bahasa { id, en? } dengan fallback ke ID. */
export const pick = (value: { id: string; en?: string }, locale: Locale) => value[locale] ?? value.id;

/** Buat path dengan prefix bahasa (ID tanpa prefix). */
export const localePath = (locale: Locale, path: string) =>
  locale === defaultLocale ? path : `/${locale}${path}`;
