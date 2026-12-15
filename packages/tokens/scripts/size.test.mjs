/* Reads token sources and published artifacts; verifies token rules and output parity.
 * Writes only temporary test fixtures; covers ARCHITECTURE §3, §4.5 and gate G5. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupTests } from './geometry-test-helpers.mjs';
const roles = {
  'touch-target': 44,
  'icon-sm': 16,
  'icon-md': 20,
  'icon-lg': 24,
  'control-sm': 32,
  'control-md': 40,
  'control-lg': 48,
  avatar: 44,
};
const result = await groupTests(
  'size',
  Object.keys(roles).map((name) => 'size.' + name)
);
test('size: architecture roles have exact px values', () => {
  for (const [name, value] of Object.entries(roles)) {
    for (const mode of ['vp-light', 'vp-dark', 'gsm']) {
      assert.equal(result.resolved[mode]['size-' + name], value);
    }
  }
  assert.ok(result.aliases.some((alias) => alias.name === '--component-tab-min-h-44'));
});
