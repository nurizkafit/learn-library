import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { defaultLocale, locales, type Locale } from '@/config/site';

export type Course = CollectionEntry<'courses'>;
export type Lesson = CollectionEntry<'lessons'>;

// Draf tampil saat dev, atau saat build dengan PUBLIC_SHOW_DRAFTS=true (berguna untuk preview branch).
const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === 'true';

/** Pecah id lesson/slides: "<course>/<locale>/<file>" atau "<course>/slides/<locale>". */
export function parseLessonId(id: string) {
  const [course, locale] = id.split('/');
  return { course, locale: locale as Locale };
}
export function parseSlidesId(id: string) {
  const [course, , locale] = id.split('/');
  return { course, locale: locale as Locale };
}

export async function getCourses() {
  const all = await getCollection('courses', (c) => showDrafts || c.data.status === 'published');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getLessons(course: string, locale: Locale) {
  const all = await getCollection('lessons', (l) => {
    const p = parseLessonId(l.id);
    return p.course === course && p.locale === locale && !l.data.resource;
  });
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Bahan pendukung (cheat sheet dll.): halaman sendiri di /<course>/<slug>, tidak dihitung sebagai bab. */
export async function getResources(course: string, locale: Locale) {
  const all = await getCollection('lessons', (l) => {
    const p = parseLessonId(l.id);
    return p.course === course && p.locale === locale && l.data.resource;
  });
  return all.sort((a, b) => a.data.order - b.data.order).map((l) => ({ entry: l, slug: l.data.path ?? String(l.data.order), title: l.data.title }));
}

export async function getSources(course: string) {
  return (await getEntry('sources', course))?.data.items ?? [];
}

/** Locale yang punya isi untuk materi ini. ID selalu ada; EN hanya jika sudah ditulis. */
export async function getCourseLocales(course: string): Promise<Locale[]> {
  const result: Locale[] = [];
  for (const l of locales) if ((await getLessons(course, l)).length) result.push(l);
  return result.length ? result : [defaultLocale];
}

/** Nilai untuk parameter rest [...lang]: undefined untuk ID, "en" untuk EN. */
export const langParam = (locale: Locale) => (locale === defaultLocale ? undefined : locale);
export const localeFromParam = (lang?: string): Locale => (lang as Locale) ?? defaultLocale;
