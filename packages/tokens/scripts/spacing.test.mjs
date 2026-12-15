/* Reads token sources and published artifacts; verifies token rules and output parity.
 * Writes only temporary test fixtures; covers ARCHITECTURE §3, §4.5 and gate G5. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../../../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const { space } = JSON.parse(await read('packages/tokens/source/spacing.tokens.json'));
const css = await read('packages/tokens/generated/tokens.css');
const aliases = await read('packages/tokens/generated/legacy-aliases.css');
const scale = [2, 4, 6, 8, 10, 12, 14, 16, 20, 22, 24, 28, 32, 40, 48, 64];
const definitions = (text) => new Map([...text.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
const published = definitions(css);

test('W3C dimensions and semantic references match the read-only spacing-system source', async () => {
  const system = await read('app/(core)/spacing-system/system.ts');
  const core = Object.entries(space).filter(([name]) => /^\d+$/.test(name));
  assert.deepEqual(
    core.map(([name]) => Number(name)),
    scale
  );
  for (const [name, token] of core) {
    assert.equal(token.$type, 'dimension');
    assert.deepEqual(token.$value, { value: Number(name), unit: 'px' });
    assert.equal(published.get(`--vp-space-${name}`), `${name}px`);
    assert.match(system, new RegExp(`token: "space-${name}", px: ${name},`));
  }
  const semantics = [
    ...system.matchAll(/token: "space-([a-z-]+)", ref: "space-(\d+)[^"]*", px: (\d+), use: "([^"]+)"/g),
  ];
  assert.equal(semantics.length, 15);
  // The reference table is a required subset; component roles may extend semantic choices (§3.1).
  assert.ok(Object.keys(space).length >= scale.length + semantics.length);
  for (const [name, token] of Object.entries(space).filter(([name]) => !/^\d+$/.test(name))) {
    assert.match(token.$value, /^\{space\.\d+\}$/);
    assert.ok(token.$description.trim());
    assert.ok([0, 1, 2, 3, 4, 'frame'].includes(token.$extensions?.vp?.level));
    assert.equal(published.get(`--vp-space-${name}`), `var(--vp-${token.$value.slice(1, -1).replace('.', '-')})`);
  }
  const levels = {
    'screen-inset': 'frame',
    'screen-top': 1,
    'section-gap': 4,
    'section-title': 2,
    'card-padding': 3,
    'card-padding-compact': 2,
    'stack-xs': 1,
    'stack-sm': 1,
    'stack-md': 2,
    'stack-lg': 3,
    'inline-xs': 0,
    'inline-sm': 0,
    'inline-md': 0,
    'inline-lg': 0,
    'action-gap': 2,
  };
  for (const [, name, ref, px] of semantics) {
    assert.equal(ref, px);
    assert.equal(space[name].$type, 'dimension');
    assert.equal(space[name].$value, `{space.${ref}}`);
    assert.ok(space[name].$description.trim());
    assert.equal(space[name].$extensions.vp.level, levels[name]);
    assert.equal(published.get(`--vp-space-${name}`), `var(--vp-space-${ref})`);
  }
});

test('every legacy alias preserves all existing declared values; unmatched names are documented', async () => {
  const inputs = [
    'packages/tokens/src/tokens/web.generated.css',
    'packages/tokens/src/legacy.generated.css',
    'apps/vinclub/home-kit/react/tokens.css',
    'app/dls-bridge.css',
  ];
  const old = new Map();
  for (const file of inputs) {
    for (const match of (await read(file)).matchAll(/(--[\w-]+):\s*([^;{}]+);/g)) {
      const [, name, value] = match;
      if (!/^(--vsp-v15-space-|--vsp-space-[\w-]+$|--component-fixed-bottom-(px-22|pt-12|pb-34)$)/.test(name)) {
        continue;
      }
      if (!old.has(name)) {
        old.set(name, new Set());
      }
      old.get(name).add(value.trim());
    }
  }
  const aliasRules = definitions(aliases.replace(/\/\*[\s\S]*?\*\//g, ''));
  let matched = 0;
  for (const [name, values] of old) {
    const target = aliasRules.get(name);
    if (target) {
      assert.match(target, /^var\(--vp-space-\d+\)$/);
      const resolved = published.get(target.slice(4, -1));
      assert.deepEqual([...values], [resolved], name);
      matched++;
    } else {
      assert.ok(aliases.includes(` * ${name}: `), name);
      assert.ok(values.size !== 1 || !scale.some((px) => values.has(`${px}px`)), `Missing identical alias: ${name}`);
    }
  }
  assert.equal(aliasRules.size, matched + Object.keys(space).length, 'Previous generated spacing names remain aliases');
  assert.equal(aliasRules.get('--vsp-space-space1'), 'var(--vp-space-4)');
  assert.equal(aliasRules.get('--component-fixed-bottom-px-22'), 'var(--vp-space-22)');
  assert.equal(aliasRules.get('--component-fixed-bottom-pt-12'), 'var(--vp-space-12)');
});

test('all global app entries load new token CSS after the existing token bridge', async () => {
  for (const area of ['core', 'vinclub', 'vinpay']) {
    const layout = await read(`app/(${area})/layout.tsx`);
    assert.ok(
      layout.indexOf('import "../dls-bridge.css"') <
        layout.indexOf('import "../../packages/tokens/generated/tokens.css"')
    );
    assert.ok(
      layout.indexOf('import "../../packages/tokens/generated/tokens.css"') <
        layout.indexOf('import "../../packages/tokens/generated/legacy-aliases.css"')
    );
  }
});
