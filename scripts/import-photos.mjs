#!/usr/bin/env node
/**
 * Downloads approved photos listed in src/data/photos.ts (entries with `source`) into src/assets/photos/.
 * Run on a machine with internet access, review the images, then commit them.
 *   node scripts/import-photos.mjs
 * Only list photos the owner has approved. Astro converts them to AVIF/WebP at build time.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
const src = readFileSync(new URL('../src/data/photos.ts', import.meta.url), 'utf8');
const entries = [...src.matchAll(/file:\s*'([^']+)'[\s\S]*?source:\s*'([^']+)'/g)].map((m) => ({ file: m[1], url: m[2] }));
const dir = new URL('../src/assets/photos/', import.meta.url);
mkdirSync(dir, { recursive: true });
for (const { file, url } of entries) {
  const out = new URL(file, dir);
  if (existsSync(out)) { console.log('skip (exists)', file); continue; }
  const res = await fetch(url, { headers: { 'user-agent': 'dubaipergola-photo-import/1.0' } });
  if (!res.ok) { console.log('FAILED', res.status, url); continue; }
  writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  console.log('saved', file);
}
