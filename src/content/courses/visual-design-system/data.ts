/**
 * Data visual untuk materi Visual Design & Design System.
 * Dipakai bersama oleh halaman web (id/*.mdx).
 */
import type { FlowEdge, FlowNode, FlowStep } from '@/components/motion/FlowSequence';

/* ---------- Bagian 5: bahan lain ---------- */
export const menuPreview = { title: 'Nasi ayam geprek', desc: 'Sambal bawang, lalapan · Rp 15.000', action: 'Pesan', dark: true };

export const otherIngredients = [
  {
    caption: 'Tanpa keputusan: jarak 9px, radius 0, tanpa elevation, label tombol “Submit”.',
    tokens: { radius: '0px', padding: '9px', gap: '5px', primary: '#E8590C', surface: '#FFFBF5', shadow: '0 0 0 0 rgb(0 0 0 / 0)', label: 'Submit' },
  },
  {
    caption: 'Spacing: semua jarak kelipatan 4/8 (16px padding, 8px gap). Layar terasa lebih teratur.',
    tokens: { radius: '0px', padding: '16px', gap: '8px', primary: '#E8590C', surface: '#FFFBF5', shadow: '0 0 0 0 rgb(0 0 0 / 0)', label: 'Submit' },
  },
  {
    caption: 'Radius: sudut membulat sedang (12px). Radius ikut membawa kesan: tajam = tegas, bulat = ramah.',
    tokens: { radius: '12px', padding: '16px', gap: '8px', primary: '#E8590C', surface: '#FFFBF5', shadow: '0 0 0 0 rgb(0 0 0 / 0)', label: 'Submit' },
  },
  {
    caption: 'Elevation: bayangan lembut memisahkan kartu dari latar. Pakai sedikit level saja.',
    tokens: { radius: '12px', padding: '16px', gap: '8px', primary: '#E8590C', surface: '#FFFBF5', shadow: '0 8px 24px rgb(0 0 0 / .28)', label: 'Submit' },
  },
  {
    caption: 'Iconography dan voice & tone: ikon dengan gaya yang sama, dan label tombol memakai bahasa user (“Pesan”, bukan “Submit”).',
    tokens: { radius: '12px', padding: '16px', gap: '8px', primary: '#E8590C', surface: '#FFFBF5', shadow: '0 8px 24px rgb(0 0 0 / .28)', label: 'Pesan', icon: '🍗' },
  },
];

/* ---------- Bagian 8: Figma MCP ---------- */
export const mcpFlow: { nodes: FlowNode[]; edges: FlowEdge[]; steps: FlowStep[] } = {
  nodes: [
    { id: 'board', label: 'Moodboard\n+ keyword', x: 0, y: 0, shape: 'io' },
    { id: 'ai', label: 'Client AI\n(Claude, dll.)', x: 270, y: 0 },
    { id: 'mcp', label: 'Figma MCP\nserver', x: 540, y: 0 },
    { id: 'file', label: 'Template\nstylesheet', x: 810, y: 0, shape: 'screen' },
    { id: 'check', label: 'Cek manual:\ncontrast, lisensi', x: 810, y: 160, shape: 'decision' },
    { id: 'done', label: 'Stylesheet\nsiap dipakai', x: 540, y: 160, shape: 'terminal' },
  ],
  edges: [
    { from: 'board', to: 'ai', label: 'prompt' }, { from: 'ai', to: 'mcp', label: 'baca/tulis' }, { from: 'mcp', to: 'file', label: 'variable' },
    { from: 'file', to: 'check' }, { from: 'check', to: 'done', label: 'lolos' },
  ],
  steps: [
    { show: ['board'], active: ['board'], caption: 'Mulai dari bahan yang sama: moodboard dan 3 keyword.' },
    { show: ['ai'], active: ['ai'], flow: ['board', 'ai'], caption: 'Bahan itu dikirim ke client AI sebagai prompt.' },
    { show: ['mcp'], active: ['mcp'], flow: ['ai', 'mcp'], caption: 'Lewat Figma MCP server, AI bisa membaca dan menulis isi file Figma.' },
    { show: ['file'], active: ['file'], flow: ['mcp', 'file'], caption: 'AI mengisi nilai di template stylesheet: warna, font, ukuran, radius.' },
    { show: ['check', 'done'], active: ['check', 'done'], flow: ['check', 'done'], caption: 'Hasil AI tetap diperiksa manusia: sesuai keyword, contrast lolos, font berlisensi bebas.' },
  ],
};

