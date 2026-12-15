/* Parallel packet runner: N Codex lanes (own git worktree each, no dev server) + ONE gate on the main worktree
 * (dev server :3366). A lane resets to the latest dls-refactor, runs Codex on one packet, checks it locally
 * (copies deleted, paths, tsc), commits on its detached HEAD; the gate then (one packet at a time) shoots the
 * affected routes on main, cherry-picks the lane commit, regenerates, runs ds:check / status / playbook / tsc and
 * re-shoots. Pass → commit on dls-refactor + lower the one-source budget. Fail → reset main, feed the failure back,
 * the packet gets one more attempt (max 2), then needs-human. Never loops: every packet ends done or needs-human.
 *   LANES=6 node scripts/dls/lanes.mjs
 * State and logs: ~/Documents/vsp-ui/lanes/{status.json,<packet>.log}. */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { RULES } from './token-coverage.mjs';

const MAIN = process.cwd();
const BR = 'dls-refactor';
const N = Number(process.env.LANES || 6);
const ROOT = path.join(process.env.HOME, 'Documents/vsp-ui/lanes');
const BASE = path.join(process.env.HOME, 'Documents/vsp-ui/dls-baselines');
const SCOPE = new Set(fs.readFileSync(path.join(MAIN, 'docs/ui/scope-routes.txt'), 'utf8').split('\n').filter(Boolean));
const AGENT_MIN = 30, MAX_ATTEMPTS = 2;
fs.mkdirSync(ROOT, { recursive: true });
const STATUS = path.join(ROOT, 'status.json');
const status = fs.existsSync(STATUS) ? JSON.parse(fs.readFileSync(STATUS, 'utf8')) : {};
const save = (id, s) => { status[id] = { ...(status[id] || {}), ...s, at: new Date().toISOString() }; fs.writeFileSync(STATUS, JSON.stringify(status, null, 1) + '\n'); };
const log = (id, s) => { fs.appendFileSync(path.join(ROOT, `${id}.log`), s + '\n'); console.log(`[${new Date().toTimeString().slice(0, 5)}] ${id}: ${s.split('\n')[0]}`); };
const sh = (cmd, cwd = MAIN, ms = 0) => new Promise((res) => {
  const p = spawn('/bin/zsh', ['-lc', cmd], { cwd, detached: true });
  let out = ''; p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { out += d; });
  const t = ms ? setTimeout(() => { try { process.kill(-p.pid, 'SIGTERM'); } catch {} setTimeout(() => { try { process.kill(-p.pid, 'SIGKILL'); } catch {} }, 5000); }, ms) : null;
  p.on('close', (code) => { if (t) clearTimeout(t); res({ code: code ?? 124, out }); });
});
const tail = (s, n = 40) => s.split('\n').filter((l) => !/^hook/.test(l)).slice(-n).join('\n');
const TSC = `npx tsc --noEmit -p . 2>&1 | grep -E "error TS" | sed -E 's/(error TS[0-9]+).*/\\1/' | sort > .tsc-now.txt; sed -E 's/(error TS[0-9]+).*/\\1/' docs/ui/tsc-baseline.txt | sort > .tsc-base.txt; comm -13 .tsc-base.txt .tsc-now.txt; rm -f .tsc-now.txt .tsc-base.txt`;

/* ---- queue ---- */
const queue = fs.readFileSync(path.join(MAIN, process.env.QUEUE || 'docs/ui/packets/queue.txt'), 'utf8').split('\n').filter(Boolean)
  .map((f) => JSON.parse(fs.readFileSync(path.join(MAIN, f), 'utf8')))
  .filter((P) => !['done', 'needs-human'].includes(status[P.id]?.state));

/* ---- gate mutex ---- */
let gateTail = Promise.resolve();
const withGate = (fn) => { const run = gateTail.then(fn, fn); gateTail = run.catch(() => {}); return run; };
let gates = 0;

