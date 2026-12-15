/* Reads W3C token sources and legacy text inputs; writes nothing.
 * Implements ARCHITECTURE §3.1 and §4.5 shared source access. */
import { readFile } from 'node:fs/promises';
export const root = new URL('../../../../', import.meta.url);
export async function readSource(group) {
  return JSON.parse(await readFile(new URL(`../../source/${group}.tokens.json`, import.meta.url), 'utf8'));
}
export async function readInputs(files) {
  return Promise.all(files.map(async (file) => ({ file, css: await readFile(new URL(file, root), 'utf8') })));
}
export function cssName(path) {
  return `--vp-${path.replaceAll('.', '-')}`;
}
export function referencePath(value) {
  return typeof value === 'string' && /^\{([a-z0-9.-]+)\}$/.exec(value)?.[1];
}
export function isDimension(value) {
  return value && value.unit === 'px' && Number.isFinite(value.value);
}
export function modeValue(token, mode) {
  return token.$extensions?.vp?.modes?.[mode] ?? token.$value;
}
export const modes = ['vp-light', 'vp-dark', 'gsm'];
export const selectors = {
  'vp-light': ':root, [data-theme="light"]',
  'vp-dark': '.dark, [data-theme="dark"]',
  gsm: '[data-brand="gsm"], [data-theme="gsm"]',
};

export function collect(group, path = [], result = new Map()) {
  for (const [name, token] of Object.entries(group)) {
    if (name.startsWith('$')) {
      continue;
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || !token || typeof token !== 'object') {
      throw new Error(`Invalid token name: ${name}`);
    }
    const parts = [...path, name];
    if ('$value' in token) {
      if (Object.keys(token).some((childName) => !childName.startsWith('$'))) {
        throw new Error(`Token cannot contain child tokens: ${parts.join('.')}`);
      }
      result.set(parts.join('.'), token);
    } else {
      collect(token, parts, result);
    }
  }
  return result;
}

export function createResolver(tokens, normaliseValue, finishValue = (value) => value) {
  function resolveReference(path, mode = 'vp-light', seen = []) {
    if (seen.includes(path)) {
      throw new Error(`Reference cycle: ${path}`);
    }
    const token = tokens.get(path);
    if (!token) {
      throw new Error(`Missing reference: ${path}`);
    }
    const value = modeValue(token, mode);
    const target = referencePath(value);
    const resolveChild = (childPath) => resolveReference(childPath, mode, [...seen, path]);
    const resolved = target ? resolveChild(target) : normaliseValue(value, token, path, resolveChild);
    return finishValue(resolved, token, mode);
  }
  return resolveReference;
}
