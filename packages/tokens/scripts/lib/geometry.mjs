/* Reads W3C geometry sources and legacy inventories; builds CSS/TS in memory.
 * Implements ARCHITECTURE §3, §4.5 and §7 for radius, size, shadow and layout. */
import { collect, cssName, referencePath, isDimension, createResolver, modes } from './source.mjs';
import { header } from './write-generated.mjs';
import { buildLegacyAliases } from './legacy-aliases.mjs';
function normaliseGeometry(value, token, path, resolveChild, group, tokens) {
  if (typeof value === 'string' && value.startsWith('calc(')) {
    const terms = value.slice(5, -1).split(' + ');
    const refs = terms.map(referencePath);
    if (group !== 'layout' || !value.endsWith(')') || refs.length < 2 ||
        refs.some(ref => !ref || !/^(layout|space|size)\./.test(ref) || tokens.get(ref)?.$type !== 'dimension')) {
      throw new Error(`Invalid computation: ${path}`);
    }
    return refs.reduce((sum, ref) => sum + resolveChild(ref), 0);
  }
  if (isDimension(value)) {
    return value.value;
  }
  if (token.$type === 'shadow' && Array.isArray(value)) {
    if (!value.length) throw new Error(`Empty shadow list: ${path}`);
    return value.map((layer) => {
      const ref = referencePath(layer);
      return ref ? resolveChild(ref) : normaliseGeometry(layer, token, path, resolveChild, group, tokens);
    });
  }
  if (token.$type === 'shadow' && value && typeof value === 'object') {
    const color = referencePath(value.color);
    if (!color?.startsWith('palette.') || !tokens.has(color)) {
      throw new Error(`Invalid shadow color: ${path}`);
    }
    if (
      Object.keys(value).sort().join() !== 'blur,color,offsetX,offsetY,spread' ||
      !['offsetX', 'offsetY', 'blur', 'spread'].every((property) => isDimension(value[property]))
    ) {
      throw new Error(`Invalid shadow: ${path}`);
    }
    return { ...value, color: tokens.get(color).$value };
  }
  throw new Error(`Invalid value: ${path}`);
}

function cssValue(value) {
  if (Array.isArray(value)) return value.map(cssValue).join(', ');
  const ref = referencePath(value);
  if (ref) {
    return `var(${cssName(ref)})`;
  }
  if (typeof value === 'string') {
    return value.replace(/\{([^{}]+)\}/g, (_, path) => `var(${cssName(path)})`);
  }
  if (isDimension(value)) {
    return `${value.value}px`;
  }
  return `${value.offsetX.value}px ${value.offsetY.value}px ${value.blur.value}px ${
    value.spread.value
  }px var(${cssName(referencePath(value.color))})`;
}

// Some imported artwork corners have a measured half-pixel radius. A dash
// encodes the decimal point in a single DTCG path segment (radius.14-5).
const fractionalArtworkRadius = /^radius\.(?:0|[1-9]\d*)-5$/;

function validateTokens(group, own, all, semantic, resolve) {
  for (const [path, token] of own) {
    if (!(group === 'shadow' ? /^(shadow|elevation)\./.test(path) : path.startsWith(`${group}.`))) {
      throw new Error(`Invalid group: ${path}`);
    }
    if (token.$type !== (group === 'shadow' ? 'shadow' : 'dimension')) {
      throw new Error(`Invalid type: ${path}`);
    }
    if (semantic(path)) {
      if (!token.$description?.trim()) {
        throw new Error(`Missing description: ${path}`);
      }
      const values = [token.$value, ...Object.values(token.$extensions?.vp?.modes ?? {})];
      for (const value of values) {
        const ref = referencePath(value);
        if (ref) {
          const core = all.get(ref);
          const validCore =
            group === 'shadow'
              ? ref.startsWith('shadow.') && core?.$type === 'shadow' && typeof core.$value === 'object'
              : new RegExp(`^${group === 'layout' ? '(size|space)' : group}\\.(\\d+|full)$`).test(ref) &&
                core?.$type === 'dimension' &&
                isDimension(core.$value);
          if (!validCore) {
            throw new Error(`Not a core reference: ${path}`);
          }
        } else if (
          !(
            group === 'layout' &&
            path.startsWith('layout.clearance-') &&
            typeof value === 'string' &&
            value.startsWith('calc(')
          )
        ) {
          throw new Error(`Semantic must reference core: ${path}`);
        }
      }
    } else if (
      group !== 'shadow' &&
      (!isDimension(token.$value) ||
        token.$value.value !== (path.endsWith('.full') ? 10000 : Number(path.split('.').at(-1).replace('-', '.'))))
    ) {
      throw new Error(`Invalid core: ${path}`);
    }
    const tokenModes = token.$extensions?.vp?.modes;
    if (
      tokenModes &&
      (Object.keys(tokenModes).join() !== modes.join() || tokenModes['vp-light'] !== token.$value)
    ) {
      throw new Error(`Invalid modes: ${path}`);
    }
    const backdrop = token.$extensions?.vp?.backdropBlur;
    if (backdrop && (!isDimension(backdrop) || backdrop.value !== 10)) {
      throw new Error(`Invalid backdrop blur: ${path}`);
    }
    for (const mode of modes) {
      resolve(path, mode);
    }
  }
}

