/* Colour round 2 (user 26/11 "màu vẫn quá ít"). Theme files: legacy vars → aliases of DLS tokens (like dls-bridge),
 * unused vars deleted. Screen CSS: every single-role colour → Semantic or color.extra token (new Extra allowed).
 * Skips effects, /shopping (not final) and visual-10-only files. Writes docs/ui/packets/color2-*.json + queue-color2.txt. */
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync('docs/ui/scope-tokens.json', 'utf8'));
const routes = JSON.parse(fs.readFileSync('/tmp/cp-before/routes.json', 'utf8'));
const keepR = fs.readFileSync('docs/ui/scope-routes.txt', 'utf8').split('\n').filter((x) => x && x !== '/vinclub-home/visual-10');
const live = new Set(keepR.flatMap((k) => routes[k] || []));
const THEME = /globals\.css|tokens\.css|vsp-tokens|brand-themes|native-surface-theme|cta-material/;
const SKIP = /shader|siri|overlays\/(?!search-dialog-tokens)|visuals\.css|glass|prism|fluid|contour|shopping\/|dls-bridge/;
const rows = d.perFile.filter((x) => x.color > 0 && live.has(x.file) && !SKIP.test(x.file) && /\.css$/.test(x.file));
const EXTRA = `Token rules: docs/dls/ARCHITECTURE.md §3.2–3.3. Choose by MEANING. Use a Semantic token (--vp-color-{foreground|background|border|decor}-*) when its role and description fit. If none fits but the role is clear (text, surface, border), add a token to packages/tokens/source/color.tokens.json group color.extra.{foreground|background|border}.{purpose} (published --vp-color-extra-…), named by purpose, $value = palette primitive in every mode (vp-light, vp-dark, gsm), $description = what + where used; reuse an existing extra token with the same purpose and value. Missing palette value → add the primitive on the standard grid step, never a near colour. Never change a rendered value. Gradients/shadows: replace each colour stop that has a clear role, else leave it and note it in docs/ui/token-questions/<packet id>.md. Run npm run tokens:publish && npm run ds:ontology && npm run ds:check at the end.`;
const queue = [];
const add = (id, files, prompt, n) => {
  const P = { id, title: `colour: ${files.join(', ')}`, prompt, components: [], mustDelete: [], playbookPages: [], literalFiles: files, minDrop: Math.max(1, Math.floor(n * 0.5)), uses: n, allowedPaths: [...files, 'packages/tokens/', 'packages/design-system/generated/', 'docs/ui/'], affectedFiles: files };
  fs.writeFileSync(`docs/ui/packets/${id}.json`, JSON.stringify(P, null, 1) + '\n'); queue.push(`docs/ui/packets/${id}.json`);
};
for (const r of rows.filter((x) => THEME.test(x.file))) {
  const id = `color2-theme-${r.file.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()}`;
  add(id, [r.file], `Colour packet ${id}. \`${r.file}\` defines legacy colour variables in parallel to the DLS (${r.color} colour literals / palette refs). Do what was done for app/dls-bridge.css: (1) delete every variable nothing uses (grep app/ apps/ registry/ packages/ and this file itself before deleting); (2) every remaining variable becomes an alias of the DLS token with the same meaning, per mode/brand block: var(--vp-color-…). Keep selectors, !important, and every variable name still used. Screens must look the same.\n${EXTRA}`, r.color);
}
const scr = rows.filter((x) => !THEME.test(x.file)).sort((a, b) => b.color - a.color);
for (let i = 0, g = 1; i < scr.length; g++) {
  const files = []; let n = 0;
  while (i < scr.length && files.length < 6 && n < 90) { files.push(scr[i].file); n += scr[i].color; i++; }
  const id = `color2-screens-${g}`;
  add(id, files, `Colour packet ${id}. Replace colour literals and palette refs (var(--vp-palette-*)) with DLS colour tokens in:\n${files.map((f) => `- ${f}`).join('\n')}\n(${n} uses). A previous round left these because no Semantic token fitted; the color.extra layer now exists for that.\n${EXTRA}`, n);
}
fs.writeFileSync('docs/ui/packets/queue-color2.txt', queue.join('\n') + '\n');
console.log(`${queue.length} packets · ${rows.reduce((s, r) => s + r.color, 0)} colour uses`);
