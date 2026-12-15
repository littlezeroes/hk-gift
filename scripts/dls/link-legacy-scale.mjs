/* Legacy scale var(--color-<hue>-<n>) → semantic foreground/background token of the same light value (user 26/11:
 * "script loại 1 … foreground và background"). Only when the declaration role is clear (CSS property or inline
 * style key / variable name) and exactly ONE token of that family has the value. Others untouched, counted.
 *   node scripts/dls/link-legacy-scale.mjs [--dry] */
import fs from 'node:fs';
const DRY = process.argv.includes('--dry');
const css = fs.readFileSync('packages/tokens/generated/color.css', 'utf8');
const light = css.slice(0, css.indexOf('.dark, [data-theme="dark"]'));
const norm = (v) => { v = v.trim().toLowerCase(); let m = v.match(/^#([0-9a-f]{3,8})$/); if (m) { let h = m[1]; if (h.length < 5) h = [...h].map((c) => c + c).join(''); if (h.length === 8 && h.endsWith('ff')) h = h.slice(0, 6); return '#' + h; }
  m = v.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)(?:[\s,/]+([\d.]+%?))?\s*\)$/); if (m) { const hex = '#' + [m[1], m[2], m[3]].map((x) => (+x).toString(16).padStart(2, '0')).join(''); const a = m[4] === undefined ? 1 : m[4].endsWith('%') ? m[4].slice(0, -1) / 100 : +m[4]; return a >= 1 ? hex : hex + Math.round(a * 255).toString(16).padStart(2, '0'); } return null; };
const pal = {}; for (const [, n, v] of light.matchAll(/--(vp-palette-[a-z0-9-]+):\s*([^;]+);/g)) pal[n] = norm(v);
const sem = new Map(); for (const [, n, v] of light.matchAll(/--(vp-color-[a-z0-9-]+):\s*([^;]+);/g)) { const r = v.match(/var\(--(vp-palette-[a-z0-9-]+)\)/); const x = r ? pal[r[1]] : norm(v); if (x) (sem.get(x) ?? sem.set(x, []).get(x)).push(n); }
/* Legacy values: every light definition must agree, else the name is skipped. */
const DEF = ['app/(vinpay)/globals.css', 'app/(vinpay)/ui-templates/_dls/vsp-tokens.css', 'app/(vinclub)/globals.css', 'app/(core)/globals.css', 'apps/vinclub/dls/react/tokens.css', 'packages/design-system/src/react-dom/tokens.css', 'packages/tokens/src/legacy.generated.css'];
const legacy = {}, bad = new Set();
for (const f of DEF) { if (!fs.existsSync(f)) continue; let s = fs.readFileSync(f, 'utf8'); s = s.replace(/(\.dark|\[data-theme="?dark"?\]|prefers-color-scheme:\s*dark)[^{]*\{[^}]*\}/g, '');
  for (const [, n, v] of s.matchAll(/--(color-[a-z]+-a?\d+)\s*:\s*([^;]+);/g)) { let x = norm(v); const r = v.match(/^\s*var\(--(vp-palette-[a-z0-9-]+)\)/); if (r) x = pal[r[1]]; if (!x) continue; if (legacy[n] && legacy[n] !== x) bad.add(n); legacy[n] ??= x; } }
const FAM = { foreground: /^vp-color-(foreground|decor-foreground)-/, background: /^vp-color-(background|decor-background)-/ };
const roleProp = (p) => /^(color|caret-color|fill|stroke|-webkit-text-fill-color)$/i.test(p) ? 'foreground' : /^(background|background-?color|backgroundColor)$/i.test(p) ? 'background' : null;
const roleVar = (v) => /(^|-)(bg|background|surface|card|canvas|sheet|panel|fill)(-|$)/.test(v) && !/foreground|fg|text/.test(v) ? 'background' : /(^|-)(fg|foreground|text|ink|label|icon|title|body|caption)(-|$)/.test(v) ? 'foreground' : null;
const files = JSON.parse(fs.readFileSync('docs/ui/scope-tokens.json', 'utf8')).perFile.map((x) => x.file).filter((f) => fs.existsSync(f) && !/shader|siri|overlays\/|visuals\.css|glass/.test(f) && !DEF.includes(f));
let linked = 0, left = 0; const why = {}; const nf = {};
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8'); const isCss = f.endsWith('.css');
  const out = src.split('\n').map((line) => line.replace(/var\(--(color-[a-z]+-a?\d+)\)/g, (lit, name) => {
    let role = null;
    const d = isCss ? line.match(/^\s*(--)?([a-zA-Z0-9-]+)\s*:/) : line.match(/(?:^|[{,\s])['"]?(--[a-z0-9-]+|[a-zA-Z]+)['"]?\s*:\s*['"`]/);
    if (d) { const p = isCss ? (d[1] ? '--' : '') + d[2] : d[1]; role = p.startsWith('--') ? roleVar(p.slice(2)) : roleProp(p); }
    if (/gradient|shadow/.test(line)) role = null;
    const k = !role ? 'không rõ vai trò (border/gradient/shadow/khác)' : bad.has(name) ? 'giá trị lệch giữa các file' : !legacy[name] ? 'không tìm thấy giá trị' : null;
    if (!k) { const c = (sem.get(legacy[name]) || []).filter((t) => FAM[role].test(t)); if (c.length === 1) { linked++; nf[f] = 1; return `var(--${c[0]})`; } const kk = c.length ? 'nhiều token cùng giá trị' : 'không có token ' + role + ' cùng giá trị'; why[kk] = (why[kk] || 0) + 1; left++; return lit; }
    why[k] = (why[k] || 0) + 1; left++; return lit;
  })).join('\n');
  if (!DRY && out !== src) fs.writeFileSync(f, out);
}
console.log(`${DRY ? '[dry] ' : ''}linked ${linked} in ${Object.keys(nf).length} files · left ${left}`); for (const [k, v] of Object.entries(why).sort((a, b) => b[1] - a[1])) console.log('  ' + v + ' ' + k);
