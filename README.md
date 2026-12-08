# learn-library

Situs materi belajar di **learn.nurizka.com**. Satu repo untuk semua materi. Setiap materi punya:

- halaman interaktif per bab: `/<slug>/1`, `/<slug>/2`, ...
- mode presentasi (Reveal.js): `/<slug>/slides`
- PDF dari deck: `/<slug>/slides.pdf`
- bagian **Sumber** di akhir bab terakhir

Bahasa: Indonesia di root (`/<slug>`), Inggris di `/en/<slug>` setelah file EN ditulis.

## Stack

Astro (output statis) + MDX + React islands untuk komponen interaktif + Reveal.js untuk slide. Hosting: Cloudflare Pages.

## Struktur

```
src/
├─ config/site.ts            # nama situs, locale, engine slide
├─ content.config.ts         # skema materi (Content Collections)
├─ content/courses/<slug>/   # SATU FOLDER = SATU MATERI
│  ├─ course.yaml            # judul, deskripsi, urutan, status
│  ├─ sources.yaml           # Sumber (wajib minimal satu)
│  ├─ id/01-*.mdx            # bab, urut berdasarkan `order`
│  ├─ en/                    # versi Inggris (opsional)
│  ├─ slides/id.mdx          # deck presentasi
│  └─ assets/
├─ components/
│  ├─ ui/                    # komponen dasar (Callout, Sources)
│  ├─ lesson/                # komponen interaktif untuk bab (React islands)
│  ├─ layout/                # navigasi bab
│  └─ slides/
│     ├─ Slide.astro, Notes.astro   # dipakai di file slide, netral terhadap engine
│     ├─ Deck.astro                 # memilih engine dari site.slidesEngine
│     └─ engines/
│        ├─ reveal/          # Reveal.js (aktif)
│        └─ native/          # komponen Astro sendiri (disiapkan)
├─ layouts/                  # BaseLayout, LessonLayout
├─ pages/[...lang]/          # routing; ID tanpa prefix, EN di /en
├─ i18n/ui.ts                # teks UI per bahasa
└─ styles/                   # tokens.css (design tokens), global.css, print.css
templates/course/            # template untuk materi baru
scripts/
├─ new-course.mjs            # salin template ke materi baru
└─ export-pdf.mjs            # export deck ke PDF
```

## Design system

Sumber token dan panduan visual: [`DESIGN.md`](DESIGN.md) (format [google-labs-code/design.md](https://github.com/google-labs-code/design.md)). Gaya: cyberbougie dengan sentuhan corporate. Gelap di layar, terang saat cetak dan PDF.

- Ubah warna, font, jarak, dan radius hanya di `DESIGN.md`.
- `npm run design:lint` memeriksa `DESIGN.md`.
- `npm run design:tokens` membuat `src/styles/tokens.generated.css` (otomatis sebelum `dev` dan `build`).
- Tekstur (grid, noise, chromatic, glow) ada di `src/styles/textures.css`.

## Perintah

| Perintah | Fungsi |
| --- | --- |
| `npm install` | pasang dependensi |
| `npm run dev` | server lokal di `localhost:4321` (materi draf ikut tampil) |
| `npm run build` | build ke `dist/` (hanya materi `status: published`) |
| `npm run export:pdf` | buat `dist/<slug>/slides.pdf` dari setiap deck (setelah build) |
| `npm run new:course -- <slug>` | buat materi baru dari template |

Build dengan materi draf (misalnya untuk preview branch): `PUBLIC_SHOW_DRAFTS=true npm run build`.

Export PDF butuh Chromium: `npx playwright install chromium` (sekali saja).

## Menambah materi baru

1. `npm run new:course -- nama-materi`
2. Edit `src/content/courses/nama-materi/course.yaml` dan `sources.yaml`.
3. Tulis bab di `id/` dan deck di `slides/id.mdx`.
4. Ganti `status: draft` ke `published` saat siap tayang.

Tidak perlu mengubah routing atau komponen.

## Aturan isi

- Materi netral: tidak menyebut nama acara atau penyelenggara tertentu, agar bisa dipakai ulang.
- Setiap materi wajib punya Sumber.
- Komponen baru yang bisa dipakai materi lain masuk ke `src/components/`, bukan ke folder materi.

## Deploy ke Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Custom domain: `learn.nurizka.com`

Catatan: `slides.pdf` dibuat oleh `npm run export:pdf`, yang butuh Chromium. Lingkungan build Cloudflare Pages belum diatur untuk ini, jadi untuk sekarang jalankan export di lokal atau tambahkan GitHub Action nanti.
