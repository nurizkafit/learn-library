/**
 * Data diagram untuk materi Information Architecture.
 * Dipakai bersama oleh halaman web (id/*.mdx) dan deck presentasi (slides/id.mdx),
 * jadi isi diagram cukup diubah di satu tempat.
 */
import type { FlowEdge, FlowNode, FlowStep } from '@/components/motion/FlowSequence';
import type { MorphView } from '@/components/motion/MorphDiagram';

/* ---------- Bab 1: mental model ---------- */
export const mentalModel = [
  {
    caption: 'Versi gudang: barang disusun menurut supplier. Rapi untuk stok, tetapi pembeli harus hafal merek.',
    groups: {
      'Supplier A': ['Susu UHT', 'Susu bubuk bayi', 'Teh botol'],
      'Supplier B': ['Kecap', 'Saus sambal', 'Mi instan'],
      'Supplier C': ['Popok', 'Sabun cuci', 'Air mineral'],
    },
  },
  {
    caption: 'Versi pembeli: barang disusun menurut kebutuhan. Susu UHT ke minuman, susu bubuk bayi ke kebutuhan bayi.',
    groups: {
      Minuman: ['Susu UHT', 'Teh botol', 'Air mineral'],
      'Masak & makan': ['Kecap', 'Saus sambal', 'Mi instan'],
      'Bayi & rumah': ['Susu bubuk bayi', 'Popok', 'Sabun cuci'],
    },
  },
];

/* ---------- Bab 1: site map ---------- */
export const sitemap: { nodes: FlowNode[]; edges: FlowEdge[]; steps: FlowStep[] } = {
  nodes: [
    { id: 'home', label: 'Beranda', x: 690, y: 0, shape: 'terminal' },
    { id: 'cat', label: 'Kategori', x: 200, y: 110 },
    { id: 'search', label: 'Cari', x: 560, y: 110 },
    { id: 'promo', label: 'Promo', x: 740, y: 110 },
    { id: 'cart', label: 'Keranjang', x: 920, y: 110 },
    { id: 'acc', label: 'Akun', x: 1180, y: 110 },
    { id: 'c1', label: 'Minuman', x: 40, y: 230 },
    { id: 'c2', label: 'Masak & makan', x: 200, y: 230 },
    { id: 'c3', label: 'Bayi & rumah', x: 360, y: 230 },
    { id: 'res', label: 'Hasil pencarian', x: 560, y: 230 },
    { id: 'pdp', label: 'Detail produk', x: 560, y: 350, shape: 'screen' },
    { id: 'co', label: 'Checkout', x: 920, y: 230 },
    { id: 'ord', label: 'Pesanan saya', x: 1100, y: 230 },
    { id: 'addr', label: 'Alamat', x: 1260, y: 230 },
  ],
  edges: [
    { from: 'home', to: 'cat' }, { from: 'home', to: 'search' }, { from: 'home', to: 'promo' }, { from: 'home', to: 'cart' }, { from: 'home', to: 'acc' },
    { from: 'cat', to: 'c1' }, { from: 'cat', to: 'c2' }, { from: 'cat', to: 'c3' },
    { from: 'search', to: 'res' }, { from: 'res', to: 'pdp' },
    { from: 'cart', to: 'co' }, { from: 'acc', to: 'ord' }, { from: 'acc', to: 'addr' },
  ],
  steps: [
    { show: ['home'], active: ['home'], caption: 'Level 0: titik masuk app.' },
    { show: ['cat', 'search', 'promo', 'cart', 'acc'], active: ['cat', 'search', 'promo', 'cart', 'acc'], caption: 'Level 1: menu utama. Biasanya menjadi bottom navigation.' },
    { show: ['c1', 'c2', 'c3'], active: ['c1', 'c2', 'c3'], flow: ['cat', 'c1'], caption: 'Level 2: kategori diambil dari hasil card sorting, bukan dari susunan gudang.' },
    { show: ['res', 'pdp', 'co', 'ord', 'addr'], active: ['pdp', 'co'], flow: ['search', 'res'], caption: 'Halaman lain menempel ke induknya. Site map menunjukkan apa yang ada, belum bagaimana user bergerak.' },
  ],
};

