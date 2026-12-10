// Export PDF dari halaman materi (satu sumber). Halaman perkenalan, sampul tiap bab, lalu satu halaman per langkah
// (langkah dengan diagram bertahap: satu halaman per tahap; card sort: kosong dan versi toko).
// Tampilan sama dengan mode presentasi: semua poin tampil, diagram di langkah akhir.
// Jalankan setelah `npm run build`. Hasil: dist/<slug>/materi.pdf (dan dist/en/<slug>/materi.pdf).
// Butuh Playwright + Chromium: `npm i -D playwright && npx playwright install chromium`.
// Path Chromium lain bisa diberikan lewat env CHROMIUM_PATH.
import { createServer } from 'node:http';
import { readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { PDFDocument } from 'pdf-lib';

const DIST = 'dist';
const PORT = 4799;
const W = 1600;
const H = 900;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.error('Playwright belum terpasang. Jalankan: npm i -D playwright && npx playwright install chromium');
  process.exit(1);
}
if (!existsSync(DIST)) {
  console.error('Folder dist/ belum ada. Jalankan npm run build dulu.');
  process.exit(1);
}

// Server statis kecil untuk dist/.
const server = createServer(async (req, res) => {
  let p = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    if ((await stat(p)).isDirectory()) p = join(p, 'index.html');
    res.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' });
    res.end(await readFile(p));
  } catch {
    res.writeHead(404).end();
  }
}).listen(PORT);

// Materi = folder yang punya halaman bab pertama (<slug>/1/index.html).
async function findCourses(dir, prefix = '') {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const rel = `${prefix}/${e.name}`;
    if (existsSync(join(dir, e.name, '1', 'index.html'))) out.push(rel);
    if (e.name === 'en') out.push(...(await findCourses(join(dir, e.name), rel)));
  }
  return out;
}

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
try {
  for (const course of await findCourses(DIST)) {
    const merged = await PDFDocument.create();
    const page = await browser.newPage({ viewport: { width: W, height: H } });
    await page.emulateMedia({ media: 'screen', reducedMotion: 'reduce' });
    // Tekstur grid dan noise layar penuh membuat Chromium menyimpan tiap halaman sebagai gambar raster besar.
    // Di PDF tekstur ini dimatikan, jadi isi tetap vektor dan ukuran file sekitar 4x lebih kecil.
    const flat = () => page.addStyleTag({ content: '.textured::before, .textured::after { display: none !important; }' });
    const snap = async () => {
      const bytes = await page.pdf({ width: `${W}px`, height: `${H}px`, printBackground: true, pageRanges: '1' });
      const doc = await PDFDocument.load(bytes);
      const [p] = await merged.copyPages(doc, [0]);
      merged.addPage(p);
    };
    // Sampul, lalu perkenalan pengajar, di awal PDF.
    if (existsSync(join(DIST, course, 'sampul', 'index.html'))) {
      await page.goto(`http://localhost:${PORT}${course}/sampul/`, { waitUntil: 'networkidle' });
      await flat();
      await page.waitForTimeout(800);
      await snap();
    }
    // Halaman perkenalan pembicara di awal PDF.
    if (existsSync(join(DIST, course, 'perkenalan', 'index.html'))) {
      await page.goto(`http://localhost:${PORT}${course}/perkenalan/`, { waitUntil: 'networkidle' });
      await flat();
      await page.waitForTimeout(1500);
      await snap();
    }
    for (let n = 1; existsSync(join(DIST, course, String(n), 'index.html')); n++) {
      await page.goto(`http://localhost:${PORT}${course}/${n}/?export=1`, { waitUntil: 'networkidle' });
      await page.waitForFunction(() => 'navigator' in window && window.__lessonExport, null, { timeout: 15000 });
      await flat();
      await page.evaluate(() => window.__lessonExport.cover());
      await page.waitForTimeout(500);
      await snap();
      const count = await page.evaluate(() => window.__lessonExport.count);
      for (let i = 0; i < count; i++) {
        // Satu halaman per tahap diagram (tab) supaya isi tiap tab tetap ada di PDF.
        const views = await page.evaluate((k) => window.__lessonExport.views(k), i);
        for (let v = 0; v < views; v++) {
          await page.evaluate(([k, t]) => window.__lessonExport.go(k, t), [i, views > 1 ? v : -1]);
          await snap();
        }
      }
    }
    await page.close();
    const out = join(DIST, course, 'materi.pdf');
    await writeFile(out, await merged.save({ useObjectStreams: true }));
    console.log(`✓ ${out} (${merged.getPageCount()} halaman)`);
  }
} finally {
  await browser.close();
  server.close();
}
