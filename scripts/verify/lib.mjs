/* Shared helpers: own production server, deterministic browser pages, PNG compare. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawn, spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

export const P = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const VERIFY_DIR = path.join(P, '.verify');
export const DIST = '.next-verify';
const requireP = createRequire(path.join(P, 'package.json'));
export const {PNG} = requireP('pngjs');

export const sha256 = buf => crypto.createHash('sha256').update(buf).digest('hex');
export const wait = ms => new Promise(r => setTimeout(r, ms));

/* Software raster + fixed color profile: GPU raster gave 1-level antialias flips between runs. */
export const LAUNCH = {channel: 'chrome', args: ['--disable-gpu', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--force-color-profile=srgb',
  '--disable-partial-raster', '--disable-skia-runtime-opts', '--disable-lcd-text', '--font-render-hinting=none', '--hide-scrollbars']};

export function loadPlaywright(dsRoot) {
  return createRequire(path.join(dsRoot, 'package.json'))('playwright');
}

/* ---------- server: production build in its own dist dir, never the dev server's .next ---------- */
export function build() {
  /* next build may rewrite next-env.d.ts to point at .next-verify; put the dev server's copy back afterwards. */
  const envFile = path.join(P, 'next-env.d.ts'), before = fs.readFileSync(envFile);
  const t0 = Date.now();
  const r = spawnSync('npx', ['next', 'build', '--webpack'], {cwd: P, encoding: 'utf8', maxBuffer: 64 << 20,
    env: {...process.env, VSP_DIST_DIR: DIST, NODE_OPTIONS: '--max-old-space-size=8192', NEXT_TELEMETRY_DISABLED: '1'}});
  if (!fs.readFileSync(envFile).equals(before)) fs.writeFileSync(envFile, before);
  fs.mkdirSync(VERIFY_DIR, {recursive: true});
  fs.writeFileSync(path.join(VERIFY_DIR, 'build.log'), (r.stdout || '') + (r.stderr || ''));
  if (r.status !== 0) throw new Error(`next build failed (see .verify/build.log)`);
  return Date.now() - t0;
}

export async function startServer(port) {
  if (!fs.existsSync(path.join(P, DIST, 'BUILD_ID'))) throw new Error(`No ${DIST} build yet: run without --no-build`);
  if (spawnSync('lsof', ['-tiTCP:' + port, '-sTCP:LISTEN'], {encoding: 'utf8'}).stdout.trim())
    throw new Error(`Port ${port} is busy; pass --port N or --base URL`);
  const child = spawn(path.join(P, 'node_modules/.bin/next'), ['start', '--port', String(port)], {cwd: P, stdio: 'ignore',
    env: {...process.env, VSP_DIST_DIR: DIST, NEXT_TELEMETRY_DISABLED: '1'}});
  const stop = () => { try { child.kill('SIGTERM'); } catch { /* gone */ } };
  process.on('exit', stop);
  const base = `http://localhost:${port}`;
  for (let i = 0; i < 120; i++) {
    try { if ((await fetch(base + '/vas/home')).ok) return {base, stop}; } catch { /* not up yet */ }
    await wait(500);
  }
  stop();
  throw new Error('Verify server did not start on ' + base);
}

