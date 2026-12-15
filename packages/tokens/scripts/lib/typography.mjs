/* Reads W3C typography and shipped legacy tuples; builds CSS/TS in memory.
 * Implements ARCHITECTURE §3, §4.5 and §7; legacy metrics must remain exact. */
import { cssName as variable } from './source.mjs';
import { header } from './write-generated.mjs';
export const properties = {
  fontFamily: ['family', 'font-family', 'family'],
  fontSize: ['size', 'font-size', 'size'],
  lineHeight: ['line-height', 'line-height', 'line-height'],
  fontWeight: ['weight', 'font-weight', 'weight'],
  letterSpacing: ['letter-spacing', 'letter-spacing', 'letter-spacing'],
};
const kebab = (path) => path.replaceAll('.', '-');

const reference = (value) =>
  typeof value === 'string' && /^\{(font\.[a-z-]+\.[a-z0-9-]+)\}$/.exec(value)?.[1];
const fail = (message) => {
  throw new Error(message);
};

function collectCore(source) {
  const core = new Map();
  for (const [group, entries] of Object.entries(source.font)) {
    if (!['family', 'size', 'line-height', 'weight', 'letter-spacing'].includes(group)) {
      fail(`Unknown font group: ${group}`);
    }
    for (const [name, token] of Object.entries(entries)) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
        fail(`Invalid token name: ${name}`);
      }
      const path = `font.${group}.${name}`,
        value = token.$value;
      const isDimension = ['size', 'line-height', 'letter-spacing'].includes(group);
      if (isDimension) {
        if (token.$type !== 'dimension' || value?.unit !== 'px' || !Number.isFinite(value.value)) {
          fail(`Invalid dimension: ${path}`);
        }
        const dimensionName = group === 'line-height' ? String(value.value).replace('.', '-') : String(value.value);
        if (group !== 'letter-spacing' && (value.value <= 0 || name !== dimensionName)) {
          fail(`Invalid positive dimension: ${path}`);
        }
      } else if (group === 'weight') {
        if (token.$type !== 'fontWeight' || !Number.isFinite(value) || value < 1 || value > 1000) {
          fail(`Invalid weight: ${path}`);
        }
      } else if (
        token.$type !== 'fontFamily' ||
        !(
          (typeof value === 'string' && value.length) ||
          (Array.isArray(value) &&
            value.length &&
            value.every((value) => typeof value === 'string' && value.length))
        )
      ) {
        fail(`Invalid family: ${path}`);
      }
      const cssVariable = token.$extensions?.vp?.cssVariable;
      if (cssVariable && (group !== 'family' || !/^--font-[a-z-]+$/.test(cssVariable))) {
        fail(`Invalid CSS family variable: ${path}`);
      }
      core.set(path, token);
    }
  }
  return core;
}

function cssCore(token) {
  if (token.$type === 'dimension') {
    return `${token.$value.value}px`;
  }
  if (token.$type === 'fontWeight') {
    return String(token.$value);
  }
  const family = (value) => (['system-ui', 'sans-serif', 'monospace', 'ui-monospace'].includes(value) ? value : JSON.stringify(value));
  if (Array.isArray(token.$value)) {
    const [first, ...rest] = token.$value;
    const cssVariable = token.$extensions?.vp?.cssVariable;
    return [cssVariable ? `var(${cssVariable}, ${family(first)})` : family(first), ...rest.map(family)].join(
      ', '
    );
  }
  return family(token.$value);
}

function collectStyles(source, resolve) {
  const styles = [],
    typography = {},
    brandGsm = {};
  for (const [role, sizes] of Object.entries(source.type)) {
    for (const [size, token] of Object.entries(sizes)) {
      const path = `type.${role}.${size}`;
      if (
        !/^[a-z]+$/.test(role) ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(size) ||
        token.$type !== 'typography' ||
        !token.$description?.trim()
      ) {
        fail(`Invalid composite: ${path}`);
      }
      if (Object.keys(token.$value).sort().join() !== Object.keys(properties).sort().join()) {
        fail(`Invalid composite properties: ${path}`);
      }
      const resolved = {};
      for (const [prop, [group]] of Object.entries(properties)) {
        resolved[prop] = resolve(token.$value[prop], group, path);
      }
      const ext = token.$extensions?.vp;
      const mode = ext?.modes?.['gsm'];
      if (!mode || Object.keys(mode).join() !== 'fontFamily') {
        fail(`Missing family-only gsm mode: ${path}`);
      }
      const gsm = { ...resolved, fontFamily: resolve(mode.fontFamily, 'family', path) };
      if (ext.textTransform && ext.textTransform !== 'uppercase') {
        fail(`Unsupported text transform: ${path}`);
      }
      const key = kebab(path);
      typography[key] = resolved;
      brandGsm[key] = gsm;
      styles.push({ path, key, token, ext, resolved, gsm });
    }
  }
  return { styles, typography, brandGsm };
}

function declarations(style, mode = false) {
  return Object.entries(properties)
    .filter(([prop]) => !mode || prop === 'fontFamily')
    .map(([prop, [, , suffix]]) => {
      const ref = reference(mode ? style.ext.modes['gsm'][prop] : style.token.$value[prop]);
      return `  --vp-${style.key}-${suffix}: var(${variable(ref)});`;
    });
}

