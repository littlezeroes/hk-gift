/* Component debt only: references to primitives, never a new semantic role. */
import { readdir, readFile } from 'node:fs/promises';
import { collect, cssName, referencePath, modes, selectors, modeValue } from './lib/source.mjs';
import { header, writeGeneratedFiles } from './lib/write-generated.mjs';

export async function buildExceptions(source) {
  const directory = new URL('../source/', import.meta.url);
  const all = new Map();
  for (const name of (await readdir(directory)).filter(n => n.endsWith('.tokens.json') && n !== 'exceptions.tokens.json').sort()) {
    for (const [path, token] of collect(JSON.parse(await readFile(new URL(name, directory), 'utf8')))) all.set(path, token);
  }
  const components = new Set();
  for (const tier of ['base', 'composite']) {
    const base = new URL(`../../design-system/components/${tier}/`, import.meta.url);
    for (const entry of await readdir(base, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const spec = JSON.parse(await readFile(new URL(`${entry.name}/spec.json`, base), 'utf8'));
      components.add(spec.id);
    }
  }
  const own = collect(source);
  for (const [path, token] of own) {
    const [, component] = path.split('.');
    if (!path.startsWith('x.') || !components.has(component) || path.split('.').length !== 3) throw Error(`Invalid component scope: ${path}`);
    if (!token.$description?.trim()) throw Error(`Missing description: ${path}`);
    const overrides = token.$extensions?.vp?.modes ?? {};
    if (Object.keys(overrides).some(mode => !modes.includes(mode))) throw Error(`Unknown mode: ${path}`);
    for (const mode of modes) {
      const ref = referencePath(modeValue(token, mode));
      const primitive = all.get(ref);
      if (!ref || !primitive || referencePath(primitive.$value) || primitive.$type !== token.$type || /^(color|type|elevation|layout|motion)\./.test(ref)) throw Error(`Not a primitive reference: ${path}/${mode}`);
    }
  }
  function resolve(value, seen = []) {
    const ref = referencePath(value);
    if (ref) {
      if (seen.includes(ref) || !all.has(ref)) throw Error(`Unresolved reference: ${ref}`);
      return resolve(all.get(ref).$value, [...seen, ref]);
    }
    if (Array.isArray(value)) return value.map(v => resolve(v, seen));
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k,v]) => [k, resolve(v, seen)]));
    return value;
  }
  function css(token, mode) {
    const ref = referencePath(modeValue(token, mode));
    let value = `var(${cssName(ref)})`;
    const alpha = token.$extensions?.vp?.alpha;
    if (alpha !== undefined) value = `color-mix(in srgb, ${value} ${alpha * 100}%, transparent)`;
    return value;
  }
  const files = {
    'exceptions.css': header + "@import './motion.css';\n" + modes.map(mode => `${selectors[mode]} {\n${[...own].map(([path,t]) => `  ${cssName(path)}: ${css(t, mode)};`).join('\n')}\n}\n`).join('\n'),
    'exceptions.ts': header + `export const exceptions = ${JSON.stringify(Object.fromEntries(modes.map(mode => [mode, Object.fromEntries([...own].map(([path,t]) => [path.replaceAll('.', '-'), { value: resolve(modeValue(t,mode)), ...(t.$extensions?.vp?.alpha !== undefined ? { alpha: t.$extensions.vp.alpha } : {}) }]))])), null, 2)} as const;\n`,
  };
  return { own, files };
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const source = JSON.parse(await readFile(new URL('../source/exceptions.tokens.json', import.meta.url), 'utf8'));
  const result = await buildExceptions(source);
  await writeGeneratedFiles(result.files, process.argv.includes('--check'));
  console.log(`${process.argv.includes('--check') ? 'Checked' : 'Published'} ${result.own.size} component exceptions.`);
}