/* ---------- Bab 2: satu proses pesanan, enam cara menggambar ---------- */
export const orderLabels: Record<string, string> = {
  start: 'Buka app',
  browse: 'Pilih barang',
  cart: 'Keranjang',
  stock: 'Stok ada?',
  addr: 'Isi alamat',
  pay: 'Bayar',
  paid: 'Bayar berhasil?',
  pack: 'Kemas pesanan',
  ship: 'Antar pesanan',
  done: 'Pesanan sampai',
  errStock: 'Ganti barang',
  errPay: 'Coba lagi',
};

const lanes4 = [
  { label: 'Pembeli', y: -68, h: 136 },
  { label: 'App', y: 76, h: 140 },
  { label: 'Toko', y: 224, h: 130 },
  { label: 'Kurir', y: 362, h: 130 },
];
// Tangga: langkah di lane berbeda boleh lebih rapat, karena barisnya berbeda.
const swimNodes = {
  start: { x: 0, y: 0, shape: 'terminal' as const },
  cart: { x: 210, y: 0 },
  stock: { x: 370, y: 146, shape: 'decision' as const },
  addr: { x: 530, y: 0 },
  pay: { x: 740, y: 0 },
  paid: { x: 900, y: 146, shape: 'decision' as const },
  pack: { x: 1060, y: 289 },
  ship: { x: 1220, y: 427 },
  done: { x: 1220, y: 0, shape: 'terminal' as const },
};
const swimEdges = [
  { from: 'start', to: 'cart' }, { from: 'cart', to: 'stock' },
  { from: 'stock', to: 'addr', label: 'ya' }, { from: 'addr', to: 'pay' }, { from: 'pay', to: 'paid' },
  { from: 'paid', to: 'pack', label: 'ya' }, { from: 'pack', to: 'ship' }, { from: 'ship', to: 'done', straight: true },
];

