// Buat materi baru dari templates/course.
// Pakai: npm run new:course -- <slug>   contoh: npm run new:course -- usability-testing
import { cpSync, existsSync } from 'node:fs';

const slug = process.argv[2];
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('Pakai slug huruf kecil dengan tanda hubung, contoh: npm run new:course -- usability-testing');
  process.exit(1);
}
const target = `src/content/courses/${slug}`;
if (existsSync(target)) {
  console.error(`${target} sudah ada.`);
  process.exit(1);
}
cpSync('templates/course', target, { recursive: true });
console.log(`Materi baru dibuat di ${target}. Edit course.yaml dulu.`);
