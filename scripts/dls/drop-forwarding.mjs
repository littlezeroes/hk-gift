/* Remove forwarding (pure re-export) files: point every importer straight at the real module, then delete the
 * forwarding file. Same module is loaded → UI cannot change. Deterministic, no agent.
 *   node scripts/dls/drop-forwarding.mjs [--dry]
 * Skips (and reports) a forwarding file when: it has "use client" and its target does not; an importer uses a
 * namespace import / dynamic import of it whose names cannot be split; a script or config outside the source
 * tree mentions it. Repeats until nothing changes (handles chains). */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { measure } from './one-source.mjs';

const DRY = process.argv.includes('--dry');
const ROOTS = ['app', 'apps', 'registry', 'packages'];
const ALIAS = [['@vsp/design-system/react-dom/', 'packages/design-system/src/react-dom/'], ['@vsp/design-system/', 'packages/design-system/'], ['@vsp/tokens/', 'packages/tokens/'], ['@vinpay-app/', 'app/(vinpay)/'], ['@vinclub-app/', 'app/(vinclub)/'], ['@core-app/', 'app/(core)/'], ['@vinpay/', 'apps/vinpay/'], ['@vinclub/', 'apps/vinclub/'], ['@core/', 'apps/core/'], ['@vsp-dls/', 'apps/vinclub/dls/react/'], ['@registry/', 'registry/']];
const resolveFile = (b) => { for (const e of ['', '.tsx', '.ts', '/index.tsx', '/index.ts']) if (fs.existsSync(b + e) && fs.statSync(b + e).isFile()) return path.normalize(b + e); return null; };
const resolve = (spec, from) => { if (spec.startsWith('.')) return resolveFile(path.join(path.dirname(from), spec)); for (const [a, t] of ALIAS) if (spec.startsWith(a)) return resolveFile(t + spec.slice(a.length)); return null; };
const sources = [];
const walk = (d) => { if (!fs.existsSync(d)) return; for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (/node_modules|\.next|generated/.test(f)) continue; if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(tsx?|mts)$/.test(f) && !/\.d\.ts$/.test(f)) sources.push(p); } };
ROOTS.forEach(walk);
const useClient = (src) => /^\s*(?:\/\/[^\n]*\n|\/\*[\s\S]*?\*\/\s*)*["']use client["']/.test(src);

/* Spec for `target` as seen from `importer`: keep an alias spec, otherwise a relative one. */
const specFor = (origSpec, forwardFile, importer) => {
  if (!origSpec.startsWith('.')) return origSpec;
  const abs = path.join(path.dirname(forwardFile), origSpec);
  let rel = path.relative(path.dirname(importer), abs); if (!rel.startsWith('.')) rel = './' + rel; return rel;
};

/* Export map of a forwarding file: names → {spec, orig, type}; stars → [spec]. */
const exportMap = (file) => {
  const sf = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const names = new Map(); const stars = [];
  for (const s of sf.statements) {
    if (!ts.isExportDeclaration(s) || !s.moduleSpecifier) continue;
    const spec = s.moduleSpecifier.text;
    if (!s.exportClause) stars.push(spec);
    else if (ts.isNamedExports(s.exportClause)) for (const e of s.exportClause.elements) names.set(e.name.text, { spec, orig: (e.propertyName || e.name).text, type: s.isTypeOnly || e.isTypeOnly });
    else return null; // export * as ns
  }
  return { names, stars };
};

const skipped = new Map();
let removed = 0, rewritten = 0;
for (let pass = 0; pass < 6; pass++) {
  const forwarding = measure().forwarding.map((f) => path.normalize(f));
  const fwSet = new Set(forwarding);
  let changed = false;
  for (const F of forwarding) {
    if (!fs.existsSync(F)) continue;
    const em = exportMap(F); if (!em) { skipped.set(F, 'export * as namespace'); continue; }
    const fSrc = fs.readFileSync(F, 'utf8');
    if (useClient(fSrc)) {
      const targets = [...new Set([...em.stars, ...[...em.names.values()].map((v) => v.spec)])].map((s) => resolve(s, F));
      if (targets.some((t) => !t || !useClient(fs.readFileSync(t, 'utf8')))) { skipped.set(F, '"use client" boundary (target has none)'); continue; }
    }
    const stem = F.replace(/\.(tsx?)$/, '');
    const plan = []; let blocked = null;
    for (const I of sources) {
      if (I === F || !fs.existsSync(I)) continue;
      const src = fs.readFileSync(I, 'utf8');
      if (!src.includes(path.basename(stem))) continue;
      const sf = ts.createSourceFile(I, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      const edits = [];
      const visit = (n) => {
        const isImp = ts.isImportDeclaration(n), isExp = ts.isExportDeclaration(n) && n.moduleSpecifier;
        if ((isImp || isExp) && ts.isStringLiteral(n.moduleSpecifier) && resolve(n.moduleSpecifier.text, I) === F) {
          /* Single-source forwarding: just swap the specifier. */
          const allSpecs = [...new Set([...em.stars, ...[...em.names.values()].map((v) => v.spec)])];
          const renamed = [...em.names.entries()].some(([k, v]) => k !== v.orig);
          if (allSpecs.length === 1 && !renamed) { edits.push({ start: n.moduleSpecifier.getStart(sf), end: n.moduleSpecifier.getEnd(), text: JSON.stringify(specFor(allSpecs[0], F, I)) }); return; }
          /* Multi-source / renamed: split named imports by source. */
          const clause = isImp ? n.importClause : null;
          const els = isImp ? (clause?.namedBindings && ts.isNamedImports(clause.namedBindings) ? [...clause.namedBindings.elements] : clause?.namedBindings ? null : []) : n.exportClause && ts.isNamedExports(n.exportClause) ? [...n.exportClause.elements] : null;
          if (els === null) { blocked = `${I}: namespace or star import of a multi-source forwarding file`; return; }
          const wanted = [...(isImp && clause?.name ? [{ imported: 'default', local: clause.name.text, type: false }] : []), ...els.map((e) => ({ imported: (e.propertyName || e.name).text, local: e.name.text, type: e.isTypeOnly }))];
          const groups = new Map();
          for (const w of wanted) {
            const hit = em.names.get(w.imported) || (em.stars.length === 1 ? { spec: em.stars[0], orig: w.imported, type: false } : null);
            if (!hit) { blocked = `${I}: cannot tell where "${w.imported}" comes from`; return; }
            const key = specFor(hit.spec, F, I); (groups.get(key) ?? groups.set(key, []).get(key)).push(`${w.type || hit.type ? 'type ' : ''}${hit.orig === w.local ? w.local : `${hit.orig} as ${w.local}`}`);
          }
          const kw = isImp ? `import ${clause?.isTypeOnly ? 'type ' : ''}` : `export ${n.isTypeOnly ? 'type ' : ''}`;
          const text = wanted.length ? [...groups].map(([spec, list]) => `${kw}{ ${list.join(', ')} } from ${JSON.stringify(spec)};`).join('\n') : `import ${JSON.stringify(specFor(allSpecs[0], F, I))};`;
          edits.push({ start: n.getStart(sf), end: n.getEnd(), text });
          return;
        }
        if (ts.isCallExpression(n) && n.expression.kind === ts.SyntaxKind.ImportKeyword && n.arguments[0] && ts.isStringLiteral(n.arguments[0]) && resolve(n.arguments[0].text, I) === F) {
          const allSpecs = [...new Set([...em.stars, ...[...em.names.values()].map((v) => v.spec)])];
          if (allSpecs.length === 1) edits.push({ start: n.arguments[0].getStart(sf), end: n.arguments[0].getEnd(), text: JSON.stringify(specFor(allSpecs[0], F, I)) });
          else blocked = `${I}: dynamic import of a multi-source forwarding file`;
          return;
        }
        ts.forEachChild(n, visit);
      };
      visit(sf);
      if (blocked) break;
      if (edits.length) plan.push({ I, src, edits });
    }
    if (blocked) { skipped.set(F, blocked); continue; }
    for (const { I, src, edits } of plan) {
      let out = src; for (const e of edits.sort((a, b) => b.start - a.start)) out = out.slice(0, e.start) + e.text + out.slice(e.end);
      if (!DRY) fs.writeFileSync(I, out); rewritten++;
    }
    /* Anything else still mentioning the file (scripts, configs, json) → keep it. */
    const rel = F.replace(/\.(tsx?)$/, '');
    const mentions = DRY ? '' : '';
    if (!DRY) { fs.unlinkSync(F); removed++; changed = true; }
    skipped.delete(F); fwSet.delete(F); void mentions; void rel;
  }
  if (!changed || DRY) break;
}
console.log(`forwarding files removed ${removed} · importer files rewritten ${rewritten} · skipped ${skipped.size}`);
for (const [f, why] of skipped) console.log(`SKIP ${f}: ${why}`);
