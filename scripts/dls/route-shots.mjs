/* Screen pixel gate (PLAN-2DAYS §2.2): capture every app route (minus excluded areas) in the default brand and GSM,
 * compare with a baseline. "UI does not change" = IDENTICAL.
 *   node scripts/dls/route-shots.mjs <outDir> [<baseDir>]
 * Env: PORT (default 3366) · ROUTES=a,b (only these) · AFFECTED=file1,file2 (only routes whose page imports one of
 * these files, transitively) · BRANDS=default,gsm · CONC (parallel pages, default 2).
 * Also writes <outDir>/routes.json: route → source files it imports (the import graph). */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';

const [out, base] = process.argv.slice(2);
if (!out) { console.error('usage: route-shots.mjs <outDir> [<baseDir>]'); process.exit(2); }
const PORT = process.env.PORT || 3366;
const BRANDS = (process.env.BRANDS || 'default,gsm').split(',');
const CONC = Number(process.env.CONC || 2);
const EXCLUDE = /driver-care|sinhloi|component-gallery|component-standards|spacing-system|component-spacing|\/api\/|_pre-dls|\[/;

/* ---- routes ---- */
const pages = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (!/node_modules|\.next/.test(f)) walk(p); } else if (/^page\.tsx?$/.test(f)) pages.push(p); } };
walk('app');
const routeOf = (p) => '/' + path.dirname(p).split(path.sep).slice(1).filter((x) => !/^\(.*\)$/.test(x) && !x.startsWith('@')).join('/');
const routes = pages.filter((p) => !EXCLUDE.test(p)).map((p) => ({ page: p, route: routeOf(p) || '/' })).sort((a, b) => a.route.localeCompare(b.route));

/* ---- import graph ---- */
const ALIAS = [['@vsp/design-system/react-dom/', 'packages/design-system/src/react-dom/'], ['@vsp/design-system/', 'packages/design-system/'], ['@vsp/tokens/', 'packages/tokens/'], ['@vinpay-app/', 'app/(vinpay)/'], ['@vinclub-app/', 'app/(vinclub)/'], ['@core-app/', 'app/(core)/'], ['@vinpay/', 'apps/vinpay/'], ['@vinclub/', 'apps/vinclub/'], ['@core/', 'apps/core/'], ['@vsp-dls/', 'apps/vinclub/dls/react/'], ['@registry/', 'registry/']];
const resolveFile = (b) => { for (const e of ['', '.tsx', '.ts', '.css', '/index.tsx', '/index.ts']) if (fs.existsSync(b + e) && fs.statSync(b + e).isFile()) return b + e; return null; };
const resolve = (spec, from) => { if (spec.startsWith('.')) return resolveFile(path.normalize(path.join(path.dirname(from), spec))); for (const [a, t] of ALIAS) if (spec.startsWith(a)) return resolveFile(t + spec.slice(a.length)); return null; };
const deps = new Map();
const depsOf = (f) => {
  if (deps.has(f)) return deps.get(f);
  const set = new Set([f]); deps.set(f, set);
  if (!/\.(tsx?|css)$/.test(f)) return set;
  const src = fs.readFileSync(f, 'utf8');
  const specs = /\.css$/.test(f) ? [...src.matchAll(/@import\s+["']([^"']+)["']/g)].map((m) => m[1]) : [...src.matchAll(/(?:from|import)\s*\(?\s*["']([^"']+)["']/g)].map((m) => m[1]);
  for (const s of specs) { const r = resolve(s, f); if (r) for (const d of depsOf(r)) set.add(d); }
  return set;
};
const graph = {};
for (const r of routes) {
  const files = new Set(depsOf(r.page));
  for (let d = path.dirname(r.page); d.startsWith('app'); d = path.dirname(d)) { const l = resolveFile(path.join(d, 'layout')); if (l) for (const x of depsOf(l)) files.add(x); }
  graph[r.route] = [...files].sort();
}
let selected = routes;
/* Routes that differ between two shots of the same code (3D map, animated coin…): never compared. */
if (fs.existsSync('docs/ui/flaky-routes.txt')) { const fl = new Set(fs.readFileSync('docs/ui/flaky-routes.txt', 'utf8').split('\n').filter(Boolean)); selected = selected.filter((r) => !fl.has(r.route)); }
if (process.env.ROUTES) { const want = new Set(process.env.ROUTES.split(',')); selected = routes.filter((r) => want.has(r.route)); }
if (process.env.AFFECTED) { const touched = process.env.AFFECTED.split(',').map((x) => path.normalize(x)); selected = selected.filter((r) => graph[r.route].some((f) => touched.includes(f))); }
/* MAXROUTES: cap the selection, core payment and product areas first (dev server memory). */
if (process.env.MAXROUTES) {
  const PRIORITY = ['/core-wallet', '/transfer', '/vas', '/insurance', '/mua-sam', '/shopping', '/cash-loan', '/vinclub', '/'];
  const rank = (r) => { const i = PRIORITY.findIndex((p) => r.route.startsWith(p)); return i < 0 ? 99 : i; };
  selected = [...selected].sort((a, b) => rank(a) - rank(b) || a.route.localeCompare(b.route)).slice(0, Number(process.env.MAXROUTES));
}
if (process.env.LIST) { console.log(selected.map((r) => r.route).join('\n')); process.exit(0); }
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'routes.json'), JSON.stringify(graph, null, 1) + '\n');

