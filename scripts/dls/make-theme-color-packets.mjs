/* Theme files colour (round 3): small packets with the exact lines (Codex finishes ≤40 listed uses; it gave up on 500).
 * Each listed legacy variable → alias of a DLS colour token by meaning (Semantic or color.extra), or deleted if unused. */
import fs from 'node:fs';
import { RULES } from './token-coverage.mjs';
const FILES = ['apps/vinclub/dls/react/tokens.css', 'app/(core)/globals.css', 'app/(vinpay)/globals.css', 'app/(core)/brand-themes.css', 'app/(vinclub)/globals.css', 'apps/vinclub/dls/react/styles/overlays/search-dialog-tokens.css', 'app/cta-material.css', 'app/native-surface-theme.css'];
const COLOR = RULES.filter(([k, tok]) => k === 'color' && !tok).map(([, , re]) => re);
const queue = []; let total = 0;
for (const file of FILES) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const hits = []; lines.forEach((l, i) => { const n = COLOR.reduce((s, re) => s + (l.match(new RegExp(re.source, 'g')) || []).length, 0); if (n) hits.push({ i: i + 1, l: l.trim().slice(0, 140), n }); });
  for (let c = 0, part = 1; c < hits.length; part++) {
    const chunk = []; let n = 0; while (c < hits.length && n < 40) { chunk.push(hits[c]); n += hits[c].n; c++; }
    total += n;
    const id = `color3-${file.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()}-${part}`;
    const prompt = `Colour packet ${id}. In \`${file}\` handle EVERY one of these lines (${n} colour uses):\n${chunk.map((h) => `- ${h.i}: \`${h.l}\``).join('\n')}\nFor each colour value: (a) if the variable it defines is unused anywhere (grep app/ apps/ registry/ packages/ incl. this file) delete the declaration; (b) else replace the value with the DLS colour token of the same MEANING and same value: a Semantic --vp-color-* token, or a color.extra token (packages/tokens/source/color.tokens.json group color.extra.{foreground|background|border}.{purpose}, named by purpose, palette primitive per mode vp-light/vp-dark/gsm, $description; reuse an existing one). Legacy names like --background/--foreground/--primary point at the same token as app/dls-bridge.css does. Gradient/shadow stops: give each stop a token if its role is clear, else leave and note in docs/ui/token-questions/${id}.md. Never change a rendered value. Run npm run tokens:publish && npm run ds:ontology && npm run ds:check.`;
    const P = { id, title: `colour: ${file} part ${part}`, prompt, components: [], mustDelete: [], playbookPages: [], literalFiles: [file], uses: n, minDrop: Math.ceil(n * 0.6), allowedPaths: [file, 'packages/tokens/', 'packages/design-system/generated/', 'docs/ui/'], affectedFiles: [file] };
    fs.writeFileSync(`docs/ui/packets/${id}.json`, JSON.stringify(P, null, 1) + '\n'); queue.push(`docs/ui/packets/${id}.json`);
  }
}
fs.writeFileSync('docs/ui/packets/queue-color3.txt', queue.join('\n') + '\n');
console.log(`${queue.length} packets · ${total} uses`);
