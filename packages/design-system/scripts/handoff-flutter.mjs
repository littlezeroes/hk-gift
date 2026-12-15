/* Builds docs/dls/handoff-flutter/: everything an AI (or developer) needs to rebuild the VSP DLS in Flutter.
 * Reads the generated playbook data (tokens, contracts, ontology) and the playbook screenshots; writes Markdown + JSON.
 * Run: npm run ds:handoff   (after npm run ds:ontology). ARCHITECTURE §4.5, §8. */
import fs from 'node:fs';
import path from 'node:path';
import { buildGroup } from '../../tokens/scripts/geometry.mjs';

const root = path.resolve(new URL('../../..', import.meta.url).pathname);
const rel = (...p) => path.join(root, ...p);
const readJson = (p) => { const t = fs.readFileSync(rel(p), 'utf8'); return JSON.parse(t.slice(t.indexOf(t.trimStart()[0]))); };
const out = 'docs/dls/handoff-flutter';
const shots = path.join(process.env.HOME, 'Documents/vsp-ui/dls-baselines/pb');

const tokens = readJson('packages/design-system/generated/playbook-tokens.json');
const contracts = readJson('packages/design-system/generated/playbook-contract.json');
const ontology = readJson('packages/design-system/generated/playbook-ontology.json');
const status = readJson('packages/design-system/generated/component-status.json');
const { resolved: layoutValues } = await buildGroup('layout');

/* Components in the DS (Figma DLS groups). Page slug in the playbook when it differs from the id. */
const GROUPS = {
  Actions: ['button', 'text-button', 'icon-button', 'button-group', 'fixed-bottom', 'glass-bar', 'wallet-actions'],
  Forms: ['text-field', 'special-text-field', 'payment-amount', 'text-area', 'search-bar', 'dropdown', 'date-field', 'date-wheel', 'pin-input', 'otp-phone', 'keypad-ios', 'keyboard', 'input'],
  Selections: ['payment-sources', 'checkbox', 'radio', 'toggle', 'chip', 'select-box'],
  Navigation: ['tab', 'segment-tab', 'header', 'stepper'],
  Feedback: ['feedback-state', 'toast-bar', 'inform-message', 'empty-visual'],
  Modals: ['dialog', 'slot-popup', 'tooltip', 'bottom-sheet'],
  Indicator: ['badge', 'label', 'avatar', 'bank-logo'],
  'Interface elements': ['screen', 'terms', 'item-list', 'section', 'card', 'funding-summary', 'pay-bill', 'payment-note'],
  Support: ['skeleton', 'image-frame', 'qr-graphic', 'divider', 'clear-icon'],
};
const PAGE = { 'date-wheel': 'calendar' };
/* Props that only exist because of the web/React build; a Flutter port ignores them. */
const WEB_ONLY = /^(className|style|children|asChild|classNames|wrapperClassName|ref|data-.*)$/;
/* Objects with keys 0,1,2… (font family stacks) become arrays. */
const tidy = (v) => v && typeof v === 'object' ? (Object.keys(v).every((k) => /^\d+$/.test(k)) ? Object.values(v).map(tidy) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tidy(x)]))) : v;
const camel = (s) => s.replace(/[-.]([a-z0-9])/g, (_, c) => c.toUpperCase());
const pascal = (s) => camel(s).replace(/^./, (c) => c.toUpperCase());

fs.mkdirSync(rel(out, 'components'), { recursive: true });

