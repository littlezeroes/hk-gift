/* Hand-built UI inventory (PLAN-2DAYS §2.5). For every screen source file under app/ (minus excluded areas):
 * how many JSX elements are DLS/shared components vs raw HTML, and which raw elements look like a DLS component
 * (button, input, list row, tab, sheet, badge…). Read-only. Writes docs/ui/screen-inventory.json.
 *   node scripts/dls/screen-inventory.mjs */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const SKIP = /driver-care|sinhloi|node_modules|\.next|_pre-dls-backup|_sentence-backup|archive|component-gallery|component-standards|spacing-system|component-spacing|\/api\//;
const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (SKIP.test(p)) continue; if (fs.statSync(p).isDirectory()) walk(p); else if (/\.tsx$/.test(f)) files.push(p); } };
['app','registry','apps'].forEach(walk);

/* Raw element → DLS component it most likely is. */
const LOOKS_LIKE = { button: 'button / icon-button / text-button', input: 'input / text-field', textarea: 'text-area', select: 'dropdown', a: 'text-button (link)', img: 'image-frame / icon', svg: 'icon (Hugeicons)', ul: 'item-list', li: 'item-list row', dialog: 'dialog', header: 'header', nav: 'tab / glass-bar', hr: 'divider', label: 'label / checkbox / radio' };
const SHARED = /^(?:@vsp\/design-system|@core\/components|@vinpay\/components|@vinclub\/components|@vsp-dls|@registry|\.\.?\/.*_components|\.\.?\/.*components)/;

const rows = [];
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  if (!/<[A-Za-z]/.test(src)) { rows.push({ file: f, kind: 'no-jsx' }); continue; }
  const sf = ts.createSourceFile(f, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const imported = new Map();
  sf.statements.forEach((s) => { if (ts.isImportDeclaration(s) && s.importClause) { const from = s.moduleSpecifier.text; const shared = SHARED.test(from) || from.includes('design-system'); const c = s.importClause; if (c.name) imported.set(c.name.text, shared); c.namedBindings?.elements?.forEach((e) => imported.set(e.name.text, shared)); } });
  let raw = 0, shared = 0, local = 0; const lookalikes = {};
  const visit = (n) => {
    if (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) {
      const name = n.tagName.getText(sf);
      if (/^[a-z]/.test(name)) { if (!['div', 'span', 'p', 'section', 'main', 'article', 'aside', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'strong', 'em', 'br', 'b', 'i', 'small', 'path', 'g', 'circle', 'rect', 'defs', 'stop', 'linearGradient', 'radialGradient', 'clipPath', 'mask', 'line', 'polygon', 'ellipse', 'style', 'source', 'video', 'canvas', 'Fragment'].includes(name)) { raw++; const k = LOOKS_LIKE[name]; if (k) lookalikes[k] = (lookalikes[k] || 0) + 1; } }
      else if (name.split('.')[0] in Object.fromEntries(imported) && imported.get(name.split('.')[0])) shared++;
      else local++;
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  const total = raw + shared;
  rows.push({ file: f, kind: shared === 0 && raw === 0 ? 'layout-only' : 'ui', raw, shared, local, dlsShare: total ? Math.round((shared / total) * 100) : 100, lookalikes });
}
const ui = rows.filter((r) => r.kind === 'ui');
const handBuilt = ui.filter((r) => r.raw > 0).sort((a, b) => b.raw - a.raw);
const byArea = {};
for (const r of ui) { const a = r.file.split('/').filter((x) => !/^\(.*\)$/.test(x))[1]; const s = (byArea[a] ??= { files: 0, raw: 0, shared: 0 }); s.files++; s.raw += r.raw; s.shared += r.shared; }
const totals = ui.reduce((s, r) => ({ raw: s.raw + r.raw, shared: s.shared + r.shared }), { raw: 0, shared: 0 });
const look = {}; for (const r of ui) for (const [k, v] of Object.entries(r.lookalikes)) look[k] = (look[k] || 0) + v;
fs.mkdirSync('docs/ui', { recursive: true });
fs.writeFileSync('docs/ui/screen-inventory.json', JSON.stringify({ totals, byArea, lookalikes: look, files: rows }, null, 1) + '\n');
console.log(`screen files ${rows.length}: no JSX ${rows.filter((r) => r.kind === 'no-jsx').length} · layout only ${rows.filter((r) => r.kind === 'layout-only').length} · UI ${ui.length} (with raw interactive/visual elements: ${handBuilt.length})`);
console.log(`elements: shared components ${totals.shared} · raw lookalikes ${totals.raw} → ${Math.round((totals.shared / (totals.shared + totals.raw)) * 100)}% components`);
console.log('raw elements by likely DLS component:', Object.entries(look).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · '));
console.log('area | UI files | shared | raw | % components');
for (const [a, s] of Object.entries(byArea).sort((x, y) => y[1].raw - x[1].raw)) console.log(`${a} | ${s.files} | ${s.shared} | ${s.raw} | ${Math.round((s.shared / Math.max(1, s.shared + s.raw)) * 100)}%`);