const RAWTAGS = /<(button|input|textarea|select|a|img|svg|ul|li|dialog|header|nav|hr|label)[\s>\/]/g;
const rawIn = (root, files) => files.reduce((n, f) => { const p = path.join(root, f); return fs.existsSync(p) ? n + (fs.readFileSync(p, 'utf8').match(RAWTAGS) || []).length : n; }, 0);
const literalsIn = (root, files) => files.reduce((n, f) => { const p = path.join(root, f); if (!fs.existsSync(p)) return n; const src = fs.readFileSync(p, 'utf8'); return n + RULES.filter(([, tok]) => !tok).reduce((m, [, , re]) => m + (src.match(re) || []).length, 0); }, 0);
async function gate(P, sha) {
  const fails = []; let pixelNote = '';
  const pre = (await sh('git rev-parse HEAD')).out.trim();
  if ((await sh('git status --porcelain --untracked-files=no')).out.trim()) await sh('git reset -q --hard HEAD');
  if (++gates % 6 === 0) await sh('pkill -f "next dev --webpack --port 3366"; sleep 4');
  await sh('curl -s -o /dev/null --retry 60 --retry-delay 3 --retry-connrefused --max-time 400 http://localhost:3366/component-gallery');
  const routes = (await sh(`LIST=1 AFFECTED=${P.affectedFiles.join(',')} node scripts/dls/route-shots.mjs /tmp/gate-x`)).out.trim().split('\n').filter((r) => r.startsWith('/') && SCOPE.has(r));
  const statusBefore = (() => { try { const s = JSON.parse(fs.readFileSync(path.join(MAIN, 'packages/design-system/generated/component-status.json'), 'utf8')); return Object.fromEntries((P.components || []).map((n) => [n, (s[n]?.checks || []).filter((c) => !c.ok).map((c) => c.id)])); } catch { return {}; } })();
  let beforeBroken = 0;
  const rawBefore = P.rawFiles ? rawIn(MAIN, P.rawFiles) : 0;
  const litBefore = P.literalFiles ? literalsIn(MAIN, P.literalFiles) : 0;
  if (routes.length) { await sh(`ROUTES=${routes.join(',')} CONC=6 node scripts/dls/route-shots.mjs /tmp/gate-warm`); await sh('rm -rf /tmp/gate-before'); const b = await sh(`ROUTES=${routes.join(',')} CONC=6 node scripts/dls/route-shots.mjs /tmp/gate-before`); const m = b.out.match(/broken (\d+)/); beforeBroken = m ? Number(m[1]) : 0; }
  const cp = await sh(`git cherry-pick --no-commit -X theirs ${sha}`);
  await sh(`echo "cherry-pick ${sha.slice(0, 8)} code ${cp.code}: $(git status --short | grep -c '^D') deletions staged" >> ${JSON.stringify(path.join(ROOT, P.id + '.log'))}`);
  if (cp.code) { await sh(`git cherry-pick --abort; git reset -q --hard ${pre}`); return { conflict: true, fails: [`cherry-pick\n${tail(cp.out, 15)}`] }; }
  const ds = await sh('npm run tokens:publish >/dev/null 2>&1; npm run ds:ontology >/dev/null 2>&1; npm run ds:check');
  if (ds.code) fails.push(`ds:check\n${tail(ds.out)}`);
  try {
    const s = JSON.parse(fs.readFileSync(path.join(MAIN, 'packages/design-system/generated/component-status.json'), 'utf8'));
    const bad = (P.components || []).filter((n) => !s[n] || s[n].checks.some((c) => !c.ok && !(statusBefore[n] || []).includes(c.id)));
    if (bad.length) fails.push(`status: new failing checks in ${bad.join(', ')}`);
  } catch {}
  const leftover = (P.mustDelete || []).filter((f) => fs.existsSync(path.join(MAIN, f)));
  if (leftover.length) fails.push(`copies still exist:\n${leftover.join('\n')}`);
  if (P.rawFiles) { const rawAfter = rawIn(MAIN, P.rawFiles); if (rawBefore - rawAfter < (P.minRawDrop || 1)) fails.push(`raw elements ${rawBefore} → ${rawAfter}: need at least ${P.minRawDrop || 1} replaced by DLS components`); else pixelNote += ` raw ${rawBefore} → ${rawAfter}`; }
  if (P.literalFiles) { const litAfter = literalsIn(MAIN, P.literalFiles); if (P.minDrop && litBefore - litAfter < P.minDrop) fails.push(`only ${litBefore - litAfter} of the ${P.uses} listed uses were replaced (need at least ${P.minDrop}); finish every listed use`); else if (litAfter >= litBefore) fails.push(`literals did not go down (${litBefore} → ${litAfter}): replace literals with DLS tokens by meaning`); else pixelNote += ` literals ${litBefore} → ${litAfter}`; }
  const tsc = await sh(TSC); if (tsc.out.trim()) fails.push(`tsc (new errors)\n${tail(tsc.out, 20)}`);
  await sh('sleep 8');
  if (P.playbookPages?.length) {
    const pb = await sh(`ONLY=${P.playbookPages.join(',')} node scripts/playbook-shots.mjs /tmp/gate-pb ${BASE}/pb`);
    /* No gallery page for this component → nothing to compare. Page taller/shorter = variants added → review, not block. */
    if (/pages 0;/.test(pb.out)) { /* skip */ }
    else if (pb.out.split('\n').some((l) => /: (\d+ px|screenshot failed)/.test(l) || (l.startsWith('FAILED') && !/captured \d+\/\d+ pages/.test(l)))) fails.push(`playbook (the DLS component itself changed for existing callers)\n${tail(pb.out, 12)}`);
    else if (pb.out.split('\n').some((l) => /: size /.test(l))) { const rev = path.join(ROOT, 'review', P.id); fs.mkdirSync(rev, { recursive: true }); for (const pg of P.playbookPages) { const f = `/tmp/gate-pb/${pg}.png`; if (fs.existsSync(f)) fs.copyFileSync(f, path.join(rev, `playbook-${pg}-after.png`)); } pixelNote += ` playbook page size changed (variants added)`; }
  }
  if (routes.length) {
    const after = await sh(`rm -rf /tmp/gate-after; ROUTES=${routes.join(',')} CONC=6 node scripts/dls/route-shots.mjs /tmp/gate-after /tmp/gate-before`);
    const mb = after.out.match(/broken (\d+)/); const brokenAfter = mb ? Number(mb[1]) : 0;
    if (brokenAfter > beforeBroken) fails.push(`screens broken after the change (${beforeBroken} → ${brokenAfter}):\n${after.out.split('\n').filter((l) => /^BROKEN/.test(l)).join('\n')}`);
    /* User 25/11: correct token + Hugeicons win over pixel identity. A pixel change does not block; it is saved for
     * a human look (layout breakage → revert by hand). */
    if (!/IDENTICAL/.test(after.out)) {
      const rev = path.join(ROOT, 'review', P.id); fs.mkdirSync(rev, { recursive: true });
      const changed = after.out.split('\n').filter((l) => /^(default|gsm) \//.test(l));
      for (const l of changed) { const [brand, route] = l.split(' '); const f = (route === '/' ? 'root' : route.slice(1).replace(/\//g, '__').replace(/:$/, '')) + '.png'; for (const [tag, d] of [['before', '/tmp/gate-before'], ['after', '/tmp/gate-after']]) { const src = path.join(d, brand, f); if (fs.existsSync(src)) fs.copyFileSync(src, path.join(rev, `${brand}-${f.replace('.png', '')}-${tag}.png`)); } }
      fs.writeFileSync(path.join(rev, 'changed.txt'), changed.join('\n') + '\n');
      pixelNote = `pixel change kept for review (${changed.length}): ${changed.join('; ')}`;
    }
  }
  if (fails.length) { await sh(`git reset -q --hard ${pre} && git clean -qfd -- packages apps app registry`); return { fails }; }
  await sh(`git add -A -- . ':!docs/ui/packets' && git commit -q -m ${JSON.stringify(`DLS packet ${P.id}: ${P.title}\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`)}`);
  await sh(`node scripts/dls/one-source.mjs --lower && git add docs/ui/one-source-budget.json && git commit -q -m "one-source budget after ${P.id}"`);
  return { fails: [], routes: routes.length, pixelNote };
}

async function lane(i) {
  const dir = path.join(ROOT, `lane-${i}`);
  if (!fs.existsSync(dir)) {
    await sh(`git worktree add -q --detach ${JSON.stringify(dir)} ${BR}`);
    await sh(`ln -s ${JSON.stringify(path.join(MAIN, 'node_modules'))} node_modules; for d in packages/*/; do [ -e "${MAIN}/$d/node_modules" ] && ln -s "${MAIN}/$d/node_modules" "$d/node_modules"; done; true`, dir);
  }
  for (let P = queue.shift(); P; P = queue.shift()) {
    const attempt = (status[P.id]?.attempts ?? 0) + 1;
    const feedback = status[P.id]?.lastFail || '';
    save(P.id, { state: 'running', attempts: attempt, lane: i, title: P.title });
    log(P.id, `\n=== attempt ${attempt}/${MAX_ATTEMPTS} · lane ${i}`);
    await sh(`git reset -q --hard ${BR} && git clean -qfd -- packages apps app registry scripts docs/dls`, dir);
    const prompt = `${P.prompt}\n\nRules: read AGENTS.md and docs/dls/ARCHITECTURE.md first. Touch only: ${P.allowedPaths.join(', ')}. Do not commit, do not push, do not start a dev server, do not edit gate scripts or baselines. When the work is done, stop; the caller runs the gates (ds:check, tsc, screenshots of every affected route before/after).${feedback ? `\n\nThe previous attempt failed these gates (fix exactly this, nothing else):\n${feedback.slice(-6000)}` : ''}`;
    fs.writeFileSync(`/tmp/lane-${i}-prompt.txt`, prompt);
    const t0 = Date.now();
    const ag = await sh(`codex exec -s danger-full-access -C ${JSON.stringify(dir)} - < /tmp/lane-${i}-prompt.txt > /tmp/lane-${i}-agent.log 2>&1`, dir, AGENT_MIN * 60000);
    log(P.id, `agent exit ${ag.code} after ${Math.round((Date.now() - t0) / 60000)} min\n${tail(fs.readFileSync(`/tmp/lane-${i}-agent.log`, 'utf8'), 8)}`);
    const agentOut = fs.readFileSync(`/tmp/lane-${i}-agent.log`, 'utf8');
    if (ag.code !== 0 && /Reconnecting|routing discovery failed|stream disconnected|rate limit/i.test(agentOut)) {
      log(P.id, 'Codex connection failure → requeued in 2 min (attempt not counted)');
      save(P.id, { state: 'queued', attempts: attempt - 1 }); await sh('sleep 120'); queue.push(P); continue;
    }
    const fails = [];
    const changed = (await sh('git status --porcelain', dir)).out.split('\n').filter(Boolean).map((l) => l.slice(3));
    if (!changed.length) fails.push('no change made (the packet must change files)');
    const left = (P.mustDelete || []).filter((f) => fs.existsSync(path.join(dir, f)));
    if (left.length) fails.push(`copies still exist:\n${left.join('\n')}`);
    const outside = changed.filter((f) => !P.allowedPaths.some((a) => f.startsWith(a)) && !/(^|\/)generated\/|^docs\/ui\/|^docs\/dls\/ARCHITECTURE\.md$|^docs\/dls\/handoff-flutter\//.test(f));
    if (outside.length) fails.push(`paths outside the packet:\n${outside.join('\n')}`);
    if (!fails.length) { const t = await sh(TSC, dir); if (t.out.trim()) fails.push(`tsc (new errors)\n${tail(t.out, 20)}`); }
    let result;
    if (!fails.length) {
      await sh(`git add -A -- . ':!docs/ui/packets' && git commit -q --no-verify -m "lane ${P.id}" || echo COMMIT-FAILED`, dir);
      const sha = (await sh('git rev-parse HEAD', dir)).out.trim();
      log(P.id, `lane commit ${sha.slice(0, 8)}: ${(await sh('git show --stat --format= HEAD | tail -1', dir)).out.trim()} · deletes: ${(await sh('git show --name-status --format= HEAD | grep -c "^D"', dir)).out.trim()}`);
      log(P.id, 'waiting for the gate');
      result = await withGate(() => gate(P, sha));
      if (result.conflict) { log(P.id, 'conflict with a newer packet → requeued (attempt not counted)'); save(P.id, { state: 'queued', attempts: attempt - 1 }); queue.push(P); continue; }
      fails.push(...result.fails);
    }
    if (!fails.length) { save(P.id, { state: 'done', minutes: Math.round((Date.now() - t0) / 60000) }); log(P.id, `DONE (${result.routes} routes × 2 brands ·${result.pixelNote || ' identical'})`); if (result.pixelNote) save(P.id, { review: result.pixelNote }); continue; }
    const text = fails.join('\n\n');
    log(P.id, `FAILED\n${text}`);
    if (attempt >= MAX_ATTEMPTS) save(P.id, { state: 'needs-human', lastFail: text });
    else { save(P.id, { state: 'queued', lastFail: text }); queue.push(P); }
  }
}

console.log(`${queue.length} packets · ${N} lanes · gate on :3366`);
await Promise.all(Array.from({ length: N }, (_, i) => lane(i + 1)));
console.log('lanes finished', new Date().toTimeString().slice(0, 5));
