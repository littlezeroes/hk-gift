/* Builds the playbook data (ARCHITECTURE §7–8):
 *  - generated/playbook-tokens.json: tokens ordered like Figma Variables (docs/dls/figma/variables-order.json),
 *    code-only tokens appended after the Figma ones, code-only collections after the Figma collections.
 *  - generated/component-status.json: per component architecture checks.
 * Deterministic; `--check` fails on drift. */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { writeGenerated } from '../../tokens/scripts/lib/write-generated.mjs';

const root = path.resolve(new URL('../../..', import.meta.url).pathname);
const rel = (...p) => path.join(root, ...p);
const read = (p) => fs.readFileSync(rel(p), 'utf8');
const check = process.argv.includes('--check');

/* ---------- tokens ---------- */
const walk = (o, p = '', out = []) => {
  for (const [k, v] of Object.entries(o)) {
    if (k.startsWith('$')) continue;
    if (v && typeof v === 'object' && '$value' in v) out.push([p + k, v]);
    else if (v && typeof v === 'object') walk(v, p + k + '.', out);
  }
  return out;
};
const src = Object.fromEntries(
  ['color', 'spacing', 'typography', 'radius', 'size', 'shadow', 'layout', 'motion'].map((n) => [
    n,
    walk(JSON.parse(read(`packages/tokens/source/${n}.tokens.json`))),
  ])
);
const all = new Map(Object.values(src).flat());
const cssVar = (p) => '--vp-' + p.replace(/\./g, '-');
const MODES = ['vp-light', 'vp-dark', 'gsm'];
const resolve = (v, mode, d = 0) => {
  if (d > 10) return v;
  if (typeof v === 'string' && /^\{[^}]+\}$/.test(v)) {
    const t = all.get(v.slice(1, -1));
    return t ? resolve(t.$extensions?.vp?.modes?.[mode] ?? t.$value, mode, d + 1) : v;
  }
  if (typeof v === 'string') return v.replace(/\{([^}]+)\}/g, (_, r) => String(resolve(`{${r}}`, mode, d + 1)));
  if (v && typeof v === 'object' && 'value' in v && 'unit' in v) return `${v.value}${v.unit}`;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolve(x, mode, d + 1)]));
  return v;
};
const row = (p, t, figma) => {
  const modes = t.$extensions?.vp?.modes;
  const alpha = t.$extensions?.vp?.alpha;
  const withAlpha = (v, m) => {
    const a = alpha && (typeof alpha === 'number' ? alpha : alpha[m]);
    if (a == null || a === 1 || typeof v !== 'string' || !/^#[0-9a-f]{6}$/i.test(v)) return v;
    return v + Math.round(a * 255).toString(16).padStart(2, '0');
  };
  const value = modes
    ? Object.fromEntries(MODES.map((m) => [m, withAlpha(resolve(modes[m] ?? t.$value, m), m)]))
    : { value: withAlpha(resolve(t.$value, 'vp-light'), 'vp-light') };
  const refs = modes ? Object.fromEntries(MODES.map((m) => [m, typeof (modes[m] ?? t.$value) === 'string' && /^\{/.test(modes[m] ?? t.$value) ? (modes[m] ?? t.$value) + (alpha && (typeof alpha === 'number' ? alpha : alpha[m]) != null && (typeof alpha === 'number' ? alpha : alpha[m]) !== 1 ? ` · ${Math.round((typeof alpha === 'number' ? alpha : alpha[m]) * 100)}%` : '') : null])) : null;
  return { figma: figma ?? null, path: p, var: cssVar(p), type: t.$type, refs, ref: typeof t.$value === 'string' && t.$value.startsWith('{') ? t.$value : null, value, description: t.$description ?? '' };
};
const norm = (s) => String(s).toLowerCase().replace(/[\s_-]+/g, '');
const figmaOrder = JSON.parse(read('docs/dls/figma/variables-order.json'));
const byFigma = (name) => figmaOrder.find((c) => c.collection === name).names;

/* Role-first model (ARCHITECTURE §2): tier 2 = role tokens (reference another token), grouped by role;
 * tier 1 = raw values, shown last for reference. Colour roles follow the Figma Global Themes order. */
const isRole = (t) => /\{[a-z][\w-]*(\.[\w-]+)+\}/i.test(JSON.stringify(t.$value) + JSON.stringify(t.$extensions?.vp?.modes ?? ''));
const themeOrder = byFigma('Global Themes').map(norm);
const colorGroup = (p, t) => {
  const f = t.$extensions?.vp?.figmaName;
  if (f) return f.split('/').slice(0, -1).join(' / ');
  return p.split('.').slice(1, -1).map((x) => x[0].toUpperCase() + x.slice(1)).join(' / ') || 'Khác';
};
const wordGroup = (p) => { const last = p.split('.').slice(1).join('.'); return last.split(/[-.]/)[0]; };
function page(name, entries, { modes = ['Giá trị'], modeKeys = ['value'], group = wordGroup, order = null } = {}) {
  const roles = entries.filter(([, t]) => isRole(t));
  const raw = entries.filter(([, t]) => !isRole(t));
  if (order) roles.sort(([pa, ta], [pb, tb]) => {
    const ia = themeOrder.indexOf(norm(ta.$extensions?.vp?.figmaName ?? '')), ib = themeOrder.indexOf(norm(tb.$extensions?.vp?.figmaName ?? ''));
    return (ia < 0 ? 1e4 : ia) - (ib < 0 ? 1e4 : ib);
  });
  const groups = [];
  for (const [p, t] of roles) {
    const g = group(p, t);
    let G = groups.find((x) => x.name === g);
    if (!G) groups.push((G = { name: g, rows: [] }));
    G.rows.push({ ...row(p, t, t.$extensions?.vp?.figmaName ?? null) });
  }
  return { name, modes, modeKeys, groups, primitives: raw.map(([p, t]) => row(p, t, /Figma primitive (.+?)\.?$/.exec(t.$description ?? '')?.[1] ?? null)) };
}
const THEME = { modes: ['VSP Light', 'VSP Dark', 'GreenSM'], modeKeys: ['vp-light', 'vp-dark', 'gsm'] };
const tokens = [
  page('Color', src.color, { ...THEME, group: colorGroup, order: 'figma' }),
  page('Spacing', src.spacing),
  page('Typography', src.typography),
  page('Radius', src.radius, THEME),
  page('Size', src.size),
  page('Shadow · Elevation', src.shadow, THEME),
  page('Layout', src.layout),
  page('Motion', src.motion),
];
/* Figma variables with no matching token: listed on the Color page so gaps stay visible. */
const named = new Set(src.color.map(([, t]) => norm(t.$extensions?.vp?.figmaName ?? '')));
tokens[0].figmaMissing = byFigma('Global Themes').filter((n) => !named.has(norm(n)));

/* ---------- component status ---------- */
const tier1Vars = new Set([...all].filter(([, t]) => !isRole(t)).map(([p]) => cssVar(p)));

const files = (dir) => fs.existsSync(rel(dir)) ? fs.readdirSync(rel(dir), { recursive: true }).map((f) => path.join(dir, f)).filter((f) => /\.(tsx?|css)$/.test(f)) : [];
const coreFiles = ['app/(core)/(vsp)/core-wallet', 'app/(core)/(vsp)/transfer', 'app/(core)/(vsp)/vas'].flatMap(files).map(read);
/* Platform-neutral property vocabulary of spec.tokens keys (ARCHITECTURE §4.4). */
const PROPERTIES = new Set(['fill', 'stroke', 'stroke-width', 'radius', 'text', 'text-color', 'icon-color', 'icon-size', 'size', 'width', 'height', 'min-height', 'min-width', 'min-font-size', 'padding-inline', 'padding-block', 'gap', 'shadow', 'opacity', 'motion']);
/* Variables measured at runtime by the component itself (not design values). */
const RUNTIME_VARS = new Set(['--sb-action-w']);
const ALLOWED_PX = /^(0|1)px$/;
const componentStatus = {};
for (const tier of ['base', 'composite']) {
  for (const name of fs.readdirSync(rel('packages/design-system/components', tier)).sort()) {
    const dir = `packages/design-system/components/${tier}/${name}`;
    const own = files(dir).filter((f) => !f.endsWith('.json'));
    const code = own.map(read).join('\n');
    const cssImports = [...code.matchAll(/import\s+["'](\.\.?\/[^"']+\.css)["']/g)].map((m) => path.normalize(path.join(dir, m[1])));
    const css = cssImports.filter((f) => fs.existsSync(rel(f))).map(read).join('\n');
    const body = (code + '\n' + css).replace(/initial-value:[^;]*;/g, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    const hex = [...body.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((m) => m[0]).filter((h) => h !== '#0000');
    // DS-20261125-03 keeps the backdrop lens outside the dimension scale.
    const geometryBody = body.replace(/(?:-webkit-)?backdrop-filter\s*:[^;}]+(?=[;}])/g, declaration =>
      declaration.replace(/blur\(\s*\d+(?:\.\d+)?px\s*\)/g, 'blur()'));
    const px = [...geometryBody.matchAll(/(?<![\w-])(\d+(?:\.\d+)?px)\b/g)].map((m) => m[1]).filter((v) => !ALLOWED_PX.test(v));
    const defined = new Set([...body.matchAll(/(--[\w-]+)["']?\s*:/g)].map((m) => m[1]));
    const legacy = [...body.matchAll(/var\((--(?!vp-)[\w-]+)/g)].map((m) => m[1]).filter((v) => !/^--(tw|radix)-/.test(v) && !RUNTIME_VARS.has(v) && !defined.has(v));
    const tier1 = [...new Set([...body.matchAll(/var\((--vp-[\w-]+)/g)].map((m) => m[1]).filter((v) => tier1Vars.has(v) || [...tier1Vars].some((t) => v.startsWith(t + '-') && /-(family|size|weight|line-height|letter-spacing)$/.test(v) && false)))];
    const foreignX = [...new Set([...body.matchAll(/var\((--vp-x-[\w-]+)/g)].map((m) => m[1]).filter((v) => !v.startsWith(`--vp-x-${name}-`)))];
    const adapterPath = `apps/core/components/ui/${name}.tsx`;
    const adapter = fs.existsSync(rel(adapterPath)) ? read(adapterPath) : null;
    const adapterLines = adapter ? adapter.split('\n').filter((l) => l.trim()).length : 0;
    /* Thin adapter = passes props through; own state/classes/styles/variants mean logic outside the DLS. */
    const adapterLogic = adapter ? ['useState', 'useEffect', 'className=', 'style=', 'cn(', 'variant ==='].filter((k) => adapter.includes(k)) : [];
    const coreUse = coreFiles.filter((s) => new RegExp(`/${name}(/${name})?["']`).test(s)).length;
    let specOk = false;
    try { const spec = JSON.parse(read(`${dir}/spec.json`)); specOk = !!(spec.id && spec.purpose && spec.tokens); } catch {}
    /* Readable contract (ARCHITECTURE §4.3–4.4): spec.json must tell another platform which token paints which part. */
    let spec = {};
    try { spec = JSON.parse(read(`${dir}/spec.json`)); } catch {}
    const ownCssPath = `${dir}/${name}.css`;
    // A component may ship multiple public profiles. Count the CSS actually imported by
    // those entries so each profile must declare its tokens in the shared Flutter contract.
    const ownedSheets = new Set([ownCssPath, ...cssImports.filter((file) => file.startsWith(dir + '/'))]);
    const ownCss = fs.existsSync(rel(ownCssPath))
      ? [...ownedSheets].filter((file) => fs.existsSync(rel(file))).map(read).join('\n').replace(/\/\*[\s\S]*?\*\//g, '')
      : '';
    const typeBase = (t) => t.replace(/^(type-.+?)-(family|size|weight|line-height|letter-spacing)$/, '$1');
    const cssTokens = new Set([...ownCss.matchAll(/var\(--vp-([\w-]+)/g)].map((m) => typeBase(m[1])));
    // Canvas, SVG export and other imperative renderers may read the public token in JS.
    // Keep the check tied to actual accessors so a token named only in a comment cannot satisfy it.
    const js = own.filter(file => /\.tsx?$/.test(file)).map(read).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const match of js.matchAll(/getPropertyValue\(\s*["']--vp-([\w-]+)["']\s*\)|\b(?:sizes|color\[["']vp-light["']\])\[["']((?:size|color)-[\w-]+)["']\]/g)) {
      cssTokens.add(typeBase(match[1] ?? match[2]));
    }
    const specTokens = new Set(Object.values(spec.tokens ?? {}).flat().map(String).map(typeBase));
    const slots = new Set(['root', ...(spec.anatomy ?? []).map((a) => a.slot)]);
    const badKeys = Object.keys(spec.tokens ?? {}).filter((k) => !/^[a-z][a-z0-9-]*\.[a-z][a-z-]*(@[a-z][a-z-]*)?$/.test(k) || !slots.has(k.split('.')[0]) || !PROPERTIES.has(k.split('.')[1].split('@')[0]));
    const notInSpec = [...cssTokens].filter((t) => !specTokens.has(t));
    const notInCss = [...specTokens].filter((t) => !cssTokens.has(t));
    const codeSlots = new Set([...code.matchAll(/data-slot=["'`]([\w-]+)["'`]/g)].map((m) => m[1] === name ? 'root' : m[1].replace(new RegExp(`^${name}-`), '')));
    const junkSlots = [...slots].filter((x) => /-\d+$/.test(x));
    const slotDrift = [...slots].filter((x) => x !== 'root' && !codeSlots.has(x));
    /* R-icon-set: Hugeicons is the only icon library. */
    const otherIcons = [...new Set([...code.matchAll(/from\s+["'](lucide-react|@radix-ui\/react-icons|react-icons[^"']*|@heroicons\/[^"']+|@tabler\/[^"']+|phosphor-react|@phosphor-icons\/[^"']+)["']/g)].map((m) => m[1]))];
    const checks = [
      { id: 'spec', label: 'spec.json (props, states, tokens)', ok: specOk },
      { id: 'usage', label: 'usage.md', ok: fs.existsSync(rel(`${dir}/usage.md`)) },
      { id: 'slot', label: 'data-slot', ok: /data-slot/.test(code) },
      { id: 'hex', label: 'Không mã màu hex', ok: hex.length === 0, detail: [...new Set(hex)].slice(0, 6) },
      { id: 'px', label: 'Không px viết tay', ok: px.length === 0, detail: [...new Set(px)].slice(0, 6) },
      { id: 'css', label: 'CSS riêng trong folder', ok: fs.existsSync(rel(`${dir}/${name}.css`)) && !/import\s+["']\.\.\/\.\.\/ui\/[^"']+\.css["']/.test(code), detail: [...code.matchAll(/import\s+["'](\.\.\/\.\.\/ui\/[^"']+\.css)["']/g)].map((m) => m[1]) },
      { id: 'xscope', label: 'Không dùng token ngoại lệ của component khác', ok: foreignX.length === 0, detail: foreignX.slice(0, 6) },
      { id: 'tier2', label: 'Chỉ dùng token tier 2', ok: tier1.length === 0, detail: tier1.slice(0, 6) },
      { id: 'legacy', label: 'Chỉ token --vp-*', ok: legacy.length === 0, detail: [...new Set(legacy)].slice(0, 6) },
      { id: 'icons', label: 'Icon chỉ từ Hugeicons', ok: otherIcons.length === 0, detail: otherIcons },
      { id: 'contract', label: 'spec.tokens ghi "slot.property → token" và khớp CSS', ok: !!ownCss && badKeys.length === 0 && notInSpec.length === 0 && notInCss.length === 0, detail: [...badKeys.slice(0, 3).map((k) => `key: ${k}`), ...notInSpec.slice(0, 3).map((t) => `CSS dùng, spec thiếu: ${t}`), ...notInCss.slice(0, 3).map((t) => `spec ghi, CSS không dùng: ${t}`)] },
      { id: 'slots', label: 'Tên slot có nghĩa và khớp data-slot', ok: junkSlots.length === 0 && slotDrift.length === 0, detail: [...junkSlots.slice(0, 3), ...slotDrift.slice(0, 3).map((x) => `lệch: ${x}`)] },
      { id: 'notw', label: 'CSS không còn biến --tw-*', ok: !!ownCss && !/--tw-/.test(ownCss), detail: [] },
    ];
    const uses = [...new Set([...code.matchAll(/from\s+["'][^"']*\/(?:ui|base|composite)\/([a-z0-9-]+)(?:\/[a-z0-9-]+)?["']/g)].map((m) => m[1]).filter((d) => d !== name && fs.existsSync(rel(`packages/design-system/components/base/${d}`)) || d !== name && fs.existsSync(rel(`packages/design-system/components/composite/${d}`))))].sort();
    componentStatus[name] = { tier, dir, coreUse, purpose: spec.purpose ?? '', uses, slots: (spec.anatomy ?? []).map((a) => a.slot), states: spec.states ?? [], pass: checks.filter((c) => c.ok).length, total: checks.length, checks };
  }
}

/* ---------- component inventory (docs/dls/COMPONENTS.md) ---------- */
const GROUPS = {
  Actions: ['button', 'text-button', 'icon-button', 'button-group', 'fixed-bottom', 'glass-bar'],
  Forms: ['text-field', 'special-text-field', 'text-area', 'search-bar', 'dropdown', 'date-field', 'date-wheel', 'pin-input', 'otp-input', 'otp-phone', 'keypad-ios', 'keyboard', 'input'],
  Selections: ['checkbox', 'radio', 'toggle', 'chip', 'select-box', 'amount-option'],
  Navigation: ['tab', 'segment-tab', 'header', 'stepper'],
  Feedback: ['feedback-state', 'toast-bar', 'inform-message', 'empty-visual'],
  Modals: ['dialog', 'slot-popup', 'tooltip', 'bottom-sheet', 'sheet'],
  Indicator: ['badge', 'label', 'avatar'],
  'Interface elements': ['terms', 'item-list', 'section', 'card'],
  Support: ['skeleton', 'image-frame', 'qr-graphic', 'divider', 'clear-icon'],
};
const grouped = new Set(Object.values(GROUPS).flat());
const usedBy = {};
for (const [n, c] of Object.entries(componentStatus)) for (const d of c.uses) (usedBy[d] ??= []).push(n);
const line = (n) => { const c = componentStatus[n]; if (!c) return ''; return `| \`${n}\` | ${c.tier} | ${c.purpose.replace(/\|/g, '/')} | ${c.uses.map((u) => '`' + u + '`').join(', ') || '—'} | ${(usedBy[n] ?? []).length} | ${c.coreUse} | ${c.pass}/${c.total} |\n`; };
const head = '| Component | Tier | Purpose | Built from | Used by (components) | Core payment files | Architecture |\n|---|---|---|---|---|---|---|\n';
const coreOther = Object.keys(componentStatus).filter((n) => !grouped.has(n) && componentStatus[n].coreUse > 0).sort();
const parked = Object.keys(componentStatus).filter((n) => !grouped.has(n) && componentStatus[n].coreUse === 0).sort();
const stAll = Object.values(componentStatus);
let inventory = `\nGenerated from every \`spec.json\` and the code by \`npm run ds:ontology\`; do not edit between the markers. Column **Architecture** = checks passed out of ${stAll[0].total} (§9); a component is to standard only at ${stAll[0].total}/${stAll[0].total}.\n\n${stAll.length} components · ${stAll.filter((c) => c.tier === 'base').length} base · ${stAll.filter((c) => c.tier === 'composite').length} composite · ${stAll.filter((c) => c.pass === c.total).length} pass every architecture check.\n\nBase = smallest element with behaviour, built only from tokens. Composite = fixed composition of base components (column "Built from").\n`;
for (const [g, ids] of Object.entries(GROUPS)) inventory += `\n#### ${g}\n\n${head}${ids.map(line).join('')}`;
inventory += `\n#### Core payment product components\n\n${head}${coreOther.map(line).join('')}`;
inventory += `\n#### Parked (not used by core payment, not in Figma DLS)\n\n${head}${parked.map(line).join('')}`;


/* ---------- final token list inside ARCHITECTURE.md §3.6 (between markers) ---------- */
const BATCH = /-(inputs|inputnative|surface|product|rest)-/;
const short = (r) => (r ?? '').replace(/[{}]/g, '');
const cell = (r, m) => { const ref = r.refs ? r.refs[m] : r.ref; const v = r.value?.[m] ?? r.value?.value; return ref ? `\`${short(ref)}\`` : `\`${typeof v === 'object' ? JSON.stringify(v) : v}\``; };
let tokenDoc = '';
let batchCount = 0;
for (const c of tokens) {
  const themed = c.modeKeys.length === 3 && c.groups.some((g) => g.rows.some((r) => r.refs && new Set(Object.values(r.refs)).size > 1));
  const semantic = c.groups.reduce((n, g) => n + g.rows.filter((r) => !BATCH.test(r.var)).length, 0);
  tokenDoc += `\n#### ${c.name} · ${semantic} semantic · ${c.primitives.length} primitive\n`;
  const flat = [];
  for (const g of c.groups) {
    const rows = g.rows.filter((r) => !BATCH.test(r.var));
    batchCount += g.rows.length - rows.length;
    if (!rows.length) continue;
    if (themed) tokenDoc += `\n**${g.name}**\n\n| Token | VSP Light | VSP Dark | GreenSM |\n|---|---|---|---|\n` + rows.map((r) => `| \`${r.var.slice(5)}\` | ${cell(r, 'vp-light')} | ${cell(r, 'vp-dark')} | ${cell(r, 'gsm')} |`).join('\n') + '\n';
    else for (const r of rows) flat.push(`| ${g.name} | \`${r.var.slice(5)}\` | ${cell(r, 'vp-light')}${r.refs && r.refs.gsm !== r.refs['vp-light'] ? ` · GSM ${cell(r, 'gsm')}` : ''} | ${(r.description ?? '').replace(/\|/g, '/')} |`);
  }
  if (flat.length) tokenDoc += `\n| Role group | Token | Value | Role |\n|---|---|---|---|\n${flat.join('\n')}\n`;
  if (c.primitives.length) {
    const fam = {};
    for (const r of c.primitives) { const parts = r.path.split('.'); const k = parts.slice(0, -1).join('.'); (fam[k] ??= []).push(parts[parts.length - 1]); }
    tokenDoc += `\n**Primitive scales**\n\n| Scale | Steps |\n|---|---|\n` + Object.entries(fam).map(([k, v]) => `| \`${k}\` | ${v.join(' · ')} |`).join('\n') + '\n';
  }
}
tokenDoc = `\nGenerated from \`packages/tokens/source/*.tokens.json\` by \`npm run ds:ontology\`; do not edit between the markers. Values show the Primitive each Semantic token references (per mode where modes differ). Exact resolved values: playbook → Token pages.\n\nNot listed: ${batchCount} tokens in refactor-batch namespaces (\`*-inputs-*\`, \`*-surface-*\`, \`*-product-*\`, \`*-rest-*\`) that §3.3 dissolves into roles or component exceptions; and Exception tokens (\`exceptions.tokens.json\`), which belong to their component's \`spec.json\`.\n` + tokenDoc;
const ARCH = 'docs/dls/ARCHITECTURE.md';
const archNow = read(ARCH);
const M1 = '<!-- GENERATED:tokens:start -->', M2 = '<!-- GENERATED:tokens:end -->';
if (!archNow.includes(M1) || !archNow.includes(M2)) throw new Error(`${ARCH} is missing the GENERATED:tokens markers`);
const withTokens = archNow.slice(0, archNow.indexOf(M1) + M1.length) + '\n' + tokenDoc + '\n' + archNow.slice(archNow.indexOf(M2));
const C1 = '<!-- GENERATED:components:start -->', C2 = '<!-- GENERATED:components:end -->';
if (!withTokens.includes(C1) || !withTokens.includes(C2)) throw new Error(`${ARCH} is missing the GENERATED:components markers`);
const archNext = withTokens.slice(0, withTokens.indexOf(C1) + C1.length) + '\n' + inventory + '\n' + withTokens.slice(withTokens.indexOf(C2));

/* ---------- playbook ontology (rules + relations per component, shown on its playbook page) ---------- */
const ontologyDir = 'packages/design-system/generated/ontology';
const playbookOntology = {};
if (fs.existsSync(rel(ontologyDir))) {
  for (const f of fs.readdirSync(rel(ontologyDir)).filter((x) => x.endsWith('.json')).sort()) {
    const text = read(`${ontologyDir}/${f}`);
    const o = JSON.parse(text.slice(text.indexOf('{')));
    const ruleText = new Map();
    const rules = Object.fromEntries(Object.entries(o.componentRules ?? {}).map(([type, list]) => [type, list.map((r) => { ruleText.set(r.code, r.rule); return { rule: r.rule, strength: r.strength ?? null, related: r.related ?? [] }; })]));
    const group = (list, key) => { const out = {}; for (const r of list ?? []) (out[r.relation] ??= new Set()).add(r[key]); return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, [...v].sort()])); };
    playbookOntology[o.id] = { rules, shared: (o.sharedRules ?? []).map((r) => r.code), out: group(o.relations?.out, 'to'), in: group(o.relations?.in, 'from') };
  }
}

/* R-icon-set also covers the playbook page. */
if (/from\s+["']lucide-react["']/.test(read('app/(core)/component-gallery/page.tsx'))) throw new Error('R-icon-set: the playbook page imports lucide-react; use Hugeicons');

/* ---------- playbook contract (what another platform needs, shown on each component page) ---------- */
const valueOf = new Map();
for (const c of tokens) for (const r of [...c.groups.flatMap((g) => g.rows), ...c.primitives]) valueOf.set(r.var.slice(5), r.value);
const exceptionSource = JSON.parse(read('packages/tokens/source/exceptions.tokens.json')).x ?? {};
for (const [cid, entries] of Object.entries(exceptionSource)) for (const [n, t] of Object.entries(entries)) {
  const modes = t.$extensions?.vp?.modes;
  valueOf.set(`x-${cid}-${n}`, modes ? Object.fromEntries(MODES.map((m) => [m, resolve(modes[m] ?? t.$value, m)])) : { value: resolve(t.$value, 'vp-light') });
}
const flat = (v) => {
  if (v == null) return '';
  if (typeof v !== 'object') return String(v);
  if ('fontSize' in v) { const f = v.fontFamily; const fam = Array.isArray(f) ? f[0] : f && typeof f === 'object' ? Object.values(f)[0] : String(f ?? '').split(',')[0]; return `${fam} ${v.fontSize}/${v.lineHeight} · weight ${v.fontWeight}${v.letterSpacing && v.letterSpacing !== '0px' ? ` · spacing ${v.letterSpacing}` : ''}`; }
  return Object.entries(v).map(([k, x]) => `${k} ${flat(x)}`).join(', ');
};
const shown = (name) => {
  const v = valueOf.get(name) ?? (name.startsWith('type-') ? valueOf.get(name) : null);
  if (!v) return '';
  if ('value' in v) return flat(v.value);
  const whole = (m) => v[m] && typeof v[m] === 'object' && typeof v['vp-light'] === 'object' ? { ...v['vp-light'], ...v[m] } : v[m];
  const a = flat(whole('vp-light')), b = flat(whole('vp-dark')), g = flat(whole('gsm'));
  return a === b && a === g ? a : `${a} · dark ${b} · gsm ${g}`;
};
const playbookContract = {};
for (const tier of ['base', 'composite']) for (const name of fs.readdirSync(rel('packages/design-system/components', tier)).sort()) {
  let spec; try { spec = JSON.parse(read(`packages/design-system/components/${tier}/${name}/spec.json`)); } catch { continue; }
  playbookContract[name] = {
    purpose: spec.purpose ?? '',
    anatomy: (spec.anatomy ?? []).map((a) => ({ slot: a.slot, required: !!a.required, component: a.component ?? null })),
    props: Object.entries(spec.props ?? {}).map(([k, v]) => ({ name: k, type: v.type === 'enum' ? (v.enum ?? []).join(' | ') : v.type, default: v.default ?? null, description: v.description ?? '' })),
    states: spec.states ?? [],
    tokens: Object.entries(spec.tokens ?? {}).map(([key, tok]) => { const [slotProp, state] = key.split('@'); const [slot, property] = slotProp.split('.'); return { slot, property: property ?? '', state: state ?? '', token: String(tok), value: shown(String(tok)) }; }),
    spacing: (spec.spacing ?? []).map((x) => ({ relation: x.relation, level: x.level, token: x.token, value: shown(x.token) })),
  };
}

/* ---------- write ---------- */
const outputs = {
  'packages/design-system/generated/playbook-contract.json': JSON.stringify(playbookContract) + '\n',
  'packages/design-system/generated/playbook-ontology.json': JSON.stringify(playbookOntology) + '\n',
  [ARCH]: archNext,
  'packages/design-system/generated/playbook-tokens.json': JSON.stringify(tokens) + '\n',
  'packages/design-system/generated/component-status.json': JSON.stringify(componentStatus) + '\n',
};
for (const [p, s] of Object.entries(outputs)) {
  await writeGenerated(pathToFileURL(rel(p)), s, check);
}
const st = Object.values(componentStatus);
console.log(`playbook: ${tokens.reduce((n, c) => n + c.groups.reduce((m, g) => m + g.rows.length, 0) + c.primitives.length, 0)} token rows; components ${st.filter((c) => c.pass === c.total).length}/${st.length} pass all checks`);
