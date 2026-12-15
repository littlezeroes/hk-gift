/* Packet runner (PLAN-2DAYS §2.3). Runs one agent on one small, fully specified packet, then the gates.
 * Pass → commit + lower the one-source budget. Fail → hard reset to the starting commit and log.
 * At most 2 attempts per packet, 30 min per attempt; then the packet is `needs-human`. Never loops.
 *   node scripts/dls/run-packet.mjs docs/ui/packets/<id>.json
 * Packet JSON: { id, title, prompt, allowedPaths: [glob-ish prefixes], components: [dls ids that must pass all checks],
 *                playbookPages: [slugs], playbookMayChange: [slugs], affectedFiles: [paths whose importing routes are re-shot],
 *                coreStates: bool } */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const packetFile = process.argv[2];
if (!packetFile) { console.error('usage: run-packet.mjs <packet.json>'); process.exit(2); }
const P = JSON.parse(fs.readFileSync(packetFile, 'utf8'));
const DIR = 'docs/ui/packets';
const STATUS = path.join(DIR, 'status.json');
const LOG = path.join(DIR, `${P.id}.log`);
const BASE = path.join(process.env.HOME, 'Documents/vsp-ui/dls-baselines');
const MAX_ATTEMPTS = 2;
const AGENT_MINUTES = Number(process.env.AGENT_MINUTES || 30);
fs.mkdirSync(DIR, { recursive: true });
const status = fs.existsSync(STATUS) ? JSON.parse(fs.readFileSync(STATUS, 'utf8')) : {};
const log = (s) => { fs.appendFileSync(LOG, s + '\n'); console.log(s); };
const sh = (cmd, opts = {}) => { const r = spawnSync('/bin/zsh', ['-lc', cmd], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, ...opts }); return { code: r.status ?? (r.signal ? 124 : 1), out: (r.stdout || '') + (r.stderr || '') }; };
const save = (s) => { status[P.id] = { ...(status[P.id] || {}), ...s, title: P.title, at: new Date().toISOString() }; fs.writeFileSync(STATUS, JSON.stringify(status, null, 1) + '\n'); };

if (status[P.id]?.state === 'done') { console.log(`${P.id}: already done`); process.exit(0); }
if ((status[P.id]?.attempts ?? 0) >= MAX_ATTEMPTS) { console.log(`${P.id}: needs-human (attempt limit reached)`); process.exit(0); }
if (sh('git status --porcelain --untracked-files=no -- . ":!docs/ui/packets"').out.trim()) { console.error('working tree has tracked changes; refusing to start'); process.exit(2); }
const start = sh('git rev-parse HEAD').out.trim();
/* Checks that already fail before the packet are not the packet's fault: the status gate only rejects NEW failures. */
const statusBefore = (() => { try { const s = JSON.parse(fs.readFileSync('packages/design-system/generated/component-status.json', 'utf8')); return Object.fromEntries((P.components || []).map((n) => [n, (s[n]?.checks || []).filter((c) => !c.ok).map((c) => c.id)])); } catch { return {}; } })();

