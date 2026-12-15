/* Reads color.tokens.json; writes generated color CSS/TS and legacy aliases.
 * Implements ARCHITECTURE §3 and §7; --check verifies without writing. */
import { readFile } from 'node:fs/promises';
import { readSource } from './lib/source.mjs';
import { build, validate } from './lib/color.mjs';
import { writeGeneratedFiles } from './lib/write-generated.mjs';
import { isMain } from './lib/cli.mjs';
export { build, validate } from './lib/color.mjs';
export { collect, resolveColor } from './lib/color-source.mjs';
export { colorKey, literals } from './lib/color-values.mjs';
export { inputs, inventory } from './lib/color-inventory.mjs';
export { cssName, modes, selectors } from './lib/source.mjs';
function combineGroups(shared, profile, group) {
  for (const key of Object.keys(profile)) {
    if (Object.hasOwn(shared, key)) throw new Error(`Reference profile redefines ${group}.${key}`);
  }
  return { ...shared, ...profile };
}

// The web publisher includes the skins used by preview routes. Catalog and Flutter
// sources expose the shared component roles in color.tokens.json.
export async function readWebColorSource() {
  const [shared, profileJson] = await Promise.all([
    readSource('color'),
    readFile(new URL('../source/profiles/reference-colors.json', import.meta.url), 'utf8'),
  ]);
  validate(shared);
  const profile = JSON.parse(profileJson);
  return {
    ...shared,
    palette: combineGroups(shared.palette, profile.palette, 'palette'),
    color: {
      ...shared.color,
      component: combineGroups(shared.color.component, profile.color.component, 'color.component'),
    },
  };
}

export async function publish(check = false) {
  const result = build(await readWebColorSource());
  await writeGeneratedFiles(result.files, check);
  console.log(
    `${check ? 'Checked' : 'Published'} ${result.tokens.size} color tokens; ${result.aliases.length} aliases.`
  );
}
if (isMain(import.meta.url)) {
  await publish(process.argv.includes('--check'));
}
