// Ubah token di DESIGN.md (frontmatter YAML) menjadi CSS custom properties.
// Hasil: src/styles/tokens.generated.css. Jangan edit file hasil secara manual.
// Pakai: npm run design:tokens (otomatis sebelum dev dan build).
import { readFileSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';

const src = readFileSync('DESIGN.md', 'utf8');
const match = src.match(/^---\n([\s\S]*?)\n---/);
if (!match) throw new Error('DESIGN.md tidak punya frontmatter token.');
const tokens = parse(match[1]);

const resolve = (value) =>
  typeof value === 'string'
    ? value.replace(/\{([^}]+)\}/g, (_, path) => {
        const v = path.split('.').reduce((o, k) => o?.[k], tokens);
        if (v === undefined) throw new Error(`Referensi token tidak ditemukan: ${path}`);
        return resolve(v);
      })
    : value;

const fontStack = {
  'Host Grotesk': "'Host Grotesk Variable', 'Host Grotesk', system-ui, sans-serif",
  Figtree: "'Figtree Variable', 'Figtree', system-ui, sans-serif",
  'Google Sans Code': "'Google Sans Code Variable', 'Google Sans Code', ui-monospace, monospace",
};

const lines = [];
for (const [k, v] of Object.entries(tokens.colors ?? {})) lines.push(`--color-${k}: ${resolve(v)};`);
for (const [k, t] of Object.entries(tokens.typography ?? {})) {
  lines.push(`--font-${k}: ${fontStack[t.fontFamily] ?? `'${t.fontFamily}', sans-serif`};`);
  if (t.fontSize) lines.push(`--text-${k}: ${t.fontSize};`);
  if (t.fontWeight) lines.push(`--weight-${k}: ${t.fontWeight};`);
  if (t.lineHeight) lines.push(`--leading-${k}: ${t.lineHeight};`);
  if (t.letterSpacing) lines.push(`--tracking-${k}: ${t.letterSpacing};`);
}
for (const [k, v] of Object.entries(tokens.rounded ?? {})) lines.push(`--radius-${k}: ${resolve(v)};`);
for (const [k, v] of Object.entries(tokens.spacing ?? {})) lines.push(`--space-${k}: ${resolve(v)};`);

const css = `/* DIBUAT OTOMATIS dari DESIGN.md oleh scripts/build-tokens.mjs. Jangan edit manual. */\n:root {\n${lines.map((l) => `  ${l}`).join('\n')}\n}\n`;
writeFileSync('src/styles/tokens.generated.css', css);
console.log(`tokens.generated.css: ${lines.length} variabel`);
