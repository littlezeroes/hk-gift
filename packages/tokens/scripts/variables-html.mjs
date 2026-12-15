/* Reads source/*.tokens.json and writes generated/variables.html for token review.
 * Implements ARCHITECTURE §3 and §7; --check verifies the deterministic HTML output. */
import { readFile, readdir } from 'node:fs/promises';

import { collect } from './lib/color-source.mjs';
import { writeGenerated } from './lib/write-generated.mjs';

const source = new URL('../source/', import.meta.url);
const out = new URL('../generated/variables.html', import.meta.url);
const files = (await readdir(source)).filter((file) => file.endsWith('.tokens.json')).sort();
const all = new Map();
for (const file of files) {
  const doc = JSON.parse(await readFile(new URL(file, source), 'utf8'));
  for (const [path, token] of collect(doc)) {
    all.set(path, token);
  }
}

const isRef = (value) => typeof value === 'string' && /^\{[^}]+\}$/.test(value);
const refName = (value) => value.slice(1, -1);
function resolve(value, mode, depth = 0) {
  if (depth > 8) return value;
  if (isRef(value)) {
    const token = all.get(refName(value));
    if (!token) return value;
    return resolve(modeValue(token, mode), mode, depth + 1);
  }
  if (value && typeof value === 'object' && !Array.isArray(value))
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, resolve(child, mode, depth + 1)])
    );
  return value;
}
function modes(token) {
  return token.$extensions?.vp?.modes ?? null;
}
function modeValue(token, mode) {
  const modeValues = modes(token);
  if (modeValues && mode && modeValues[mode] !== undefined) {
    const modeValueOverride = modeValues[mode];
    return modeValueOverride &&
      typeof modeValueOverride === 'object' &&
      !Array.isArray(modeValueOverride) &&
      typeof token.$value === 'object'
      ? { ...token.$value, ...modeValueOverride }
      : modeValueOverride;
  }
  return token.$value;
}

/* Collections giống Figma: tên, bộ lọc token, các mode (cột). */
const COLLECTIONS = [
  {
    id: 'primitives',
    name: 'Primitives · màu gốc',
    filter: (path) => path.startsWith('palette.'),
    modes: [null],
    modeNames: ['Giá trị'],
  },
  {
    id: 'color',
    name: 'Color · theo vai trò',
    filter: (path) => path.startsWith('color.'),
    modes: ['vp-light', 'vp-dark', 'gsm'],
    modeNames: ['VP Light', 'VP Dark', 'GSM'],
  },
  {
    id: 'spacing',
    name: 'Spacing',
    filter: (path) => path.startsWith('space.'),
    modes: [null],
    modeNames: ['Giá trị'],
  },
  {
    id: 'typography',
    name: 'Typography',
    filter: (path) => path.startsWith('type.'),
    modes: [null, 'gsm'],
    modeNames: ['VP', 'GSM'],
  },
  {
    id: 'font',
    name: 'Font · giá trị gốc',
    filter: (path) => path.startsWith('font.'),
    modes: [null],
    modeNames: ['Giá trị'],
  },
  {
    id: 'radius',
    name: 'Radius',
    filter: (path) => path.startsWith('radius.'),
    modes: [null, 'gsm'],
    modeNames: ['VP', 'GSM'],
  },
  {
    id: 'size',
    name: 'Size',
    filter: (path) => path.startsWith('size.'),
    modes: [null],
    modeNames: ['Giá trị'],
  },
  {
    id: 'shadow',
    name: 'Shadow · elevation',
    filter: (path) => path.startsWith('shadow.') || path.startsWith('elevation.'),
    modes: [null],
    modeNames: ['Giá trị'],
  },
  {
    id: 'layout',
    name: 'Layout',
    filter: (path) => path.startsWith('layout.'),
    modes: [null],
    modeNames: ['Giá trị'],
  },
];

