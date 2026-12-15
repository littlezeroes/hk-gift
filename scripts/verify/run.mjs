/* Safety net for code moves that must not change the UI.  Run from apps/prototype:

   npm run verify                         build into .next-verify, serve it on :3322, run all checks
   npm run verify -- --no-build           reuse the last .next-verify build (UI code unchanged since)
   npm run verify -- --base http://localhost:3320   use a running server instead (dev server is slower, less stable)
   npm run verify -- --update-baseline    rewrite .verify/baseline/*.png + scripts/verify/baseline-manifest.json
   npm run verify -- --checks screens,urls --only VS- --concurrency 6 --repeat 2

   Checks: screens (pixel diff vs baseline), flows (real clicks), types (tsc ≤ baseline.json), lint (dls-lint), urls.
   --repeat 2 captures every state twice and fails on any state whose two captures differ (stability proof).
   A state that differs from the baseline is re-captured up to --retries times (default 2) before it fails.
   Exceptions live in scripts/verify/allowlist.json, each with a written reason. */
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {P, build, startServer, loadPlaywright, LAUNCH} from './lib.mjs';
import {loadCases} from './cases.mjs';
import {runScreens, reviewRuntime} from './screens.mjs';
import {runUrls} from './urls.mjs';
import {runFlows} from './flows.mjs';

const argv = process.argv.slice(2);
const flag = name => argv.includes('--' + name);
const opt = (name, dflt) => { const i = argv.indexOf('--' + name); return i >= 0 ? argv[i + 1] : dflt; };
const DS = path.resolve(opt('ds', path.join(P, '../../..')));
const checks = opt('checks', 'types,lint,screens,urls,flows').split(',');
const only = opt('only', '');
const concurrency = Number(opt('concurrency', 4));
const repeat = Number(opt('repeat', 1));
const update = flag('update-baseline');
const BASELINE = path.join(P, 'scripts/verify/baseline.json');
const ALLOW = path.join(P, 'scripts/verify/allowlist.json');

const log = msg => console.log(msg);
const rows = [];
const record = (check, ok, detail, problems = []) => { rows.push({check, ok, detail}); for (const p of problems.slice(0, 400)) log(`  ✗ ${check}: ${p}`); if (problems.length > 400) log(`  … ${problems.length - 400} more`); };
const t0 = Date.now();

const allow = fs.existsSync(ALLOW) ? JSON.parse(fs.readFileSync(ALLOW, 'utf8')) : {};
for (const [section, entries] of Object.entries(allow)) for (const [id, e] of Object.entries(entries))
  if (!e.reason || e.reason.length < 10) throw new Error(`allowlist.json ${section}.${id}: every entry needs a written reason`);

/* ---- static checks first: cheap, no server ---- */
if (checks.includes('types')) {
  const r = spawnSync(path.join(P, 'node_modules/.bin/tsc'), ['--noEmit', '-p', 'tsconfig.json', '--tsBuildInfoFile', '.verify/tsbuildinfo'], {cwd: P, encoding: 'utf8', maxBuffer: 256 << 20});
  const count = (r.stdout.match(/error TS\d+/g) || []).length;
  const base = fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, 'utf8')) : {};
  if (update || base.tscErrors === undefined) { fs.writeFileSync(BASELINE, JSON.stringify({...base, tscErrors: count, recorded: new Date().toISOString().slice(0, 10)}, null, 1) + '\n'); base.tscErrors = count; }
  record('types', count <= base.tscErrors, `${count} tsc errors (baseline ${base.tscErrors})`);
}
if (checks.includes('lint')) {
  const r = spawnSync('node', ['scripts/dls-lint.mjs'], {cwd: P, encoding: 'utf8'});
  record('lint', r.status === 0, r.status === 0 ? 'dls-lint PASS' : 'dls-lint FAIL', r.status === 0 ? [] : (r.stdout + r.stderr).trim().split('\n').slice(-15));
}

/* ---- browser checks ---- */
const needBrowser = ['screens', 'urls', 'flows'].some(c => checks.includes(c));
let server;
/* One browser process per worker: parallel pages in one browser raced for focus (autofocus rings came and went). */
const browsers = [];
const browserFor = w => (browsers[w] ??= loadPlaywright(DS).chromium.launch(LAUNCH));
if (needBrowser) {
  let base = opt('base');
  if (!base) {
    if (!flag('no-build')) { log('· next build → .next-verify (a few minutes)…'); log(`  built in ${Math.round(build() / 1000)}s`); }
    server = await startServer(Number(opt('port', 3322)));
    base = server.base;
  }
  log(`· rendering from ${base}`);
  try {
    const all = await loadCases(DS);
    const skip = allow.skip || {};
    const states = all.filter(s => !skip[s.id] && (!only || s.id.includes(only) || s.url.includes(only)));
    if (Object.keys(skip).length) log(`· skipped (allowlist.json skip): ${Object.keys(skip).join(', ')}`);
    const runtime = reviewRuntime(DS);
    let captures = new Map();
    if (checks.includes('screens') || checks.includes('urls')) {
      const ts = Date.now();
      log(`· capturing ${states.length} states × ${repeat} (concurrency ${concurrency})…`);
      const r = await runScreens(browserFor, base, states, runtime, {update, repeat, retries: Number(opt('retries', 2)), concurrency, allowlist: allow.screens || {}, log});
      captures = r.results;
      const unstable = r.unstable.map(u => `${u.id}: ${u.sameAcrossRuns ? 'never settled within the shot loop' : `runs differ, ${u.px} px in ${JSON.stringify(u.box)}`}`);
      if (checks.includes('screens')) record('screens', !r.failures.length && !unstable.length,
        `${states.length} states, ${update ? 'baseline written' : r.failures.length + ' differ'}${r.retried.length ? `, ${r.retried.length} matched only on retry (${r.retried.join(' ')})` : ''}, ${unstable.length} unstable, ${Math.round((Date.now() - ts) / 1000)}s`,
        [...r.failures, ...unstable.map(u => 'unstable ' + u)]);
    }
    if (checks.includes('urls')) {
      const base0 = fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, 'utf8')) : {};
      const r = await runUrls(browserFor, base, states, runtime, captures, {concurrency, update, known: base0.urlsLikeFallback});
      if (update && !only) fs.writeFileSync(BASELINE, JSON.stringify({...base0, urlsLikeFallback: r.same.sort()}, null, 1) + '\n');
      record('urls', !r.failures.length, r.notes.at(-1), [...r.failures, ...r.notes.slice(0, -1)]);
    }
    if (checks.includes('flows')) {
      const r = await runFlows(await browserFor(0), base, {only, log});
      record('flows', !r.failures.length, `${r.passed}/${r.total} flows reached their result screen`, r.failures);
    }
  } finally {
    await Promise.all(browsers.map(async b => (await b).close()));
    server?.stop();
  }
}

log('\n check    | result | detail');
log('----------+--------+------------------------------------------');
for (const r of rows) log(` ${r.check.padEnd(8)} | ${r.ok ? 'PASS' : 'FAIL'}   | ${r.detail}`);
log(`\n${rows.every(r => r.ok) ? 'PASS' : 'FAIL'} in ${Math.round((Date.now() - t0) / 1000)}s`);
process.exit(rows.every(r => r.ok) ? 0 : 1);