export const orderViews: MorphView[] = [
  {
    tab: 'Task flow',
    caption: 'Task flow. Satu tugas, satu jalur lurus, tanpa cabang. Pakai saat: menyepakati langkah inti.',
    nodes: {
      start: { x: 0, y: 0, shape: 'terminal' }, browse: { x: 215, y: 0 }, cart: { x: 430, y: 0 },
      addr: { x: 645, y: 0 }, pay: { x: 860, y: 0 }, done: { x: 1075, y: 0, shape: 'terminal' },
    },
    edges: [
      { from: 'start', to: 'browse' }, { from: 'browse', to: 'cart' }, { from: 'cart', to: 'addr' },
      { from: 'addr', to: 'pay' }, { from: 'pay', to: 'done' },
    ],
    trace: ['start', 'browse', 'cart', 'addr', 'pay', 'done'],
  },
  {
    tab: 'Flowchart',
    caption: 'User flow / flowchart. Menambah keputusan dan jalur gagal. Pakai saat: merancang layar dan edge case.',
    nodes: {
      start: { x: 0, y: 0, shape: 'terminal' }, browse: { x: 210, y: 0 }, cart: { x: 420, y: 0 },
      stock: { x: 630, y: 0, shape: 'decision' }, addr: { x: 840, y: 0 }, pay: { x: 1050, y: 0 },
      paid: { x: 1050, y: 160, shape: 'decision' }, done: { x: 840, y: 160, shape: 'terminal' },
      errStock: { x: 630, y: 160, tone: 'error' }, errPay: { x: 1260, y: 160, tone: 'error' },
    },
    edges: [
      { from: 'start', to: 'browse' }, { from: 'browse', to: 'cart' }, { from: 'cart', to: 'stock' },
      { from: 'stock', to: 'addr', label: 'ya' }, { from: 'stock', to: 'errStock', label: 'tidak', tone: 'error' },
      { from: 'errStock', to: 'cart', tone: 'error' }, { from: 'addr', to: 'pay' }, { from: 'pay', to: 'paid' },
      { from: 'paid', to: 'done', label: 'ya' }, { from: 'paid', to: 'errPay', label: 'tidak', tone: 'error' },
      { from: 'errPay', to: 'pay', tone: 'error' },
    ],
    trace: ['start', 'browse', 'cart', 'stock', 'addr', 'pay', 'paid', 'done'],
  },
  {
    tab: 'Swimlane',
    caption: 'Swimlane. Flowchart yang dibagi per aktor: siapa melakukan apa. Pakai saat: membagi tanggung jawab dengan tim lain.',
    lanes: lanes4,
    nodes: swimNodes,
    edges: swimEdges,
    trace: ['start', 'cart', 'stock', 'addr', 'pay', 'paid', 'pack', 'ship', 'done'],
  },
  {
    tab: 'BPMN',
    caption: 'BPMN. Notasi standar proses bisnis: event (lingkaran), task, gateway (belah ketupat). Pakai saat: bicara dengan tim bisnis atau operasional.',
    lanes: lanes4,
    nodes: {
      ...swimNodes,
      start: { ...swimNodes.start, shape: 'event' }, done: { ...swimNodes.done, shape: 'event-end' },
      cart: { ...swimNodes.cart, shape: 'task' }, addr: { ...swimNodes.addr, shape: 'task' },
      pay: { ...swimNodes.pay, shape: 'task' }, pack: { ...swimNodes.pack, shape: 'task' }, ship: { ...swimNodes.ship, shape: 'task' },
      stock: { ...swimNodes.stock, shape: 'gateway' }, paid: { ...swimNodes.paid, shape: 'gateway' },
    },
    edges: swimEdges,
  },
  {
    tab: 'Journey map',
    caption: 'Journey map. Bukan urutan layar, tetapi apa yang dirasakan user di tiap fase. Pakai saat: mencari titik frustrasi.',
    nodes: {
      start: { x: 0, y: 0, shape: 'text', label: 'Ingin belanja' }, browse: { x: 200, y: 0, shape: 'text', label: 'Mencari' },
      cart: { x: 400, y: 0, shape: 'text', label: 'Memilih' }, pay: { x: 600, y: 0, shape: 'text', label: 'Membayar' },
      ship: { x: 800, y: 0, shape: 'text', label: 'Menunggu' }, done: { x: 1000, y: 0, shape: 'text', label: 'Menerima' },
    },
    emotions: [['start', 0.4], ['browse', -0.3], ['cart', 0.5], ['pay', -0.8], ['ship', 0], ['done', 0.9]],
  },
  {
    tab: 'Wireflow',
    caption: 'Wireflow. Flow yang langsung memakai sketsa layar. Pakai saat: menjelaskan perpindahan layar ke desainer dan developer.',
    nodes: {
      browse: { x: 0, y: 0, shape: 'screen', label: 'Daftar\nbarang' }, cart: { x: 220, y: 0, shape: 'screen' },
      addr: { x: 440, y: 0, shape: 'screen', label: 'Alamat' }, pay: { x: 660, y: 0, shape: 'screen', label: 'Pembayaran' },
      done: { x: 880, y: 0, shape: 'screen', label: 'Status' },
    },
    edges: [
      { from: 'browse', to: 'cart', label: 'tap Tambah' }, { from: 'cart', to: 'addr', label: 'tap Lanjut' },
      { from: 'addr', to: 'pay', label: 'pilih alamat' }, { from: 'pay', to: 'done', label: 'tap Bayar' },
    ],
    trace: ['browse', 'cart', 'addr', 'pay', 'done'],
  },
];