const esc = (text) =>
  String(text).replace(
    /[&<>"]/g,
    (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[character])
  );
function cell(token, mode) {
  const raw = modeValue(token, mode);
  const value = resolve(raw, mode);
  const alias = isRef(raw) ? `<span class="alias">${esc(refName(raw).replace(/\./g, '/'))}</span>` : '';
  if (token.$type === 'color') {
    const alpha = token.$extensions?.vp?.alpha;
    return `<span class="sw" style="--c:${esc(value)}"></span>${alias}<span class="v">${esc(value)}${
      alpha && typeof alpha === 'object' && mode && alpha[mode] != null
        ? ` · ${Math.round(alpha[mode] * 100)}%`
        : ''
    }</span>`;
  }
  if (token.$type === 'typography' && value && typeof value === 'object') {
    const family = Array.isArray(value.fontFamily)
      ? value.fontFamily[0]
      : String(value.fontFamily ?? '').split(',')[0];
    const px = (value) => (typeof value === 'string' ? value : `${value}px`);
    return `<span class="type" style="font-size:${Math.min(
      parseFloat(value.fontSize) || 14,
      28
    )}px;font-weight:${esc(value.fontWeight)}">Aa</span><span class="v">${esc(
      parseFloat(value.fontSize)
    )}/${esc(parseFloat(value.lineHeight))} · ${esc(value.fontWeight)} · ${esc(
      px(value.letterSpacing ?? 0)
    )} · ${esc(family.replace(/var\([^,]*,\s*|"|\)/g, ''))}</span>`;
  }
  if (token.$type === 'shadow' && value && typeof value === 'object') {
    const list = Array.isArray(value) ? value : [value];
    const css = list
      .map(
        (shadow) =>
          `${px(shadow.offsetX)} ${px(shadow.offsetY)} ${px(shadow.blur)} ${px(shadow.spread ?? 0)} ${
            shadow.color
          }`
      )
      .join(', ');
    function px(value) {
      return typeof value === 'string' ? value : `${value ?? 0}px`;
    }
    return `<span class="shadow" style="box-shadow:${esc(css)}"></span>${alias}<span class="v">${esc(
      css
    )}</span>`;
  }
  const shown = typeof value === 'object' ? JSON.stringify(value) : value;
  const bar =
    token.$type === 'dimension' && /^\d+(\.\d+)?px$/.test(String(value)) && parseFloat(value) <= 400
      ? `<span class="bar" style="width:${Math.min(parseFloat(value), 120)}px"></span>`
      : '';
  return `${bar}${alias}<span class="v">${esc(shown)}</span>`;
}

const sections = [];
const nav = [];
for (const collection of COLLECTIONS) {
  const collectionTokens = [...all].filter(([path]) => collection.filter(path));
  if (!collectionTokens.length) {
    nav.push(`<a class="off" href="#${collection.id}">${esc(collection.name)} <b>0</b></a>`);
    continue;
  }
  nav.push(`<a href="#${collection.id}">${esc(collection.name)} <b>${collectionTokens.length}</b></a>`);
  const groups = new Map();
  for (const [path, token] of collectionTokens) {
    const parts = path.split('.');
    const group = parts.slice(0, Math.max(1, parts.length - 1)).join(' / ');
    (groups.get(group) ?? groups.set(group, []).get(group)).push([parts.at(-1), path, token]);
  }
  const rows = [...groups]
    .map(
      ([group, items]) =>
        `<tr class="grp"><td colspan="${collection.modes.length + 1}">${esc(group)} <span>${
          items.length
        }</span></td></tr>` +
        items
          .map(
            ([leaf, path, token]) =>
              `<tr><td class="name" title="${esc(token.$description ?? '')}">${esc(leaf)}<small>${esc(
                token.$description ?? ''
              )}</small></td>${collection.modes.map((mode) => `<td>${cell(token, mode)}</td>`).join('')}</tr>`
          )
          .join('')
    )
    .join('');
  sections.push(
    `<section id="${collection.id}"><h2>${esc(collection.name)} <span>${
      collectionTokens.length
    } biến</span></h2><div class="tbl"><table><thead><tr><th>Tên</th>${collection.modeNames
      .map((name) => `<th>${esc(name)}</th>`)
      .join('')}</tr></thead><tbody>${rows}</tbody></table></div></section>`
  );
}

const html = `<!-- /* GENERATED — do not edit */ -->
<meta charset="utf-8">
<title>VP Variables</title>
<meta name="claude:viewport-fit-sides" content="cover">
<!-- GENERATED from packages/tokens/source/*.tokens.json by scripts/variables-html.mjs — do not edit -->
<style>
:root{
  --bg:#f5f5f4;
  --panel:#ffffff;
  --ink:#18181b;
  --muted:#71717a;
  --line:#e7e5e4;
  --hl:#f4f4f5;
  --chip:#eef2ff;
  --chip-ink:#3730a3;
  --accent:#0d99ff
}

@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
  --bg:#18181b;
  --panel:#202024;
  --ink:#f4f4f5;
  --muted:#a1a1aa;
  --line:#2f2f35;
  --hl:#27272a;
  --chip:#28284a;
  --chip-ink:#c7d2fe;
  --accent:#4cb3ff;
  color-scheme:dark
}

}

:root[data-theme="dark"]{
  --bg:#18181b;
  --panel:#202024;
  --ink:#f4f4f5;
  --muted:#a1a1aa;
  --line:#2f2f35;
  --hl:#27272a;
  --chip:#28284a;
  --chip-ink:#c7d2fe;
  --accent:#4cb3ff;
  color-scheme:dark
}

*{
  box-sizing:border-box
}
body{
  background:var(--bg);
  color:var(--ink);
  font:13px/1.45 Inter,system-ui,-apple-system,"Segoe UI",sans-serif
}

.app{
  display:grid;
  grid-template-columns:240px minmax(0,1fr);
  min-height:100vh
}

aside{
  position:sticky;
  top:0;
  align-self:start;
  height:100vh;
  overflow:auto;
  background:var(--panel);
  border-right:1px solid var(--line);
  padding:16px 12px max(16px,env(safe-area-inset-left,0px))
}

aside h1{
  font-size:15px;
  margin:0 0 4px
}
aside p{
  color:var(--muted);
  margin:0 0 14px;
  font-size:12px
}

aside a{
  display:flex;
  justify-content:space-between;
  gap:8px;
  padding:7px 10px;
  border-radius:6px;
  color:var(--ink);
  text-decoration:none
}
aside a:hover{
  background:var(--hl)
}
aside a b{
  color:var(--muted);
  font-weight:500
}
aside a.off{
  opacity:.45
}

main{
  padding:20px max(16px,env(safe-area-inset-right,0px)) 80px 24px;
  min-width:0;
  display:flex;
  flex-direction:column;
  gap:28px
}

h2{
  font-size:16px;
  margin:0 0 10px
}
h2 span{
  color:var(--muted);
  font-weight:400;
  font-size:13px
}

.tbl{
  overflow-x:auto;
  background:var(--panel);
  border:1px solid var(--line);
  border-radius:10px
}

table{
  border-collapse:collapse;
  width:100%;
  min-width:640px
}
th,td{
  text-align:left;
  padding:7px 12px;
  border-bottom:1px solid var(--line);
  vertical-align:middle;
  white-space:nowrap
}

th{
  font-weight:600;
  color:var(--muted);
  font-size:12px;
  position:sticky;
  top:0;
  background:var(--panel)
}

tr.grp td{
  background:var(--hl);
  font-weight:600;
  font-size:12px
}
tr.grp span{
  color:var(--muted);
  font-weight:400;
  margin-left:6px
}

td.name{
  white-space:normal;
  min-width:180px
}
td.name small{
  display:block;
  color:var(--muted);
  font-size:11px;
  max-width:340px;
  white-space:normal
}

.sw{
  display:inline-block;
  width:18px;
  height:18px;
  border-radius:4px;
  background:var(--c);
  border:1px solid var(--line);
  vertical-align:middle;
  margin-right:6px;
  background-image:linear-gradient(var(--c),var(--c)),repeating-conic-gradient(#ccc 0 25%,#fff 0 50%);
  background-size:auto,8px 8px
}

.alias{
  display:inline-block;
  background:var(--chip);
  color:var(--chip-ink);
  border-radius:4px;
  padding:1px 6px;
  font-size:11.5px;
  margin-right:6px;
  vertical-align:middle
}

.v{
  color:var(--muted);
  font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
  font-size:11.5px;
  vertical-align:middle
}

.bar{
  display:inline-block;
  height:8px;
  background:var(--accent);
  border-radius:2px;
  vertical-align:middle;
  margin-right:8px
}

.type{
  display:inline-block;
  min-width:34px;
  font-family:Inter,system-ui,sans-serif;
  vertical-align:middle;
  margin-right:8px;
  color:var(--ink)
}

.shadow{
  display:inline-block;
  width:36px;
  height:22px;
  border-radius:6px;
  background:#fff;
  vertical-align:middle;
  margin:6px 10px 6px 0
}

@media(max-width:760px){
  .app{
  grid-template-columns:1fr
}
aside{
  position:static;
  height:auto
}

}

</style>
<div class="app"><aside><h1>VP Variables</h1><p>Tạo từ ${
  files.length
} file nguồn token. Mỗi cột là một mode.
Chip tím là biến được tham chiếu, như alias trong Figma.</p>
<nav>${nav.join(
  ''
)}</nav></aside><main>${sections.join('')}</main></div>
`;
await writeGenerated(out, html, process.argv.includes('--check'));
console.log(`variables.html: ${all.size} tokens from ${files.length} sources`);
