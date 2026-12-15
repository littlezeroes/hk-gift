/* Design audit for CI (user 26/11: "deploy lên nó tự audit design, audit xong tự lên vercel").
 * Ratchet against docs/ui/ci-baseline.json — the build fails when anything gets worse:
 *  - literal (non-token) colour / spacing / radius / typography uses on in-scope screens (docs/ui/scope-routes.txt)
 *  - TypeScript errors
 * `node scripts/dls/ci-audit.mjs --update` writes the current numbers as the new baseline (only lower is accepted). */
import fs from 'node:fs';
import { execSync } from 'node:child_process';
const BASE = 'docs/ui/ci-baseline.json';
const UPDATE = process.argv.includes('--update');
execSync('node scripts/dls/scope-tokens.mjs', { stdio: 'ignore', env: { ...process.env, GRAPH: 'docs/ui/scope-routes-graph.json' } });
const fam = JSON.parse(fs.readFileSync('docs/ui/scope-tokens.json', 'utf8')).families;
let tsc = 0; try { execSync('npx tsc --noEmit -p .', { stdio: 'pipe' }); } catch (e) { tsc = (String(e.stdout).match(/error TS/g) || []).length; if (!tsc) { console.log('FAIL tsc did not run:\n' + String(e.stdout) + String(e.stderr)); process.exit(1); } }
const now = { tsc, ...Object.fromEntries(Object.entries(fam).map(([k, v]) => [k, v.literal])) };
const base = fs.existsSync(BASE) ? JSON.parse(fs.readFileSync(BASE, 'utf8')) : now;
let fail = 0;
for (const [k, v] of Object.entries(now)) {
  const b = base[k] ?? v; const pct = fam[k] ? ` (${Math.round((fam[k].token / (fam[k].token + fam[k].literal)) * 100)}% token)` : '';
  const ok = v <= b; if (!ok) fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${k}: ${v} literal/errors, baseline ${b}${pct}`);
}

/* Undefined token refs (26/11: 530 var(--vp-*) pointed at tokens that were never published → colours silently fell back,
 * dark text on the black home header). Every var(--vp-colour/space/radius/…) used in CSS must exist in packages/tokens/generated. */
{
  const gen = fs.readdirSync('packages/tokens/generated').filter((f) => f.endsWith('.css')).map((f) => fs.readFileSync('packages/tokens/generated/' + f, 'utf8')).join('\n') + (fs.existsSync('app/dls-bridge.css') ? fs.readFileSync('app/dls-bridge.css', 'utf8') : '');
  const defined = new Set([...gen.matchAll(/--(vp-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
  const files = []; const walk = (d) => { if (!fs.existsSync(d)) return; for (const f of fs.readdirSync(d)) { if (/^(node_modules|\.next|generated)$/.test(f)) continue; const p = d + '/' + f; if (fs.statSync(p).isDirectory()) walk(p); else if (p.endsWith('.css')) files.push(p); } };
  ['app', 'apps', 'packages/design-system', 'registry'].forEach(walk);
  const bad = [];
  for (const f of files) { const src = fs.readFileSync(f, 'utf8'); const local = new Set([...src.matchAll(/--(vp-[a-z0-9-]+)\s*:/g)].map((m) => m[1])); for (const m of src.matchAll(/var\(--(vp-(?:color|palette|space|radius|type|size|shadow|layout)-[a-z0-9-]+)/g)) if (!defined.has(m[1]) && !local.has(m[1])) bad.push(`${f}: --${m[1]}`); }
  if (bad.length) { console.log(`FAIL undefined tokens: ${bad.length}\n  ` + [...new Set(bad)].slice(0, 20).join('\n  ')); fail++; } else console.log('PASS undefined tokens: 0');
}
if (UPDATE) { const next = Object.fromEntries(Object.entries(now).map(([k, v]) => [k, Math.min(v, base[k] ?? v)])); fs.writeFileSync(BASE, JSON.stringify(next, null, 1) + '\n'); console.log('baseline updated'); }
if (fail) { console.log(`\n${fail} check(s) got worse than the baseline. Use DLS tokens/components instead of raw values.`); process.exit(1); }
