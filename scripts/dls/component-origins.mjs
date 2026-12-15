/* Which component sources do the screens actually import, and is each source up to the DLS standard?
 * Read-only. Screens = app/ (minus driver-care, sinhloi, DS check pages). Writes docs/ui/component-origins.json.
 *   node scripts/dls/component-origins.mjs */
import fs from 'node:fs';
import path from 'node:path';

const SKIP = /driver-care|sinhloi|node_modules|\.next|_pre-dls-backup|_sentence-backup|archive|component-gallery|component-standards|spacing-system|component-spacing/;
const walk = (d, o = []) => { if (!fs.existsSync(d)) return o; for (const f of fs.readdirSync(d)) { if (SKIP.test(f)) continue; const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p, o) : /\.(tsx|ts)$/.test(f) && o.push(p); } return o; };
const ALIAS = [['@vsp/design-system/react-dom/', 'packages/design-system/src/react-dom/'], ['@vsp/design-system/', 'packages/design-system/'], ['@vinpay-app/', 'app/(vinpay)/'], ['@vinclub-app/', 'app/(vinclub)/'], ['@core-app/', 'app/(core)/'], ['@vinpay/', 'apps/vinpay/'], ['@vinclub/', 'apps/vinclub/'], ['@core/', 'apps/core/'], ['@vsp-dls/', 'apps/vinclub/dls/react/'], ['@registry/', 'registry/']];
const resolveFile = (base) => { for (const e of ['', '.tsx', '.ts', '/index.tsx', '/index.ts']) if (fs.existsSync(base + e) && fs.statSync(base + e).isFile()) return base + e; return null; };
const resolve = (spec, from) => {
  if (spec.startsWith('.')) return resolveFile(path.normalize(path.join(path.dirname(from), spec)));
  for (const [a, t] of ALIAS) if (spec.startsWith(a)) return resolveFile(t + spec.slice(a.length));
  return null;
};
const status = JSON.parse(fs.readFileSync('packages/design-system/generated/component-status.json', 'utf8'));
const LITERAL = [/\[-?[0-9.]+px\]/g, /#[0-9a-fA-F]{6}\b/g, /\brgba?\(\s*[0-9]/g, /var\(--(?!vp-)[a-zA-Z]/g, /(?<![\w-])typo-[a-z0-9-]+/g, /(?<![\w-])rounded(?:-[trbl]{1,2})?-(?:[0-9]+|\[[^\]]+\]|sm|md|lg|xl|2xl|3xl)/g, /(?<![\w-])(?:text|leading|tracking)-\[/g];
const literals = (src) => LITERAL.reduce((n, re) => n + (src.match(re) ?? []).length, 0);

/* Follow re-export chains to the file that really implements the component. */
const implCache = new Map();
function implementation(file, depth = 0) {
  if (implCache.has(file)) return implCache.get(file);
  const src = fs.readFileSync(file, 'utf8');
  const body = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/["']use client["'];?/g, '').trim();
  const pure = /^(?:export\s+(?:\*|\{[^}]*\})\s+from\s+["'][^"']+["'];?\s*)+$/.test(body);
  let out = { file, pure: false };
  if (pure && depth < 6) {
    const targets = [...body.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => resolve(m[1], file)).filter(Boolean);
    if (targets.length === 1) out = { ...implementation(targets[0], depth + 1), via: file };
  }
  implCache.set(file, out); return out;
}
const kindOf = (f) => {
  let m = /^packages\/design-system\/components\/(base|composite)\/([\w-]+)\//.exec(f); if (m) return ['dls', m[2]];
  if (/^packages\/design-system\/components\/ui\//.test(f)) return ['dls-legacy-ui', path.basename(f, path.extname(f))];
  if (/^packages\/design-system\/src\/react-dom\//.test(f)) return ['react-dom', path.basename(f, path.extname(f))];
  m = /^apps\/(core|vinpay|vinclub)\/components\/ui\/([\w-]+)\./.exec(f); if (m) return [`adapter:${m[1]}`, m[2]];
  if (/^apps\/vinclub\/dls\/react\//.test(f)) return ['vinclub-dls', path.basename(f, path.extname(f))];
  if (/^registry\/(blocks|features)\//.test(f)) return ['registry', f.split('/').slice(2, 4).join('/').replace(/\.tsx?$/, '')];
  return null;
};

const origins = new Map();
const screens = walk('app');
let screenFilesWithComponents = 0;
for (const f of screens) {
  const src = fs.readFileSync(f, 'utf8'); const seen = new Set();
  for (const m of src.matchAll(/(?:import|export)\s+(?:type\s+)?[^"';]*?from\s+["']([^"']+)["']/g)) {
    if (/^import\s+type/.test(m[0])) continue;
    const target = resolve(m[1], f); if (!target || !/\.tsx$/.test(target)) continue;
    const impl = implementation(target); const k = kindOf(impl.file); if (!k) continue;
    const key = impl.file; if (seen.has(key)) continue; seen.add(key);
    const o = origins.get(key) ?? origins.set(key, { file: key, kind: k[0], name: k[1], usedBy: 0, areas: new Set(), via: new Set() }).get(key);
    o.usedBy++; o.areas.add(f.split('/').filter((x) => !/^\(.*\)$/.test(x))[1]); if (impl.via) o.via.add(impl.via);
  }
  if (seen.size) screenFilesWithComponents++;
}
const rows = [...origins.values()].map((o) => {
  const src = fs.readFileSync(o.file, 'utf8'); const st = o.kind === 'dls' ? status[o.name] : null;
  const dlsTwin = o.kind !== 'dls' && status[o.name] ? `${status[o.name].pass}/${status[o.name].total}` : null;
  const usesDls = /@vsp\/design-system\/components\//.test(src);
  return { file: o.file, kind: o.kind, name: o.name, usedBy: o.usedBy, areas: [...o.areas].sort(), lines: src.split('\n').length, literals: literals(src), standard: st ? st.pass === st.total : false, status: st ? `${st.pass}/${st.total}` : null, dlsTwin, wrapsDls: usesDls };
}).sort((a, b) => b.usedBy - a.usedBy);

const byKind = {};
for (const r of rows) { const k = (byKind[r.kind] ??= { origins: 0, uses: 0, standard: 0, standardUses: 0 }); k.origins++; k.uses += r.usedBy; if (r.standard) { k.standard++; k.standardUses += r.usedBy; } }
fs.mkdirSync('docs/ui', { recursive: true });
fs.writeFileSync('docs/ui/component-origins.json', JSON.stringify({ screenFiles: screens.length, screenFilesWithComponents, byKind, origins: rows }, null, 1) + '\n');
const totalUses = rows.reduce((n, r) => n + r.usedBy, 0);
console.log(`screen files ${screens.length} (with shared components: ${screenFilesWithComponents}) · component sources ${rows.length} · uses ${totalUses}`);
console.log('kind | sources | uses | standard sources | uses of standard');
for (const [k, v] of Object.entries(byKind).sort((a, b) => b[1].uses - a[1].uses)) console.log(`${k} | ${v.origins} | ${v.uses} | ${v.standard} | ${v.standardUses}`);
console.log('\nTOP non-standard sources by use:  uses | kind | name | lines | literals | DLS twin status | wraps DLS | areas');
for (const r of rows.filter((x) => !x.standard).slice(0, 40)) console.log(`${r.usedBy} | ${r.kind} | ${r.name} | ${r.lines} | ${r.literals} | ${r.dlsTwin ?? r.status ?? '—'} | ${r.wrapsDls ? 'yes' : 'no'} | ${r.areas.slice(0, 5).join(',')}`);
