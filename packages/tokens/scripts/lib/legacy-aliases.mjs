/* Reads legacy declaration rows and core tokens; plans safe aliases, writes nothing.
 * Implements ARCHITECTURE §3.4 and §4.5; conflicting scopes remain unmatched. */
import { cssName, isDimension, referencePath } from './source.mjs';
export function buildLegacyAliases(rows, own, semantic) {
  const aliases = [],
    unmatched = [];
  const boundDimensions = new Map();
  for (const [path, token] of own) {
    if (!semantic(path) || token.$extensions?.vp?.modes) continue;
    const primitive = own.get(referencePath(token.$value));
    if (isDimension(primitive?.$value)) {
      boundDimensions.set(`var(${cssName(path)})`, `${primitive.$value.value}px`);
    }
  }
  const dimension = (value) => boundDimensions.get(value) ?? value;
  const candidates = new Map();
  for (const row of rows) {
    if (!candidates.has(row.name)) {
      candidates.set(row.name, []);
    }
    candidates.get(row.name).push(row);
  }
  for (const [name, entries] of [...candidates].sort(([left], [right]) => left.localeCompare(right, 'en'))) {
    const plans = [];
    // A canonical binding can share a selector with its original pixel value.
    for (const row of entries) {
      const value = dimension(row.value);
      const raw = /^(-?\d+(?:\.\d+)?)(px)?$/.exec(value);
      const target =
        raw &&
        [...own].find(
          ([path, token]) => !semantic(path) && isDimension(token.$value) && token.$value.value === Number(raw[1])
        );
      const conflicts = entries.some((entry) => entry.selector === row.selector && dimension(entry.value) !== value);
      // Preserve signed zero verbatim: a positive zero alias loses its source spelling.
      const signedZero = raw && Object.is(Number(raw[1]), -0);
      if (row.conditional || !row.selector || !target || conflicts || signedZero) {
        plans.length = 0;
        break;
      }
      const variable = boundDimensions.has(row.value) ? row.value : `var(${cssName(target[0])})`;
      plans.push({
        ...row,
        value,
        target: target[0],
        css: raw[2] ? variable : `var(${cssName(target[0])}-unitless)`,
      });
    }
    if (!plans.length) {
      unmatched.push({ name, declarations: entries });
    } else {
      for (const plan of plans) {
        if (!aliases.some((alias) => alias.name === name && alias.selector === plan.selector)) {
          aliases.push(plan);
        }
      }
    }
  }
  return { aliases, unmatched };
}

function compareNames([left], [right]) {
  if (left < right) {
    return -1;
  }
  if (left > right) {
    return 1;
  }
  return 0;
}
export function spacingAliases(legacy, tokens, scale) {
  const aliases = [];
  const unmatched = [];
  for (const [name, values] of [...legacy].sort(compareNames)) {
    const value = [...values][0];
    const px = /^(-?\d+(?:\.\d+)?)px$/.test(value) ? Number.parseFloat(value) : NaN;
    if (values.size === 1 && scale.includes(px)) {
      aliases.push(`  ${name}: var(--vp-space-${px});`);
    } else {
      unmatched.push(` * ${name}: ${[...values].sort().join(' | ')}`);
    }
  }
  for (const [path] of tokens) {
    aliases.push(`  --vsp-${path.replaceAll('.', '-')}: var(--vp-${path.replaceAll('.', '-')});`);
  }
  return { aliases, unmatched };
}
