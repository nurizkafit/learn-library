# Engine slide native (disiapkan)

Sekarang mode presentasi memakai Reveal.js (`site.slidesEngine = 'reveal'` di `src/config/site.ts`).
Folder ini adalah tempat engine slide buatan sendiri dengan komponen Astro.

## Kontrak yang harus dipenuhi

File slide (`src/content/courses/<slug>/slides/<locale>.mdx`) hanya memakai:

- `<Slide layout="...">`: menghasilkan `<section data-slide data-layout>`
- `<Notes>`: menghasilkan `<aside class="notes">`
- komponen dari `src/components/lesson/` dan `src/components/ui/`

Engine native cukup membaca markup itu. Materi tidak perlu ditulis ulang saat engine diganti.

## Yang perlu dibuat

- Navigasi keyboard (panah, spasi), URL per slide (`#/3`)
- Skala 16:9 yang konsisten
- Speaker view (catatan + slide berikutnya)
- Gaya cetak `@page { size: 1920px 1080px }` agar `scripts/export-pdf.mjs` tetap bekerja

## Cara mengaktifkan

Ubah `slidesEngine` ke `'native'` di `src/config/site.ts`.
