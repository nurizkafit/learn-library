---
version: alpha
name: Learn — Cyberbougie Corporate
description: Sistem desain untuk situs materi belajar. Gelap sebagai mode utama, terang untuk cetak dan PDF.
colors:
  # Mode gelap (utama)
  surface: "#0A0B0F"
  surface-raised: "#12141A"
  surface-overlay: "#1A1D26"
  outline: "#272B36"
  on-surface: "#E8EAF0"
  on-surface-muted: "#9AA1B2"
  primary: "#8B7CFF"
  primary-hover: "#A194FF"
  on-primary: "#0A0B0F"
  secondary: "#22D3EE"
  on-secondary: "#0A0B0F"
  success: "#3DDC97"
  warning: "#FFB547"
  error: "#FF5C7A"
  # Mode terang (cetak dan PDF)
  print-surface: "#FFFFFF"
  print-surface-raised: "#F4F5F8"
  print-outline: "#D9DCE4"
  print-on-surface: "#111318"
  print-on-surface-muted: "#4A5160"
  print-primary: "#4B3BD1"
typography:
  headline-display:
    fontFamily: Host Grotesk
    fontSize: 3rem
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Host Grotesk
    fontSize: 2rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Host Grotesk
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Figtree
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.7
  body-md:
    fontFamily: Figtree
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: Figtree
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Google Sans Code
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.04em
  code:
    fontFamily: Google Sans Code
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: 0px
  sm: 4px
  md: 6px
  lg: 10px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  content-width: 72ch
  sidebar-width: 280px
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  page-print:
    backgroundColor: "{colors.print-surface}"
    textColor: "{colors.print-on-surface}"
  page-print-muted:
    backgroundColor: "{colors.print-surface-raised}"
    textColor: "{colors.print-on-surface-muted}"
  page-print-link:
    backgroundColor: "{colors.print-surface}"
    textColor: "{colors.print-primary}"
  divider-print:
    backgroundColor: "{colors.print-outline}"
    height: 1px
  heading-display:
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-display}"
  heading-lg:
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-lg}"
  heading-md:
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-md}"
  lead:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-lg}"
  caption:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
  link-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-hover}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  badge:
    backgroundColor: "{colors.surface-overlay}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
  badge-accent:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    rounded: "{rounded.full}"
  card:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  divider:
    backgroundColor: "{colors.outline}"
    height: 1px
  sidebar:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface-muted}"
    width: "{spacing.sidebar-width}"
    padding: "{spacing.lg}"
  lesson-body:
    width: "{spacing.content-width}"
    padding: "{spacing.xl}"
  section-gap:
    padding: "{spacing.2xl}"
  hero:
    padding: "{spacing.3xl}"
  callout-info:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  callout-tip:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.success}"
  callout-warning:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.warning}"
  callout-error:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.error}"
  step-tab:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  step-tab-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  code-block:
    backgroundColor: "{colors.surface-overlay}"
    textColor: "{colors.on-surface}"
    typography: "{typography.code}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  slide:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
---

# Learn — Cyberbougie Corporate

## Overview

Gaya **cyberbougie dengan sentuhan corporate**. Dasar cyberbougie: latar hitam, gradien, aksen monospace, kesan teknologi yang rapi. Sentuhan corporate menahan gaya itu agar tetap tenang dan mudah dibaca untuk materi belajar: gradien hanya sebagai aksen, satu warna utama, grid rapi, sudut kecil.

Mode gelap adalah mode utama untuk situs dan slide. Mode terang (`print-*`) hanya dipakai saat dicetak dan saat export PDF.

## Colors

- **Surface** (`#0A0B0F`): hitam kebiruan, latar semua halaman dan slide. `surface-raised` dan `surface-overlay` untuk kartu, sidebar, dan blok kode.
- **Primary, Electric Violet** (`#8B7CFF`): satu-satunya warna aksi. Tautan, tombol utama, langkah aktif.
- **Secondary, Signal Cyan** (`#22D3EE`): aksen data dan label. Tidak untuk aksi.
- **Gradien merek**: `linear-gradient(135deg, primary, secondary)`. Hanya untuk judul hero, garis aksen, dan highlight diagram. Tidak untuk latar teks panjang.
- **Status**: `success`, `warning`, `error` hanya untuk callout dan umpan balik quiz.
- **Print**: `print-surface` putih, `print-on-surface` hampir hitam, `print-primary` violet lebih gelap agar kontras di kertas.

