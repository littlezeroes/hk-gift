/* Reads token sources and published artifacts; verifies token rules and output parity.
 * Writes only temporary test fixtures; covers ARCHITECTURE §3, §4.5 and gate G5. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir, mkdtemp, rm, cp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { chromium } from '@playwright/test';
import { buildTypography, properties, readInputs } from './publish-typography.mjs';

const root = new URL('../../../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const source = JSON.parse(await read('packages/tokens/source/typography.tokens.json'));
const inputs = await readInputs();
const built = buildTypography(source, inputs);
const clone = () => structuredClone(source);
const resolve = (ref) =>
  ref
    .slice(1, -1)
    .split('.')
    .reduce((node, key) => node[key], source).$value;
const styles = Object.entries(source.type).flatMap(([role, sizes]) =>
  Object.entries(sizes).map(([size, token]) => ({ name: `${role}-${size}`, token }))
);

test('all composites reference typed core values, carry descriptions and preserve host measurements', async () => {
  const host = await read('app/(core)/globals.css');
  const utilities = [...host.matchAll(/@utility typo-([\w-]+)\s*\{([^}]+)\}/g)];
  assert.equal(utilities.length, 22);
  assert.ok(styles.length >= 23); // Component web roles extend, rather than replace, the host styles.
  for (const { name, token } of styles) {
    assert.equal(token.$type, 'typography');
    assert.ok(token.$description.trim());
    for (const ref of Object.values(token.$value)) {
      assert.match(ref, /^\{font\.[a-z-]+\.[a-z0-9-]+\}$/);
    }
    const gsm = token.$extensions.vp.modes['gsm'];
    if (name === 'rest-chart-mono') {
      assert.equal(gsm.fontFamily, '{font.family.mono}');
      assert.deepEqual(resolve(gsm.fontFamily), [
        'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas',
        'Liberation Mono', 'Courier New', 'monospace',
      ]);
      assert.match(built['typography.css'], /ui-monospace, "SFMono-Regular"/);
    } else {
      assert.match(gsm.fontFamily, /^\{font.family.google-sans-flex(?:-[a-z]+)?\}$/);
    }
  }
  for (const [, name, body] of utilities) {
    const token = styles.find((style) => style.name === name).token;
    for (const [prop, [, css]] of Object.entries(properties)) {
      const old = new RegExp(`${css}:\\s*([^;]+);`).exec(body)?.[1];
      const value = resolve(token.$value[prop]);
      if (prop === 'fontFamily') {
        assert.deepEqual(value, ['Inter', 'system-ui', 'sans-serif']);
      } else {
        assert.equal(typeof value === 'object' ? `${value.value}px` : String(value), old ?? '0px', `${name}.${prop}`);
      }
    }
  }
  assert.deepEqual(source.type.title.xl.$value, {
    fontFamily: '{font.family.inter}',
    fontSize: '{font.size.28}',
    lineHeight: '{font.line-height.40}',
    fontWeight: '{font.weight.semibold}',
    letterSpacing: '{font.letter-spacing.tight}',
  });
  assert.equal(resolve(source.type.title.m.$value.letterSpacing).value, -0.1);
});

const invalidTypography = [
  [
    'raw semantic values',
    (sourceCopy) => {
      sourceCopy.type.title.xl.$value.fontSize = 28;
    },
  ],
  [
    'references to the wrong core type',
    (sourceCopy) => {
      sourceCopy.type.title.xl.$value.fontSize = '{font.weight.semibold}';
    },
  ],
  [
    'dangling core references',
    (sourceCopy) => {
      sourceCopy.type.title.xl.$value.fontSize = '{font.size.999}';
    },
  ],
  [
    'blank descriptions',
    (sourceCopy) => {
      sourceCopy.type.title.xl.$description = ' ';
    },
  ],
  [
    'missing GSM modes',
    (sourceCopy) => {
      delete sourceCopy.type.title.xl.$extensions.vp.modes;
    },
  ],
  [
    'non-pixel core dimensions',
    (sourceCopy) => {
      sourceCopy.font.size['28'].$value.unit = 'rem';
    },
  ],
];
for (const [rule, mutate] of invalidTypography) {
  test(`typography: rejects ${rule}`, () => {
    const changed = clone();
    mutate(changed);
    assert.throws(() => buildTypography(changed, inputs));
  });
}

test('typography: rejects divergent legacy tuples', () => {
  const changed = structuredClone(inputs);
  changed[0].css = changed[0].css.replace('--vsp-text-titleXl-fontSize: 28px', '--vsp-text-titleXl-fontSize: 29px');
  assert.throws(() => buildTypography(source, changed), /Non-identical legacy tuple/);
});

test('generated outputs are deterministic and --check detects missing outputs and drift without writing', async () => {
  for (const [file, content] of Object.entries(built)) {
    assert.equal(await read(`packages/tokens/generated/${file}`), content);
    assert.equal(buildTypography(source, inputs)[file], content);
  }
  const fixture = await mkdtemp(join(tmpdir(), 'vp-typography-drift-'));
  try {
    const copies = [
      'packages/tokens/scripts/publish-typography.mjs',
      'packages/tokens/source/typography.tokens.json',
      ...inputs.map((input) => input.file),
    ];
    for (const file of copies) {
      const dest = join(fixture, file);
      await mkdir(join(dest, '..'), { recursive: true });
      await writeFile(dest, await read(file));
    }
    await cp(new URL('./lib/', import.meta.url), join(fixture, 'packages/tokens/scripts/lib'), {
      recursive: true,
    });
    const script = join(fixture, copies[0]);
    const run = (check) => spawnSync(process.execPath, [script, ...(check ? ['--check'] : [])], { encoding: 'utf8' });
    assert.match(run(true).stderr, /Missing generated output/);
    assert.equal(run(false).status, 0);
    const cssFile = join(fixture, 'packages/tokens/generated/typography.css');
    const first = await readFile(cssFile, 'utf8');
    assert.equal(run(false).status, 0);
    assert.equal(await readFile(cssFile, 'utf8'), first);
    assert.equal(run(true).status, 0);
    for (const name of ['typography.css', 'typography.ts']) {
      const file = join(fixture, 'packages/tokens/generated', name);
      const before = await readFile(file, 'utf8');
      await writeFile(file, `${before}\n/* drift */\n`);
      const result = run(true);
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, /Generated drift/);
      assert.equal(await readFile(file, 'utf8'), `${before}\n/* drift */\n`);
      await writeFile(file, before);
    }
  } finally {
    await rm(fixture, { recursive: true, force: true });
  }
});

test(
  'Chromium: published typography matches source metrics and preserves the existing host utilities',
  {
    skip:
      process.env.VSP_TYPOGRAPHY_BROWSER !== '1' &&
      'Set VSP_TYPOGRAPHY_BROWSER=1 on a host that permits Chromium and local HTTP servers.',
  },
  async (t) => {
    const assets = new Map();
    const server = createServer(async (request, response) => {
      try {
        if (request.url.startsWith('/fonts/')) {
          response.end(await readFile(new URL(`public${request.url}`, root)));
        } else {
          response.setHeader('Content-Type', 'text/html');
          response.end(assets.get(request.url) ?? '');
        }
      } catch {
        response.statusCode = 404;
        response.end();
      }
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    let browser;
    try {
      browser = await chromium.launch({ channel: 'chrome', headless: true });
      const page = await browser.newPage({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 1,
        reducedMotion: 'reduce',
      });
      const extras = (
        await Promise.all(
          [
            'app/dls-bridge.css',
            'packages/design-system/components/ui/header.css',
            'packages/design-system/components/ui/payment-amount.css',
            'packages/design-system/components/ui/payment-parts.css',
            'packages/design-system/src/react-dom/activation-foundations.css',
          ].map(read)
        )
      ).join('\n');
      // Migrated header and payment components already consume DLS variables. Measure their
      // baseline from the W3C source, independently of the CSS publisher, before applying its output.
      const propertyNames = { fontFamily: 'family', fontSize: 'size', lineHeight: 'line-height', fontWeight: 'weight', letterSpacing: 'letter-spacing' };
      function referenceMetrics(gsm) {
        const declarations = [];
        for (const { name, token } of styles) {
          const values = gsm ? token.$extensions.vp.modes.gsm : token.$value;
          for (const [property, ref] of Object.entries(values)) {
            const raw = resolve(ref);
            const value = Array.isArray(raw)
              ? raw.map(family => family.includes(' ') ? JSON.stringify(family) : family).join(', ')
              : typeof raw === 'object' ? raw.value + raw.unit : String(raw);
            declarations.push(`--vp-type-${name}-${propertyNames[property]}:${value}`);
          }
        }
        return (gsm ? '[data-brand="gsm"]' : ':root') + '{' + declarations.join(';') + '}';
      }
      const expectedVariables = referenceMetrics(false) + referenceMetrics(true);
      const coreGlobals = await read('app/(core)/globals.css');
      const hostNames = [...coreGlobals.matchAll(/@utility typo-([\w-]+)\s*\{/g)].map(match => match[1]);
      const rows = [
        'plain',
        'vsp-header',
        'vsp-header host',
        'vsp-payment-amount',
        'vsp-payment-parts',
        'activation',
        'inherited',
      ]
        .map(
          (scope) =>
            `<section class="${scope}" ${scope === 'activation' ? 'data-activation-screen' : ''} ${
              scope.includes('host') ? 'data-host-typography' : ''
            }>${hostNames
              .map((name) => `<div class="typo-${name}">Tiêu đề ${name} 123.456 đ</div>`)
              .join('')}<div class="typo-title-xl font-bold">Combined weight override</div></section>`
        )
        .join('');
      const fontFaces = [
        "@font-face{font-family:Inter;src:url('/fonts/inter-3.19/Inter-Regular.otf');font-weight:400}",
        "@font-face{font-family:Inter;src:url('/fonts/inter-3.19/Inter-Medium.otf');font-weight:500}",
        "@font-face{font-family:Inter;src:url('/fonts/inter-3.19/Inter-SemiBold.otf');font-weight:600}",
        '@font-face{font-family:"Google Sans Flex";' +
          "src:url('/fonts/google-sans-flex-variable-vi.woff2');font-weight:100 900}",
      ].join('');
      for (const area of ['core', 'vinpay', 'vinclub']) {
        const globals = await read(`app/(${area})/globals.css`);
        // Browser fixture uses the literal @utility declarations from the current source;
        // Tailwind's class registration becomes ordinary utilities in its existing layer.
        const utilities = [...globals.matchAll(/@utility (typo-[\w-]+)\s*\{([^}]+)\}/g)]
          .map(([, name, body]) => `.${name}{${body}}`)
          .join('\n');
        const families =
          area === 'vinclub'
            ? ''
            : ':root{--font-heading-family:var(--font-inter,"Inter"),system-ui,sans-serif;--font-tit' +
              'le-family:var(--font-inter,"Inter"),system-ui,sans-serif;--font-body-family:var(--fon' +
              't-inter,"Inter"),system-ui,sans-serif;--font-caption-family:var(--font-inter,"Inter")' +
              ',system-ui,sans-serif}[data-brand="gsm"]{--font-heading-family:var(--font-google-sans' +
              ',"Google Sans Flex"),system-ui,sans-serif;--font-title-family:var(--font-google-sans,' +
              '"Google Sans Flex"),system-ui,sans-serif;--font-body-family:var(--font-google-sans,"G' +
              'oogle Sans Flex"),system-ui,sans-serif;--font-caption-family:var(--font-google-sans,"' +
              'Google Sans Flex"),system-ui,sans-serif}';
        assets.set(
          `/${area}`,
          '<html><head><style>@layer theme,base,components,utilities;' +
            fontFaces +
            families +
            '@layer base{body{margin:0;font-family:Inter;font-size:16px;line-height:24px}}' +
            `@layer utilities{${utilities}.font-bold{font-weight:700}}${extras}` +
            `.inherited{letter-spacing:2px}</style><style id="w3c-reference">${expectedVariables}</style></head><body>${rows}` +
            `<aside data-brand="gsm">${rows}<div data-theme="light">${rows}</div>` +
            `<div data-theme="dark">${rows}</div><div class="dark">${rows}</div></aside>` +
            `<aside data-theme="gsm">${rows}</aside></body></html>`
        );
        await page.goto(`http://127.0.0.1:${server.address().port}/${area}`);
        await page.evaluate(() => document.fonts.ready);
        const snapshot = () =>
          page.locator('section div').evaluateAll((elements) =>
            elements.map((element) => {
              const computed = getComputedStyle(element),
                bounds = element.getBoundingClientRect();
              return [
                computed.fontFamily,
                computed.fontSize,
                computed.lineHeight,
                computed.fontWeight,
                computed.letterSpacing,
                computed.textTransform,
                bounds.x,
                bounds.y,
                bounds.width,
                bounds.height,
              ];
            })
          );
        const before = await snapshot();
        const pixelsBefore = await page.screenshot({ fullPage: true });
        await page.locator('#w3c-reference').evaluate(reference => reference.remove());
        const style = await page.addStyleTag({ content: built['typography.css'] });
        await page.evaluate(() => document.fonts.ready);
        assert.deepEqual(await snapshot(), before, `${area} computed styles and geometry unchanged`);
        assert.deepEqual(await page.screenshot({ fullPage: true }), pixelsBefore, `${area} screenshot byte-identical`);
        // Compare every new host utility against its current utility, in both brands.
        if (area !== 'vinclub') {
          const comparisons = await page.evaluate((names) => {
            return [undefined, 'gsm'].flatMap((brand) =>
              names.map((name) => {
                const box = document.createElement('section');
                if (brand) {
                  box.dataset.brand = brand;
                }
                box.innerHTML = `<div class="typo-${name}">Text</div><div class="vp-type-${name}">Text</div>`;
                document.body.append(box);
                const values = [...box.children].map((element) => {
                  const computed = getComputedStyle(element);
                  return [
                    computed.fontFamily,
                    computed.fontSize,
                    computed.lineHeight,
                    computed.fontWeight,
                    computed.letterSpacing === 'normal' ? '0px' : computed.letterSpacing,
                    computed.textTransform,
                  ];
                });
                box.remove();
                return { name, brand, values };
              })
            );
          }, hostNames);
          for (const { name, brand, values } of comparisons) {
            assert.deepEqual(values[0], values[1], `${area}/${brand ?? 'vp'}/${name}`);
          }
        }
        await style.evaluate((element) => element.remove());
        t.diagnostic(
          `${area}: ${before.length} existing text nodes, 390px viewport; ` +
            'computed styles/geometry and full-page PNG identical.'
        );
      }
      await page.close();
    } finally {
      if (browser) {
        await browser.close();
      }
      await new Promise((resolve) => server.close(resolve));
    }
  }
);

test('native semantic styles are removed; legacy tuples retain exact core references', async () => {
  assert.equal(
    styles.some((sourceCopy) => sourceCopy.name.endsWith('-native')),
    false
  );
  assert.ok(source.type.caption['s-caps-dot']);
  const gsmBlock = built['typography.css'].split('[data-brand="gsm"] {')[1].split('}')[0];
  assert.ok(
    gsmBlock.includes('--vsp-type-title-m-family: var(--vp-type-title-m-family);'),
    'Rebind old aliases where CSS variables resolve in the GSM scope'
  );
  const compat = source.$extensions.vp.legacyTypography;
  assert.equal(compat.length, 23);
  for (const style of compat) {
    for (const [prop, [group]] of Object.entries(properties)) {
      const target = style.value[prop].slice(1, -1).replaceAll('.', '-');
      assert.ok(built['typography.css'].includes(`--vsp-text-${style.name}-${prop}: var(--vp-${target});`));
      assert.ok(target.startsWith(`font-${group}-`));
    }
  }
  assert.doesNotMatch(built['typography.css'], /--vp-type-[a-z-]+-native-/);
});
