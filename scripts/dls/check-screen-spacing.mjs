/** Check authored layout spacing in pages, adapters, registry blocks and DLS components. */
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
const group = /^(?:(?:scroll-)?(?:margin|padding)(?:$|-)|(?:row-|column-)?gap$|border-spacing$)/;
const utility = /(?:^|[\s:!])(-?(?:[mp][xytrblse]?|gap(?:-[xy])?|space-[xy])-(\d+(?:\.\d+)?|\[-?\d*\.?\d+(?:px|rem|em|vw|vh|cqw|cqh|%)\]))(?=$|[\s"'`])/g;
const dimension = /^(-?(?:\d*\.\d+|\d+))(px|rem|em|vw|vh|cqw|cqh|ch|%)$/i;
const issues = [];
let files = 0;
let embedded = 0;

function rawLengths(input) {
  const values = [];
  cssValues(input).walk(node => {
    if (node.type === 'function') {
      if (node.value === 'url' || node.value === 'env') return false;
      // Relative type and proportional artwork scale with their container, then snap to the DLS grid.
      if (node.value === 'round' && /^round\(nearest,[\s\S]*,\s*var\(--vp-space-detail-gap\)\)$/.test(cssValues.stringify(node))) return false;
    }
    if (node.type !== 'word') return;
    const part = dimension.exec(node.value);
    if (!part || Number(part[1]) === 0) return;
    // 100%/100cqw is the containing block in layout expressions such as (100% - width)/2.
    if (Number(part[1]) === 100 && ['%', 'cqw', 'vw', 'vh', 'cqh'].includes(part[2]) && /calc\(/.test(input)) return;
    values.push(node.value);
  });
  return values;
}

function stylesheet(file, source, offset = 0) {
  const sheet = postcss.parse(source, { from: file });
  sheet.walkDecls(d => {
    if (!group.test(d.prop)) return;
    const raw = rawLengths(d.value);
    if (raw.length) issues.push(`${file}:${offset + d.source.start.line}  ${d.prop}: ${d.value}`);
  });
}

function inStyleObject(node) {
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (ts.isJsxAttribute(parent)) return parent.name.getText() === 'style';
    if (ts.isVariableDeclaration(parent)) return /Style(s)?$/.test(parent.name.getText()) || /CSSProperties/.test(parent.type?.getText() ?? '');
    if (ts.isSatisfiesExpression(parent) || ts.isAsExpression(parent)) return /CSSProperties/.test(parent.type.getText());
    if (ts.isJsxElement(parent) || ts.isSourceFile(parent)) break;
  }
  return false;
}

function script(file, source) {
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const line = n => ast.getLineAndCharacterOfPosition(n.getStart(ast)).line + 1;
  function visit(n) {
    if (ts.isPropertyAssignment(n) && inStyleObject(n)) {
      const prop = n.name.getText(ast).replace(/^['"]|['"]$/g, '').replace(/[A-Z]/g, c => '-' + c.toLowerCase());
      if (group.test(prop)) {
        const v = n.initializer;
        const value = ts.isStringLiteralLike(v) ? v.text : v.getText(ast);
        if (/^-?\d+(?:\.\d+)?$/.test(value) && Number(value) !== 0 || rawLengths(value).length) issues.push(`${file}:${line(n)}  ${prop}: ${value}`);
      }
    }
    if (ts.isStringLiteralLike(n) || n.kind === ts.SyntaxKind.TemplateHead || n.kind === ts.SyntaxKind.TemplateMiddle || n.kind === ts.SyntaxKind.TemplateTail) {
      // The three *-classes.ts lookup tables classify legacy caller overrides for tailwind-merge.
      // Their value is mapped back to the owned class before rendering.
      const lookup = /\/components\/ui\/(?:input|product|surface)-classes\.ts$/.test(file) && ts.isPropertyAssignment(n.parent);
      const docsLabel = ts.isJsxAttribute(n.parent) && !/class(Name)?$/i.test(n.parent.name.getText());
      if (!lookup && !docsLabel) for (const match of n.text.matchAll(utility)) {
        if (!/^0(?:\.0+)?$/.test(match[2])) issues.push(`${file}:${line(n)}  ${match[1]}`);
      }
    }
    if (ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateExpression(n)) {
      const css = ts.isTemplateExpression(n) ? n.head.text + n.templateSpans.map(s => 'var(--runtime)' + s.literal.text).join('') : n.text;
      if (/[.#:@\[][^{}]{0,180}\{\s*[\w-]+\s*:/.test(css) && /(?:^|[;{])\s*(?:padding|margin|gap|row-gap|column-gap)\s*[:-]/m.test(css)) {
        // A JavaScript snippet may resemble CSS. Accept only a complete, parseable stylesheet.
        let sheet;
        try { sheet = postcss.parse(css); } catch { sheet = undefined; }
        if (sheet) { embedded++; stylesheet(file, css, line(n) - 1); }
      }
    }
    ts.forEachChild(n, visit);
  }
  visit(ast);
}

function walk(dir) {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const file = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!snapshots.has(entry.name)) walk(file);
    } else if (entry.isFile() && /\.(?:css|tsx?)$/.test(entry.name)) {
      files++;
      const source = fs.readFileSync(path.join(root, file), 'utf8');
      if (file.endsWith('.css')) stylesheet(file, source);
      else script(file, source);
    }
  }
}
for (const dir of roots) walk(dir);
for (const issue of issues) console.error(issue);
console.log(`Screen spacing: ${files} source files, ${embedded} embedded stylesheets, ${issues.length} literal declarations or utilities.`);
if (issues.length) process.exitCode = 1;