/* ---------- tokens.json: resolved values per theme, Flutter names ---------- */
const THEMES = { 'vp-light': 'vspLight', 'vp-dark': 'vspDark', gsm: 'greenSm' };
const CLASS = { Color: 'VpColors', Spacing: 'VpSpace', Typography: 'VpType', Radius: 'VpRadius', Size: 'VpSize', 'Shadow · Elevation': 'VpShadow', Layout: 'VpLayout', Motion: 'VpMotion' };
const PREFIX = { Color: 'color-', Spacing: 'space-', Typography: 'type-', Radius: 'radius-', Size: 'size-', 'Shadow · Elevation': '', Layout: 'layout-', Motion: '' };
const tokenOut = { themes: Object.values(THEMES), groups: {} };
const flutterName = new Map();
for (const c of tokens) {
  const cls = CLASS[c.name];
  const rows = c.groups.flatMap((g) => g.rows.map((r) => ({ ...r, role: g.name })));
  tokenOut.groups[cls] = rows.map((r) => {
    const name = r.var.slice(5);
    const member = camel(name.startsWith(PREFIX[c.name]) ? name.slice(PREFIX[c.name].length) : name);
    flutterName.set(name, `${cls}.${member}`);
    const modeValues = r.value && 'value' in r.value ? { all: r.value.value } : Object.fromEntries(Object.entries(r.value ?? {}).map(([m, v]) => [THEMES[m], v]));
    const value = c.name === 'Layout' && Object.values(modeValues).some(v => typeof v === 'string' && v.includes('calc('))
      ? { all: `${layoutValues['vp-light'][name]}px` }
      : tidy(modeValues);
    return { token: name, flutter: `${cls}.${member}`, type: r.type, role: r.role, figma: r.figma, description: r.description, value };
  });
}
// Private geometric values used by source screens can also be used by custom
// painters in Flutter, including artwork outside a component's main demo.
const { resolved: radiusValues } = await buildGroup('radius');
const exceptions = readJson('packages/tokens/source/exceptions.tokens.json').x;
const componentRadii = {};
for (const [component, parts] of Object.entries(exceptions)) {
  for (const [name, token] of Object.entries(parts)) {
    if (!/^\{radius\./.test(token.$value)) continue;
    const values = Object.fromEntries(Object.entries(THEMES).map(([mode, theme]) => {
      const ref = token.$extensions?.vp?.modes?.[mode] ?? token.$value;
      const path = ref.slice(1, -1).replaceAll('.', '-');
      return [theme, radiusValues[mode][path]];
    }));
    const unique = new Set(Object.values(values));
    (componentRadii[component] ??= {})[name] = {
      token: `x-${component}-${name}`,
      description: token.$description,
      value: unique.size === 1 ? { all: values.vspLight } : values,
    };
  }
}
tokenOut.componentRadii = componentRadii;
fs.writeFileSync(rel(out, 'tokens.json'), JSON.stringify(tokenOut, null, 1) + '\n');

/* ---------- one Markdown file per component ---------- */
const listRows = [];
for (const [group, ids] of Object.entries(GROUPS)) {
  for (const id of ids) {
    const c = contracts[id];
    if (!c) continue;
    const o = ontology[id];
    const st = status[id];
    const slug = PAGE[id] ?? id;
    const img = path.join(shots, `${slug}.png`);
    const outputImage = rel(out, 'components', `${id}.png`);
    if (fs.existsSync(img)) fs.copyFileSync(img, outputImage);
    const picture = id === 'toast-bar' ? ' · current variants: playbook → Toast Bar' : fs.existsSync(outputImage) ? ` · reference picture: [${id}.png](./${id}.png) (web reference build, all variants)` : '';
    const props = c.props.filter((p) => !WEB_ONLY.test(p.name));
    const callbacks = props.filter((p) => /^on[A-Z]/.test(p.name));
    const plain = props.filter((p) => !/^on[A-Z]/.test(p.name));
    const slots = [...new Set(c.tokens.map((t) => t.slot))];
    const tok = (t) => `\`${t}\`${flutterName.get(t) ? ` → \`${flutterName.get(t)}\`` : t.startsWith('x-') ? ' → private constant' : ''}`;
    let md = `# ${pascal(id)} (\`${id}\`)\n\n${c.purpose}\n\n`;
    md += `Group: ${group} · tier: ${st?.tier ?? ''} · architecture checks ${st ? `${st.pass}/${st.total}` : '—'}${picture}\n\n`;
    md += `## Parts (anatomy)\n\n| Part | Required | Is component |\n|---|---|---|\n${c.anatomy.map((a) => `| \`${a.slot}\` | ${a.required ? 'yes' : 'no'} | ${a.component ? `[${a.component}](./${a.component}.md)` : ''} |`).join('\n')}\n\n`;
    md += `## Parameters\n\n| Name | Type / allowed values | Default | What it changes |\n|---|---|---|---|\n${plain.map((p) => `| \`${p.name}\` | ${(p.type ?? '').replace(/ \| /g, ' · ')} | ${p.default == null ? '' : `\`${p.default}\``} | ${p.description.replace(/\|/g, '/')} |`).join('\n') || '| — | | | |'}\n\n`;
    if (callbacks.length) md += `Callbacks: ${callbacks.map((p) => `\`${p.name}\``).join(', ')}.\n\n`;
    md += `## States and variants\n\n${c.states.map((s) => `\`${s}\``).join(' · ') || '—'}\n\n`;
    md += `A token entry \`part.property@x\` applies only when \`x\` is active; \`x\` is either a state above or a parameter value (e.g. a \`size\` or \`variant\` value). Entries without \`@\` are the default.\n\n`;
    md += `## Tokens by part\n\n`;
    for (const slot of slots) {
      md += `**${slot}**\n\n| Property | When | Token → Flutter | Value (light · dark · GreenSM) |\n|---|---|---|---|\n`;
      md += c.tokens.filter((t) => t.slot === slot).map((t) => `| \`${t.property}\` | ${t.state || 'default'} | ${tok(t.token)} | ${t.value.replace(/\|/g, '/')} |`).join('\n') + '\n\n';
    }
    if (c.spacing.length) md += `## Spacing\n\n| Between | Level | Token → Flutter | Value |\n|---|---|---|---|\n${c.spacing.map((x) => `| ${x.relation} | ${x.level} | ${tok(x.token)} | ${x.value} |`).join('\n')}\n\n`;
    if (o) {
      const rules = Object.entries(o.rules).flatMap(([type, list]) => list.map((r) => `- **${type}** ${r.strength === 'manh' ? '(bắt buộc) ' : ''}${r.rule}${r.related.length ? ` — ${r.related.map((x) => `[${x}](./${x}.md)`).join(', ')}` : ''}`));
      if (rules.length) md += `## Usage rules\n\n${rules.join('\n')}\n\n`;
      const rels = [...Object.entries(o.out).map(([k, v]) => `- ${k} → ${v.map((x) => `[${x}](./${x}.md)`).join(', ')}`), ...Object.entries(o.in).map(([k, v]) => `- used by (${k}) ← ${v.map((x) => `[${x}](./${x}.md)`).join(', ')}`)];
      if (rels.length) md += `## Relations\n\n${rels.join('\n')}\n\n`;
      if (o.shared.length) md += `Shared rules: ${o.shared.join(', ')} (see ../README.md).\n`;
    }
    fs.writeFileSync(rel(out, 'components', `${id}.md`), md);
    listRows.push(`| ${group} | [${pascal(id)}](./components/${id}.md) | ${c.purpose.replace(/\|/g, '/')} |`);
  }
}

