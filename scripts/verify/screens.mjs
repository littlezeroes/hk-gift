/* screens: capture every VCL state the way the review tool opens it, compare with the baseline pixel by pixel. */
import fs from 'node:fs';
import path from 'node:path';
import {newContext, newPage, settleAndShoot, diffPng, pool, sha256, VERIFY_DIR, P} from './lib.mjs';

const MANIFEST = path.join(P, 'scripts/verify/baseline-manifest.json');
const BASE_DIR = path.join(VERIFY_DIR, 'baseline'), DIFF_DIR = path.join(VERIFY_DIR, 'diff');
const fileName = id => id.replace(/[^\w.-]/g, '_') + '.png';

export function reviewRuntime(dsRoot) {
  const src = fs.readFileSync(path.join(dsRoot, 'public/review-runtime.js'), 'utf8');
  return src.replace('export async function runCase', 'window.__runCase = async function runCase').replace(/\bexport\s+(?=(?:async\s+)?function)/g, '');
}

/* An autofocused field can get focus before React hydrates, so onFocus (focus ring / typing state) fires in some
   loads and not others. Replay a focusin on the field that already has focus, in every frame: same DOM focus, same paint. */
export async function replayAutofocus(page) {
  await page.waitForLoadState('networkidle', {timeout: 8000}).catch(() => {});
  for (const frame of page.frames()) await frame.evaluate(() => {
    const a = document.activeElement;
    if (a && a.matches('input,textarea,[contenteditable]')) a.dispatchEvent(new FocusEvent('focusin', {bubbles: true}));
  }).catch(() => {});
}

export async function captureState(browser, base, state, runtime) {
  const context = await newContext(browser);
  try {
    const page = await newPage(context);
    const res = await page.goto(base + state.url, {waitUntil: 'load', timeout: 90000});
    await page.addScriptTag({content: runtime});
    await page.evaluate(item => Promise.race([window.__runCase(window, item),
      new Promise((_, no) => setTimeout(() => no(new Error('runCase timeout')), 60000))]), state.item);
    await replayAutofocus(page);
    const shot = await settleAndShoot(page);
    const scenario = await page.evaluate(() => [...document.querySelectorAll('[data-scenario]')].map(n => n.dataset.scenario));
    return {...shot, status: res?.status(), scenario};
  } finally { await context.close(); }
}

/* Baseline = the most frequent capture; states allowlisted with "variants" also keep the other distinct captures (alts). */
function writeBaseline(manifest, state, pngs, keepVariants) {
  const bySha = new Map();
  for (const png of pngs) { const h = sha256(png); bySha.set(h, {png, n: (bySha.get(h)?.n || 0) + 1}); }
  const [[main, top], ...rest] = [...bySha].sort((a, b) => b[1].n - a[1].n);
  fs.writeFileSync(path.join(BASE_DIR, fileName(state.id)), top.png);
  /* Variants accumulate across updates (a rare render may not show up in every update run). */
  const old = manifest[state.id], seen = keepVariants ? [old?.sha256, ...(old?.alts || [])].filter(h => h && h !== main) : [];
  const fresh = keepVariants ? rest.filter(([h]) => !seen.includes(h)).map(([h, v]) => { fs.writeFileSync(path.join(BASE_DIR, fileName(state.id).replace(/\.png$/, `.${h.slice(0, 12)}.png`)), v.png); return h; }) : [];
  const alts = [...new Set([...seen, ...fresh])];
  manifest[state.id] = {url: state.url, sha256: main, ...(alts.length ? {alts} : {})};
}

function matches(want, state, png, allowed) {
  const h = sha256(png);
  if (want.sha256 === h || want.alts?.includes(h)) return true;
  if (!allowed?.masks && !allowed?.tolerance && !allowed?.maxPixels) return false;
  const basePng = path.join(BASE_DIR, fileName(state.id));
  if (!fs.existsSync(basePng)) return false;
  return diffPng(fs.readFileSync(basePng), png, {masks: allowed.masks || [], tolerance: allowed.tolerance || 0}).count <= (allowed.maxPixels || 0);
}

