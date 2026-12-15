/* Reads typography.tokens.json and shipped CSS; writes generated typography CSS/TS.
 * Implements ARCHITECTURE §3 and §7; --check verifies without writing. */
import { readSource, readInputs as readLegacyInputs } from './lib/source.mjs';
import { buildTypography } from './lib/typography.mjs';
import { writeGeneratedFiles } from './lib/write-generated.mjs';
import { isMain } from './lib/cli.mjs';
export { buildTypography, properties } from './lib/typography.mjs';
export async function readInputs() {
  return readLegacyInputs([
    'packages/tokens/src/tokens/web.generated.css',
    'app/dls-bridge.css',
    'packages/design-system/components/ui/header.css',
  ]);
}
export async function publish({ check = false } = {}) {
  const files = buildTypography(await readSource('typography'), await readInputs());
  await writeGeneratedFiles(files, check);
  console.log(`${check ? 'Checked' : 'Published'} typography.css and typography.ts`);
}
if (isMain(import.meta.url)) {
  await publish({ check: process.argv.includes('--check') });
}