export const mcpPrompt = `Baca frame "Moodboard" dan "Brief & keyword" di file Figma ini.
App: pesan makanan kantin kampus.

Isi nilai variable di template stylesheet:
1. Primitive color: brand 100/500/700 dan neutral 50/200/500/900 dari moodboard.
2. Semantic color: bg, surface, text-primary, text-secondary, border, action-primary.
3. Font heading dan font body (gratis, mendukung bahasa Indonesia).
4. Lima ukuran teks dari base size dan rasio type scale, lalu radius.

Jelaskan kaitan tiap nilai dengan keyword.
Pastikan contrast teks minimal 4.5:1 dan komponen minimal 3:1.`;

/* ---------- Bagian 7: workshop ---------- */
export const workshopPhases = [
  { label: 'Produk dan keyword', minutes: 2, detail: 'Tulis deskripsi produk dan 3 brand keyword.' },
  { label: 'Moodboard', minutes: 3, detail: 'Tempel 6–9 referensi di area bebas.' },
  { label: 'Font dan warna', minutes: 3, detail: 'Ubah kartu di template Figma Design, lalu tempel ke FigJam.' },
  { label: 'Style, shape, imagery, layout, scale', minutes: 2, detail: 'Tandai satu chip di setiap section dengan stamp ✓ atau ganti warna chip.' },
  { label: 'Export PDF', minutes: 1, detail: 'Klik kanan section Peserta → Export selection → PDF.' },
  { label: 'Prompt ke AI', minutes: 3, detail: 'Upload PDF dan tempel prompt. Simpan DESIGN.md dan DESIGN.html.' },
  { label: 'Cek hasil', minutes: 1, detail: 'Buka DESIGN.html, cek dengan checklist.' },
];

/* ---------- Bagian 7: workshop moodboard sheet → DESIGN.md ---------- */
export const designPrompt = `Kamu adalah design system engineer. PDF terlampir adalah moodboard sheet untuk sebuah produk digital. Isinya: deskripsi produk, 3 brand keyword, moodboard, font pilihan, brand color, neutral color, accent color, visual style, shape, imagery style, layout, dan scale.

Buat dua file dari sheet itu.

1. DESIGN.md, mengikuti spesifikasi DESIGN.md dari Google Labs (github.com/google-labs-code/design.md).
- YAML front matter: version: alpha, name, description, colors, typography, rounded, spacing, components.
- colors memakai nama role, bukan nama warna: primary, on-primary, primary-container, on-primary-container, secondary, on-secondary, tertiary, on-tertiary, neutral, surface, surface-container, on-surface, on-surface-variant, outline, error, on-error.
  Brand color 1 → primary, brand color 2 → primary-container atau varian primary. Accent color → secondary dan tertiary. Neutral color → neutral, surface, on-surface, outline.
- Setiap pasangan on-X di atas X harus lolos contrast WCAG 4.5:1. Kalau warna dari sheet tidak lolos, geser lightness-nya dan tulis alasannya.
- typography: level display, headline-lg, headline-md, title, body-lg, body-md, body-sm, label-lg, label-md, label-sm. Setiap level punya fontFamily, fontSize, fontWeight, lineHeight, letterSpacing. Pakai font dari sheet. Ukuran mengikuti rasio type scale dari sheet, dengan body-md 16px.
- spacing mengikuti dasar spacing dari sheet (xs, sm, md, lg, xl, 2xl).
- rounded mengikuti shape dari sheet (none, sm, md, lg, full).
- components memakai referensi token, misalnya {colors.primary}: button-primary, button-primary-hover, button-secondary, input, card, chip, badge, list-item, navigation-bar.
- Bagian markdown, dengan urutan ini: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Do's and Don'ts.
  Di Overview, jelaskan hubungan 3 keyword dengan visual style dan imagery style. Di Layout, jelaskan pola layout dari sheet. Tulis alasan singkat untuk setiap keputusan.

2. DESIGN.html: satu file HTML mandiri berisi UI kit dari DESIGN.md.
- Semua CSS di dalam file. Font boleh dari Google Fonts. Tanpa library lain.
- Token menjadi CSS custom properties dengan nama yang sama, misalnya --colors-primary dan --rounded-md.
- Isi halaman: palet warna (hex dan rasio contrast tiap pasangan), skala tipografi, spacing dan rounded, semua komponen dalam state default, hover, dan disabled, lalu satu contoh layar utama produk (sesuai deskripsi produk) dengan layout dari sheet. Layar itu hanya memakai komponen dari UI kit.

Aturan:
- Jangan menambah warna di luar sheet, kecuali tint/shade turunan dan error.
- Kalau ada yang tidak jelas di sheet, tulis asumsinya di bagian Overview.
- Berikan DESIGN.md dan DESIGN.html sebagai dua blok kode terpisah.`;
