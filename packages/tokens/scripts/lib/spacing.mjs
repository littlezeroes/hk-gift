/* Reads W3C spacing and shipped legacy CSS; builds spacing outputs in memory.
 * Implements ARCHITECTURE §3.3–3.4, §4.5 and §7; only exact legacy values migrate. */
import { readFile } from 'node:fs/promises';
import { root, collect } from './source.mjs';
import { spacingAliases } from './legacy-aliases.mjs';
import { header } from './write-generated.mjs';
const scale = [2, 4, 6, 8, 10, 12, 14, 16, 20, 22, 24, 28, 32, 40, 48, 64];

function validateSpacing(tokens) {
  // Step 2 publishes dimensions only. Fail instead of silently dropping unsupported sources.
  const resolved = {};
  for (const [path, token] of tokens) {
    if (token.$type !== 'dimension' || !path.startsWith('space.')) {
      throw new Error(`Unsupported token: ${path}`);
    }
    const value = token.$value;
    const ref = typeof value === 'string' && /^\{(space\.\d+)\}$/.exec(value);
    if (ref) {
      const core = tokens.get(ref[1]);
      if (!core || typeof core.$value !== 'object') {
        throw new Error(`Not a tier-1 reference: ${path}`);
      }
      if (!token.$description?.trim() || ![0, 1, 2, 3, 4, 'frame'].includes(token.$extensions?.vp?.level)) {
        throw new Error(`Semantic token needs description and hierarchy level: ${path}`);
      }
      resolved[path.replaceAll('.', '-')] = core.$value.value;
    } else {
      if (
        !/^space\.\d+$/.test(path) ||
        !value ||
        value.unit !== 'px' ||
        !scale.includes(value.value) ||
        path !== `space.${value.value}`
      ) {
        throw new Error(`Invalid spacing dimension: ${path}`);
      }
      resolved[path.replaceAll('.', '-')] = value.value;
    }
  }
  for (const px of scale) {
    if (!tokens.has(`space.${px}`)) {
      throw new Error(`Missing core space.${px}`);
    }
  }

  return resolved;
}

async function inventorySpacing() {
  // Read the existing published declarations; never infer a value from a legacy name.
  // Include the global bridge so divergent live values fail closed rather than being changed.
  const legacyInputs = [
    'packages/tokens/src/tokens/web.generated.css',
    'packages/tokens/src/legacy.generated.css',
    'apps/vinclub/home-kit/react/tokens.css',
    'app/dls-bridge.css',
  ];
  const legacy = new Map();
  const pattern =
    /(--(?:vsp-v15-space-[\w-]+|vsp-space-[\w-]+|component-fixed-bottom-(?:px-22|pt-12|pb-34)))\s*:\s*([^;{}]+);/g;
  for (const file of legacyInputs) {
    const css = await readFile(new URL(file, root), 'utf8');
    for (const [, name, value] of css.matchAll(pattern)) {
      if (!legacy.has(name)) {
        legacy.set(name, new Set());
      }
      legacy.get(name).add(value.trim());
    }
  }
  return legacy;
}

export async function buildSpacing(source) {
  const tokens = collect(source);
  const resolved = validateSpacing(tokens);
  const declarations = [...tokens].map(([path, token]) => {
    const value =
      typeof token.$value === 'string'
        ? `var(--vp-${token.$value.slice(1, -1).replaceAll('.', '-')})`
        : `${token.$value.value}px`;
    return `  --vp-${path.replaceAll('.', '-')}: ${value};`;
  });

  const legacy = await inventorySpacing();
  const { aliases, unmatched } = spacingAliases(legacy, tokens, scale);
  const files = {
    'tokens.css': `${header}:root {\n${declarations.join('\n')}\n}\n`,
    'tokens.ts':
      header +
      '// Resolved spacing dimensions in px; CSS preserves semantic references.\n' +
      `export const spacing = ${JSON.stringify(resolved, null, 2)} as const;\n` +
      'export type SpacingToken = keyof typeof spacing;\n',
    'legacy-aliases.css':
      header +
      "@import './legacy-aliases-radius.css';\n" +
      "@import './legacy-aliases-size.css';\n" +
      '/* No identical scale match; these legacy declarations remain unchanged:\n' +
      unmatched.join('\n') +
      '\n */\n:root {\n' +
      aliases.join('\n') +
      '\n}\n',
  };
  return { files, tokens, aliases, unmatched };
}
