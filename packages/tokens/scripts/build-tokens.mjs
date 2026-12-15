// Generates src/tokens/generated.ts from tokens/figma.json — the verified snapshot of Figma VSP-DLS
// (KzwbNKTQUkX6xnRSJhx411). Every Figma variable, text style and effect style becomes a token.
// Then tokens/overrides.json (the CODE OVERRIDE LAYER) is applied on top: rule fixes that Figma does not have
// yet (kind variable / new). Each applied id is listed in the generated header; gate:tokens checks them.
// Names are the camelCase Figma paths (same rule as vsp-tokens/tool/build.py → Flutter).
//
//   npm run tokens          then   npm run gate:tokens   (independent check against the snapshot)
//
// Never edit src/tokens/generated.ts by hand.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const F = JSON.parse(fs.readFileSync(path.join(root, 'tokens/figma.json'), 'utf8'));
const ovFile = path.join(root, 'tokens/overrides.json');
const OV = fs.existsSync(ovFile) ? JSON.parse(fs.readFileSync(ovFile, 'utf8')).overrides ?? [] : [];

/* ── override layer (tokens/overrides.json) → patched copy of the Figma collections ── */
const MODE_INDEX = { light: 0, dark: 1, gsm: 2 };
const applied = [];
for (const o of OV) {
  if (o.kind === 'component') continue; // component bindings change no token value (see the component source)
  if (o.collection === 'Global Themes') {
    const vars = F['Global Themes'].vars;
    if (o.new) {
      if (vars[o.token]) throw new Error(`${o.id}: ${o.token} already exists in Figma — use kind "variable"`);
      const missing = Object.keys(MODE_INDEX).filter((m) => !(m in (o.values ?? {})));
      if (missing.length) throw new Error(`${o.id}: new token needs a value in every mode (missing ${missing.join(', ')})`);
      vars[o.token] = Object.keys(MODE_INDEX).map((m) => o.values[m]);
    } else {
      if (!vars[o.token]) throw new Error(`${o.id}: ${o.token} is not a Figma Global Themes variable`);
      vars[o.token] = [...vars[o.token]];
      for (const [m, v] of Object.entries(o.values ?? {})) {
        if (!(m in MODE_INDEX)) throw new Error(`${o.id}: unknown mode ${m}`);
        vars[o.token][MODE_INDEX[m]] = v;
      }
    }
  } else if (o.collection === 'Radius') {
    const k = o.token.replace(/^Radius\//, '');
    if (F.Radius.vars[k] && !o.new) F.Radius.vars[k] = [o.value];
    else if (F.Radius.vars[k]) throw new Error(`${o.id}: Radius/${k} already exists in Figma`);
    else F.Radius.vars[k] = [o.value];
  } else if (o.collection === 'Effect styles') {
    if (F.effectStyles.some(([n]) => n === o.token)) throw new Error(`${o.id}: effect style ${o.token} already exists in Figma`);
    F.effectStyles.push([o.token, o.value]);
  } else throw new Error(`${o.id}: unsupported collection ${o.collection}`);
  applied.push(o.id);
}

export function camel(p) {
  const parts = p.replace('1,5', '1_5').split(/[^a-zA-Z0-9]+/).filter(Boolean);
  return parts[0].toLowerCase() + parts.slice(1).map((s) => (/^\d+$/.test(s) ? s : s[0].toUpperCase() + s.slice(1).toLowerCase())).join('');
}
const ident = (k) => (/^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k));
const numKey = (k) => (/^\d/.test(k) ? `s${k}` : k);