/* ---------- deterministic pages ---------- */
export const FIXED_TIME = new Date('2026-11-18T10:00:00+07:00');
export const CONTEXT = {viewport: {width: 393, height: 852}, deviceScaleFactor: 1, colorScheme: 'light', reducedMotion: 'reduce',
  locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh', serviceWorkers: 'block'};
/* Applied only while the screenshot is taken. */
/* will-change:auto drops compositor layers for the shot: a finished compositor opacity animation (VAS printer laser)
   otherwise kept its last composited frame in some runs. Applied the same way to baseline and later runs. */
export const SHOT_CSS = '*,*::before,*::after{caret-color:transparent!important;will-change:auto!important}';

function initScript() {
  /* Same frame flag the review tool sets: screens keep their simulated status bar and home indicator. */
  const mark = () => { if (!document.documentElement) return false; document.documentElement.dataset.framed = '1'; return true; };
  if (!mark()) new MutationObserver((_, o) => { if (mark()) o.disconnect(); }).observe(document, {childList: true});
  /* Seeded Math.random: random placements (coins, confetti, skeleton widths) repeat run to run. */
  let s = 0x2f6b1d;
  Math.random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  /* Canvas/WebGL loops (shader backgrounds, 3D logo) read the rAF timestamp / performance.now; pin both so every frame draws t=0. */
  const t0 = performance.now(), now = performance.now.bind(performance);
  window.__verifyClock = {frozen: false};
  performance.now = () => window.__verifyClock.frozen ? t0 : now();
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = cb => raf(ts => cb(window.__verifyClock.frozen ? t0 : ts));
}

export async function newContext(browser) {
  const context = await browser.newContext(CONTEXT);
  await context.addInitScript(initScript);
  return context;
}

export async function newPage(context) {
  const page = await context.newPage();
  await page.clock.setFixedTime(FIXED_TIME);
  return page;
}

/* Work still in progress: images in view not loaded (lazy ones and same-origin iframes included) + finite animations running. */
const pendingImages = page => page.evaluate(async () => {
  const docs = [document, ...[...document.querySelectorAll('iframe')].map(f => { try { return f.contentDocument; } catch { return null; } }).filter(Boolean)];
  await Promise.all(docs.map(d => d.fonts?.ready));
  const imgs = docs.flatMap(d => [...d.images]).filter(i => { const r = i.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight; });
  await Promise.all(imgs.filter(i => i.complete).map(i => i.decode().catch(() => {})));
  /* Finite CSS/WAAPI animations still running (e.g. VAS printer laser, 1.95 s): let them end on their own. */
  const running = docs.flatMap(d => d.getAnimations?.() || []).filter(an => an.playState === 'running' && Number.isFinite(an.effect?.getComputedTiming().endTime));
  return imgs.filter(i => !i.complete).length + running.length;
}).catch(() => 0);

/* Network quiet, then shoot until `need` consecutive frames `gap` ms apart are identical with no image still loading.
   The window (≥ 2 × gap) outlasts the app's short timers (e.g. VAS "check" answers after 550 ms).
   Only if the screen keeps moving after `freezeAt` shots, pin the rAF/performance clock (shader / WebGL loops). */
export async function settleAndShoot(page, {minWait = 600, tries = 24, gap = 300, need = 3, freezeAt = 10} = {}) {
  await page.waitForLoadState('networkidle', {timeout: 8000}).catch(() => {});
  await wait(minWait);
  let prev = null, same = 1;
  for (let i = 0; i < tries; i++) {
    const loading = await pendingImages(page);
    const buf = await page.screenshot({animations: 'disabled', caret: 'hide', style: SHOT_CSS, timeout: 20000});
    same = !loading && prev && buf.equals(prev) ? same + 1 : 1;
    if (same >= need) return {png: buf, stable: true, tries: i + 1};
    prev = buf;
    if (i === freezeAt) await page.evaluate(() => { window.__verifyClock.frozen = true; }).catch(() => {});
    await wait(gap);
  }
  return {png: prev, stable: false, tries};
}

/* ---------- PNG compare ---------- */
export function diffPng(aBuf, bBuf, {masks = [], tolerance = 0} = {}) {
  const a = PNG.sync.read(aBuf), b = PNG.sync.read(bBuf);
  if (a.width !== b.width || a.height !== b.height) return {count: Infinity, size: true};
  const out = new PNG({width: a.width, height: a.height});
  const masked = (x, y) => masks.some(m => x >= m.x && x < m.x + m.w && y >= m.y && y < m.y + m.h);
  let count = 0, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 4;
    let d = 0;
    for (let c = 0; c < 4; c++) d = Math.max(d, Math.abs(a.data[i + c] - b.data[i + c]));
    const hit = d > tolerance && !masked(x, y);
    if (hit) { count++; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const g = (a.data[i] * 0.3 + a.data[i + 1] * 0.59 + a.data[i + 2] * 0.11) * 0.3 + 178;
    out.data[i] = hit ? 255 : g; out.data[i + 1] = hit ? 0 : g; out.data[i + 2] = hit ? 0 : g; out.data[i + 3] = 255;
  }
  return {count, box: count ? {x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1} : null, image: PNG.sync.write(out)};
}

/* Run fn(item, workerIndex) over items with N workers. */
export async function pool(items, n, fn) {
  let next = 0;
  await Promise.all(Array.from({length: Math.min(n, items.length)}, async (_, worker) => {
    while (next < items.length) { const i = next++; await fn(items[i], worker); }
  }));
}
