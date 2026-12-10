# Primitive motion

Setiap materi wajib punya visualisasi motion. Komponen di folder ini dipakai bersama oleh semua materi.

| Komponen | Untuk | Contoh topik |
| --- | --- | --- |
| `FlowSequence` | diagram yang tumbuh per langkah, node aktif menyala, paket data berjalan | user flow, sitemap, alur request |
| `RegroupCards` | kartu yang sama berpindah kelompok | skema organisasi, card sorting, perbandingan navigasi |
| `TokenMorph` | komponen berubah mengikuti token, nilai yang berubah disorot | design token, skala spacing/radius, tema |
| `MorphDiagram` | node yang sama berpindah posisi/bentuk antar view (tab), lane, kurva emosi | "lihat sebagai" task flow/flowchart/swimlane/BPMN/journey/wireflow, happy path → edge case |
| `StoreToApp` | denah toko → UI app, 4 komponen IA | pengantar IA |
| `CardSort` | interaktif: seret kartu ke grup, bandingkan dengan versi toko | card sorting |
| `FlowToSketch` | klik langkah di flow, sketsa screen + anotasi tergambar | wireframe sebagai sketsa |
| `FidelityMorph` | satu screen: sketsa → lo-fi → mid-fi | fidelity |
| `PrinciplesDemo` | screen diperbaiki satu prinsip per langkah | hierarchy, contrast, alignment, proximity, consistency |
| `KeywordStyle` | interaktif: keyword → moodboard → style tile | arah visual |
| `TypeScale` | interaktif: base, rasio, font | type scale |
| `ContrastLab` | interaktif: contrast ratio WCAG live | color, aksesibilitas |
| `TokenCascade` | primitive → semantic → komponen, perubahan mengalir | design token |
| `WorkshopTimer` | timer per fase workshop | semua workshop |
| `NotationSheet` | cheat sheet simbol (statis, ramah cetak) | flowchart, swimlane, BPMN |
| `StepFlow` (`components/lesson`) | tab langkah sederhana | daftar langkah proses |

Bentuk notasi (terminal, process, decision, io, screen, connector, event, gateway, task) ada di `shapes.tsx`.

## Cara jalan

Semua primitive memakai `useStepper` dan `Stage`:

- **Halaman materi (default `mode="hybrid"`)**: animasi maju saat halaman di-scroll (stage menempel di layar). Tombol ←/→, titik langkah, dan panah keyboard juga bisa dipakai, dan klik akan menggulir halaman ke posisi langkah itu.
- **`mode="click"`**: tanpa scroll, hanya tombol dan keyboard. Untuk animasi kecil.
- **Slide**: otomatis. Komponen membuat `.fragment` tersembunyi, jadi setiap klik/panah kanan di presentasi memajukan satu langkah. Setelah langkah terakhir, presentasi pindah slide. Pakai `client:load` di file slide.
- **Reduced motion**: transisi diganti instan, paket data tidak berjalan.
- **Cetak/PDF**: tombol disembunyikan dan animasi menampilkan langkah terakhir, satu halaman per slide.

Slide juga mendukung auto-animate Reveal.js: `<Slide autoAnimate>` pada dua slide berurutan, dan beri `data-id` yang sama pada elemen yang mau dianimasikan.

## Menambah primitive baru

1. Pakai `useStepper(steps.length, mode)` dan bungkus dengan `<Stage>`.
2. Data animasi lewat props (bukan children), agar bisa dipakai di MDX sebagai island.
3. Pakai token dari `DESIGN.md` (variabel CSS), easing `cubic-bezier(0.23, 1, 0.32, 1)`, dan hormati `useReducedMotion()`.