export function build(group, source, dependencies, rows = []) {
  const own = collect(source),
    all = new Map([...collect(dependencies), ...own]);
  const resolve = createResolver(all, (value, token, path, resolveChild) =>
    normaliseGeometry(value, token, path, resolveChild, group, all)
  );
  const semantic = (path) =>
    group === 'layout' ||
    (group === 'shadow' ? path.startsWith('elevation.') : !/^\w+\.(\d+|full)$/.test(path) && !fractionalArtworkRadius.test(path));
  validateTokens(group, own, all, semantic, resolve);
  const declarations = [...own].flatMap(([path, token]) => [
    `  ${cssName(path)}: ${cssValue(token.$value)};`,
    ...(token.$extensions?.vp?.backdropBlur
      ? [`  ${cssName(path)}-backdrop-blur: ${cssValue(token.$extensions.vp.backdropBlur)};`]
      : []),
  ]);
  const modeBlock = (mode, selector) => {
    const lines = [...own]
      .filter(([, token]) => token.$extensions?.vp?.modes)
      .map(([path, token]) => `  ${cssName(path)}: ${cssValue(token.$extensions.vp.modes[mode])};`);
    return lines.length ? `\n${selector} {\n${lines.join('\n')}\n}\n` : '';
  };
  const { aliases, unmatched } = buildLegacyAliases(rows, own, semantic);
  // Preserve unitless legacy numbers without requiring CSS typed division.
  for (const path of new Set(
    aliases.filter((alias) => !alias.value.endsWith('px')).map((alias) => alias.target)
  )) {
    declarations.push(`  ${cssName(path)}-unitless: ${own.get(path).$value.value};`);
  }
  const aliasCSS = aliases.map((alias) => `${alias.selector} { ${alias.name}: ${alias.css}; }`).join('\n');
  const unmatchedComment = `/* Unmatched legacy names remain unchanged:\n${unmatched
    .map(
      (alias) => ` * ${alias.name}: ${[...new Set(alias.declarations.map((row) => row.value))].join(' | ')}`
    )
    .join('\n')}\n */\n`;
  const resolved = Object.fromEntries(
    modes.map((mode) => [
      mode,
      Object.fromEntries([...own.keys()].map((path) => [path.replaceAll('.', '-'), resolve(path, mode)])),
    ])
  );
  const files = {
    [`${group}.css`]:
      header +
      `:root {\n${declarations.join('\n')}\n}\n` +
      modeBlock('vp-light', '[data-theme="light"]') +
      modeBlock('vp-dark', '.dark, [data-theme="dark"]') +
      modeBlock('gsm', '[data-brand="gsm"], [data-theme="gsm"]') +
      '\n',
    [`${group}.ts`]:
      header +
      `export const ${group} = ${JSON.stringify(resolved, null, 2)} as const;\nexport type ${
        group[0].toUpperCase() + group.slice(1)
      }Token = keyof typeof ${group}['vp-light'];\n`,
  };
  if (['radius', 'size'].includes(group)) {
    files[`legacy-aliases-${group}.css`] = header + unmatchedComment + aliasCSS + '\n';
  }
  return { own, resolved, aliases, unmatched, files };
}
