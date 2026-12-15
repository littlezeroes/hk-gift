/* Reads token sources and published artifacts; verifies token rules and output parity.
 * Writes only temporary test fixtures; covers ARCHITECTURE §3, §4.5 and gate G5. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { readSource, buildGroup } from './geometry.mjs';
import { groupTests } from './geometry-test-helpers.mjs';
const roles = ['card', 'list-group', 'button-primary', 'button-secondary', 'chip', 'sheet', 'input'];
const result = await groupTests(
  'radius',
  roles.map((name) => 'radius.' + name)
);
test('radius: core scale matches the architecture', () => {
  const numeric = [...result.own.keys()]
    .map((path) => path.slice('radius.'.length))
    .filter((key) => /^\d+(?:-5)?$/.test(key))
    .map((key) => Number(key.replace('-', '.')))
    .sort((a, b) => a - b);
  assert.deepEqual(numeric, [0, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 14.5, 15, 16, 18, 20, 22, 22.5, 23, 24, 25, 26, 27, 28, 30, 32, 34, 36, 38, 39, 40, 42, 44, 45, 46, 47, 48, 52, 55, 60, 64, 67, 100, 160]);
  assert.equal(result.resolved['vp-light']['radius-full'], 10000);
});
test('radius: every brand resolves the specified roles', () => {
  for (const mode of ['vp-light', 'vp-dark', 'gsm']) {
    assert.deepEqual(
      roles.map((name) => result.resolved[mode]['radius-' + name]),
      [28, 14, mode === 'gsm' ? 12 : 10000, mode === 'gsm' ? 12 : 100, 10000, 24, 12]
    );
  }
});
test('radius: migrate identical legacy values and preserve unmatched names', () => {
  assert.ok(result.aliases.some((alias) => alias.name === '--radius-14'));
  assert.ok(result.aliases.some((alias) => alias.name === '--vsp-metrics-buttonPrimaryRadius'));
  assert.ok(result.unmatched.some((alias) => alias.name === '--vsp-v15-radius-9999px'));
});

test('radius: half-pixel geometry belongs to measured component artwork', async () => {
  const source = await readSource('radius');
  const { x } = JSON.parse(await readFile(new URL('../source/exceptions.tokens.json', import.meta.url), 'utf8'));
  const privateRadii = Object.values(x).flatMap((parts) => Object.values(parts).map((token) => token.$value));
  const fractional = Object.keys(source.radius).filter((key) => /^\d+-5$/.test(key));
  for (const key of fractional) {
    assert.ok(privateRadii.includes(`{radius.${key}}`), key);
    for (const mode of ['vp-light', 'vp-dark', 'gsm']) {
      assert.equal(result.resolved[mode][`radius-${key}`], Number(key.replace('-', '.')));
    }
  }
  const invalid = structuredClone(source);
  invalid.radius.chip.$value = '{radius.14-5}';
  await assert.rejects(buildGroup('radius', invalid), /Not a core reference/);
});

test('radius: Tailwind compiles DLS bindings for every standard and directional utility', async () => {
  const { compile } = await import('tailwindcss');
  const bridge = await readFile(new URL('../../design-system/src/react-dom/tailwind-radius.css', import.meta.url), 'utf8');
  const compiler = await compile(bridge + '\n@tailwind utilities;');
  const standard = ['rounded', 'rounded-xs', 'rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl', 'rounded-2xl', 'rounded-3xl', 'rounded-4xl', 'rounded-full'];
  const directional = ['rounded-t-full', 'rounded-ee-full', 'rounded-b-lg'];
  const css = compiler.build([...standard, ...directional]);
  for (const name of [...standard, ...directional]) {
    const rule = css.match(new RegExp('\\.' + name + '\\s*\\{([^}]+)\\}'));
    assert.ok(rule, name);
    const declarations = rule[1].trim().split(';').filter((value) => value.trim());
    for (const value of declarations) {
      assert.match(value, /^\s*border-[\w-]*radius:\s*var\(--vp-radius-[\w-]+\)$/, name);
    }
  }
  assert.doesNotMatch(css, /calc\(infinity|\d(?:px|rem)\b/);
});