/* ---------- README: the entry point for the converting AI ---------- */
const readme = `# VSP DLS → Flutter handoff

This folder is the whole design system, written for an AI or developer who rebuilds it in Flutter. It is generated from the design system's sources (\`npm run ds:handoff\`); do not edit it by hand.

## Read in this order
1. This file (rules and how to convert).
2. \`tokens.json\` — every design token with its resolved value per theme and its Flutter name.
3. \`components/{id}.md\` — one file per component: parts, parameters, states, which token paints which part, spacing, usage rules, relations; \`components/{id}.png\` shows every variant of the web reference build. Build Base components before the Composites that contain them.

## Themes
Three themes, same token names: \`vspLight\`, \`vspDark\`, \`greenSm\` (the GreenSM brand). Implement each token group as a \`ThemeExtension\` (\`VpColors\`, \`VpSpace\`, \`VpType\`, \`VpRadius\`, \`VpSize\`, \`VpShadow\`, \`VpLayout\`, \`VpMotion\`) with one instance per theme. Values without a theme split (\`value.all\`) are the same in every theme. Sizes are logical pixels (\`px\` = Flutter logical pixel). Colours with 8 hex digits carry alpha in the last two digits (\`#RRGGBBAA\` → \`Color(0xAARRGGBB)\`).

## Token rules
- Components use only these tokens. Never hard-code a number or colour.
- A token named \`x-{component}-{name}\` in a component file is a one-off value of that component: make it a private constant inside that widget. Named artwork and device-frame radii are listed by owner under \`componentRadii\` in \`tokens.json\` in logical pixels.
- Typography tokens (\`type-…\`) are one \`TextStyle\` each (family, size, line height, weight, letter spacing); Flutter \`height\` = line height ÷ font size.

## How to read a component file
- **Parts** are the pieces of the widget, in visual order. A part marked "Is component" is another DLS component.
- **Tokens by part**: \`fill\` = background colour · \`stroke\` / \`stroke-width\` = border colour / width · \`radius\`  = corner radius · \`min-font-size\` = lower bound when fitting text · \`text\` = text style · \`text-color\`, \`icon-color\` · \`icon-size\`, \`size\`, \`width\`, \`height\`, \`min-height\`, \`min-width\` · \`padding-inline\` (start/end) / \`padding-block\` (top/bottom) · \`gap\` = space between the part's children · \`shadow\` · \`opacity\` · \`motion\` = duration/curve of the state change.
- **When** = the state or parameter value in which the entry applies; "default" applies otherwise. Apply the default first, then each matching override.
- **Spacing** lists the gap between two named things and its token.
- Web-only parameters (class names, style, children) are already removed; \`on…\` callbacks are listed separately.

## Flutter mapping
| Contract | Flutter |
|---|---|
| \`fill\` | \`BoxDecoration.color\` |
| \`stroke\`, \`stroke-width\` | \`Border.all(color:, width:)\` |
| \`radius\` | \`BorderRadius.circular\`; the design uses smooth (squircle) corners where noticeable — \`ContinuousRectangleBorder\` or a squircle package |
| \`text\`, \`text-color\` | \`TextStyle\` + \`copyWith(color:)\` |
| \`padding-inline\`, \`padding-block\` | \`EdgeInsetsDirectional.symmetric(horizontal:, vertical:)\` |
| \`gap\` | \`Row\`/\`Column\` \`spacing:\` or \`SizedBox\` |
| \`size\`, \`min-height\` | \`SizedBox\` / \`ConstrainedBox\` |
| \`shadow\` | \`BoxDecoration.boxShadow\` |
| \`motion\` | \`AnimatedContainer(duration:, curve:)\` |
| states (pressed, focused, disabled, error…) | \`WidgetState\` + \`WidgetStateProperty\`, or explicit parameters |

## Fixed product rules
- **Icons**: Hugeicons only (Flutter package \`hugeicons\`), as in the Figma DLS — Stroke style by default, Solid for an active or main item. No Material/Cupertino icons in DS components.
- **Money**: always the letter đ attached to the number: \`500.000đ\` — never \`₫\`, never a space, never VND. Thousands separated by dots.
- **Language**: copy is Vietnamese; usage rules are written in Vietnamese.
- **Touch target** ≥ 44 logical px (\`VpSize.touchTarget\`).
- **Glass material** (Glass Bar blur/lens) is not tokenised: reproduce it with \`BackdropFilter\` visually from the picture.

## Shared rules
- R-no-hardcode — all spacing, colour, type, radius and shadow come from tokens.
- R-tier-dependency — components use Semantic tokens (this file's tokens), never raw values.
- R-spacing-scale — spacing only from the scale.
- R-spacing-proximity — space inside a group ≤ space between groups.
- R-one-primary — at most one primary button per screen.
- R-touch-target — touch target ≥ 44.
- R-icon-set — Hugeicons only.

## Known gaps (read before converting)
- Some token entries use \`@…\` for a **parameter value** rather than a state (e.g. Button \`@compact\` = \`size: 32\`, \`@regular\` = \`size: 40\`); infer from the component's parameters and picture.
- **Layout direction** (row vs column, alignment) is not in the contract yet: take it from the picture.
- Behaviour beyond styling (focus order, keyboard, animation choreography) is described only in usage rules where present.

## Components
| Group | Component | Purpose |
|---|---|---|
${listRows.join('\n')}
`;
fs.writeFileSync(rel(out, 'README.md'), readme);
console.log(`handoff: ${listRows.length} components, ${Object.values(tokenOut.groups).reduce((n, g) => n + g.length, 0)} tokens → ${out}`);