function legacyValue(property, value) {
  if (property === 'fontFamily') {
    return JSON.stringify(value);
  }
  if (property === 'fontWeight') {
    return String(value);
  }
  return `${value}px`;
}

function verifyLegacyTuples(legacyInputs, compat, resolve) {
  // Verify every shipped legacy tuple before publishing aliases.
  for (const { file, css } of legacyInputs) {
    for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const gsm = /(?:data-brand|data-theme)\s*=\s*["']?gsm/.test(selectors);
      for (const [, name, prop, value] of body.matchAll(
        /--vsp-text-(\w+)-(fontFamily|fontSize|lineHeight|fontWeight|letterSpacing)\s*:\s*([^;]+);/g
      )) {
        if (/^var\(--vp-/.test(value.trim())) continue; // alias of a DLS token (legacy file points at the DLS)
        const style = compat.find((s) => s.name === name);
        if (!style) {
          fail(`Unknown legacy tuple: ${name}`);
        }
        const raw = resolve(
          (gsm && prop === 'fontFamily' ? style.gsm : style.value)[prop],
          properties[prop][0],
          name
        );
        const want = legacyValue(prop, raw);
        if (value.trim() !== want) {
          fail(`Non-identical legacy tuple: ${file}/${name}.${prop}`);
        }
      }
    }
  }
}

export function buildTypography(source, legacyInputs) {
  const core = collectCore(source);
  const resolve = (value, group, path) => {
    const ref = reference(value);
    if (!ref || !ref.startsWith(`font.${group}.`) || !core.has(ref)) {
      fail(`Not a tier-1 ${group} reference: ${path}`);
    }
    const raw = core.get(ref).$value;
    return typeof raw === 'object' && !Array.isArray(raw) ? raw.value : raw;
  };
  const coreCSS = [...core].map(([path, token]) => `  ${variable(path)}: ${cssCore(token)};`);
  const { styles, typography, brandGsm } = collectStyles(source, resolve);
  const utilities = styles.map(
    (style) =>
      `.vp-${style.key}, .vsp-${style.key} {\n${Object.entries(properties)
        .map(([, [, css, suffix]]) => `  ${css}: var(--vp-${style.key}-${suffix});`)
        .join('\n')}${style.ext.textTransform ? `\n  text-transform: ${style.ext.textTransform};` : ''}\n}`
  );

  // Migration-only tuples preserve the shipped face registration and metrics.
  // They are aliases to core typography, never additional semantic styles.
  const compat = source.$extensions.vp.legacyTypography;
  const aliasDeclarations = (gsm = false) =>
    compat.flatMap((style) =>
      Object.entries(properties).map(([prop, [group]]) => {
        const ref = (gsm && prop === 'fontFamily' ? style.gsm : style.value)[prop];
        resolve(ref, group, style.name);
        return `  --vsp-text-${style.name}-${prop}: var(${variable(reference(ref))});`;
      })
    );
  verifyLegacyTuples(legacyInputs, compat, resolve);
  const oldNames = [...core].map(([path]) => `  --vsp-${kebab(path)}: var(${variable(path)});`);
  oldNames.push(
    ...styles.flatMap((style) =>
      Object.entries(properties).map(
        ([, [, , suffix]]) => `  --vsp-${style.key}-${suffix}: var(--vp-${style.key}-${suffix});`
      )
    )
  );
  const css =
    header +
    ':root {\n' +
    coreCSS.join('\n') +
    '\n' +
    oldNames.join('\n') +
    '\n' +
    styles.flatMap((style) => declarations(style)).join('\n') +
    '\n}\n\n' +
    '/* Brand modes: rebind composites at the brand scope (CSS variables resolve where declared). */\n' +
    '[data-brand="gsm"] {\n' +
    oldNames.join('\n') +
    '\n' +
    styles.flatMap((style) => declarations(style, true)).join('\n') +
    '\n}\n\n' +
    utilities.join('\n\n') +
    '\n\n/* LEGACY ALIASES — exact native tuples only; host/scoped mismatches stay unchanged.\n' +
    ' * See docs/dls/tasks/step-3c-report.md for the complete inventory.\n' +
    " * Keep the bridge's light reset and GSM theme selector semantics.\n */\n" +
    ':root, .dark, [data-theme="light"], [data-theme="dark"] {\n' +
    aliasDeclarations().join('\n') +
    '\n}\n[data-brand="gsm"], [data-theme="gsm"] {\n' +
    aliasDeclarations(true).join('\n') +
    '\n}\n';
  return {
    'typography.css': css,
    'typography.ts':
      header +
      '// Resolved dimensions in px; brand modes share semantic names.\n' +
      `export const typography = ${JSON.stringify(typography, null, 2)} as const;\n` +
      `export const typographyModes = { 'gsm': ${JSON.stringify(brandGsm, null, 2)} } as const;\n` +
      'export type TypographyToken = keyof typeof typography;\n',
  };
}
