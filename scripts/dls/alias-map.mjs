/* Point every intermediate CSS variable (--foreground, --radius-14, …) at the one Semantic DLS token that has
 * the same value in every theme. Values never change: a variable is rewritten only when its resolved value equals
 * the token's in light, dark and GSM. Single pass, no guessing: anything ambiguous is listed, not changed.
 *   node scripts/dls/alias-map.mjs           dry run (report only)
 *   node scripts/dls/alias-map.mjs --write   rewrite the definition files + docs/ui/alias-map.json */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const postcss = require('postcss');

const WRITE = process.argv.includes('--write');
const MODES = ['light', 'dark', 'gsm'];
const modeOf = (selector) => {
  const s = selector.replace(/\s+/g, ' ');
  if (/[>+~]| \S/.test(s.replace(/, /g, ',')) && !/^(:root|html|\.dark|\[data-)/.test(s)) return null;
  const parts = s.split(',').map((x) => x.trim());
  const kinds = new Set(parts.map((x) => (/gsm/i.test(x) ? 'gsm' : /dark/i.test(x) ? 'dark' : /^(:root|html|body|\[data-theme=["']?light["']?\]|:host)$/.test(x) ? 'light' : 'other')));
  return kinds.size === 1 && !kinds.has('other') ? [...kinds][0] : null;
};
const norm = (v) => String(v).trim().toLowerCase().replace(/\s+/g, ' ').replace(/ !important$/, '').replace(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/, '#$1$1$2$2$3$3');

/* ---- 1. token values per mode ---- */
const tokenDefs = { light: new Map(), dark: new Map(), gsm: new Map() };
const genDir = 'packages/tokens/generated';
for (const f of fs.readdirSync(genDir).filter((x) => x.endsWith('.css') && !x.startsWith('legacy') && x !== 'tokens.css')) {
  postcss.parse(fs.readFileSync(path.join(genDir, f), 'utf8')).walkRules((rule) => {
    const m = modeOf(rule.selector); if (!m) return;
    rule.walkDecls(/^--vp-/, (d) => tokenDefs[m].set(d.prop, d.value));
  });
}
const lookupToken = (name, mode) => tokenDefs[mode].get(name) ?? tokenDefs.light.get(name);
const resolveWith = (value, mode, local, depth = 0) => {
  if (depth > 12) return null;
  let failed = false;
  const out = String(value).replace(/var\(\s*(--[\w-]+)\s*(?:,[^()]*(?:\([^()]*\))?[^()]*)?\)/g, (_, name) => {
    const v = name.startsWith('--vp-') ? lookupToken(name, mode) : (local?.[mode]?.get(name) ?? local?.light?.get(name));
    if (v == null) { failed = true; return _; }
    const r = resolveWith(v, mode, local, depth + 1);
    if (r == null) { failed = true; return _; }
    return r;
  });
  return failed || /var\(/.test(out) ? null : norm(out);
};

/* ---- 2. semantic tokens and their resolved values ---- */
const pb = JSON.parse(fs.readFileSync('packages/design-system/generated/playbook-tokens.json', 'utf8'));
const BATCH = /-(inputs|inputnative|surface|product|rest)-/;
const semantic = pb.flatMap((c) => c.groups.flatMap((g) => g.rows.map((r) => r.var))).filter((v) => !BATCH.test(v) && !/^--vp-(type|motion|shadow|elevation|duration|easing)/.test(v));
const byAll = new Map(); const byShipped = new Map(); // value key → [token]; shipped = light + GSM (the two shipped brands)
for (const t of semantic) {
  const vals = MODES.map((m) => resolveWith(`var(${t})`, m));
  if (vals.some((v) => v == null)) continue;
  const push = (map, k) => (map.get(k) ?? map.set(k, []).get(k)).push(t);
  push(byAll, vals.join('|')); push(byShipped, `${vals[0]}|${vals[2]}`);
}
const isColor = (v) => /^(#|rgb|hsl|oklch|color\(|transparent)/.test(v);
/* Family of a variable: colours by value; lengths by what the name says. */
const familyOf = (name, value) => isColor(value) ? 'color' : /radius|rounded/.test(name) ? 'radius' : /space|spacing|gap|pad|inset|margin|grid/.test(name) ? 'space' : 'size';
const tokenFamily = (t) => { const f = t.split('-')[3]; return f === 'layout' ? 'space' : f; };
/* Deterministic choice among equal-valued tokens: the role the name asks for, then the most general role group. */
const GROUP_ORDER = ['color-foreground', 'color-background-surface', 'color-background-contextual', 'color-border', 'color-disabled', 'color-decor', 'color-component', 'color-button', 'radius', 'space', 'size'];
const hint = (name) => /foreground|text|ink|(^|-)fg(-|$)|label|title|icon/.test(name) ? 'color-foreground' : /border|ring|divider|stroke|outline|separator|input$/.test(name) ? 'color-border' : /background|(^|-)bg(-|$)|surface|card|popover|muted|secondary|accent|overlay|fill/.test(name) ? 'color-background' : null;
const rank = (t) => { const i = GROUP_ORDER.findIndex((g) => t.slice(5).startsWith(g)); return i < 0 ? 99 : i; };
const words = (x) => x.replace(/^--(vp-|vsp-)?/, '').toLowerCase().split(/[-_]/).filter(Boolean);
const pick = (name, value, candidates) => {
  const fam = familyOf(name, value);
  const pool = candidates.filter((t) => tokenFamily(t) === fam);
  if (!pool.length) return null;
  const h = hint(name); const w = words(name);
  const score = (t) => (h && t.slice(5).startsWith(h) ? 0 : 1) * 1000 + rank(t) * 10 - words(t).filter((x) => w.includes(x)).length;
  return [...pool].sort((x, y) => score(x) - score(y) || x.localeCompare(y))[0];
};

/* ---- 3. definition files ---- */
const FILES = ['app/(core)/globals.css', 'app/(vinpay)/globals.css', 'app/(vinclub)/globals.css', 'app/dls-bridge.css', 'app/(vinpay)/ui-templates/_dls/vsp-tokens.css'].filter((f) => fs.existsSync(f));
const report = { mapped: {}, darkDiffers: {}, noToken: {}, unresolved: {} };
let rewritten = 0;
for (const file of FILES) {
  const rootNode = postcss.parse(fs.readFileSync(file, 'utf8'));
  const local = { light: new Map(), dark: new Map(), gsm: new Map() };
  const decls = [];
  rootNode.walkRules((rule) => {
    const m = modeOf(rule.selector); if (!m) return;
    rule.each((d) => { if (d.type === 'decl' && d.prop.startsWith('--') && !d.prop.startsWith('--vp-')) { local[m].set(d.prop, d.value); decls.push([d, m]); } });
  });
  const names = new Set(decls.map(([d]) => d.prop));
  const map = {};
  for (const name of names) {
    const vals = MODES.map((m) => resolveWith(`var(${name})`, m, local));
    if (vals[0] == null || vals[2] == null) { report.unresolved[`${file} ${name}`] = 1; continue; }
    let t = vals[1] != null ? pick(name, vals[0], byAll.get(vals.join('|')) ?? []) : null;
    if (t) { map[name] = t; continue; }
    /* Same value in the shipped brands but the app's dark value differs from the DLS: mapped for other platforms, definition left as is. */
    t = pick(name, vals[0], byShipped.get(`${vals[0]}|${vals[2]}`) ?? []);
    if (t) { (report.darkDiffers[file] ??= {})[name] = t; continue; }
    (report.noToken[file] ??= []).push(`${name}=${vals[0]}`);
  }
  report.mapped[file] = map;
  for (const [d] of decls) {
    const t = map[d.prop]; if (!t) continue;
    const imp = / !important$/.test(d.value) || d.important;
    const next = `var(${t})`;
    if (norm(d.value) !== next) { d.value = next; rewritten++; }
    if (imp) d.important = true;
  }
  if (WRITE) fs.writeFileSync(file, rootNode.toString());
}
const count = (o) => Object.values(o).reduce((n, v) => n + (Array.isArray(v) ? v.length : typeof v === 'object' ? Object.keys(v).length : 1), 0);
console.log(`alias-map: mapped (rewritten) ${count(report.mapped)} · mapped, dark differs (not rewritten) ${count(report.darkDiffers)} · no token with that value ${count(report.noToken)} · unresolved ${count(report.unresolved)} · declarations ${WRITE ? 'rewritten' : 'to rewrite'} ${rewritten}`);
for (const f of FILES) console.log(` ${f}: mapped ${Object.keys(report.mapped[f]).length}, dark differs ${Object.keys(report.darkDiffers[f] ?? {}).length}, no token ${(report.noToken[f] ?? []).length}`);
if (WRITE) { fs.mkdirSync('docs/ui', { recursive: true }); fs.writeFileSync('docs/ui/alias-map.json', JSON.stringify(report, null, 1) + '\n'); }
else { console.log('sample mapped:', Object.entries(report.mapped[FILES[0]]).slice(0, 12).map(([k, v]) => `${k}→${v.slice(5)}`).join('  ')); console.log('sample dark differs:', Object.entries(report.darkDiffers[FILES[0]] ?? {}).slice(0, 12).map(([k, v]) => `${k}→${v.slice(5)}`).join('  ')); console.log('sample no token:', (report.noToken[FILES[0]] ?? []).slice(0, 10).join('  ')); }
