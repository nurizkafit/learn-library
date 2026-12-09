/**
 * Data visual untuk materi Visual Design & Design System.
 * Dipakai bersama oleh halaman web (id/*.mdx) dan deck presentasi (slides/id.mdx).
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
  { label: 'Keyword', minutes: 2, detail: 'Tulis 3 brand keyword untuk app kantin, dengan alasannya.' },
  { label: 'Moodboard', minutes: 4, detail: 'Kumpulkan 6–9 referensi yang sesuai keyword.' },
  { label: 'Apply ke stylesheet', minutes: 6, detail: 'Pilih font, ambil palet dari moodboard, ganti nilai variable. Cek contrast.' },
  { label: 'Screen', minutes: 7, detail: 'Pilih satu sketsa dari sesi IA, susun screen dengan komponen dari stylesheet.' },
  { label: 'Quick review', minutes: 1, detail: '1–2 peserta menunjukkan screen.' },
];