function gates() {
  const fails = [];
  const run = (name, cmd, ok) => { const r = sh(cmd); const pass = ok(r); log(`gate ${name}: ${pass ? 'pass' : 'FAIL'}`); if (!pass) fails.push(`${name}\n${r.out.split('\n').slice(-40).join('\n')}`); return r; };
  run('ds', 'npm run tokens:publish >/dev/null && npm run ds:ontology >/dev/null && npm run ds:check', (r) => r.code === 0);
  if (P.components?.length) run('status', `node -e 'const s=require("./packages/design-system/generated/component-status.json");const b=${JSON.stringify(statusBefore)};const bad=${JSON.stringify(P.components)}.filter(n=>!s[n]||s[n].checks.some(c=>!c.ok&&!(b[n]||[]).includes(c.id))).map(n=>n+" "+(s[n]?s[n].pass+"/"+s[n].total+" "+JSON.stringify(s[n].checks.filter(c=>!c.ok).map(c=>[c.id,c.detail])):"missing"));if(bad.length){console.log(bad.join("\\n"));process.exit(1)}'`, (r) => r.code === 0);
  const leftover = (P.mustDelete || []).filter((f) => fs.existsSync(f));
  log(`gate deleted: ${leftover.length ? 'FAIL' : 'pass'}`); if (leftover.length) fails.push(`files the packet must remove still exist:\n${leftover.join('\n')}`);
  const changed = sh(`git diff --name-only ${start} && git ls-files --others --exclude-standard`).out.split('\n').filter(Boolean);
  const outside = changed.filter((f) => !(P.allowedPaths || []).some((a) => f.startsWith(a)) && !/(^|\/)generated\/|^docs\/ui\/|^docs\/dls\/ARCHITECTURE\.md$|^docs\/dls\/handoff-flutter\//.test(f));
  log(`gate paths: ${outside.length ? 'FAIL' : 'pass'}`); if (outside.length) fails.push(`paths outside the packet:\n${outside.join('\n')}`);
  run('tsc', `npx tsc --noEmit -p . 2>&1 | grep -E "error TS" | sed -E 's/(error TS[0-9]+).*/\\1/' | sort > /tmp/tsc-now.txt; sed -E 's/(error TS[0-9]+).*/\\1/' docs/ui/tsc-baseline.txt | sort > /tmp/tsc-base.txt; comm -13 /tmp/tsc-base.txt /tmp/tsc-now.txt`, (r) => !r.out.trim());
  if (P.playbookPages?.length || P.playbookMayChange?.length) {
    const pages = [...new Set([...(P.playbookPages || []), ...(P.playbookMayChange || [])])];
    run('playbook', `sleep 6; ONLY=${pages.join(',')} node scripts/playbook-shots.mjs /tmp/pkt-pb ${BASE}/pb`, (r) => {
      const lines = r.out.split('\n'); if (lines.some((l) => l.startsWith('FAILED'))) return false;
      const ch = lines.filter((l) => /: (\d+ px|size|screenshot failed)/.test(l)).map((l) => l.split(':')[0]);
      return ch.every((s) => (P.playbookMayChange || []).includes(s));
    });
  }
  if (P.affectedFiles?.length && fs.existsSync('/tmp/pkt-before')) run('routes', `AFFECTED=${P.affectedFiles.join(',')} MAXROUTES=20 node scripts/dls/route-shots.mjs /tmp/pkt-after /tmp/pkt-before`, (r) => /IDENTICAL/.test(r.out));
  if (P.coreStates) run('core-states', `node scripts/core-payment-shots.mjs /tmp/pkt-cp ${BASE}/cp`, (r) => /IDENTICAL/.test(r.out));
  return fails;
}

/* Restart the dev server (frees memory), then capture the affected routes BEFORE the change. */
const restartDev = () => { sh('pkill -f "next dev --webpack --port 3366"; sleep 4; curl -s -o /dev/null --retry 40 --retry-delay 3 --retry-connrefused --max-time 300 http://localhost:3366/component-gallery'); };
if (P.affectedFiles?.length) {
  sh('rm -rf /tmp/pkt-before /tmp/pkt-after');
  const before = sh(`AFFECTED=${P.affectedFiles.join(',')} MAXROUTES=20 node scripts/dls/route-shots.mjs /tmp/pkt-before`);
  log(`before: ${before.out.split('\n').filter((l) => /^routes |FAILED/.test(l)).join(' | ')}`);
}
const attempt = (status[P.id]?.attempts ?? 0) + 1;
save({ state: 'running', attempts: attempt });
log(`\n=== ${P.id} attempt ${attempt}/${MAX_ATTEMPTS} · ${new Date().toISOString()} · start ${start}`);
const previous = attempt > 1 && fs.existsSync(LOG) ? fs.readFileSync(LOG, 'utf8').split('=== ').slice(-2, -1)[0] ?? '' : '';
const prompt = `${P.prompt}\n\nRules: read AGENTS.md and docs/dls/ARCHITECTURE.md first. Touch only: ${(P.allowedPaths || []).join(', ')}. Do not commit, do not push, do not edit gate scripts or baselines. When the work is done, stop; the gates are run by the caller.${previous ? `\n\nThe previous attempt failed these gates (fix exactly this, nothing else):\n${previous.slice(-6000)}` : ''}`;
const t0 = Date.now();
fs.writeFileSync('/tmp/pkt-prompt.txt', prompt);
const agent = sh(`codex exec -s danger-full-access -C ${JSON.stringify(process.cwd())} - < /tmp/pkt-prompt.txt > /tmp/pkt-agent.log 2>&1`, { timeout: AGENT_MINUTES * 60 * 1000 });
log(`agent output (tail):\n${fs.existsSync('/tmp/pkt-agent.log') ? fs.readFileSync('/tmp/pkt-agent.log', 'utf8').split('\n').filter((l) => !/^hook/.test(l)).slice(-12).join('\n') : ''}`);
log(`agent exit ${agent.code} after ${Math.round((Date.now() - t0) / 60000)} min${agent.code === 124 ? ' (time limit)' : ''}`);
restartDev();
const fails = gates();
if (!fails.length) {
  sh(`git add -A && git commit -q -m ${JSON.stringify(`DLS packet ${P.id}: ${P.title}\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`)}`);
  sh('node scripts/dls/one-source.mjs --lower');
  sh(`git add docs/ui/one-source-budget.json docs/ui/packets && git commit -q -m "one-source budget after ${P.id}"`);
  save({ state: 'done', minutes: Math.round((Date.now() - t0) / 60000) });
  log(`${P.id}: DONE`);
} else {
  for (const f of fails) log(`--- failed gate ---\n${f}`);
  sh(`git reset -q --hard ${start} && git clean -qfd -- packages apps app registry scripts docs/dls`);
  save({ state: attempt >= MAX_ATTEMPTS ? 'needs-human' : 'failed', lastFail: fails.map((f) => f.split('\n')[0]) });
  log(`${P.id}: reverted (${attempt >= MAX_ATTEMPTS ? 'needs-human' : 'one attempt left'})`);
}
