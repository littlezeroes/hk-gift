#!/usr/bin/env node
/* Registry layering gate (Phase 2). Scans registry/**\/*.{ts,tsx} imports, resolves tsconfig path aliases, and fails on:
 *   block | hook | lib → app/**          (shared code never reaches up into routes)
 *   block | hook | lib → registry/features/*
 *   feature A → feature B                (features never import each other)
 *   unresolved relative/alias import     (a moved file left a dangling path)
 * Usage: npm run registry:deps  [-- --json] */
import fs from 'node:fs';
import path from 'node:path';

const P = path.resolve(path.dirname(decodeURIComponent(new URL(import.meta.url).pathname)), '../..');
const REGISTRY = path.join(P, 'registry');
const asJson = process.argv.includes('--json');

/* tsconfig.json may carry comments / trailing commas: strip them before JSON.parse. */
function readJsonc(file) {
  const src = fs.readFileSync(file, 'utf8');
  let out = '', str = null;
  for (let i = 0; i < src.length; i++) {
    const c = src[i], n = src[i + 1];
    if (str) { out += c; if (c === '\\') { out += n; i++; } else if (c === str) str = null; continue; }
    if (c === '"') { str = c; out += c; continue; }
    if (c === '/' && n === '/') { while (i < src.length && src[i] !== '\n') i++; out += '\n'; continue; }
    if (c === '/' && n === '*') { i += 2; while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i++; i++; continue; }
    out += c;
  }
  return JSON.parse(out.replace(/,(\s*[}\]])/g, '$1'));
}
const tsconfig = readJsonc(path.join(P, 'tsconfig.json'));
const baseDir = path.resolve(P, tsconfig.compilerOptions?.baseUrl ?? '.');
const aliases = Object.entries(tsconfig.compilerOptions?.paths ?? {}).map(([pattern, targets]) => {
  const star = pattern.indexOf('*');
  return { pattern, prefix: star < 0 ? pattern : pattern.slice(0, star), suffix: star < 0 ? '' : pattern.slice(star + 1), wildcard: star >= 0, targets };
});

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return /^(node_modules|\.next.*)$/.test(e.name) ? [] : walk(p);
    return /\.(ts|tsx)$/.test(e.name) && !e.name.endsWith('.d.ts') ? [p] : [];
  });
}

/* Remove comments so example code in prose is not read as an import; keep string contents (URLs with //). */
function stripComments(src) {
  let out = '', str = null;
  for (let i = 0; i < src.length; i++) {
    const c = src[i], n = src[i + 1];
    if (str) { out += c; if (c === '\\') { out += n ?? ''; i++; } else if (c === str || (str !== '`' && c === '\n')) str = null; continue; }
    if (c === '"' || c === "'" || c === '`') { str = c; out += c; continue; }
    if (c === '/' && n === '/') { while (i < src.length && src[i] !== '\n') i++; out += '\n'; continue; }
    if (c === '/' && n === '*') { const start = i; i += 2; while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i++; i++; out += src.slice(start, i + 1).replace(/[^\n]/g, ''); continue; }
    out += c;
  }
  return out;
}

const SPEC_RE = [
  /\b(?:import|export)\s+(?:type\s+)?[^'"`;]*?\sfrom\s*['"]([^'"]+)['"]/g, // import x from "y" · export { x } from "y"
  /\bimport\s*['"]([^'"]+)['"]/g,                                         // import "side-effect"
  /\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g,                               // import("lazy")
  /\brequire\s*\(\s*['"]([^'"]+)['"]\s*\)/g,
];
function specifiers(src) {
  const clean = stripComments(src), found = [];
  for (const re of SPEC_RE) for (const m of clean.matchAll(re)) found.push({ spec: m[1], line: clean.slice(0, m.index).split('\n').length });
  return found;
}

const EXT = ['', '.ts', '.tsx', '.js', '.mjs', '.jsx', '.json', '.css', '/index.ts', '/index.tsx', '/index.js'];
const existing = base => EXT.map(e => base + e).find(f => fs.existsSync(f) && fs.statSync(f).isFile());

/* → { kind: 'external' } | { kind: 'local', file, exists } */
function resolve(spec, fromFile) {
  if (spec.startsWith('.') || spec.startsWith('/')) {
    const base = path.resolve(path.dirname(fromFile), spec);
    return { kind: 'local', file: existing(base) ?? base, exists: !!existing(base) };
  }
  let best = null;
  for (const a of aliases) {
    const hit = a.wildcard ? spec.startsWith(a.prefix) && spec.endsWith(a.suffix) && spec.length >= a.prefix.length + a.suffix.length : spec === a.pattern;
    if (hit && (!best || a.prefix.length > best.prefix.length)) best = a;
  }
  if (!best) return { kind: 'external' };
  const middle = best.wildcard ? spec.slice(best.prefix.length, spec.length - best.suffix.length) : '';
  for (const t of best.targets) {
    const base = path.resolve(baseDir, t.replace('*', middle));
    const f = existing(base);
    if (f) return { kind: 'local', file: f, exists: true };
  }
  return { kind: 'local', file: path.resolve(baseDir, best.targets[0].replace('*', middle)), exists: false };
}

/* Layer of a path inside the prototype. */
function layer(file) {
  const rel = path.relative(P, file).split(path.sep).join('/');
  if (rel.startsWith('app/')) return { layer: 'app', rel };
  const m = /^registry\/(blocks|features)\/([^/]+)/.exec(rel);
  if (m) return { layer: m[1] === 'blocks' ? 'block' : 'feature', name: m[2], rel };
  if (rel.startsWith('registry/hooks/')) return { layer: 'hook', rel };
  if (rel.startsWith('registry/lib/')) return { layer: 'lib', rel };
  if (rel.startsWith('registry/')) return { layer: 'registry', rel };
  return { layer: 'other', rel };
}

const files = walk(REGISTRY);
const violations = [], counts = {};
let edges = 0;
for (const file of files) {
  const from = layer(file);
  counts[from.layer] = (counts[from.layer] ?? 0) + 1;
  for (const { spec, line } of specifiers(fs.readFileSync(file, 'utf8'))) {
    const r = resolve(spec, file);
    if (r.kind === 'external') continue;
    edges++;
    const to = layer(r.file);
    const at = `${from.rel}:${line}`;
    if (!r.exists) { violations.push({ rule: 'unresolved', at, spec, target: to.rel }); continue; }
    const shared = ['block', 'hook', 'lib'].includes(from.layer);
    if (shared && to.layer === 'app') violations.push({ rule: `${from.layer} → app`, at, spec, target: to.rel });
    else if (shared && to.layer === 'feature') violations.push({ rule: `${from.layer} → feature`, at, spec, target: to.rel });
    else if (from.layer === 'feature' && to.layer === 'feature' && from.name !== to.name) violations.push({ rule: 'feature → feature', at, spec, target: to.rel });
  }
}

if (asJson) console.log(JSON.stringify({ files: files.length, counts, edges, violations }, null, 1));
else {
  console.log(`registry:deps — ${files.length} files (${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(', ') || 'none'}), ${edges} local import edges checked`);
  for (const v of violations) console.log(`  ✗ ${v.rule}: ${v.at} imports "${v.spec}" → ${v.target}`);
  console.log(violations.length ? `FAIL — ${violations.length} violation(s)` : 'PASS — no block/hook/lib → app, no shared → feature, no feature → feature');
}
process.exit(violations.length ? 1 : 0);
