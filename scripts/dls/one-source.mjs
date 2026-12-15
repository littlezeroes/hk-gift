/* One source per component (PLAN-2DAYS §2.1). Counts, outside packages/design-system/components/{base,composite}:
 *   copies     — files implementing a component whose name equals a DLS component
 *   forwarding — pure re-export files (a second import path to something)
 *   outside    — shared component implementations that do not exist in the DLS
 * Fails when a count is above docs/ui/one-source-budget.json. `--lower` writes the current counts as the new budget
 * (only ever lower). `--list` prints the files. Part of `npm run ds:check`. */
import fs from 'node:fs';
import path from 'node:path';

const DLS = 'packages/design-system/components';
const DIRS = ['apps/core/components/ui', 'apps/vinpay/components/ui', 'apps/vinclub/components/ui', 'apps/vinclub/dls/react', 'packages/design-system/src/react-dom', `${DLS}/ui`, 'registry/blocks'];
const BUDGET = 'docs/ui/one-source-budget.json';
const dlsNames = new Set(['base', 'composite'].flatMap((t) => fs.readdirSync(path.join(DLS, t))));
const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/["']use client["'];?/g, '').trim();
export const isForwarding = (src) => /^(?:export\s+(?:type\s+)?(?:\*|\{[^}]*\})\s+from\s+["'][^"']+["'];?\s*)+$/.test(strip(src));
const files = (d) => {
  const out = [];
  const walk = (p) => { for (const f of fs.readdirSync(p)) { const q = path.join(p, f); if (fs.statSync(q).isDirectory()) { if (!/node_modules|__tests__|assets/.test(f)) walk(q); } else if (/\.tsx$/.test(f) && !/\.(test|stories)\.tsx$/.test(f)) out.push(q); } };
  if (fs.existsSync(d)) walk(d);
  return out;
};
export function measure() {
  const r = { copies: [], forwarding: [], outside: [] };
  for (const d of DIRS) for (const f of files(d)) {
    const src = fs.readFileSync(f, 'utf8');
    const name = path.basename(f, '.tsx');
    if (isForwarding(src)) r.forwarding.push(f);
    else if (dlsNames.has(name)) r.copies.push(f);
    else if (/export\s+(?:default\s+)?(?:function|const|class)\s+[A-Z]/.test(src)) r.outside.push(f);
  }
  return r;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const r = measure();
  const counts = Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v.length]));
  if (process.argv.includes('--list')) for (const [k, v] of Object.entries(r)) console.log(`## ${k} (${v.length})\n${v.join('\n')}`);
  const budget = fs.existsSync(BUDGET) ? JSON.parse(fs.readFileSync(BUDGET, 'utf8')) : null;
  if (process.argv.includes('--lower') || !budget) {
    const next = budget ? Object.fromEntries(Object.keys(counts).map((k) => [k, Math.min(budget[k], counts[k])])) : counts;
    fs.mkdirSync(path.dirname(BUDGET), { recursive: true });
    fs.writeFileSync(BUDGET, JSON.stringify(next, null, 1) + '\n');
    console.log(`one-source: ${JSON.stringify(counts)} · budget ${JSON.stringify(next)}`);
  } else {
    const over = Object.keys(counts).filter((k) => counts[k] > budget[k]);
    console.log(`one-source: ${JSON.stringify(counts)} · budget ${JSON.stringify(budget)}`);
    if (over.length) { console.error(`one-source: over budget in ${over.join(', ')} — a new copy or forwarding file was added; point it at the DLS component instead`); process.exit(1); }
  }
}
