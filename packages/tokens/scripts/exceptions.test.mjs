import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildExceptions } from './publish-exceptions.mjs';
const source = JSON.parse(await readFile(new URL('../source/exceptions.tokens.json', import.meta.url), 'utf8'));
test('exceptions: primitive references, descriptions, component scopes and generated parity', async () => {
  const result = await buildExceptions(source);
  for (const [name, content] of Object.entries(result.files)) assert.equal(await readFile(new URL(`../generated/${name}`, import.meta.url), 'utf8'), content);
});
const entry = (value = '{size.2}') => ({ $type: 'dimension', $value: value, $description: 'Component-specific geometry has no shared role.' });
test('exceptions: rejects unresolved references and semantic references', async () => {
  for (const value of ['{size.missing}', '{size.icon-sm}', '2px']) await assert.rejects(buildExceptions({ x: { button: { test: entry(value) } } }), /primitive reference/);
});
test('exceptions: rejects missing description and unknown component id', async () => {
  await assert.rejects(buildExceptions({ x: { button: { test: { ...entry(), $description: '' } } } }), /description/);
  await assert.rejects(buildExceptions({ x: { nonexistent: { test: entry() } } }), /component scope/);
});
test('exceptions: publishes a valid component token in all modes', async () => {
  const result = await buildExceptions({ x: { 'text-field': { stroke: entry() } } });
  assert.equal(result.own.size, 1);
  assert.match(result.files['exceptions.css'], /--vp-x-text-field-stroke: var\(--vp-size-2\)/);
  assert.match(result.files['exceptions.ts'], /"x-text-field-stroke"/);
});

test('exceptions: validates every mode override', async () => {
  await assert.rejects(buildExceptions({ x: { button: { test: { ...entry(), $extensions: { vp: { modes: { 'vp-dark': '{size.missing}' } } } } } } }), /primitive reference/);
  await assert.rejects(buildExceptions({ x: { button: { test: { ...entry(), $extensions: { vp: { modes: { unknown: '{size.2}' } } } } } } }), /Unknown mode/);
});
