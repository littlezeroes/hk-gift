/* Token coverage of screen source (app/, apps/, registry/): for spacing, colour, radius and typography,
 * how many authored values are DLS tokens vs literals/legacy. Read-only. Writes docs/ui/token-coverage.json.
 * node scripts/dls/token-coverage.mjs [--top] */
import fs from 'node:fs';
import path from 'node:path';

const ROOTS = ['app', 'apps', 'registry'];
const SKIP = /driver-care|sinhloi|node_modules|\.next|_pre-dls-backup|_sentence-backup|archive|component-gallery|component-standards|spacing-system|component-spacing/;
const walk = (d, o = []) => { if (!fs.existsSync(d)) return o; for (const f of fs.readdirSync(d)) { if (SKIP.test(f)) continue; const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p, o) : /\.(tsx|ts|css)$/.test(f) && o.push(p); } return o; };
export const area = (p) => { const m = p.split(path.sep); if (m[0] !== 'app') return m.slice(0, 2).join('/'); const rest = m.slice(1).filter((x) => !/^\(.*\)$/.test(x)); return 'app/' + (rest[0] ?? ''); };

const SPACING_UTIL = '(?:[mp][xytrblse]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xy])?|scroll-[mp][xytrblse]?)';
/* [family, tokenised?, regex] — counted on raw source text. */
export const RULES = [
  ['spacing', true, /var\(--vp-(?:space|layout)-[a-z0-9-]+/g],
  ['spacing', false, new RegExp(`(?<![\\w-])-?${SPACING_UTIL}-\\[-?[0-9.]+(?:px|rem)\\]`, 'g')],
  ['spacing', false, new RegExp(`(?<![\\w-])-?${SPACING_UTIL}-(?:[0-9]+(?:\\.5)?)(?![\\w.-])`, 'g')],
  ['spacing', false, /(?:padding|margin|gap|row-gap|column-gap)(?:-[a-z]+)?\s*:\s*[^;{}]*?(?<![\w-])[1-9][0-9.]*px/g],
  ['color', true, /var\(--vp-color-[a-z0-9-]+/g],
  ['color', false, /var\(--vp-palette-[a-z0-9-]+/g],
  ['color', false, /#[0-9a-fA-F]{3,8}\b(?![\w-])/g],
  ['color', false, /\brgba?\(\s*[0-9]/g],
  ['color', false, /var\(--(?:foreground|background|secondary|brand|border|card|muted|accent|primary|destructive|ring|input|popover|surface|ink|color)(?:-[a-z0-9-]+)?(?=[,)])/g],
  ['radius', true, /var\(--vp-radius-[a-z0-9-]+/g],
  ['radius', false, /(?<![\w-])rounded(?:-[trblse]{1,2})?-\[[0-9.]+px\]/g],
  ['radius', false, /(?<![\w-])rounded(?:-[trblse]{1,2})?-(?:[0-9]+|sm|md|lg|xl|2xl|3xl)(?![\w-])/g],
  ['radius', false, /var\(--radius-[a-z0-9-]+/g],
  ['radius', false, /border-radius\s*:\s*[^;{}]*?(?<![\w-])[1-9][0-9.]*px/g],
  ['typography', true, /var\(--vp-type-[a-z0-9-]+/g],
  ['typography', false, /(?<![\w-])(?:text|leading|tracking)-\[-?[0-9.]+(?:px|em|rem)\]/g],
  ['typography', false, /(?<![\w-])typo-[a-z0-9-]+/g],
  ['typography', false, /(?<![\w-])text-(?:xs|sm|base|lg|xl|[2-9]xl)(?![\w-])/g],
  ['typography', false, /(?<![\w-])font-(?:thin|light|normal|medium|semibold|bold|extrabold)(?![\w-])/g],
  ['typography', false, /font-size\s*:\s*[0-9.]+px/g],
];
const FAMILIES = ['spacing', 'color', 'radius', 'typography'];
const zero = () => Object.fromEntries(FAMILIES.map((f) => [f, [0, 0]]));
export function scan() {
  const files = {}; const areas = {}; const total = zero();
  for (const root of ROOTS) for (const f of walk(root)) {
    const src = fs.readFileSync(f, 'utf8'); const c = zero();
    for (const [fam, ok, re] of RULES) c[fam][ok ? 0 : 1] += (src.match(re) ?? []).length;
    files[f] = c; const a = (areas[area(f)] ??= { files: 0, ...zero() }); a.files++;
    for (const fam of FAMILIES) for (const i of [0, 1]) { a[fam][i] += c[fam][i]; total[fam][i] += c[fam][i]; }
  }
  return { files, areas, total };
}
const pct = ([ok, bad]) => (ok + bad ? Math.round((ok / (ok + bad)) * 1000) / 10 : 100);
if (import.meta.url === `file://${process.argv[1]}`) {
  const r = scan();
  fs.mkdirSync('docs/ui', { recursive: true });
  fs.writeFileSync('docs/ui/token-coverage.json', JSON.stringify({ total: r.total, areas: r.areas }, null, 1) + '\n');
  console.log('TOTAL ' + FAMILIES.map((f) => `${f} ${pct(r.total[f])}% (còn ${r.total[f][1]})`).join(' · '));
  const rows = Object.entries(r.areas).map(([k, a]) => [k, a.files, ...FAMILIES.map((f) => `${pct(a[f])}%/${a[f][1]}`), FAMILIES.reduce((n, f) => n + a[f][1], 0)]).sort((x, y) => y[6] - x[6]);
  console.log('khu | file | spacing | color | radius | typography  (% token / số còn lại)');
  for (const row of rows.slice(0, process.argv.includes('--top') ? 14 : 60)) console.log(row.slice(0, 6).join(' | '));
}
