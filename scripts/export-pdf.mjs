// Export setiap deck ke PDF memakai mode cetak Reveal.js (?print-pdf).
// Jalankan setelah `npm run build`. Hasil: dist/<slug>/slides.pdf (dan dist/en/<slug>/slides.pdf).
// Butuh Playwright + Chromium: `npm i -D playwright && npx playwright install chromium`.
// Path Chromium lain bisa diberikan lewat env CHROMIUM_PATH.
import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const DIST = 'dist';
const PORT = 4799;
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

// Cari semua folder yang punya slides/index.html.
async function findDecks(dir, prefix = '') {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const rel = `${prefix}/${e.name}`;
    if (existsSync(join(dir, e.name, 'slides', 'index.html'))) out.push(rel);
    if (e.name === 'en') out.push(...(await findDecks(join(dir, e.name), rel)));
  }
  return out;
}

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
try {
  for (const deck of await findDecks(DIST)) {
    const page = await browser.newPage();
    await page.goto(`http://localhost:${PORT}${deck}/slides/?print-pdf`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.reveal.ready, .native-deck', { timeout: 15000 }).catch(() => {});
    const out = join(DIST, deck, 'slides.pdf');
    await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
    console.log(`✓ ${out}`);
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