/* ── colour resolution (alias chains + alias with opacity) ── */
const prim = F['Primitive Colors'].vars;
const themeVars = F['Global Themes'].vars;
const MODES = { light: 0, dark: 1, gsm: 2 };
function color(v, mode, depth = 0) {
  if (depth > 10) throw new Error('alias loop');
  if (v && typeof v === 'object' && 'alias' in v) {
    const base = color(`{${v.alias}}`, mode, depth + 1).slice(0, 7);
    return base + Math.round(v.opacity * 255).toString(16).padStart(2, '0');
  }
  if (typeof v === 'string' && v.startsWith('{')) {
    const name = v.slice(1, -1);
    if (prim[name]) return color(prim[name][0], 0, depth + 1);
    if (themeVars[name]) return color(themeVars[name][mode], mode, depth + 1);
    throw new Error(`unknown alias ${name}`);
  }
  return String(v).toLowerCase();
}
const isColor = (vals) => vals.every((x) => (typeof x === 'string' && (x.startsWith('#') || x.startsWith('{'))) || (x && typeof x === 'object'));

const palette = Object.fromEntries(Object.entries(prim).map(([k, v]) => [camel(k), color(v[0], 0)]));
const themes = {};
const metrics = {};
for (const [id, m] of Object.entries(MODES)) {
  themes[id] = {};
  metrics[id] = {};
  for (const [name, vals] of Object.entries(themeVars)) {
    const target = isColor(vals) ? themes[id] : metrics[id];
    let key = camel(name);
    while (key in target) key += 'Alt'; // e.g. "Brand subtle" and "Brand-subtle" both camel to brandSubtle (same as build.py)
    target[key] = isColor(vals) ? color(vals[m], m) : vals[m];
  }
}

/* ── spacing / radius ── */
const spVars = F.Spacing.vars;
const legacySet = new Set(F.Spacing.legacy ?? []);
const num = (v, vars) => (typeof v === 'string' && v.startsWith('{') ? num(vars[v.slice(1, -1)][0], vars) : v);
const space = {};
const spaceLegacy = {};
for (const [k, v] of Object.entries(spVars)) (legacySet.has(k) ? spaceLegacy : space)[numKey(camel(k))] = num(v[0], spVars);
const radius = Object.fromEntries(Object.entries(F.Radius.vars).map(([k, v]) => [/^\d+$/.test(k) ? `r${k}` : k, v[0]]));

/* ── typography ── */
const ty = F.Typography.vars;
const fontFamily = { vsp: {}, gsm: {} };
const fontSize = {};
const lineHeight = {};
for (const [k, v] of Object.entries(ty)) {
  if (typeof v[0] === 'string' && ['heading', 'title', 'body', 'caption'].includes(k)) { fontFamily.vsp[k] = v[0]; fontFamily.gsm[k] = v[1]; }
  else if (k.endsWith(' 2')) lineHeight[k.replace(' 2', '')] = v[0];
  else if (typeof v[0] === 'number') fontSize[k.replace('1,5', '1.5')] = v[0];
}
const fontWeightName = Object.fromEntries(['semibold', 'medium', 'regular'].filter((k) => ty[k]).map((k) => [k, ty[k][0]]));
const FAMILY = { Inter: 'Inter', 'Google Sans Flex': 'GoogleSansFlex' };
const WEIGHT = { 'Semi Bold': ['600', '600SemiBold'], Medium: ['500', '500Medium'], Regular: ['400', '400Regular'], Bold: ['700', '700Bold'] };
function textSet(brand) {
  const out = {};
  for (const [name, family, style, size, lh, lsRaw] of F.textStyles) {
    const [fontWeight, suffix] = WEIGHT[style];
    const fam = brand === 'gsm' ? fontFamily.gsm.title : family; // Figma binds every style's family to the Typography mode
    const ls = typeof lsRaw === 'string' && lsRaw.endsWith('%') ? (parseFloat(lsRaw) / 100) * size : Number(lsRaw) || 0;
    out[camel(name)] = { fontFamily: `${FAMILY[fam]}_${suffix}`, fontWeight, fontSize: size, lineHeight: lh, letterSpacing: Math.round(ls * 1000) / 1000 };
  }
  return out;
}
const text = textSet('vsp');
const textGsm = textSet('gsm');

