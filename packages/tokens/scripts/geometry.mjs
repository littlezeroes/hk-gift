/* Reads W3C geometry sources and shipped CSS; publishes generated geometry outputs.
 * Implements ARCHITECTURE §3 and §7; --check verifies without writing. */
import { readSource } from './lib/source.mjs';
import { inventory } from './lib/geometry-inventory.mjs';
import { build } from './lib/geometry.mjs';
import { writeGeneratedFiles } from './lib/write-generated.mjs';
export { readSource, root } from './lib/source.mjs';
export { inventory, legacyInputs } from './lib/geometry-inventory.mjs';
export { build } from './lib/geometry.mjs';
export async function buildGroup(group, source = undefined) {
  const dependencies = Object.assign(
    {},
    ...(await Promise.all(
      ['spacing', 'size', 'color'].filter((dependency) => dependency !== group).map(readSource)
    ))
  );
  return build(group, source ?? (await readSource(group)), dependencies, await inventory(group));
}

export async function publish(group, check = false) {
  const result = await buildGroup(group);
  await writeGeneratedFiles(result.files, check);
  console.log(
    `${check ? 'Checked' : 'Published'} ${result.own.size} ${group} tokens; ` +
      `${result.aliases.length} scoped aliases; ${result.unmatched.length} unmatched names.`
  );
}
