# Primitive motion

Setiap materi wajib punya visualisasi motion. Komponen di folder ini dipakai bersama oleh semua materi.

| Komponen | Untuk | Contoh topik |
| --- | --- | --- |
| `FlowSequence` | diagram yang tumbuh per langkah, node aktif menyala, paket data berjalan | user flow, sitemap, alur request |
| `RegroupCards` | kartu yang sama berpindah kelompok | skema organisasi, card sorting, perbandingan navigasi |
| `TokenMorph` | komponen berubah mengikuti token, nilai yang berubah disorot | design token, skala spacing/radius, tema |
| `StepFlow` (`components/lesson`) | tab langkah sederhana | daftar langkah proses |

## Cara jalan

Semua primitive memakai `useStepper` dan `Stage`:

- **Halaman materi (default `mode="hybrid"`)**: animasi maju saat halaman di-scroll (stage menempel di layar). Tombol ←/→, titik langkah, dan panah keyboard juga bisa dipakai, dan klik akan menggulir halaman ke posisi langkah itu.
- **`mode="click"`**: tanpa scroll, hanya tombol dan keyboard. Untuk animasi kecil.
- **Slide**: otomatis. Komponen membuat `.fragment` tersembunyi, jadi setiap klik/panah kanan di presentasi memajukan satu langkah. Setelah langkah terakhir, presentasi pindah slide. Pakai `client:load` di file slide.
- **Reduced motion**: transisi diganti instan, paket data tidak berjalan.
- **Cetak/PDF**: tombol disembunyikan.

Slide juga mendukung auto-animate Reveal.js: `<Slide autoAnimate>` pada dua slide berurutan, dan beri `data-id` yang sama pada elemen yang mau dianimasikan.

## Menambah primitive baru

1. Pakai `useStepper(steps.length, mode)` dan bungkus dengan `<Stage>`.
2. Data animasi lewat props (bukan children), agar bisa dipakai di MDX sebagai island.
3. Pakai token dari `DESIGN.md` (variabel CSS), easing `cubic-bezier(0.23, 1, 0.32, 1)`, dan hormati `useReducedMotion()`.
