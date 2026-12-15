/* Generate one-source packets (PLAN-2DAYS Phase 2): one packet per DLS component name that still has copies or
 * forwarding files outside the DLS, ordered by how many screen files use the name. Writes docs/ui/packets/*.json
 * and docs/ui/packets/queue.txt. Run again any time; done packets are kept as done by the runner. */
import fs from 'node:fs';
import path from 'node:path';
import { measure } from './one-source.mjs';

const DLS = 'packages/design-system/components';
const tierOf = (n) => (fs.existsSync(`${DLS}/base/${n}`) ? 'base' : fs.existsSync(`${DLS}/composite/${n}`) ? 'composite' : null);
const m = measure();
const byName = new Map();
for (const f of [...m.copies, ...m.forwarding]) {
  const n = path.basename(f, '.tsx'); if (!tierOf(n)) continue;
  (byName.get(n) ?? byName.set(n, []).get(n)).push(f);
}
/* Scope (user 25/11): only screens the Design Engine registry shows (docs/ui/scope-routes.txt). Keep copies those routes import. */
const scopeRoutes = fs.readFileSync('docs/ui/scope-routes.txt', 'utf8').split('\n').filter(Boolean);
const graphFile = process.env.GRAPH || '/tmp/cp-before/routes.json';
const graph = JSON.parse(fs.readFileSync(graphFile, 'utf8'));
for (const [n, fl] of [...byName]) { const keep = fl.filter((f) => scopeRoutes.some((r) => (graph[r] || []).includes(f))); if (keep.length) byName.set(n, keep); else byName.delete(n); }
const origins = JSON.parse(fs.readFileSync('docs/ui/component-origins.json', 'utf8')).origins;
const uses = (n) => origins.filter((o) => o.name === n).reduce((s, o) => s + o.usedBy, 0);
const names = [...byName.keys()].sort((a, b) => byName.get(a).length - byName.get(b).length || uses(b) - uses(a) || a.localeCompare(b));
fs.mkdirSync('docs/ui/packets', { recursive: true });
const queue = [];
for (const n of names) {
  const tier = tierOf(n); const dir = `${DLS}/${tier}/${n}`;
  const files = byName.get(n);
  const id = `one-source-${n}`;
  const prompt = `One source for the component \`${n}\` (docs/dls/PLAN-2DAYS.md Phase 2). The DLS implementation is \`${dir}/\` (import path \`@vsp/design-system/components/${tier}/${n}/${n}\`).
Other implementations / forwarding files of the same component:
${files.map((f) => `- ${f}`).join('\n')}
Do:
1. Compare each non-DLS implementation with the DLS one (props, rendered DOM, classes, styles, behaviour). Every difference that screens rely on becomes a declared prop or variant of the DLS component (spec.json first, then its CSS/TSX, tokens only) so the DLS component renders exactly what each copy rendered. Do not change how the DLS component renders for existing callers.
2. Rewrite every import of those files in app/, apps/, registry/, packages/ to \`@vsp/design-system/components/${tier}/${n}/${n}\` (adjust named imports/props mapping; keep exported names working).
3. Delete the copies and forwarding files listed above.
4. Run \`npm run tokens:publish && npm run ds:ontology && npm run ds:check\` and fix what this change broke.
Priority (user 25/11): correct tokens and correct icons (Hugeicons, as in Figma) come before pixel identity. Never hardcode a value or keep a lucide icon just to match old pixels; a small shift caused by using the right token/icon is accepted (a human reviews the screenshots). Layout must not break: same structure, order and content (the caller compares screenshots before/after).
You are expected to MAKE the change in this run, not only analyse it: finish steps 1–4 and leave the working tree modified. If the copies render differently from the DLS component, that is the job — add the needed props/variants to the DLS component so it renders each copy's output, then point the imports at it. Only stop without changes if it is truly impossible, and then write the exact reason (which prop/markup cannot be expressed) as the last line of your answer.`;
  const packet = { id, title: `one source: ${n}`, prompt, components: [n], allowedPaths: [dir + '/', 'app/', 'apps/', 'registry/', 'packages/design-system/', 'packages/tokens/source/'], playbookPages: [n === 'date-wheel' ? 'calendar' : n], mustDelete: files, affectedFiles: [...files, ...fs.readdirSync(dir).filter((f) => /\.(tsx|css)$/.test(f)).map((f) => `${dir}/${f}`)] };
  fs.writeFileSync(`docs/ui/packets/${id}.json`, JSON.stringify(packet, null, 1) + '\n');
  queue.push(`docs/ui/packets/${id}.json`);
}
fs.writeFileSync('docs/ui/packets/queue.txt', queue.join('\n') + '\n');
console.log(`${queue.length} packets: ${names.map((n) => `${n}(${uses(n)})`).join(' ')}`);
