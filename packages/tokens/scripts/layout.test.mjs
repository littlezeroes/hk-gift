/* Reads token sources and published artifacts; verifies token rules and output parity.
 * Writes only temporary test fixtures; covers ARCHITECTURE §3, §4.5 and gate G5. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { groupTests } from './geometry-test-helpers.mjs';
const referenceDimensions = {
  'screen-width': 390,
  inset: 22,
  'status-bar': 54,
  'text-keyboard': 315,
  'phone-preview-height': 844,
  'nav-bar': 56,
  'tab-bar': 64,
  'home-indicator': 34,
  'clearance-tabbar': 122,
  'glass-bar': 66,
  'clearance-glass-navigation': 132,
  'clearance-glass-navigation-content': 140,
  'clearance-action': 100,
  'clearance-action-spacious': 118,
  'clearance-stacked-actions': 160,
  'carousel-portrait-width': 218,
  'review-canvas-width': 1200,
  'review-canvas-wide': 1440,
  'qr-camera-square': 300,
  'feed-thumbnail-width': 96,
  'wallet-card-strip': 38,
  'clearance-home-gold': 232,
  'clearance-home-discovery': 360,
  'clearance-home-discovery-compact': 248,
  'clearance-home-news': 380,
  'clearance-contract-signing': 280,
  'empty-inset': 0,
  'rank-gem-width': 104,
  'clearance-loan-onboarding': 220,
  'loan-stepper': 72,
  'clearance-loan-form-header': 194,
  'clearance-loan-form-error': 242,
  'clearance-loan-number-pad': 356,
  'clearance-loan-contract': 240,
  'clearance-loan-payment': 190,
  'clearance-form-keypad-home': 74,
};
const names = Object.keys(referenceDimensions);
const result = await groupTests('layout', names.map((name) => 'layout.' + name));
test('layout: only semantic tokens, exact dimensions and calculated clearance', () => {
  assert.equal(result.own.size, names.length);
  for (const [role, expected] of Object.entries(referenceDimensions)) {
    for (const mode of Object.values(result.resolved)) assert.equal(mode['layout-' + role], expected, role);
  }
  assert.match(
    result.files['layout.css'],
    new RegExp(
      '--vp-layout-clearance-tabbar: calc\\(var\\(--vp-layout-tab-bar\\) ' +
        '\\+ var\\(--vp-layout-home-indicator\\) \\+ var\\(--vp-space-24\\)\\);'
    )
  );
});
test('all app layouts import all four CSS files directly after typography', async () => {
  for (const area of ['core', 'vinpay', 'vinclub']) {
    const content = await readFile(new URL(`../../../app/(${area})/layout.tsx`, import.meta.url), 'utf8');
    assert.ok(
      content.includes(
        ['typography', 'radius', 'size', 'shadow', 'layout']
          .map((g) => `import "../../packages/tokens/generated/${g}.css";`)
          .join('\n')
      )
    );
  }
});
test('central legacy stylesheet loads radius and size migration aliases', async () => {
  const content = await readFile(new URL('../generated/legacy-aliases.css', import.meta.url), 'utf8');
  for (const group of ['radius', 'size']) {
    assert.ok(content.includes(`@import './legacy-aliases-${group}.css';`));
  }
});
