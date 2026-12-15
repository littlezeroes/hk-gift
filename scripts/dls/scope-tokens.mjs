/* Token coverage on the screens in scope only (docs/dls/SCOPE.md): files the 29 in-scope routes import, outside the
 * DLS package and token sources. Same rules as token-coverage.mjs. Read-only; writes docs/ui/scope-tokens.json.
 *   GRAPH=<routes.json from route-shots> node scripts/dls/scope-tokens.mjs */
import fs from 'node:fs';
import { RULES } from './token-coverage.mjs';
const graph = JSON.parse(fs.readFileSync(process.env.GRAPH || '/tmp/final/routes.json', 'utf8'));
const routes = fs.readFileSync('docs/ui/scope-routes.txt', 'utf8').split('\n').filter(Boolean);
const files = [...new Set(routes.flatMap((r) => graph[r] || []))].filter((f) => /\.(tsx?|css)$/.test(f) && !/^packages\/(design-system\/components\/(base|composite)|tokens)\//.test(f) && !/driver-care|sinhloi|cash-loan/.test(f) && fs.existsSync(f));
/* Colour split (user 26/11): effects (shader/glass/gradient overlays) are a documented exception; theme files define
 * colours, so they are reported on their own line. "screens" = everything else. */
const EFFECT = /shader|siri|overlays\/|visuals\.css|glass|bg-png\.ts|wallet-schemes\.ts/;
const THEME = /globals\.css|tokens\.css|vsp-tokens|dls-bridge|brand-themes|native-surface-theme|cta-material\.css|search-dialog-tokens|modes\.css/;
const split = {}; const fam = {}; const perFile = [];
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8'); const row = { file: f };
  for (const [family, tok, re] of RULES) { const n = (src.match(re) || []).length; if (!n) continue; const s = (fam[family] ??= { token: 0, literal: 0 }); s[tok ? 'token' : 'literal'] += n; if (family === 'color') { const g = EFFECT.test(f) ? 'effects (exception)' : THEME.test(f) ? 'theme files' : 'screens + components'; const t = (split[g] ??= { token: 0, literal: 0 }); t[tok ? 'token' : 'literal'] += n; } row[family] = (row[family] || 0) + (tok ? 0 : n); }
  row.literals = Object.entries(row).filter(([k]) => k !== 'file').reduce((a, [, v]) => a + v, 0);
  perFile.push(row);
}
perFile.sort((a, b) => b.literals - a.literals);
const area = (f) => (f.match(/(core-wallet|vas|insurance|shopping|vinclub-home|ui-templates)/) || [, f.split('/').slice(0, 2).join('/')])[1];
const byArea = {}; for (const r of perFile) { const a = area(r.file); const s = (byArea[a] ??= { files: 0, literals: 0 }); s.files++; s.literals += r.literals; }
fs.writeFileSync('docs/ui/scope-tokens.json', JSON.stringify({ routes: routes.length, files: files.length, families: fam, colorSplit: split, byArea, perFile }, null, 1) + '\n');
console.log(`scope: ${routes.length} routes · ${files.length} source files (outside DLS)`);
for (const [k, v] of Object.entries(fam)) console.log(`${k}: token ${v.token} · literal ${v.literal} → ${Math.round((v.token / Math.max(1, v.token + v.literal)) * 100)}%`);
for (const [k, v] of Object.entries(split)) console.log(`  color · ${k}: token ${v.token} · literal ${v.literal} → ${Math.round((v.token / Math.max(1, v.token + v.literal)) * 100)}%`);
console.log('by area:', Object.entries(byArea).sort((a, b) => b[1].literals - a[1].literals).map(([a, s]) => `${a} ${s.literals} (${s.files} files)`).join(' · '));
console.log('top files:'); for (const r of perFile.slice(0, 12)) console.log(`  ${r.literals}  ${r.file}  ${JSON.stringify(Object.fromEntries(Object.entries(r).filter(([k]) => !['file', 'literals'].includes(k))))}`);
