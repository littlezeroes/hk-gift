/* Reads color sources and generated artifacts; verifies palette names and shipped parity.
 * Writes nothing; covers ARCHITECTURE §3.2 rules 7–8 and gate G5. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { build, collect, modes, resolveColor, colorKey, inventory, readWebColorSource } from './publish-color.mjs';
import { palettePathPattern } from './lib/palette.mjs';
const read = async (relativePath) =>
  JSON.parse(await readFile(new URL(relativePath, import.meta.url), 'utf8'));
const shared = await read('../source/color.tokens.json');
const source = await readWebColorSource();
const result = build(source),
  tokens = collect(source);
test('shared component colors resolve independently of reference skins', () => {
  const sharedTokens = collect(shared);
  assert.doesNotThrow(() => build(shared));
  assert.ok(sharedTokens.has('color.component.transfer-bank-mark-techcombank'));
  assert.equal(sharedTokens.has('color.component.reference-shop-paper'), false);
  assert.ok(tokens.has('color.component.reference-shop-paper'));
});
test('every palette path follows the standard grid or an owner/purpose name', () => {
  for (const path of tokens.keys()) {
    if (path.startsWith('palette.')) {
      assert.match(path, palettePathPattern);
    }
  }
});
test('publisher rejects off-grid steps, malformed owners and nested purpose names', () => {
  for (const path of ['grey.231', 'grey.00', 'blue.910', 'gsm-cyan.70', 'bank.BadOwner', 'overlay.dark.60']) {
    const copy = structuredClone(source);
    const parts = path.split('.');
    let group = copy.palette;
    for (const part of parts.slice(0, -1)) {
      group = group[part] ??= {};
    }
    group[parts.at(-1)] = { $type: 'color', $value: '#123456' };
    assert.throws(() => build(copy), /Invalid (palette path|token name)/);
  }
});
test('all added swatches and bank owner identities retain their shipped values', () => {
  assert.equal(source.$extensions.vp.addedSteps.length, 47);
  for (const row of source.$extensions.vp.addedSteps) {
    assert.equal(tokens.get(row.path).$value, row.value, row.path);
  }
  const bankColors = {
    techcombank: '#ed1c24',
    vietcombank: '#00854a',
    bidv: '#d4a42b',
    vietinbank: '#006bad',
    mb: '#e21f3d',
    lpbank: '#f7941d',
  };
  assert.deepEqual(Object.keys(source.palette.bank).sort(), Object.keys(bankColors).sort());
  for (const [owner, value] of Object.entries(bankColors)) {
    assert.equal(tokens.get(`palette.bank.${owner}`).$value, value);
    for (const mode of modes) {
      assert.equal(resolveColor(tokens, `color.component.bank-card-accent-${owner}`, mode), value);
    }
  }
});
test('all original palette families and duplicate swatches survive verbatim', async () => {
  const original = await read('../tokens/tokens.json');
  assert.equal(source.$extensions.vp.paletteMapping.length, 221);
  for (const row of source.$extensions.vp.paletteMapping) {
    assert.equal(tokens.get(row.path).$value, original.color.palette[row.name]);
  }
  assert.equal(tokens.get('palette.blue.50').$value, tokens.get('palette.blue.100').$value);
});
test('every semantic has a role, description, all modes, and resolving references', () => {
  for (const [path, token] of tokens) {
    if (path.startsWith('palette.')) {
      continue;
    }
    assert.match(path, /^color\.(foreground|background|border|decor|disabled|component|button|extra)\./);
    assert.ok(token.$description.trim());
    assert.deepEqual(Object.keys(token.$extensions.vp.modes), modes);
    for (const mode of modes) {
      assert.match(token.$extensions.vp.modes[mode], /^\{(?:palette|color)\.[\w.-]+\}$/);
      assert.ok(colorKey(resolveColor(tokens, path, mode)));
    }
  }
});
test('brand, buttons, neutral inverse, overrides and alpha retain shipped values', () => {
  for (const mode of ['vp-light', 'vp-dark']) {
    assert.equal(resolveColor(tokens, 'color.button.primary-background', mode), '#edbb62');
    assert.equal(resolveColor(tokens, 'color.button.primary-foreground', mode), '#2b2118');
  }
  assert.equal(resolveColor(tokens, 'color.button.primary-background', 'gsm'), '#2dccd3');
  assert.equal(resolveColor(tokens, 'color.button.primary-foreground', 'gsm'), '#ffffff');
  assert.equal(resolveColor(tokens, 'color.background.inverse-strong', 'vp-light'), '#1f1f1f');
  assert.equal(resolveColor(tokens, 'color.foreground.success', 'vp-light'), '#296b4d');
  assert.equal(resolveColor(tokens, 'color.border.glass', 'vp-dark'), '#ffffff3d');
  assert.equal(tokens.get('color.button.primary-background').$value, '{color.background.brand}');
});
test('wallet rims keep the shipped alpha and VinClub notifications keep their explicit host theme', () => {
  for (const mode of modes) {
    assert.equal(resolveColor(tokens, 'color.component.wallet-glass-edge', mode), '#ffffff59');
    assert.equal(resolveColor(tokens, 'color.component.sonner-success-surface', mode), '#e5fcf6');
    assert.equal(resolveColor(tokens, 'color.component.sonner-success-surface-dark', mode), '#001610');
    assert.equal(resolveColor(tokens, 'color.component.sonner-info-border', mode), '#3b82f6');
  }
});

test('VinClub membership finishes and native reader chrome preserve their identities across modes', async () => {
  const profile = await read('../tokens/react-dom-v15.json');
  const membership = {
    'home-ink': '--vsp-v15-material-1f1a18',
    'home-muted-ink': '--vsp-v15-material-6d6663',
    'membership-gold-accent': '--vsp-v15-material-f6d67e',
    'membership-champagne-metal': '--vsp-v15-material-e4cfac',
    'membership-leather-start': '--vsp-v15-material-2a1d19',
    'membership-leather-end': '--vsp-v15-material-1f1512',
    'brand-wine': '--vsp-v15-material-9e0025',
    'brand-gold': '--vsp-v15-material-d9b06f',
  };
  for (const mode of modes) {
    for (const [role, pigment] of Object.entries(membership)) {
      assert.equal(resolveColor(tokens, `color.component.vinclub-${role}`, mode), profile.tokens[pigment]);
    }
    assert.equal(resolveColor(tokens, 'color.component.nfc-system-scrim', mode), '#00000066');
    assert.equal(resolveColor(tokens, 'color.component.nfc-system-shadow', mode), '#00000011');
  }
});
test('published aliases preserve every inventoried declaration in their namespace', async () => {
  const records = await inventory();
  for (const alias of result.aliases) {
    /* A legacy declaration that already points at a DLS token (var(--vp-…)) has nothing to preserve. */
    for (const record of records.filter((record) => record.name === alias.name && !/^var\(--vp-[\w-]+\)(\s*!important)?$/.test(record.value.trim()))) {
      const mode = { light: 'vp-light', dark: 'vp-dark', 'brand-gsm': 'gsm' }[record.mode];
      let value = resolveColor(tokens, alias.modes[mode].slice(1, -1), mode);
      if (alias.alpha?.[mode] !== undefined) {
        value =
          value.slice(0, 7) +
          Math.round(alias.alpha[mode] * 255)
            .toString(16)
            .padStart(2, '0');
      }
      assert.equal(colorKey(value), colorKey(record.value), `${alias.name}: ${record.file}:${record.line}`);
    }
  }
});
const invalidColors = [
  [
    'raw semantic colors',
    (sourceCopy) => {
      sourceCopy.color.foreground.primary.$value = '#fff';
    },
  ],
  [
    'dangling palette references',
    (sourceCopy) => {
      sourceCopy.color.foreground.primary.$extensions.vp.modes.gsm = '{palette.missing.0}';
    },
  ],
  [
    'missing descriptions',
    (sourceCopy) => {
      delete sourceCopy.color.foreground.primary.$description;
    },
  ],
  [
    'out-of-range alpha',
    (sourceCopy) => {
      sourceCopy.color.foreground.primary.$extensions.vp.alpha = { gsm: 2 };
    },
  ],
];
for (const [rule, mutate] of invalidColors) {
  test(`color: rejects ${rule}`, () => {
    const copy = structuredClone(source);
    mutate(copy);
    assert.throws(() => build(copy));
  });
}
test('all outputs are deterministic and generated solely from source', async () => {
  assert.deepEqual(build(structuredClone(source)).files, result.files);
  for (const [name, content] of Object.entries(result.files)) {
    assert.equal(await readFile(new URL('../generated/' + name, import.meta.url), 'utf8'), content);
  }
});
