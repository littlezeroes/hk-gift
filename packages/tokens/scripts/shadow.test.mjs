/* Reads token sources and published artifacts; verifies token rules and output parity.
 * Writes only temporary test fixtures; covers ARCHITECTURE §3, §4.5 and gate G5. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupTests } from './geometry-test-helpers.mjs';
const result = await groupTests(
  'shadow',
  ['border', 'subtle', 'card', 'sheet', 'glass'].map((name) => 'elevation.' + name)
);
test('shadow: effects retain exact Figma values', () => {
  for (const [name, y, blur, color] of [
    ['border', 1, 0, '#0000004d'],
    ['subtle', 1, 4, '#0000001a'],
    ['card', 2, 10, '#00000033'],
    ['sheet', 0, 40, '#00000026'],
    ['glass', 0, 40, '#00000026'],
  ]) {
    const value = result.resolved['vp-light']['elevation-' + name];
    assert.deepEqual(value, {
      color,
      offsetX: { value: 0, unit: 'px' },
      offsetY: { value: y, unit: 'px' },
      blur: { value: blur, unit: 'px' },
      spread: { value: 0, unit: 'px' },
    });
  }
});
test('shadow: core colors reference the palette', () => {
  for (const [path, token] of result.own) {
    if (path.startsWith('shadow.')) {
      for (const layer of Array.isArray(token.$value) ? token.$value : [token.$value]) {
        if (typeof layer === 'string') continue;
        assert.match(layer.color, /^\{palette\.[a-z0-9.-]+\}$/);
      }
    }
  }
});
test('shadow: Glass retains its backdrop blur', () => {
  assert.deepEqual(result.own.get('elevation.glass').$extensions.vp.backdropBlur, { value: 10, unit: 'px' });
  assert.match(result.files['shadow.css'], /--vp-elevation-glass-backdrop-blur: 10px;/);
});

test('shadow: W3C layer arrays publish comma-separated CSS and ordered TS arrays', async () => {
  const { buildGroup, readSource } = await import('./geometry.mjs');
  const source = await readSource('shadow');
  source.shadow.fixture = {
    $type: 'shadow',
    $value: [source.shadow.subtle.$value, source.shadow.card.$value],
  };
  const built = await buildGroup('shadow', source);
  assert.match(built.files['shadow.css'],
    /--vp-shadow-fixture: 0px 1px 4px 0px var\(--vp-palette-shadow-subtle\), 0px 2px 10px 0px var\(--vp-palette-shadow-card\);/);
  assert.deepEqual(built.resolved['vp-light']['shadow-fixture'], [
    built.resolved['vp-light']['shadow-subtle'], built.resolved['vp-light']['shadow-card'],
  ]);
  assert.deepEqual(result.resolved['vp-light']['elevation-dialog'], [
    result.resolved['vp-light']['shadow-dialog-ambient'], result.resolved['vp-light']['shadow-dialog-contact'],
  ]);
  assert.match(built.files['shadow.ts'], /"shadow-fixture": \[/);
  source.shadow.fixture.$value = [];
  await assert.rejects(() => buildGroup('shadow', source), /Empty shadow list/);
});
