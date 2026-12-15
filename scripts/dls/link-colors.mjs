/* Link colour literals to DLS tokens when the value is EXACTLY the same (user 25/11: "trùng màu thì link, không thì
 * note lại vào report"). Scope: files the in-scope screens import (docs/ui/scope-tokens.json), minus effects.
 *  - Legacy token files (globals/tokens/bridge/brand-themes…, primitive layer): literal → var(--vp-palette-*) of the same value.
 *  - Screen/component CSS: literal → var(--vp-color-*) only when exactly ONE semantic token has that value
 *    (ARCHITECTURE: no palette in screens); otherwise reported with the candidates.
 *  - .ts/.tsx literals are reported only (canvas/inline data may not accept CSS variables).
 * Values compared in the default (light) brand. Writes docs/ui/color-link-report.md.
 *   node scripts/dls/link-colors.mjs [--dry] */
import fs from 'node:fs';
const DRY = process.argv.includes('--dry');
const css = fs.readFileSync('packages/tokens/generated/color.css', 'utf8');
const light = css.slice(0, css.indexOf('.dark, [data-theme="dark"]'));
const norm = (v) => {
  v = v.trim().toLowerCase();
  let m = v.match(/^#([0-9a-f]{3,8})$/);
  if (m) { let h = m[1]; if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join(''); if (h.length === 8 && h.endsWith('ff')) h = h.slice(0, 6); return '#' + h; }
  m = v.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)(?:[\s,/]+([\d.]+%?))?\s*\)$/);
  if (m) { const hex = '#' + [m[1], m[2], m[3]].map((x) => Number(x).toString(16).padStart(2, '0')).join(''); let a = m[4] === undefined ? 1 : m[4].endsWith('%') ? Number(m[4].slice(0, -1)) / 100 : Number(m[4]); if (a >= 1) return hex; return hex + Math.round(a * 255).toString(16).padStart(2, '0'); }
  return null;
};
const palette = new Map(); const paletteVal = {};
for (const [, name, val] of light.matchAll(/--(vp-palette-[a-z0-9-]+):\s*([^;]+);/g)) { const n = norm(val); paletteVal[name] = n; if (n && !palette.has(n)) palette.set(n, name); }
/* Role families (user 25/11: "phải link đúng vai trò"). Component-scoped tokens are never candidates for screens. */
const FAMILY = { background: /^vp-color-(background|decor-background)-/, foreground: /^vp-color-(foreground|decor-foreground)-/, border: /^vp-color-border-/ };
const roleOfProp = (prop) => /^(color|caret-color|-webkit-text-fill-color|fill|stroke|text-decoration-color)$/.test(prop) ? 'foreground' : /^background(-color)?$/.test(prop) ? 'background' : /^(border|outline)(-[a-z]+)*(-color)?$/.test(prop) ? 'border' : null;
const roleOfVar = (v) => /(^|-)(bg|background|surface|card|popover|fill|canvas|sheet|panel|overlay)(-|$)/.test(v) && !/foreground|-fg|text/.test(v) ? 'background' : /(^|-)(fg|foreground|text|ink|label|icon|title|body|caption)(-|$)/.test(v) ? 'foreground' : /(^|-)(border|stroke|divider|outline|ring|separator|line)(-|$)/.test(v) ? 'border' : null;
const isPlainScale = (v) => /^(color-)?[a-z]+-(\d{2,4}|a\d+)$/.test(v);
const semantic = new Map();
for (const [, name, val] of light.matchAll(/--(vp-color-[a-z0-9-]+):\s*([^;]+);/g)) {
  const ref = val.match(/var\(--(vp-palette-[a-z0-9-]+)\)/); const n = ref ? paletteVal[ref[1]] : norm(val);
  if (n) (semantic.get(n) ?? semantic.set(n, []).get(n)).push(name);
}
const d = JSON.parse(fs.readFileSync('docs/ui/scope-tokens.json', 'utf8'));
const THEME = /globals\.css|tokens\.css|vsp-tokens|dls-bridge|brand-themes|native-surface-theme|cta-material\.css/;
const EFFECT = /shader|siri|overlays\/|visuals\.css|glass/;
const LIT = /var\(--vp-palette-[a-z0-9-]+\)|#[0-9a-fA-F]{3,8}\b(?![\w-])|\brgba?\(\s*\d+[\s,]+\d+[\s,]+\d+(?:[\s,/]+[\d.]+%?)?\s*\)/g;
const report = []; let linked = 0, left = 0;
for (const { file } of d.perFile) {
  if (EFFECT.test(file) || !fs.existsSync(file)) continue;
  const src = fs.readFileSync(file, 'utf8'); const isCss = /\.css$/.test(file); const theme = THEME.test(file);
  let out = '';
  const lines = src.split('\n');
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if (/^\s*--vp-(palette|color)-/.test(line)) { out += line + (i < lines.length - 1 ? '\n' : ''); continue; }
    line = line.replace(LIT, (lit) => {
      const pal = lit.match(/^var\(--(vp-palette-[a-z0-9-]+)\)$/);
      const n = pal ? paletteVal[pal[1]] : norm(lit);
      let role = null, plain = false;
      if (isCss && n) {
        const decl = line.match(/^\s*(--)?([a-z0-9-]+)\s*:/);
        if (decl && decl[1]) { role = roleOfVar(decl[2]); plain = !role && isPlainScale(decl[2]); } else if (decl) role = roleOfProp(decl[2]);
        /* Gradients/shadows have no single role; a qualifier in the variable name (brand, success…) must appear in the token. */
        if (/gradient|shadow|drop-shadow/.test(line) || (line.match(/;/g) || []).length > 1) role = null;
        if (decl && decl[1] && /(^|-)(dark|light|night|day)(-|$)/.test(decl[2])) role = null; /* mode-specific variable: compared in light mode only → report */
        const QUAL = ['brand', 'accent', 'success', 'error', 'danger', 'warning', 'info', 'positive', 'negative', 'disabled', 'inverse', 'muted', 'subtle', 'strong', 'hover', 'pressed', 'focus'];
        const quals = decl && decl[1] ? QUAL.filter((q) => decl[2].split('-').includes(q)) : [];
        if (role) { const c = (semantic.get(n) || []).filter((t) => FAMILY[role].test(t) && quals.every((q) => t.split('-').includes(q === 'danger' || q === 'negative' ? 'error' : q === 'positive' ? 'success' : q))); if (c.length === 1) { linked++; return `var(--${c[0]})`; } }
        else if (plain && !pal) { const want = 'vp-palette-' + decl[2].replace(/^color-/, '').replace(/-00$/, '-0'); if (paletteVal[want] === n) { linked++; return `var(--${want})`; } }
        if (pal && (plain || !role)) return lit; /* primitive kept where no role applies (scale variables, gradients) — not a literal */
      }
      if (pal && theme && !role) return lit;
      left++;
      const sem = n ? semantic.get(n) : null;
      const cand = role ? (sem || []).filter((t) => FAMILY[role].test(t)) : [];
      report.push({ file, line: i + 1, value: lit, why: !isCss ? 'TS/TSX (dữ liệu/canvas) — không tự nối' : !n ? 'không phải màu đơn' : !role && !plain ? 'không rõ vai trò (gradient, shadow, biến không tên vai trò…)' : plain ? 'biến thang màu nhưng không có palette cùng giá trị' : cand.length > 1 ? `nhiều token cùng vai trò ${role} cùng giá trị: ${cand.slice(0, 4).join(', ')}` : (sem && sem.length) ? `có token cùng giá trị nhưng khác vai trò (${role}): ${sem.slice(0, 3).join(', ')}` : `không có token ${role} nào cùng giá trị` });
      return lit;
    });
    out += line + (i < lines.length - 1 ? '\n' : '');
  }
  if (!DRY && out !== src) fs.writeFileSync(file, out);
}
const byWhy = {}; for (const r of report) byWhy[r.why.replace(/: .*/, '')] = (byWhy[r.why.replace(/: .*/, '')] || 0) + 1;
const byFile = {}; for (const r of report) (byFile[r.file] ??= []).push(r);
let md = `# Màu chưa nối được token (${new Date().toISOString().slice(0, 10)})\n\nLuật (user 25/11): màu trùng đúng giá trị VÀ đúng vai trò (chữ / nền / viền, theo thuộc tính CSS hoặc tên biến) với đúng một token DLS thì nối; biến thang màu thuần (\`--color-blue-100\`) nối vào palette cùng giá trị; còn lại ghi vào đây.\nĐã nối: **${linked}** · Còn lại: **${left}**.\n\n## Theo lý do\n${Object.entries(byWhy).sort((a, b) => b[1] - a[1]).map(([k, v]) => `- ${v} — ${k}`).join('\n')}\n\n## Theo file\n`;
for (const [f, rs] of Object.entries(byFile).sort((a, b) => b[1].length - a[1].length)) {
  md += `\n### ${f} (${rs.length})\n| dòng | giá trị | lý do |\n|---|---|---|\n` + rs.map((r) => `| ${r.line} | \`${r.value}\` | ${r.why} |`).join('\n') + '\n';
}
if (!DRY) fs.writeFileSync('docs/ui/color-link-report.md', md);
console.log(`${DRY ? '[dry] ' : ''}linked ${linked} · left ${left}`); console.log(Object.entries(byWhy).map(([k, v]) => `  ${v} ${k}`).join('\n'));
