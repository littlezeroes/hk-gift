/* Screenshot every playbook component page (one block per page) for pixel comparison.
 * node scripts/playbook-shots.mjs <outDir>            → capture
 * node scripts/playbook-shots.mjs <outDir> <baseDir>  → capture + compare, prints changed pages */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';

const [out, base] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
const errors = [];
p.on('pageerror', (e) => errors.push(e.message.slice(0, 160)));
await p.goto(`http://localhost:${process.env.PORT || 3366}/component-gallery#button`, { waitUntil: 'load', timeout: 120000 });
await p.waitForTimeout(2000);
await p.addStyleTag({ content: '.pb-status{display:none!important}' }); /* status text changes as work progresses; pixels of the component cells must not */
const slugs = await p.$$eval('.cg-side a', (a) => a.map((x) => x.getAttribute('href').slice(1)).filter((h) => !h.startsWith('token-')));
/* ONLY=button,button-group limits the run to those pages (fast loop while working on one component). */
const only = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
const pages = only ? slugs.filter((x) => only.has(x)) : slugs;
const changed = [];
for (const s of pages) {
  await p.evaluate((h) => { window.location.hash = h; }, s);
  await p.waitForTimeout(700);
  const el = await p.$('.cg-block');
  if (!el) { changed.push(`${s}: no block`); continue; }
  const file = path.join(out, `${s}.png`);
  const shoot = async () => { await p.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 8000 }).catch(() => {}); await el.screenshot({ path: file, animations: 'disabled', timeout: 8000 }); };
  const compare = () => {
    const A = PNG.sync.read(fs.readFileSync(path.join(base, `${s}.png`))), B = PNG.sync.read(fs.readFileSync(file));
    if (A.width !== B.width || A.height !== B.height) return `size ${A.width}x${A.height} → ${B.width}x${B.height}`;
    let diff = 0;
    for (let i = 0; i < A.data.length; i += 4) if (Math.abs(A.data[i] - B.data[i]) + Math.abs(A.data[i + 1] - B.data[i + 1]) + Math.abs(A.data[i + 2] - B.data[i + 2]) > 24) diff++;
    return diff ? `${diff} px` : '';
  };
  try {
    await shoot();
    if (!base) continue;
    if (!fs.existsSync(path.join(base, `${s}.png`))) { changed.push(`${s}: new`); continue; }
    let d = compare();
    /* A late image can differ once; a real change differs every time. */
    for (let retry = 0; retry < 2 && d; retry++) { await p.waitForTimeout(2500); await shoot(); d = compare(); }
    if (d) changed.push(`${s}: ${d}`);
  } catch (e) { changed.push(`${s}: screenshot failed`); }
}
console.log(`pages ${pages.length}; errors ${errors.length}${errors.length ? ' ' + errors.slice(0, 2).join(' | ') : ''}`);
const expected = base ? fs.readdirSync(base).filter((f) => f.endsWith('.png')).length : 0;
if (base && ((only ? pages.length < only.size : slugs.length < expected) || errors.length)) console.log(`FAILED: captured ${slugs.length}/${expected} pages, ${errors.length} page errors — not a valid comparison`);
else if (base) console.log(changed.length ? 'CHANGED\n' + changed.join('\n') : 'IDENTICAL');
await b.close();
