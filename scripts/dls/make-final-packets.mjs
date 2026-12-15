/* Final pass (user 26/11: "phải đúng chuẩn hết"): every remaining literal on in-scope screens → DLS token.
 * Exact lines, ≤40 uses per packet (Codex finishes these). Skips effects (documented exception), /shopping (not final)
 * and visual-10 (abandoned). Writes docs/ui/packets/final-*.json + queue-final.txt. */
import fs from 'node:fs';
import { RULES } from './token-coverage.mjs';
const d = JSON.parse(fs.readFileSync('docs/ui/scope-tokens.json', 'utf8'));
const EFFECT = /shader|siri|overlays\/|visuals\.css|glass|bg-png\.ts|wallet-schemes\.ts/;
const SKIP = /shopping|visual-10/;
const THEME = /globals\.css|tokens\.css|vsp-tokens|dls-bridge|brand-themes|native-surface-theme|cta-material\.css|search-dialog-tokens|modes\.css/;
const LIT = RULES.filter(([, tok]) => !tok);
const RULE = {
  color: 'Colour → a Semantic --vp-color-* token of the same ROLE (foreground for text/icon, background for fills, border for strokes) or, when no Semantic role fits, a color.extra token (packages/tokens/source/color.tokens.json, group color.extra.{foreground|background|border}.{purpose}, per-mode palette refs vp-light/vp-dark/gsm, $description; reuse existing). Theme files: legacy variables become aliases of those tokens; delete variables nobody uses (grep app/ apps/ registry/ packages/). Gradient/shadow stops: token per stop when the role is clear.',
  radius: 'Radius → --vp-radius-* (packages/tokens/source/radius.tokens.json). Snap to the nearest radius token; full pill = the pill/full token.',
  spacing: 'Spacing (padding/margin/gap/inset, Tailwind p-/m-/gap-[Npx]) → --vp-space-* by role (inline/stack/section/screen-inset). Snap to the nearest token.',
  typography: 'Typography → the DLS text style (--vp-type-<style>-*) for the text role, all its properties; snap near values to the closest style.',
};
const queue = []; let total = 0;
for (const row of d.perFile) {
  const file = row.file;
  if (!row.literals || EFFECT.test(file) || SKIP.test(file) || !fs.existsSync(file)) continue;
  const lines = fs.readFileSync(file, 'utf8').split('\n'); const hits = [];
  lines.forEach((l, i) => { const fam = new Set(); let n = 0; for (const [k, , re] of LIT) { const m = l.match(new RegExp(re.source, 'g')); if (m) { n += m.length; fam.add(k); } } if (n) hits.push({ i: i + 1, l: l.trim().slice(0, 160), n, fam: [...fam] }); });
  for (let c = 0, part = 1; c < hits.length; part++) {
    const chunk = []; let n = 0; while (c < hits.length && n < 40) { chunk.push(hits[c]); n += hits[c].n; c++; }
    total += n; const fams = [...new Set(chunk.flatMap((h) => h.fam))];
    const id = `final-${file.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase().slice(-60)}-${part}`;
    const prompt = `DLS packet ${id}. In \`${file}\` replace EVERY literal on these lines (${n} uses) with DLS tokens:\n${chunk.map((h) => `- ${h.i} [${h.fam.join(',')}]: \`${h.l}\``).join('\n')}\nRules:\n${fams.map((f) => '- ' + RULE[f]).join('\n')}\n- Token/role correctness beats pixel identity; small shifts are accepted, layout must not break (no overflow, overlap, truncation).${THEME.test(file) ? '\n- This is a theme file: never change what a variable resolves to unless snapping to a token.' : ''}\n- Never invent a value outside the token files. If nothing fits, add the token to the right token source with $description, or note it in docs/ui/token-questions/${id}.md.\nRun npm run tokens:publish && npm run ds:ontology && npm run ds:check && npx tsc --noEmit -p . at the end.`;
    const P = { id, title: `DLS final: ${file} part ${part}`, prompt, components: [], mustDelete: [], playbookPages: [], literalFiles: [file], uses: n, minDrop: Math.ceil(n * 0.8), allowedPaths: [file, 'packages/tokens/', 'packages/design-system/generated/', 'docs/ui/', 'docs/dls/'], affectedFiles: [file] };
    fs.writeFileSync(`docs/ui/packets/${id}.json`, JSON.stringify(P, null, 1) + '\n'); queue.push(`docs/ui/packets/${id}.json`);
  }
}
fs.writeFileSync('docs/ui/packets/queue-final.txt', queue.join('\n') + '\n');
console.log(`${queue.length} packets · ${total} uses`);
