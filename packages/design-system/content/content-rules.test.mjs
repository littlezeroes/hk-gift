import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const rules = JSON.parse(await readFile(new URL('./content-rules.json', import.meta.url), 'utf8'));
const scopes = new Set([
  'money', 'account', 'card', 'phone', 'date', 'time', 'line-break',
  'tone', 'error', 'casing', 'punctuation', 'template',
]);

// No global/multiline flags: examples are independent complete fields. Unicode
// mode supports Vietnamese and the button rule's Unicode letter properties.
function accepts(rule, value) {
  return (!rule.pattern || new RegExp(rule.pattern, 'u').test(value))
    && (!rule.forbid || !new RegExp(rule.forbid, 'u').test(value));
}

test('rules have unique IDs, supported scopes, matchers and labeled examples', () => {
  assert.ok(Array.isArray(rules) && rules.length > 0);
  const ids = new Set();
  for (const rule of rules) {
    assert.match(rule.id, /^C-[a-z0-9-]+$/u);
    assert.ok(!ids.has(rule.id), `Duplicate ID: ${rule.id}`);
    ids.add(rule.id);
    assert.ok(scopes.has(rule.scope), `${rule.id}: unsupported scope`);
    assert.ok(typeof rule.rule === 'string' && rule.rule.trim().length > 0);
    assert.ok(rule.pattern || rule.forbid, `${rule.id}: missing executable matcher`);
    for (const key of ['pattern', 'forbid']) {
      if (rule[key] !== undefined) {
        assert.ok(typeof rule[key] === 'string' && rule[key].length > 0);
        assert.doesNotThrow(() => new RegExp(rule[key], 'u'), `${rule.id}: invalid ${key}`);
      }
    }
    for (const label of ['good', 'bad']) {
      assert.ok(Array.isArray(rule.examples?.[label]) && rule.examples[label].length > 0,
        `${rule.id}: missing ${label} examples`);
      assert.ok(rule.examples[label].every(value => typeof value === 'string'));
    }
    if (rule.appliesTo !== undefined) {
      assert.ok(Array.isArray(rule.appliesTo) && rule.appliesTo.length > 0);
      assert.ok(rule.appliesTo.every(id => typeof id === 'string' && id.length > 0));
    }
  }
});

for (const rule of rules) {
  test(`${rule.id}: every good example passes pattern and forbid`, () => {
    for (const value of rule.examples.good) {
      assert.ok(accepts(rule, value), `${rule.id} rejected good example ${JSON.stringify(value)}`);
    }
  });
  test(`${rule.id}: every bad example fails at least one matcher`, () => {
    for (const value of rule.examples.bad) {
      assert.ok(!accepts(rule, value), `${rule.id} accepted bad example ${JSON.stringify(value)}`);
    }
  });
}

// Boundary cases beyond the embedded examples protect the formatting contract.
const byId = id => {
  const rule = rules.find(candidate => candidate.id === id);
  assert.ok(rule, `Missing required rule ${id}`);
  return rule;
};
test('money rejects spacing, decimals, missing units and malformed grouping', () => {
  const rule = byId('C-money-format');
  for (const value of ['1 000đ', '1.00đ', '1.000.000.00đ', '1.000', '0.000đ', '1.000\u00a0đ', '1.000đ\n']) {
    assert.ok(!accepts(rule, value), JSON.stringify(value));
  }
  for (const value of ['1đ', '999đ', '1.000đ', '+0đ', '-999.999.999đ']) {
    assert.ok(accepts(rule, value), JSON.stringify(value));
  }
});
test('length limits include spaces and accept their exact boundary', () => {
  for (const [id, limit] of [['C-title-length', 140], ['C-dialog-body-length', 150]]) {
    const rule = byId(id);
    assert.ok(accepts(rule, `${'ắ'.repeat(limit - 1)}.`));
    assert.ok(!accepts(rule, `${'ắ'.repeat(limit)}.`));
  }
});
test('line rules inspect rendered LF/CRLF, not browser layout', () => {
  assert.ok(!accepts(byId('C-line-no-orphan'), 'Liên kết ngân\r\nhàng'));
  assert.ok(!accepts(byId('C-line-title-count'), 'Một\r\nHai\r\nBa'));
  assert.ok(!accepts(byId('C-line-protected-groups'), 'tài\r\nkhoản'));
  assert.ok(accepts(byId('C-line-protected-groups'), 'tài\u00a0khoản'));
});