/* ---------- Bab 3: notasi flowchart ---------- */
export const notation: { nodes: FlowNode[]; edges: FlowEdge[]; steps: FlowStep[] } = {
  nodes: [
    { id: 's', label: 'Mulai', x: 0, y: 0, shape: 'terminal' },
    { id: 'p', label: 'Halaman produk', x: 210, y: 0 },
    { id: 'a', label: 'Tap “Tambah”', x: 420, y: 0, shape: 'io' },
    { id: 'd', label: 'Stok ada?', x: 630, y: 0, shape: 'decision' },
    { id: 'ok', label: 'Masuk keranjang', x: 840, y: 0 },
    { id: 'e', label: 'Selesai', x: 840, y: 130, shape: 'terminal' },
    { id: 'err', label: 'Pesan “stok habis”', x: 630, y: 130, tone: 'error' },
    { id: 'c', label: 'A', x: 420, y: 130, shape: 'connector' },
  ],
  edges: [
    { from: 's', to: 'p' }, { from: 'p', to: 'a' }, { from: 'a', to: 'd' },
    { from: 'd', to: 'ok', label: 'ya' }, { from: 'ok', to: 'e' },
    { from: 'd', to: 'err', label: 'tidak', tone: 'error' }, { from: 'err', to: 'c', tone: 'error' },
  ],
  steps: [
    { show: ['s'], active: ['s'], caption: 'Terminal (pil): titik mulai dan selesai. Setiap flow punya satu awal yang jelas.' },
    { show: ['p'], active: ['p'], flow: ['s', 'p'], caption: 'Proses / screen (persegi): satu langkah atau satu layar.' },
    { show: ['a'], active: ['a'], flow: ['p', 'a'], caption: 'Input / aksi user (jajar genjang): data yang masuk, misalnya user menekan tombol atau mengisi form.' },
    { show: ['d'], active: ['d'], flow: ['a', 'd'], caption: 'Decision (belah ketupat): pertanyaan ya/tidak. Selalu punya minimal dua jalur keluar.' },
    { show: ['ok', 'err'], active: ['ok', 'err'], flow: ['d', 'ok'], caption: 'Dua jalur: happy path (ya) dan edge case (tidak). Jalur gagal digambar putus-putus.' },
    { show: ['e', 'c'], active: ['e', 'c'], flow: ['ok', 'e'], caption: 'Connector (lingkaran berhuruf): menyambung ke bagian lain tanpa garis panjang. Panah selalu menunjukkan arah.' },
  ],
};

/* ---------- Bab 3: checkout, happy path → edge case → swimlane ---------- */
export const checkoutLabels: Record<string, string> = {
  start: 'Buka keranjang',
  login: 'Sudah login?',
  cart: 'Cek isi keranjang',
  stock: 'Stok ada?',
  addr: 'Isi alamat',
  reach: 'Alamat terjangkau?',
  pay: 'Bayar',
  paid: 'Bayar berhasil?',
  done: 'Pesanan dibuat',
  eLogin: 'Masuk / daftar',
  eStock: 'Ganti / hapus barang',
  eReach: 'Ambil di toko',
  ePay: 'Coba lagi',
};

// Ular dua baris supaya teks tetap terbaca: baris atas kiri → kanan, baris bawah kanan → kiri.
const X = (i: number) => i * 210;
const ROW2 = 270;
const happy = {
  start: { x: X(0), y: 0, shape: 'terminal' as const }, cart: { x: X(2), y: 0 }, addr: { x: X(4), y: 0 },
  pay: { x: X(3), y: ROW2 }, done: { x: X(1), y: ROW2, shape: 'terminal' as const },
};
const withDecisions = {
  ...happy,
  login: { x: X(1), y: 0, shape: 'decision' as const }, stock: { x: X(3), y: 0, shape: 'decision' as const },
  reach: { x: X(4), y: ROW2, shape: 'decision' as const }, paid: { x: X(2), y: ROW2, shape: 'decision' as const },
};
const errNodes = {
  eLogin: { x: X(1), y: 135, tone: 'error' as const }, eStock: { x: X(3), y: 135, tone: 'error' as const },
  eReach: { x: X(4), y: ROW2 + 135, tone: 'error' as const }, ePay: { x: X(2), y: ROW2 + 135, tone: 'error' as const },
};
const mainEdges = [
  { from: 'start', to: 'login' }, { from: 'login', to: 'cart', label: 'ya' }, { from: 'cart', to: 'stock' },
  { from: 'stock', to: 'addr', label: 'ya' }, { from: 'addr', to: 'reach' }, { from: 'reach', to: 'pay', label: 'ya' },
  { from: 'pay', to: 'paid' }, { from: 'paid', to: 'done', label: 'ya' },
];
const errEdges = [
  { from: 'login', to: 'eLogin', label: 'tidak', tone: 'error' as const }, { from: 'eLogin', to: 'cart', tone: 'error' as const },
  { from: 'stock', to: 'eStock', label: 'tidak', tone: 'error' as const }, { from: 'eStock', to: 'addr', tone: 'error' as const },
  { from: 'reach', to: 'eReach', label: 'tidak', tone: 'error' as const }, { from: 'eReach', to: 'pay', tone: 'error' as const },
  { from: 'paid', to: 'ePay', label: 'tidak', tone: 'error' as const }, { from: 'ePay', to: 'pay', tone: 'error' as const },
];
const S = (i: number) => i * 150;

