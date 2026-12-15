import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const prototypeRoot = fileURLToPath(new URL('../../', import.meta.url));
export const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));
export const registryPath = path.resolve(prototypeRoot, process.env.REGISTRY_PATH || 'registry/registry.json');
export function option(name, fallback) {
  const index = process.argv.indexOf(name);
  if (index < 0) return fallback;
  if (!process.argv[index + 1] || process.argv[index + 1].startsWith('--')) throw Error(`Missing value for ${name}`);
  return process.argv[index + 1];
}
export const engineRoot = () => path.resolve(prototypeRoot, option('--engine', process.env.DESIGN_ENGINE_ROOT || '../../..'));
export const isMain = url => process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(url);
export function writeJson(file, value) {
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n');
}
