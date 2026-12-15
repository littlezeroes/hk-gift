/* urls: every case URL answers 200 and lands on the state it names, not on a silent fallback.
   - /core-wallet/flows: findScenario() falls back to the flow's first state, so the rendered [data-scenario] must equal ?state=
     (screens without [data-scenario], e.g. Smart OTP, get the fallback-render check below).
   - other routes with ?state= / ?step= / ?sheet=: the render must differ from the same URL with that param set to a bogus value
     (= what the route shows when it does not know the value). */
import {sha256, pool} from './lib.mjs';
import {captureState} from './screens.mjs';

const KEYS = ['state', 'step', 'sheet'];
const BOGUS = '__verify_unknown__';

export async function runUrls(browserFor, base, states, runtime, captures, opts) {
  const failures = [], notes = [];
  /* 1. HTTP status (plain fetch, no browser). */
  const unique = [...new Set(states.map(s => s.url))];
  await pool(unique, 8, async url => {
    try { const r = await fetch(base + url, {redirect: 'manual'}); if (r.status !== 200) failures.push(`${url}: HTTP ${r.status}`); }
    catch (e) { failures.push(`${url}: ${e.message}`); }
  });

  /* 2. Intended state. */
  const bogusJobs = new Map();
  for (const s of states) {
    const cap = captures.get(s.id)?.[0];
    if (!cap || cap.error) { failures.push(`${s.id}: no capture to check (${cap?.error || 'not captured'})`); continue; }
    const u = new URL(s.url, base);
    if (u.pathname === '/core-wallet/flows' && u.searchParams.get('state') && cap.scenario.length) {
      const want = u.searchParams.get('state');
      if (!cap.scenario.includes(want)) failures.push(`${s.id}: asked ${want}, rendered ${cap.scenario.join(',')}`);
      continue;
    }
    /* One fallback render per state-ish param present (a URL can carry both ?state= and ?sheet=). */
    for (const key of KEYS.filter(k => u.searchParams.has(k))) {
      const b = new URL(u); b.searchParams.set(key, BOGUS);
      const bogusUrl = b.pathname + b.search;
      if (!bogusJobs.has(bogusUrl)) bogusJobs.set(bogusUrl, {url: bogusUrl, item: {...s.item, setup: bogusSetup(s.item.setup, bogusUrl)}, users: []});
      bogusJobs.get(bogusUrl).users.push({s, key, sha: sha256(cap.png)});
    }
  }
  const jobs = [...bogusJobs.values()];
  await pool(jobs, opts.concurrency, async (job, w) => {
    try { job.sha = sha256((await captureState(await browserFor(w), base, {id: 'bogus', url: job.url, item: job.item}, runtime)).png); }
    catch (e) { job.error = e.message; }
  });
  /* "id:key" pairs whose value renders like an unknown value. Ones recorded in baseline.json (urlsLikeFallback) are known
     today (route default, or a value the route ignores); a new one means a state URL stopped resolving. */
  const same = [];
  for (const job of jobs) for (const {s, key, sha} of job.users) {
    if (job.error) { failures.push(`${s.id}: fallback render for ?${key} failed (${job.error.split('\n')[0]})`); continue; }
    if (sha === job.sha) same.push(`${s.id}:${key}`);
  }
  const known = new Set(opts.known || []);
  /* A new match is confirmed once with fresh captures of both URLs (a rare render variant can make two states look alike). */
  for (const k of same) {
    if (opts.update || known.has(k)) continue;
    const [id, key] = [k.slice(0, k.lastIndexOf(':')), k.slice(k.lastIndexOf(':') + 1)];
    const s = states.find(x => x.id === id), job = jobs.find(j => j.users.some(u => u.s.id === id && u.key === key));
    try {
      const again = await captureState(await browserFor(0), base, s, runtime), bogus = await captureState(await browserFor(0), base, {id: 'bogus', url: job.url, item: job.item}, runtime);
      if (!again.png.equals(bogus.png)) continue;
    } catch { /* keep the failure */ }
    failures.push(`${id} ?${key} renders exactly like an unknown value (silent fallback?)`);
  }
  notes.push(`${unique.length} URLs 200-checked, ${states.length} states, ${jobs.length} fallback renders, ${same.length} known like-fallback`);
  return {failures, notes, same};
}

/* The review runtime opens VAS / catalog states from item.setup; point it at the bogus URL too. */
function bogusSetup(setup, url) {
  if (setup.catalog) return {...setup, catalog: url};
  if (setup.vas) return {...setup, vas: url};
  return setup;
}
