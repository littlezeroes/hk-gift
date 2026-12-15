/* Reads shipped CSS declarations; inventories legacy color aliases, writes nothing.
 * Implements ARCHITECTURE §3.4 and §4.5 legacy parity. */
import { readFile } from 'node:fs/promises';
import postcss from 'postcss';
import { root } from './source.mjs';
import { literals } from './color-values.mjs';
export const inputs = [
  'packages/tokens/src/tokens/web.generated.css',
  'packages/design-system/src/react-dom/tokens.css',
  'app/(core)/globals.css',
  'app/(vinpay)/globals.css',
  'app/dls-bridge.css',
  'app/(core)/brand-themes.css',
  'app/(vinclub)/vsp-tokens.css',
];
function legacyMode(selector) {
  if (/gsm/.test(selector)) {
    return 'brand-gsm';
  }
  if (/dark/.test(selector)) {
    return 'dark';
  }
  return 'light';
}

function legacyBrand(selector) {
  if (/gsm/.test(selector)) {
    return 'gsm';
  }
  if (/data-brand/.test(selector) && !/vsp/.test(selector)) {
    return 'other/preview';
  }
  return 'vsp'; // Shipped legacy brand identifier, not a new token prefix.
}

export async function inventory() {
  const all = [];
  for (const file of inputs) {
    const ast = postcss.parse(await readFile(new URL(file, root), 'utf8'), { from: file });
    ast.walkDecls(/^--/, (declaration) => {
      const selector =
        declaration.parent.selector ?? `@${declaration.parent.name} ${declaration.parent.params ?? ''}`;
      all.push({
        name: declaration.prop,
        value: declaration.value,
        selector,
        file,
        line: declaration.source.start.line,
        mode: legacyMode(selector),
        brand: legacyBrand(selector),
        conditional: declaration.parent.parent?.type !== 'root',
      });
    });
  }
  const names = new Set(
    all
      .filter(
        (declaration) =>
          literals(declaration.value).length ||
          /^--(?:vsp-colors-|vsp-dls-color-|color-)/.test(declaration.name)
      )
      .map((declaration) => declaration.name)
  );
  let previous;
  do {
    previous = names.size;
    for (const declaration of all) {
      if ([...declaration.value.matchAll(/var\((--[\w-]+)/g)].some((match) => names.has(match[1]))) {
        names.add(declaration.name);
      }
    }
  } while (names.size !== previous);
  return all.filter((declaration) => names.has(declaration.name));
}
