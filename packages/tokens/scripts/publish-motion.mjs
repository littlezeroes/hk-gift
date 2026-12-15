/* Reads motion.tokens.json; writes generated motion.css/ts for existing Button motion.
 * Implements ARCHITECTURE §3 and §7; --check verifies without writing. */
import { readSource, collect, referencePath, cssName, createResolver } from './lib/source.mjs';
import { writeGeneratedFiles, header } from './lib/write-generated.mjs';

const tokens = collect(await readSource('motion'));
function formatValue(value, token, path) {
  if (token.$type === 'duration' && Number.isFinite(value?.value) && value.unit === 'ms') {
    return `${value.value}ms`;
  }
  if (token.$type === 'cubicBezier' && Array.isArray(value) && value.length === 4 && value.every(Number.isFinite)) {
    return `cubic-bezier(${value.join(', ')})`;
  }
  throw new Error(`Invalid motion value: ${path}`);
}
const resolve = createResolver(tokens, formatValue);
const declarations = [];
for (const [path, token] of tokens) {
  const target = referencePath(token.$value);
  if (path.startsWith('motion.') && (!target || !token.$description?.trim())) {
    throw new Error(`Motion semantic needs core reference and description: ${path}`);
  }
  if (target && (!tokens.has(target) || tokens.get(target).$type !== token.$type || target.startsWith('motion.'))) {
    throw new Error(`Invalid motion reference: ${path}`);
  }
  const value = target ? `var(${cssName(target)})` : resolve(path);
  declarations.push(`  ${cssName(path)}: ${value};`);
}
const resolved = Object.fromEntries([...tokens.keys()].map((path) => [path.replaceAll('.', '-'), resolve(path)]));
await writeGeneratedFiles(
  {
    'motion.css': header + `:root {\n${declarations.join('\n')}\n}\n`,
    'motion.ts': header + `export const motion = ${JSON.stringify(resolved, null, 2)} as const;\n`,
  },
  process.argv.includes('--check')
);
console.log(`${process.argv.includes('--check') ? 'Checked' : 'Published'} ${tokens.size} motion tokens.`);
