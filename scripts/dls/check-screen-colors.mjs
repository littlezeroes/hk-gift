/** Audit CSS paints, Tailwind arbitrary values and TypeScript model/template colors. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const postcss = require('postcss');
const cssValues = require('next/dist/compiled/postcss-value-parser');
const root = fileURLToPath(new URL('../../', import.meta.url));
const roots = ['app', 'apps', 'registry', 'packages/design-system/components', 'packages/design-system/src'];
const snapshots = new Set(['archive', 'docs', '_pre-dls-backup', '_sentence-backup']);
const color = /#(?:[a-f\d]{8}|[a-f\d]{6}|[a-f\d]{4}|[a-f\d]{3})(?![a-z\d])|(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab|color)\(\s*(?:[.\d+-]|(?:srgb(?:-linear)?|display-p3)\s+[.\d+-])/i;
const details = [];
const knownColors = new Set();
const collections = {};
for (const [name, file] of Object.entries({
  shared: 'packages/tokens/source/color.tokens.json',
  referenceProfiles: 'packages/tokens/source/profiles/reference-colors.json',
})) {
  const source = JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  const counts = { pigments: 0, roles: 0 };
  function collect(node, key, group) {
    for (const [field, item] of Object.entries(node)) {
      if (field.startsWith('$')) continue;
      const next = key + '-' + field;
      if (item.$type === 'color') {
        knownColors.add(next);
        counts[group]++;
      } else if (typeof item === 'object') collect(item, next, group);
    }
  }
  collect(source.palette, '--vp-palette', 'pigments');
  collect(source.color, '--vp-color', 'roles');
  collections[name] = counts;
}
const totals = { files: 0, css: 0, ts: 0, generatedSources: 0, propertyInitializers: 0, svgArtwork: 0, canvasAndShader: 0, referenceData: 0, diagnostics: 0, unresolved: 0 };
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
function report(file, line, kind, value) {
  totals[kind]++;
  if (kind === 'unresolved' || process.argv.includes('--details')) {
    details.push({ file, line, kind, sample: value.slice(0, 120).replace(/\s+/g, ' ') });
  }
}

function stylesheet(file, source) {
  let sheet;
  try { sheet = postcss.parse(source); }
  catch (error) { report(file, error.line || 1, 'unresolved', error.reason); return; }
  sheet.walkDecls((declaration) => {
    cssValues(declaration.value).walk((node) => {
      if (node.type === 'function' && /^(?:url|image-set|-webkit-image-set)$/i.test(node.value)) return false;
      if (node.type !== 'word' && node.type !== 'function') return;
      const raw = node.type === 'function' ? cssValues.stringify(node) : node.value;
      if (!color.test(raw)) return;
      // Check nested functions at their leaves so var() fallbacks and gradient stops are attributed precisely.
      if (node.type === 'function' && !color.test(node.value + '(' + (node.nodes?.[0]?.value ?? ''))) return;
      const descriptor = declaration.prop === 'initial-value' && declaration.parent.name === 'property';
      report(file, declaration.source.start.line, descriptor ? 'propertyInitializers' : 'unresolved', declaration.prop + ': ' + raw);
      return false;
    });
  });
}

function context(node, ast) {
  const owners = new Set();
  let jsxTag;
  let attr;
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (ts.isJsxAttribute(parent) && !attr) attr = parent.name.getText(ast);
    if (!jsxTag && (ts.isJsxSelfClosingElement(parent) || ts.isJsxOpeningElement(parent))) jsxTag = parent.tagName.getText(ast);
    if (parent.name && (ts.isVariableDeclaration(parent) || ts.isPropertyAssignment(parent) || ts.isFunctionDeclaration(parent))) {
      owners.add(parent.name.getText(ast).replace(/^['"]|['"]$/g, ''));
    }
  }
  return { owners, attr, jsxTag };
}

function scriptColorKind(file, raw, { owners, attr, jsxTag }) {
  if (/^(?:path|rect|circle|line|ellipse|polygon|polyline|stop|feFlood|feDropShadow|feDiffuseLighting|feSpecularLighting|g)$/.test(jsxTag)
      && /^(?:stroke|fill|stopColor|floodColor|lightingColor)$/.test(attr)) return 'svgArtwork';
  if (file.endsWith('/rank/badge.tsx') && owners.has('METAL')) return 'svgArtwork';
  if (file.endsWith('/prism-theme.ts') && owners.has('moteColours')) return 'canvasAndShader';
  if (file.endsWith('/vinpay-header-backdrop.tsx') && (['TIER_COLORS', 'TIER_ACCENTS', 'tierShader', 'colors'].some(k => owners.has(k))
      || ['MeshGradient', 'ShaderBackdrop'].includes(jsxTag) || owners.has('hex'))) return 'canvasAndShader';
  if (/\/(?:search-prism-renderer|scheme-bg|glass-png)\.ts$/.test(file)) return 'canvasAndShader';
  if (file.endsWith('/bg-png.ts') && !owners.has('pageBackground')) return 'canvasAndShader';
  if (file.endsWith('/shader-backdrop.tsx') && (owners.has('ShaderBackdrop') || owners.has('lit'))) return 'canvasAndShader';
  if (jsxTag === 'ShaderBackdrop' && file.endsWith('/sumeria/vsp/client.tsx')) return 'canvasAndShader';
  if (file.endsWith('/neon-card-flight/page.tsx') && (owners.has('speedLines') || owners.has('accents'))) return 'canvasAndShader';
  if (file.endsWith('/points-sculpture.tsx') && /^(?:color|args)$/.test(attr)) return 'canvasAndShader';
  if (file.endsWith('/articulated-graphic.tsx') && (owners.has('BLUE') || /rgba\(0,122,255,/.test(raw))) return 'canvasAndShader';
  if (file.endsWith('/pattern-lab/pattern-lab.tsx') && ['paintFoil', 'toRgb', 'exportArt'].some(k => owners.has(k))) return 'canvasAndShader';
  if (file.endsWith('/visual-system/data.ts') && (owners.has('COLOR_KITS') || owners.has('assets'))) return 'referenceData';
  if (file.endsWith('/machinex-style/page.tsx') && owners.has('hex')) return 'referenceData';
  if (file.endsWith('/raffle-drum.tsx') && raw === 'Đã nhận · #0847') return 'referenceData';
  if (file.endsWith('/component-standards/page.tsx') && (owners.has('expected') || owners.has('ok'))) return 'diagnostics';
  if (file.endsWith('/rest-classes.ts') && /\[stroke=['"]#|\[fill=['"]#/.test(raw)) return 'diagnostics';
  return 'unresolved';
}

function script(file, source) {
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  function visit(node) {
    const isText = ts.isStringLiteralLike(node) || [ts.SyntaxKind.TemplateHead, ts.SyntaxKind.TemplateMiddle, ts.SyntaxKind.TemplateTail].includes(node.kind);
    if (isText) {
      // url() is an image or fragment reference. Comments can quote original colors as spec evidence.
      const value = node.text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/url\(\s*(?:'[^']*'|"[^"]*"|[^()]*)\s*\)/gi, '');
      if (color.test(value)) {
        report(file, ast.getLineAndCharacterOfPosition(node.getStart(ast)).line + 1, scriptColorKind(file, value, context(node, ast)), value);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
}

function walk(dir) {
  const entries = fs.readdirSync(path.join(root, dir), { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const file = path.posix.join(dir, entry.name);
    if (entry.isDirectory() && !snapshots.has(entry.name)) { walk(file); continue; }
    if (!entry.isFile() || !/\.(?:tsx?|css)$/.test(file)) continue;
    totals.files++;
    let source = read(file);
    if (file === 'app/(vinclub)/vsp-tokens.css') {
      const generated = source.indexOf('/* GENERATED');
      if (generated >= 0) { totals.generatedSources++; source = source.slice(0, generated); }
    } else if (file === 'app/dls-bridge.css' || /\/\*\s*(?:GENERATED|AUTO-GENERATED)\b/i.test(source.slice(0, 220))) {
      totals.generatedSources++;
      continue;
    }
    for (const match of source.matchAll(/--vp-(?:color|palette)-[\w-]+/g)) {
      if (!knownColors.has(match[0])) {
        const line = source.slice(0, match.index).split('\n').length;
        report(file, line, 'unresolved', 'Unregistered DLS color: ' + match[0]);
      }
    }
    if (file.endsWith('.css')) { totals.css++; stylesheet(file, source); }
    else { totals.ts++; script(file, source); }
  }
}
for (const dir of roots) walk(dir);

if (process.argv.includes('--json')) console.log(JSON.stringify({ totals, collections, details }, null, 2));
else {
  console.log('Screen colors', totals);
  console.log('DLS color collections', collections);
  for (const item of details) console.log(`${item.file}:${item.line} [${item.kind}] ${item.sample}`);
}
if (totals.unresolved) process.exitCode = 1;
