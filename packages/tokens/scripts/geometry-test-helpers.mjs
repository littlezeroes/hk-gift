/* Reads token sources and published artifacts; verifies token rules and output parity.
 * Writes only temporary test fixtures; covers ARCHITECTURE §3, §4.5 and gate G5. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildGroup, readSource, inventory } from './geometry.mjs';

export async function groupTests(group, semanticPaths) {
  const source = await readSource(group),
    result = await buildGroup(group, source);
  test(`${group}: semantic descriptions and references resolve in every mode`, () => {
    for (const path of semanticPaths) {
      const token = result.own.get(path);
      assert.ok(token.$description?.trim(), path);
      assert.equal(typeof token.$value, 'string', path);
      assert.match(
        token.$value,
        group === 'layout' && path.startsWith('layout.clearance-') && token.$value.startsWith('calc(')
          ? /^calc\(\{[a-z0-9.-]+\}(?: \+ \{[a-z0-9.-]+\})+\)$/
          : /^\{[a-z0-9.-]+\}$/
      );
      for (const mode of ['vp-light', 'vp-dark', 'gsm']) {
        assert.ok(result.resolved[mode][path.replaceAll('.', '-')] !== undefined);
      }
    }
  });
  const invalidSemantics = [
    [
      'raw semantic dimensions',
      (token) => {
        token.$value = { value: 12, unit: 'px' };
      },
    ],
    [
      'missing semantic descriptions',
      (token) => {
        delete token.$description;
      },
    ],
    [
      'dangling semantic references',
      (token) => {
        token.$value = '{size.missing}';
      },
    ],
  ];
  for (const [rule, mutate] of invalidSemantics) {
    test(`${group}: rejects ${rule}`, async () => {
      const copy = structuredClone(source);
      const [namespace, name] = semanticPaths[0].split('.');
      mutate(copy[namespace][name]);
      await assert.rejects(() => buildGroup(group, copy));
    });
  }
  test(`${group}: publishing is deterministic`, async () => {
    assert.deepEqual((await buildGroup(group, structuredClone(source))).files, result.files);
  });
  test(`${group}: G5 matches every generated artifact`, async () => {
    for (const [name, content] of Object.entries(result.files)) {
      assert.ok(content.startsWith('/* GENERATED — do not edit */\n'));
      assert.equal(await readFile(new URL('../generated/' + name, import.meta.url), 'utf8'), content);
    }
  });
  if (['radius', 'size'].includes(group)) {
    test(`${group}: every legacy alias preserves units, values and selectors; all other names are listed`, async () => {
      const rows = await inventory(group);
      for (const row of rows) {
        const alias = result.aliases.find(
          (alias) => alias.name === row.name && alias.selector === row.selector
        );
        if (alias) {
          const sourceToken = /^var\(--vp-([\w-]+)\)$/.exec(row.value)?.[1];
          const aliasToken = /^var\(--vp-([\w-]+)\)$/.exec(alias.css)?.[1];
          assert.ok(aliasToken, `Invalid generated alias for ${row.name}`);
          const unitless = aliasToken.endsWith('-unitless');
          for (const [mode, resolved] of Object.entries(result.resolved)) {
            const outputValue = resolved[aliasToken.replace(/-unitless$/, '')];
            const expected = sourceToken ? `${resolved[sourceToken]}px` : row.value;
            assert.equal(
              `${outputValue}${unitless ? '' : 'px'}`,
              expected,
              `${row.file}: ${row.name} in ${mode}`
            );
          }
          assert.equal(row.conditional, false);
        } else {
          assert.ok(
            result.unmatched.some((alias) => alias.name === row.name),
            `Unreported legacy name: ${row.name}`
          );
        }
      }
      assert.ok(result.aliases.length > 0);
      assert.ok(result.unmatched.length > 0);
    });
  }
  return result;
}