## Typography

- **Host Grotesk** untuk heading. Grotesk dengan karakter tegas, rapat (letter-spacing negatif), memberi kesan tech yang premium.
- **Figtree** untuk teks isi. Geometris dan ramah, nyaman dibaca untuk paragraf panjang. Ini sisi "corporate".
- **Google Sans Code** untuk label, angka, nomor bab, dan kode. Monospace ini membawa sisi "cyber".
- Maksimal dua ketebalan per layar: 400 dan 600 (label 500).
- Lebar teks isi maksimal `72ch`.

## Layout

- Skala jarak kelipatan 4px: `xs` 4, `sm` 8, `md` 16, `lg` 24, `xl` 32, `2xl` 48, `3xl` 64.
- Halaman bab: sidebar `280px` + kolom isi `72ch`.
- Slide: rasio 16:9, isi rata kiri, ruang kosong lega.

## Elevation & Depth

Tidak memakai bayangan besar. Kedalaman dibuat dengan tingkat `surface` → `surface-raised` → `surface-overlay` dan garis `outline` 1px.

**Tekstur** (ciri cyberbougie, semua mati saat cetak dan PDF):

- **Grid**: garis 1px warna `primary` dengan opasitas 7%, jarak 32px, memudar ke bawah. Latar semua halaman dan slide.
- **Noise**: butiran film (SVG `feTurbulence`) opasitas 6% di atas semua lapisan, agar hitam tidak terasa datar.
- **Chromatic**: pecahan warna `error` (merah) dan `secondary` (cyan) 1.5px di kiri-kanan heading `h1`. Versi kuat (3px) hanya untuk judul slide dan hero.
- **Glow**: cahaya radial `primary` → `secondary` di pojok hero dan slide judul.

Implementasi di `src/styles/textures.css`: class `.textured`, `.chroma`, `.chroma-strong`, `.text-gradient`, `.glow`, `.rule-gradient`.

## Shapes

Sudut kecil dan konsisten: `sm` 4px untuk tab dan chip kecil, `md` 6px untuk tombol, callout, dan blok kode, `lg` 10px untuk kartu. `full` hanya untuk badge. Slide tanpa sudut.

## Motion

Belum menjadi token di spesifikasi DESIGN.md (v0.4), jadi ditulis di sini:

- Durasi cepat 120ms (hover, tekan), standar 200ms (ganti panel, buka popover).
- Easing `cubic-bezier(0.23, 1, 0.32, 1)` (ease-out kuat). Tidak memakai `ease-in` untuk UI.
- Hormati `prefers-reduced-motion`: ganti gerak dengan fade.

## Components

- **Tombol utama**: latar `primary`, teks `on-primary`, label mono. Satu tombol utama per layar.
- **Badge**: mono kecil, latar `surface-overlay`, teks `secondary`.
- **Kartu**: `surface-raised`, garis `outline`, sudut `lg`.
- **Callout**: latar `surface-raised`, garis kiri 3px berwarna sesuai jenis (info = primary, tip = success, warning = warning).
- **Tab langkah (StepFlow)**: label mono, aktif memakai `primary`.
- **Blok kode**: `surface-overlay`, font `code`.
- **Slide**: latar `surface`, judul `headline-display` dengan gradien merek pada slide judul.

## Do's and Don'ts

- Do gunakan gradien hanya di satu elemen per layar.
- Do jaga kontras WCAG AA (4.5:1) untuk semua teks.
- Do gunakan Host Grotesk untuk heading, Figtree untuk paragraf, dan mono hanya untuk label, angka, dan kode.
- Don't pakai neon berlebihan atau glitch beranimasi. Tekstur cukup grid, noise, dan chromatic statis. Ini materi belajar, bukan poster.
- Don't pakai chromatic di teks isi atau teks kecil. Hanya heading besar.
- Don't pakai warna `secondary` untuk tombol atau tautan.
- Don't cetak latar gelap. Saat print dan PDF selalu pakai token `print-*`.
