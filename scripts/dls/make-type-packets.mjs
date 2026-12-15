/* Typography to 100% (user 26/11: "chữ thì 100%, cái nào gần thì kéo về đúng giá trị"). Every font-size / line-height /
 * weight / letter-spacing literal and Tailwind text-[..]/text-sm/typo-* class → the DLS text style (--vp-type-*), snapping
 * near values to the closest style. Writes docs/ui/packets/type-*.json + queue-type.txt. */
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync('docs/ui/scope-tokens.json', 'utf8'));
const routes = JSON.parse(fs.readFileSync('/tmp/cp-before/routes.json', 'utf8'));
const keepR = fs.readFileSync('docs/ui/scope-routes.txt', 'utf8').split('\n').filter((x) => x && x !== '/vinclub-home/visual-10');
const live = new Set(keepR.flatMap((k) => routes[k] || []));
const rows = d.perFile.filter((x) => x.typography > 0 && live.has(x.file)).sort((a, b) => b.typography - a.typography);
const RULE = `Typography rules (user 26/11/2026): typography must be 100% DLS text styles. Text styles live in packages/tokens/source/typography.tokens.json and are published as --vp-type-<style>-{font-size|line-height|font-weight|letter-spacing|font-family} (see packages/tokens/generated/ and ARCHITECTURE.md §3).
- For every text: pick the DLS text style for its ROLE (title / body / caption / label, size L/M/S) and use ALL its properties (size, line-height, weight, letter-spacing) via var(--vp-type-…) or the DLS text class/component.
- If the current value is not exactly a DLS style, SNAP to the closest style for that role (e.g. 15px → body-m 14 or 16 whichever is the matching role; 13px caption → caption-m). A small visual shift is accepted; layout must not break (no overflow, no truncation of important text).
- Tailwind text-[Npx], leading-[..], tracking-[..], text-sm/text-xs/…, legacy typo-* classes → DLS text style.
- Theme/global files: legacy typography variables become aliases of the DLS --vp-type-* tokens (keep names still used, delete unused ones after grep).
- Never add a new text style. If a text truly matches none (display numbers, art), use the closest style and add a line to docs/ui/token-questions/<packet id>.md.
Run npx tsc --noEmit -p . && npm run ds:check at the end.`;
const queue = [];
for (let i = 0, g = 1; i < rows.length; g++) {
  const files = []; let n = 0;
  while (i < rows.length && files.length < 5 && n < 45) { files.push(rows[i].file); n += rows[i].typography; i++; }
  const id = `type-${g}`;
  const P = { id, title: `typography 100%: ${files.join(', ')}`, prompt: `Typography packet ${id}. Replace EVERY typography literal (${n}) in:\n${files.map((f) => `- ${f}`).join('\n')}\n${RULE}\nThe gate requires every one of them gone (at least ${n - Math.floor(n * 0.1)} replaced).`, components: [], mustDelete: [], playbookPages: [], literalFiles: files, uses: n, minDrop: n - Math.floor(n * 0.1), allowedPaths: [...files, 'docs/ui/', 'packages/design-system/generated/'], affectedFiles: files };
  fs.writeFileSync(`docs/ui/packets/${id}.json`, JSON.stringify(P, null, 1) + '\n'); queue.push(`docs/ui/packets/${id}.json`);
}
fs.writeFileSync('docs/ui/packets/queue-type.txt', queue.join('\n') + '\n');
console.log(`${queue.length} typography packets · ${rows.reduce((s, r) => s + r.typography, 0)} uses · ${rows.length} files`);
