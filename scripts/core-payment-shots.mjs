/* Screenshot core payment states (core-wallet flows) for pixel gating DLS changes.
 * node scripts/core-payment-shots.mjs <outDir> [<baseDir>]   (every 3rd state of every flow) */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';

const [out, base] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const flows = JSON.parse(fs.readFileSync('apps/core/docs/core-payment/data/flows-and-states.json', 'utf8'));
/* F13/F14 (QR, rotating code, countdown) never compare equal. */
const UNSTABLE = (flow) => flow === 'F14' || flow === 'F13'; /* QR codes re-render differently each load */
const ids = flows.flatMap((f) => f.states.filter((_, i) => i % 3 === 0).map((s) => [f.id, s.id])).filter(([f, s]) => !UNSTABLE(f, s));
const b = await chromium.launch({ channel: 'chrome' });
const ctx = await b.newContext({ viewport: { width: 1280, height: 1100 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
const changed = [];
let errors = 0;
const queue = [...ids];
await Promise.all(Array.from({ length: 2 }, async () => {
  const p = await ctx.newPage();
  p.on('pageerror', () => errors++);
  while (queue.length) {
    const [flow, state] = queue.shift();
    const file = path.join(out, `${state}.png`);
    const shoot = async (wait) => {
      await p.goto(`http://localhost:${process.env.PORT || 3366}/core-wallet/flows?flow=${flow}&state=${state}&preview=frozen`, { waitUntil: 'load', timeout: 60000 });
      await p.waitForTimeout(wait);
      await p.screenshot({ path: file, animations: 'disabled' });
    };
    const compare = () => {
      const A = PNG.sync.read(fs.readFileSync(path.join(base, `${state}.png`))), B = PNG.sync.read(fs.readFileSync(file));
      let diff = 0;
      for (let i = 0; i < A.data.length; i += 4) if (Math.abs(A.data[i] - B.data[i]) + Math.abs(A.data[i + 1] - B.data[i + 1]) + Math.abs(A.data[i + 2] - B.data[i + 2]) > 24) diff++;
      return diff;
    };
    try {
      await shoot(2500);
      if (!base || !fs.existsSync(path.join(base, `${state}.png`))) continue;
      let diff = compare();
      /* A late-loading image or font can differ once; a real change differs every time. */
      for (let retry = 0; retry < 2 && diff > 12; retry++) { await shoot(5000); diff = compare(); }
      if (diff > 12) changed.push(`${state}: ${diff} px`);
    } catch (e) { changed.push(`${state}: ${e.message.slice(0, 60)}`); }
  }
  await p.close();
}));
await b.close();
console.log(`states ${ids.length}; page errors ${errors}`);
if (base && errors) console.log(`FAILED: ${errors} page errors — not a valid comparison`);
else if (base) console.log(changed.length ? 'CHANGED\n' + changed.sort().join('\n') : 'IDENTICAL');
else if (changed.length) console.log(changed.join('\n'));
