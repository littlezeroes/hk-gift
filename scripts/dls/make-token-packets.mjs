/* Token packets (Phase 4, scope = docs/dls/SCOPE.md): literals → DLS tokens BY MEANING in the files the in-scope
 * screens import. One packet per legacy token file; screen files grouped by folder. Effects (shader/glass/siri
 * overlays) are outside the token standard and skipped. Writes docs/ui/packets/tokens-*.json + queue-tokens.txt. */
import fs from 'node:fs';
import path from 'node:path';
const d = JSON.parse(fs.readFileSync('docs/ui/scope-tokens.json', 'utf8'));
const THEME = /globals\.css|tokens\.css|vsp-tokens|dls-bridge|brand-themes|native-surface-theme|cta-material\.css/;
const EFFECT = /shader|siri|overlays\/|visuals\.css|glass/;
const rows = d.perFile.filter((r) => r.literals > 0 && !EFFECT.test(r.file));
const groups = [];
for (const r of rows.filter((r) => THEME.test(r.file))) groups.push({ id: `tokens-theme-${r.file.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()}`, files: [r.file], literals: r.literals, theme: true });
const byDir = new Map();
for (const r of rows.filter((r) => !THEME.test(r.file))) { const k = path.dirname(r.file); (byDir.get(k) ?? byDir.set(k, []).get(k)).push(r); }
for (const [dir, rs] of byDir) {
  let cur = null;
  for (const r of rs.sort((a, b) => b.literals - a.literals)) {
    if (!cur || cur.literals >= 120 || cur.files.length >= 8) { cur = { id: `tokens-${dir.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()}-${groups.filter((g) => g.dir === dir).length + 1}`, dir, files: [], literals: 0 }; groups.push(cur); }
    cur.files.push(r.file); cur.literals += r.literals;
  }
}
const RULES_TXT = `Rules for choosing a token (docs/dls/ARCHITECTURE.md, packages/tokens/source/*.tokens.json, generated CSS variables --vp-*):
- Choose by MEANING, never by matching the number/hex: what is this value for (page background, card surface, primary text, secondary text, border, brand accent, success/error state, spacing between siblings, card radius, title text style…)? Pick the Semantic token whose name and description say that role. Components use Semantic tokens or their own Exception tokens; never Primitive/palette tokens in screens.
- Typography: replace font-size/line-height/weight literals with the DLS text-style token for that role (title, body, caption…).
- Spacing and radius: DLS spacing/radius tokens; even values only (2px rule).
- Colours inside brand themes (default / GSM data-brand) must stay correct for both brands.
- If no Semantic token fits the meaning, do NOT invent one and do NOT pick a near number: leave the literal and add a line "file:line value — role — why no token fits" to docs/ui/token-questions/<packet id>.md.
- Priority (user 25/11): correct token over pixel identity; a small shift from using the right token is accepted. Layout must not break (same structure, order, content).
- Effects (glass, shader, gradients used as illustration) are outside the token standard: leave them.`;
fs.mkdirSync('docs/ui/packets', { recursive: true }); fs.mkdirSync('docs/ui/token-questions', { recursive: true });
const queue = [];
for (const g of groups.sort((a, b) => (b.theme ? 1 : 0) - (a.theme ? 1 : 0) || b.literals - a.literals)) {
  const prompt = g.theme
    ? `Token packet ${g.id}. \`${g.files[0]}\` defines a legacy variable system parallel to the DLS (${g.literals} literal values). Make it point at the DLS: every legacy variable either becomes an alias of the DLS Semantic token with the same MEANING (var(--vp-color-…) etc.), or is removed if nothing in app/, apps/, registry/, packages/ uses it anymore (grep before removing). Keep every variable name that is still used so screens keep working.\n${RULES_TXT}\nRun \`npm run tokens:publish && npm run ds:ontology && npm run ds:check\` at the end.`
    : `Token packet ${g.id}. Replace literal colours, font sizes/weights/line-heights, radii and spacings with DLS tokens in these files (${g.literals} literals):\n${g.files.map((f) => `- ${f}`).join('\n')}\n${RULES_TXT}\nRun \`npm run ds:check\` at the end.`;
  const P = { id: g.id, title: `tokens: ${g.files.length === 1 ? g.files[0] : g.dir}`, prompt, components: [], mustDelete: [], playbookPages: [], literalFiles: g.files, allowedPaths: [...g.files, 'docs/ui/token-questions/'], affectedFiles: g.files };
  fs.writeFileSync(`docs/ui/packets/${g.id}.json`, JSON.stringify(P, null, 1) + '\n'); queue.push(`docs/ui/packets/${g.id}.json`);
}
fs.writeFileSync('docs/ui/packets/queue-tokens.txt', queue.join('\n') + '\n');
console.log(`${queue.length} token packets (${groups.filter((g) => g.theme).length} legacy token files, ${groups.filter((g) => !g.theme).length} screen groups) · ${groups.reduce((s, g) => s + g.literals, 0)} literals`);
