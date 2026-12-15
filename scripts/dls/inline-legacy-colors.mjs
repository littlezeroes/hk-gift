/* Legacy colour variables (--background, --primary, --muted-foreground…) are app-wide overrides in app/dls-bridge.css
 * that point at DLS tokens. Screens should use the DLS token directly: rewrite var(--legacy) → var(--vp-color-…) in
 * in-scope screen files. Skips a name in a file that redefines it locally (scoped override). Deterministic.
 *   node scripts/dls/inline-legacy-colors.mjs [--dry] */
import fs from 'node:fs';
const DRY = process.argv.includes('--dry');
const bridge = fs.readFileSync('app/dls-bridge.css', 'utf8');
const map = {};
for (const [, name, tok] of bridge.matchAll(/^\s*(--[a-z0-9-]+):\s*var\((--vp-color-[a-z0-9-]+)\)\s*(?:!important)?;/gm)) if (!name.startsWith('--vsp-')) map[name] = tok;
const d = JSON.parse(fs.readFileSync('docs/ui/scope-tokens.json', 'utf8'));
const THEME = /globals\.css|tokens\.css|vsp-tokens|dls-bridge|brand-themes|native-surface-theme|cta-material/;
let n = 0, files = 0; const skipped = {};
for (const { file } of d.perFile) {
  if (THEME.test(file) || !fs.existsSync(file) || !/\.(css|tsx?)$/.test(file)) continue;
  const src = fs.readFileSync(file, 'utf8');
  const local = new Set([...src.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
  const out = src.replace(/var\((--[a-z0-9-]+)(?=[,)])/g, (m, name) => {
    if (!map[name]) return m;
    if (local.has(name)) { skipped[name] = (skipped[name] || 0) + 1; return m; }
    n++; return `var(${map[name]}`;
  });
  if (out !== src) { files++; if (!DRY) fs.writeFileSync(file, out); }
}
console.log(`${DRY ? '[dry] ' : ''}${Object.keys(map).length} legacy names · rewrote ${n} uses in ${files} files · skipped (redefined locally): ${JSON.stringify(skipped)}`);
