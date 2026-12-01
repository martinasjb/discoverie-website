// Verifies every internal href/src in dist/ resolves to a built file.
// Usage: node scripts/check-links.mjs [/base-path]
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const base = (process.argv[2] ?? '').replace(/\/$/, '');
const dist = path.resolve('dist');

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (p.endsWith('.html')) out.push(p);
  }
  return out;
}
const exists = async (p) => stat(p).then(() => true, () => false);

let bad = 0, checked = 0;
for (const file of await walk(dist)) {
  const html = await readFile(file, 'utf8');
  const urls = [...html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]));
  for (const u of urls) {
    if (!u.startsWith('/') || u.startsWith('//')) continue;
    checked++;
    const clean = decodeURI(u.split(/[?#]/)[0]);
    if (base && !clean.startsWith(base + '/') && clean !== base) { console.log(`✗ missing base  ${u}  in ${path.relative(dist, file)}`); bad++; continue; }
    const rel = clean.slice(base.length);
    const target = path.join(dist, rel);
    if (!(await exists(target)) && !(await exists(path.join(target, 'index.html')))) { console.log(`✗ not found     ${u}  in ${path.relative(dist, file)}`); bad++; }
  }
}
console.log(`${checked} internal links checked, ${bad} problems`);
process.exit(bad ? 1 : 0);
