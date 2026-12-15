/* Reads shipped CSS; inventories radius and size declarations, writes nothing.
 * Implements ARCHITECTURE §3.4 and §4.5 legacy alias discovery. */
import { readFile } from 'node:fs/promises';
import postcss from 'postcss';
import { root } from './source.mjs';
export const legacyInputs = [
  'packages/tokens/src/tokens/web.generated.css',
  'packages/tokens/src/legacy.generated.css',
  'packages/design-system/src/react-dom/tokens.css',
  'apps/vinclub/home-kit/react/tokens.css',
  'app/dls-bridge.css',
  'app/(core)/globals.css',
  'app/(vinpay)/globals.css',
  'app/(core)/brand-themes.css',
  'app/(vinclub)/vsp-tokens.css',
];
export async function inventory(group) {
  const rows = [];
  for (const file of legacyInputs) {
    const ast = postcss.parse(await readFile(new URL(file, root), 'utf8'));
    ast.walkDecls(/^--/, (declaration) => {
      const name = declaration.prop;
      const radius = /radius/i.test(name);
      const size =
        !radius &&
        !/font|type-|padding|spacing|shadow|border|weight|line-height/i.test(name) &&
        /(?:size|dimension|metrics|--component-.*-(?:h|w)-)/i.test(name);
      if (!(group === 'radius' ? radius : group === 'size' && size)) {
        return;
      }
      const theme = declaration.parent.type === 'atrule' && declaration.parent.name === 'theme';
      rows.push({
        name,
        value: declaration.value,
        selector: theme ? ':root' : declaration.parent.selector,
        conditional: !theme && declaration.parent.parent?.type !== 'root',
        file,
      });
    });
  }
  return rows;
}