export const checkoutViews: MorphView[] = [
  {
    tab: 'Happy path',
    caption: 'Happy path: semua berjalan lancar. Token berjalan dari keranjang sampai pesanan dibuat.',
    nodes: happy,
    edges: [{ from: 'start', to: 'cart' }, { from: 'cart', to: 'addr' }, { from: 'addr', to: 'pay' }, { from: 'pay', to: 'done' }],
    trace: ['start', 'cart', 'addr', 'pay', 'done'],
  },
  {
    tab: '+ Decision',
    caption: 'Setiap titik yang bisa gagal menjadi decision. Untuk sekarang, kita baru menggambar jalur “ya”.',
    nodes: withDecisions,
    edges: mainEdges,
    trace: ['start', 'login', 'cart', 'stock', 'addr', 'reach', 'pay', 'paid', 'done'],
  },
  {
    tab: '+ Edge case',
    caption: 'Edge case: belum login, stok habis, alamat di luar jangkauan, pembayaran gagal. Setiap jalur “tidak” harus kembali ke flow atau berakhir dengan jelas.',
    nodes: { ...withDecisions, ...errNodes },
    edges: [...mainEdges, ...errEdges],
  },
  {
    tab: 'Swimlane',
    caption: 'Swimlane User vs Sistem: aksi user di atas, pengecekan sistem di bawah. Developer langsung melihat bagian yang menjadi tugas sistem.',
    lanes: [{ label: 'User', y: -180, h: 240 }, { label: 'Sistem', y: 70, h: 140 }],
    nodes: {
      start: { x: S(0), y: 0, shape: 'terminal' }, cart: { x: S(2), y: 0 }, addr: { x: S(4), y: 0 }, pay: { x: S(6), y: 0 },
      login: { x: S(1), y: 140, shape: 'decision' }, stock: { x: S(3), y: 140, shape: 'decision' },
      reach: { x: S(5), y: 140, shape: 'decision' }, paid: { x: S(7), y: 140, shape: 'decision' },
      done: { x: S(8.5), y: 140, shape: 'terminal' },
      eLogin: { x: S(1), y: -120, tone: 'error' }, eStock: { x: S(3), y: -120, tone: 'error' },
      eReach: { x: S(5), y: -120, tone: 'error' }, ePay: { x: S(7), y: -120, tone: 'error' },
    },
    edges: [...mainEdges, ...errEdges],
  },
];

/* ---------- Bab 4 & 5: workshop ---------- */
export const workshopPhases = [
  { label: 'Brief dan template', minutes: 2, detail: 'Pemateri membacakan brief app kantin dan menunjukkan template FigJam.' },
  { label: 'Flowchart', minutes: 10, detail: '3–5 langkah, minimal 1 decision dan 1 edge case.' },
  { label: 'Sketsa di kertas', minutes: 6, detail: '1 screen utama, dengan anotasi intent.' },
  { label: 'Foto dan unggah', minutes: 2, detail: 'Taruh foto sketsa di samping flow di FigJam.' },
];
