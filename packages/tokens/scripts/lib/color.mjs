/* Reads W3C color objects; builds CSS/TS and legacy aliases in memory.
 * Implements ARCHITECTURE §3.1–3.4, §4.5 and §7. */
import { validatePalettePath } from './palette.mjs';
import { collect, resolveColor } from './color-source.mjs';
import { colorKey } from './color-values.mjs';
import { cssName, modes, selectors } from './source.mjs';
import { header } from './write-generated.mjs';
export function validate(source) {
  const tokens = collect(source);
  const roles = ['foreground', 'background', 'border', 'decor', 'disabled', 'component', 'button', 'extra'];
  /* ARCHITECTURE §3.3 Extra (colour), user 25/11: color.extra.{foreground|background|border}.{purpose}. */
  const extraRoles = ['foreground', 'background', 'border'];
  for (const [path, token] of tokens) {
    if (token.$type !== 'color') {
      throw new Error(`Invalid color type: ${path}`);
    }
    if (path.startsWith('palette.')) {
      validatePalettePath(path);
      if (!colorKey(token.$value)) {
        throw new Error(`Invalid palette value: ${path}`);
      }
      continue;
    }
    if (path.split('.')[1] === 'extra' && !extraRoles.includes(path.split('.')[2])) {
      throw new Error(`Extra colour needs a role (foreground/background/border): ${path}`);
    }
    if (!roles.includes(path.split('.')[1]) || !token.$description?.trim()) {
      throw new Error(`Semantic needs role and description: ${path}`);
    }
    const variants = token.$extensions?.vp?.modes;
    if (!variants || Object.keys(variants).join() !== modes.join() || variants['vp-light'] !== token.$value) {
      throw new Error(`Missing modes: ${path}`);
    }
    for (const mode of modes) {
      const ref = variants[mode];
      const target = typeof ref === 'string' && /^\{([^{}]+)\}$/.exec(ref)?.[1];
      if (
        !target ||
        !tokens.has(target) ||
        !(
          target.startsWith('palette.') ||
          (/^color\.button\.primary-(background|foreground)$/.test(path) &&
            ['color.background.brand', 'color.foreground.on-brand'].includes(target))
        )
      ) {
        throw new Error(`Invalid reference: ${path}/${mode}`);
      }
      const alpha = token.$extensions.vp.alpha?.[mode];
      if (alpha !== undefined && (!Number.isFinite(alpha) || alpha < 0 || alpha > 1)) {
        throw new Error(`Invalid alpha: ${path}`);
      }
    }
  }
  return tokens;
}
export function build(source) {
  const tokens = validate(source),
    semantics = [...tokens].filter(([path]) => path.startsWith('color.'));
  const cssValue = (ref, alpha) => {
    const value = `var(${cssName(ref.slice(1, -1))})`;
    return alpha === undefined ? value : `rgb(from ${value} r g b / ${alpha})`;
  };
  const aliases = source.$extensions.vp.legacy;
  for (const alias of aliases) {
    for (const mode of modes) {
      if (!tokens.has(alias.modes[mode]?.slice(1, -1))) {
        throw new Error(`Invalid alias: ${alias.name}`);
      }
    }
  }
  const blocks = modes.map((mode) => {
    const declarations =
      mode === 'vp-light'
        ? [...tokens]
            .filter(([path]) => path.startsWith('palette.'))
            .map(([path, token]) => `  ${cssName(path)}: ${token.$value};`)
        : [];
    // Rebind all semantics within each scope, including semantic-to-semantic aliases.
    declarations.push(
      ...semantics.map(
        ([path, token]) =>
          `  ${cssName(path)}: ${cssValue(
            token.$extensions.vp.modes[mode],
            token.$extensions.vp.alpha?.[mode]
          )};`
      )
    );
    return `${selectors[mode]} {\n${declarations.join('\n')}\n}\n`;
  });
  const aliasBlock = modes
    .map(
      (mode) =>
        `${selectors[mode]} {\n${aliases
          .map((alias) => `  ${alias.name}: ${cssValue(alias.modes[mode], alias.alpha?.[mode])};`)
          .join('\n')}\n}\n`
    )
    .join('\n');
  const resolved = Object.fromEntries(
    modes.map((mode) => [
      mode,
      Object.fromEntries(
        semantics.map(([path]) => [path.replaceAll('.', '-'), resolveColor(tokens, path, mode)])
      ),
    ])
  );
  const unmatched = source.$extensions.vp.unmatched;
  const references = Object.fromEntries(
    semantics.map(([path, token]) => [path.replaceAll('.', '-'), token.$extensions.vp.modes])
  );
  return {
    tokens,
    aliases,
    unmatched,
    files: {
      'color.css':
        header +
        blocks.join('\n') +
        '\n/* Legacy aliases, verified against shipped declarations. */\n' +
        aliasBlock,
      'legacy-aliases-color.css': header + aliasBlock,
      'color.ts':
        header +
        `export const color = ${JSON.stringify(resolved, null, 2)} as const;\n` +
        `export const colorReferences = ${JSON.stringify(references, null, 2)} as const;\n` +
        'export type ColorMode = keyof typeof color;\n' +
        "export type ColorToken = keyof typeof color['vp-light'];\n",
    },
  };
}
