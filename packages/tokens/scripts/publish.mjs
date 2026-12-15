/* Reads spacing.tokens.json and shipped CSS; writes spacing CSS/TS and legacy aliases.
 * Implements ARCHITECTURE §3.3 and §7; --check verifies without writing. */
import { readSource } from './lib/source.mjs';
import { buildSpacing } from './lib/spacing.mjs';
import { writeGeneratedFiles } from './lib/write-generated.mjs';
import { isMain } from './lib/cli.mjs';
export async function publish(check = false) {
  const result = await buildSpacing(await readSource('spacing'));
  await writeGeneratedFiles(result.files, check);
  console.log(
    `${check ? 'Checked' : 'Published'} ${result.tokens.size} spacing tokens, ` +
      `${result.aliases.length} identical aliases; ${result.unmatched.length} unmatched legacy names preserved.`
  );
}
if (isMain(import.meta.url)) {
  await publish(process.argv.includes('--check'));
}
