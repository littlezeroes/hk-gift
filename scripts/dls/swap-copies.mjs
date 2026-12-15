/* Trial: point importers of component copies at the DLS component of the same name (no agent).
 *   node scripts/dls/swap-copies.mjs <copies.txt> [--exclude a,b] > plan.json
 * Rewrites import specifiers in place; prints JSON { copy: [importer files] }. The caller runs tsc + screenshots
 * and excludes copies whose importers break or whose screens change. */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const [list] = process.argv.slice(2);
const ex = new Set((process.argv.includes('--exclude') ? process.argv[process.argv.indexOf('--exclude') + 1] : '').split(',').filter(Boolean));
const copies = fs.readFileSync(list, 'utf8').split('\n').filter(Boolean).filter((c) => !ex.has(c));
const DLS = 'packages/design-system/components';
const ALIAS = [['@vsp/design-system/react-dom/', 'packages/design-system/src/react-dom/'], ['@vsp/design-system/', 'packages/design-system/'], ['@vsp/tokens/', 'packages/tokens/'], ['@vinpay-app/', 'app/(vinpay)/'], ['@vinclub-app/', 'app/(vinclub)/'], ['@core-app/', 'app/(core)/'], ['@vinpay/', 'apps/vinpay/'], ['@vinclub/', 'apps/vinclub/'], ['@core/', 'apps/core/'], ['@vsp-dls/', 'apps/vinclub/dls/react/'], ['@registry/', 'registry/']];
const resolveFile = (b) => { for (const e of ['', '.tsx', '.ts', '/index.tsx', '/index.ts']) if (fs.existsSync(b + e) && fs.statSync(b + e).isFile()) return path.normalize(b + e); return null; };
const resolve = (spec, from) => { if (spec.startsWith('.')) return resolveFile(path.join(path.dirname(from), spec)); for (const [a, t] of ALIAS) if (spec.startsWith(a)) return resolveFile(t + spec.slice(a.length)); return null; };
const sources = [];
const walk = (d) => { if (!fs.existsSync(d)) return; for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (/node_modules|\.next|generated/.test(f)) continue; if (fs.statSync(p).isDirectory()) walk(p); else if (/\.tsx?$/.test(f) && !/\.d\.ts$/.test(f)) sources.push(p); } };
['app', 'apps', 'registry', 'packages'].forEach(walk);
const target = new Map(copies.map((c) => { const n = path.basename(c, '.tsx'); const tier = fs.existsSync(`${DLS}/base/${n}`) ? 'base' : 'composite'; return [path.normalize(c), `@vsp/design-system/components/${tier}/${n}/${n}`]; }));
const plan = {};
for (const I of sources) {
  if (I.startsWith(DLS + '/base/') || I.startsWith(DLS + '/composite/')) continue;
  const src = fs.readFileSync(I, 'utf8');
  const sf = ts.createSourceFile(I, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const edits = [];
  const visit = (n) => {
    const spec = (ts.isImportDeclaration(n) || (ts.isExportDeclaration(n) && n.moduleSpecifier)) ? n.moduleSpecifier
      : ts.isCallExpression(n) && n.expression.kind === ts.SyntaxKind.ImportKeyword ? n.arguments[0] : null;
    if (spec && ts.isStringLiteral(spec)) { const r = resolve(spec.text, I); if (r && target.has(r) && r !== I) { edits.push({ s: spec.getStart(sf), e: spec.getEnd(), t: JSON.stringify(target.get(r)) }); (plan[r] ??= []).push(I); } }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  if (edits.length) { let out = src; for (const x of edits.sort((a, b) => b.s - a.s)) out = out.slice(0, x.s) + x.t + out.slice(x.e); fs.writeFileSync(I, out); }
}
console.log(JSON.stringify(plan, null, 1));