/* ---- capture ---- */
const T0 = new Date('2026-11-24T09:00:00+07:00');
const fileName = (route) => (route === '/' ? 'root' : route.slice(1).replace(/\//g, '__')) + '.png';
const diffCount = (a, b) => {
  const A = PNG.sync.read(fs.readFileSync(a)), B = PNG.sync.read(fs.readFileSync(b));
  if (A.width !== B.width || A.height !== B.height) return `size ${A.width}x${A.height} → ${B.width}x${B.height}`;
  let n = 0; for (let i = 0; i < A.data.length; i += 4) if (Math.abs(A.data[i] - B.data[i]) + Math.abs(A.data[i + 1] - B.data[i + 1]) + Math.abs(A.data[i + 2] - B.data[i + 2]) > 24) n++;
  return n > 12 ? `${n} px` : '';
};
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
const changed = [], failed = [];
/* The dev server may restart (supervisor) — wait for it instead of failing every remaining capture. */
const serverUp = async () => { for (let i = 0; i < 60; i++) { try { const r = await fetch(`http://localhost:${PORT}/component-gallery`); if (r.ok) return true; } catch {} await new Promise((r) => setTimeout(r, 3000)); } return false; };
let pageErrors = 0; const broken = [];
const queue = BRANDS.flatMap((brand) => selected.map((r) => ({ ...r, brand })));
const total = queue.length;
await Promise.all(Array.from({ length: CONC }, async () => {
  const ctx = await browser.newContext({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  if (true) await ctx.addInitScript((b) => { if (b === 'gsm') { const set = () => document.documentElement && document.documentElement.setAttribute('data-brand', 'gsm'); set(); document.addEventListener('DOMContentLoaded', set); } }, 'x');
  while (queue.length) {
    const job = queue.shift();
    const p = await ctx.newPage();
    if (job.brand === 'gsm') await p.addInitScript(() => { const set = () => document.documentElement && document.documentElement.setAttribute('data-brand', 'gsm'); set(); new MutationObserver(set).observe(document, { childList: true, subtree: false }); });
    p.on('pageerror', () => pageErrors++);
    const dir = path.join(out, job.brand); fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, fileName(job.route));
    const shoot = async () => {
      await p.clock.install({ time: T0 }); await p.clock.pauseAt(T0);
      await p.goto(`http://localhost:${PORT}${job.route}`, { waitUntil: 'load', timeout: 90000 });
      await p.waitForTimeout(2000); await p.clock.runFor(5000);
      /* Routes that redirect on load: wait for the final page before touching it. */
      await p.waitForLoadState('load').catch(() => {}); await p.waitForTimeout(800);
      await p.evaluate(() => { const a = document.activeElement; if (a && a !== document.body && a.blur) { a.blur(); a.focus({ preventScroll: true }); } });
      await p.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 8000 }).catch(() => {});
      let prev = await p.screenshot({ animations: 'disabled' });
      for (let i = 0; i < 6; i++) { await p.waitForTimeout(500); const next = await p.screenshot({ animations: 'disabled' }); const same = prev.equals(next); prev = next; if (same) break; }
      fs.writeFileSync(file, prev);
      const bad = await p.evaluate(() => { const portal = document.querySelector('nextjs-portal'); return !!portal && /Build Error|Unhandled Runtime Error|Failed to compile|Module not found/i.test((portal.shadowRoot?.textContent || '') + document.body.innerText); }).catch(() => false);
      if (bad && !broken.includes(`${job.brand} ${job.route}`)) broken.push(`${job.brand} ${job.route}`);
    };
    try {
      await shoot();
      const bf = base && path.join(base, job.brand, fileName(job.route));
      if (bf && fs.existsSync(bf)) {
        let d = diffCount(bf, file);
        for (let retry = 0; retry < 2 && d; retry++) { await shoot(); d = diffCount(bf, file); }
        if (d) changed.push(`${job.brand} ${job.route}: ${d}`);
      }
    } catch (e) {
      if (!job.retried && /ERR_CONNECTION_REFUSED|ERR_EMPTY_RESPONSE|Timeout|Target page|new tab|Execution context was destroyed/.test(e.message) && await serverUp()) { queue.push({ ...job, retried: true }); }
      else failed.push(`${job.brand} ${job.route}: ${e.message.split('\n')[0].slice(0, 80)}`);
    }
    await p.close();
  }
  await ctx.close();
}));
await browser.close();
console.log(`routes ${selected.length} × brands ${BRANDS.length} = ${total} captures · failed ${failed.length} · page errors ${pageErrors} · broken ${broken.length}`);
for (const b of broken) console.log(`BROKEN ${b}`);
if (failed.length) console.log('FAILED captures (not compared):\n' + failed.join('\n'));
if (base) console.log(changed.length ? 'CHANGED\n' + changed.sort().join('\n') : 'IDENTICAL');
