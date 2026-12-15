/* Raw-UI packets (Phase 5, scope = docs/dls/SCOPE.md): hand-built HTML on in-scope screens → DLS components.
 * Input docs/ui/screen-inventory.json ∩ docs/ui/scope-tokens.json. Writes docs/ui/packets/raw-*.json + queue-raw.txt. */
import fs from 'node:fs';
const inv = JSON.parse(fs.readFileSync('docs/ui/screen-inventory.json', 'utf8'));
const sc = new Set(JSON.parse(fs.readFileSync('docs/ui/scope-tokens.json', 'utf8')).perFile.map((x) => x.file));
const DONE = new Set(fs.readFileSync('docs/ui/packets/queue-raw.txt','utf8').split('\n').filter(Boolean).flatMap((q) => JSON.parse(fs.readFileSync(q,'utf8')).rawFiles));
const rows = inv.files.filter((x) => sc.has(x.file) && !DONE.has(x.file) && !x.file.startsWith('packages/') && Object.keys(x.lookalikes || {}).length).map((x) => ({ ...x, n: Object.values(x.lookalikes).reduce((a, b) => a + b, 0) })).sort((a, b) => b.n - a.n);
const groups = []; let cur = null;
for (const r of rows) { if (!cur || cur.n + r.n > 25 || cur.files.length >= 4) groups.push(cur = { files: [], n: 0, look: [] }); cur.files.push(r.file); cur.n += r.n; cur.look.push(`- ${r.file}: ${Object.entries(r.lookalikes).map(([k, v]) => `${v}× ${k}`).join(', ')}`); }
const COMP = [...fs.readdirSync('packages/design-system/components/base').map((c) => `base/${c}`), ...fs.readdirSync('packages/design-system/components/composite').map((c) => `composite/${c}`)].join(', ');
const queue = [];
groups.forEach((g, i) => {
  const id = `raw2-${i + 1}`;
  const prompt = `Raw-UI packet ${id}. Goal (docs/dls/SCOPE.md): every screen element that IS a DLS component must render through that component (@vsp/design-system/components/{base|composite}/<name>/<name>), so Flutter can map component → widget. Replace hand-built HTML in these files:\n${g.look.join('\n')}\nDLS components: ${COMP}.\nRules:\n- Read the component's props first; use existing variants only. DLS originals are read-only (do not edit packages/design-system/components/**).\n- Icons: Hugeicons via the DLS icon component only, no inline <svg> icons, no lucide.\n- Keep layout, order, text and behaviour (handlers, state). A small visual shift from using the correct component is accepted; a broken layout is not.\n- If no DLS component fits an element (decorative art, canvas, illustration), leave it and add "file:line — element — why" to docs/ui/token-questions/${id}.md.\n- Money format 500.000đ.\nYou must make the change in this run (the gate requires at least ${Math.max(1, Math.ceil(g.n * 0.5))} raw elements replaced). Then run npx tsc --noEmit -p . and fix what you broke.`;
  const P = { id, title: `raw UI → DLS: ${g.files.join(', ')}`, prompt, components: [], mustDelete: [], playbookPages: [], rawFiles: g.files, minRawDrop: Math.max(1, Math.ceil(g.n * 0.5)), allowedPaths: [...g.files, 'docs/ui/token-questions/'], affectedFiles: g.files };
  fs.writeFileSync(`docs/ui/packets/${id}.json`, JSON.stringify(P, null, 1) + '\n'); queue.push(`docs/ui/packets/${id}.json`);
});
fs.writeFileSync('docs/ui/packets/queue-raw2.txt', queue.join('\n') + '\n');
console.log(`${queue.length} raw packets · ${rows.length} files · ${rows.reduce((s, r) => s + r.n, 0)} raw elements`);
