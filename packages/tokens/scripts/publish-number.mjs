/* Publishes dimensionless primitive scales used by component exceptions (ARCHITECTURE §3.3). */
import { collect, cssName, readSource } from './lib/source.mjs';
import { header, writeGeneratedFiles } from './lib/write-generated.mjs';

const tokens = collect(await readSource('number'));
for (const [path, token] of tokens) {
  if (!path.startsWith('number.') || token.$type !== 'number' || !Number.isFinite(token.$value)) {
    throw new Error(`Invalid number primitive: ${path}`);
  }
}
await writeGeneratedFiles({
  'number.css': header + ':root {\n' + [...tokens].map(([path, token]) =>
    `  ${cssName(path)}: ${token.$value};`).join('\n') + '\n}\n',
  'number.ts': header + `export const number = ${JSON.stringify(Object.fromEntries(
    [...tokens].map(([path, token]) => [path.replaceAll('.', '-'), token.$value])
  ), null, 2)} as const;\n`,
}, process.argv.includes('--check'));
console.log(`${process.argv.includes('--check') ? 'Checked' : 'Published'} ${tokens.size} number primitives.`);