/* opts: {update, repeat, retries, concurrency, allowlist, log} → {results, failures, unstable, retried} */
export async function runScreens(browserFor, base, states, runtime, opts) {
  const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
  const results = new Map();
  fs.mkdirSync(BASE_DIR, {recursive: true});
  let done = 0;
  await pool(states, opts.concurrency, async (state, w) => {
    const runs = [];
    for (let r = 0; r < opts.repeat; r++) {
      try { runs.push(await captureState(await browserFor(w), base, state, runtime)); }
      catch (e) { runs.push({error: String(e.message || e).split('\n')[0]}); }
    }
    results.set(state.id, runs);
    if (++done % 25 === 0) opts.log(`  screens ${done}/${states.length}`);
  });

  const failures = [], unstable = [], retried = [], mismatched = [];
  for (const state of states) {
    const runs = results.get(state.id), first = runs[0];
    if (first.error) { failures.push(`${state.id}: ${first.error}`); continue; }
    const allowed = opts.allowlist[state.id];
    const other = runs.find(r => r.error || !r.png.equals(first.png));
    const d = other && !other.error ? diffPng(first.png, other.png, {masks: allowed?.masks || [], tolerance: allowed?.tolerance || 0}) : null;
    const differs = other && (other.error || d.count > (allowed?.maxPixels || 0));
    if ((differs && !allowed?.variants) || (!allowed && runs.some(r => !r.stable))) {
      unstable.push({id: state.id, settled: runs.every(r => r.stable), sameAcrossRuns: !other, px: other?.error || d?.count, box: d?.box});
      if (d) {
        const dir = path.join(VERIFY_DIR, 'unstable', fileName(state.id).replace(/\.png$/, ''));
        fs.mkdirSync(dir, {recursive: true});
        fs.writeFileSync(path.join(dir, 'a.png'), first.png); fs.writeFileSync(path.join(dir, 'b.png'), other.png); fs.writeFileSync(path.join(dir, 'diff.png'), d.image);
      }
    }
    if (opts.update) { writeBaseline(manifest, state, runs.filter(r => r.png).map(r => r.png), !!allowed?.variants); continue; }
    if (!manifest[state.id]) { failures.push(`${state.id}: no baseline (run with --update-baseline)`); continue; }
    if (!matches(manifest[state.id], state, first.png, allowed)) mismatched.push(state);
  }

  /* A mismatch gets up to `retries` fresh captures; a real UI change fails them all. Many mismatches = a real change: no retries. */
  const retries = mismatched.length <= 30 ? opts.retries : 0;
  for (const state of mismatched) {
    let ok = false;
    for (let r = 0; r < retries && !ok; r++) {
      try { ok = matches(manifest[state.id], state, (await captureState(await browserFor(0), base, state, runtime)).png, opts.allowlist[state.id]); } catch { /* counts as a miss */ }
    }
    if (ok) { retried.push(state.id); continue; }
    const png = results.get(state.id)[0].png, basePng = path.join(BASE_DIR, fileName(state.id));
    if (!fs.existsSync(basePng)) { failures.push(`${state.id}: differs from manifest sha and no local baseline PNG to diff`); continue; }
    const allow = opts.allowlist[state.id] || {};
    const bd = diffPng(fs.readFileSync(basePng), png, {masks: allow.masks || [], tolerance: allow.tolerance || 0});
    const dir = path.join(DIFF_DIR, fileName(state.id).replace(/\.png$/, ''));
    fs.mkdirSync(dir, {recursive: true});
    fs.copyFileSync(basePng, path.join(dir, 'before.png'));
    fs.writeFileSync(path.join(dir, 'after.png'), png);
    if (bd.image) fs.writeFileSync(path.join(dir, 'diff.png'), bd.image);
    failures.push(`${state.id}: ${bd.size ? 'size changed' : bd.count + ' px differ'}${retries ? ` (also on ${retries} retries)` : ''} → .verify/diff/${path.basename(dir)}/`);
  }
  if (opts.update) {
    const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
    fs.writeFileSync(MANIFEST, JSON.stringify(sorted, null, 1) + '\n');
  }
  return {results, failures, unstable, retried};
}
