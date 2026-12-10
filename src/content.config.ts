import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Satu materi = satu folder di src/content/courses/<slug>/
 *
 *   <slug>/course.yaml        metadata materi
 *   <slug>/sources.yaml       daftar Sumber (wajib)
 *   <slug>/<locale>/*.mdx     halaman interaktif, urut berdasarkan `order`
 *   <slug>/assets/            gambar dan file pendukung
 */
const base = './src/content/courses';
const firstSegment = ({ entry }: { entry: string }) => entry.split('/')[0];

const localized = z.object({ id: z.string(), en: z.string().optional() });

const courses = defineCollection({
  loader: glob({ base, pattern: '*/course.yaml', generateId: firstSegment }),
  schema: z.object({
    title: localized,
    description: localized,
    order: z.number().default(100),
    status: z.enum(['draft', 'published']).default('draft'),
    tags: z.array(z.string()).default([]),
    duration: z.string().optional(),
    updated: z.coerce.date().optional(),
  }),
});

const sources = defineCollection({
  loader: glob({ base, pattern: '*/sources.yaml', generateId: firstSegment }),
  schema: z.object({
    items: z
      .array(
        z.object({
          title: z.string(),
          author: z.string().optional(),
          year: z.union([z.number(), z.string()]).optional(),
          url: z.url().optional(),
          type: z.enum(['book', 'article', 'video', 'tool', 'guideline', 'other']).default('other'),
          note: z.string().optional(),
        }),
      )
      .min(1, 'Setiap materi wajib punya minimal satu Sumber.'),
  }),
});

// id contoh: "information-architecture/id/01-pengantar"
const lessons = defineCollection({
  loader: glob({ base, pattern: '*/{id,en}/*.mdx' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string().optional(),
    // Bahan pendukung (mis. cheat sheet): tidak masuk daftar bab, dibuka lewat tombol di topbar.
    resource: z.boolean().default(false),
    // Label pendek per judul h2 untuk stepper bawah, maks. ~3 kata.
    stepLabels: z.record(z.string(), z.string()).optional(),
    path: z.string().optional(), // bukan "slug": glob loader memakai slug sebagai id entri
  }),
});

export const collections = { courses, sources, lessons };