/* ── effects ── */
const elevation = {};
for (const [name, effects] of F.effectStyles) {
  const shadows = effects.filter((e) => e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW');
  const blur = effects.find((e) => e.type === 'GLASS' || e.type === 'BACKGROUND_BLUR');
  elevation[camel(name.replace(/^Elevation\//, ''))] = {
    boxShadow: shadows.map((e) => `${e.type === 'INNER_SHADOW' ? 'inset ' : ''}${e.x}px ${e.y}px ${e.blur}px ${e.spread}px ${e.color}`).join(', '),
    ...(blur ? { backdropBlur: blur.blur } : {}),
  };
}

/* ── emit ── */
const obj = (o, ind = 2) => '{\n' + Object.entries(o).map(([k, v]) => `${' '.repeat(ind)}${ident(k)}: ${v && typeof v === 'object' ? obj(v, ind + 2) : JSON.stringify(v)},`).join('\n') + `\n${' '.repeat(ind - 2)}}`;
const out = `/* GENERATED by scripts/build-tokens.mjs from tokens/figma.json (Figma VSP-DLS ${F._meta.file}, exported ${F._meta.exported})
   + tokens/overrides.json (code override layer, ${applied.length} applied: ${applied.join(', ') || 'none'}).
   Do not edit by hand. Run \`npm run tokens\`, then \`npm run gate:tokens\`. */

/** Override ids from tokens/overrides.json applied on top of Figma (component-kind entries change no token). */
export const appliedOverrides = ${JSON.stringify(applied)} as const;

/** Primitive Colors — never use directly in components (Figma rule); semantic \`themes\` only. */
export const palette = ${obj(palette)} as const;

/** Global Themes colours per mode: VSP Light / VSP Dark / GreenSM. */
export const themes = ${obj(themes)} as const;

/** Global Themes non-colour variables per mode (Button shape, brand flags…). */
export const themeMetrics = ${obj(metrics)} as const;

export type ThemeName = keyof typeof themes;
export type ColorToken = keyof typeof themes.light;
export type MetricToken = keyof typeof themeMetrics.light;

/** Spacing (4px rule + semantic aliases + raw scale). */
export const space = ${obj(space)} as const;

/** Figma "Legacy · off the 4px grid — prefer space/*". Exported for completeness; the lint gate forbids them. */
export const spaceLegacy = ${obj(spaceLegacy)} as const;

export const radius = ${obj(radius)} as const;

/** Typography collection: font family per brand mode, size and line-height scales. */
export const fontFamily = ${obj(fontFamily)} as const;
export const fontSize = ${obj(fontSize)} as const;
export const lineHeight = ${obj(lineHeight)} as const;
export const fontWeightName = ${obj(fontWeightName)} as const;

/** Text styles, VSP brand (Inter). */
export const text = ${obj(text)} as const;

/** Text styles, GreenSM brand (Google Sans Flex, from the Typography GreenSM mode). */
export const textGsm = ${obj(textGsm)} as const;

export type TextToken = keyof typeof text;

/** Effect styles (Elevation/*, VSP glass) as RN boxShadow strings. */
export const elevation = ${obj(elevation)} as const;
export type ElevationToken = keyof typeof elevation;
`;
fs.mkdirSync(path.join(root, 'src/tokens'), { recursive: true });
fs.writeFileSync(path.join(root, 'src/tokens/generated.ts'), out);
const n = (o) => Object.keys(o).length;
console.log(`overrides: ${applied.length} applied (${applied.join(', ')})`);
console.log(`tokens: palette ${n(palette)} · theme colours ${n(themes.light)}×3 · metrics ${n(metrics.light)}×3 · space ${n(space)} (+${n(spaceLegacy)} legacy) · radius ${n(radius)} · type scale ${n(fontSize)}+${n(lineHeight)} · text ${n(text)}×2 brands · elevation ${n(elevation)}`);
