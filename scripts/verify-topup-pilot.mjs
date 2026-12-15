/* Focused interaction verification for the top-up pilot; does not certify DLS completeness. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from 'playwright';

const out = process.argv[2];
if (!out) throw Error('Usage: node scripts/verify-topup-pilot.mjs <report.json>');
const browser = await chromium.launch({ channel: 'chrome' });
const results = [];
try {
  for (const brand of ['vsp', 'gsm']) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const result = { brand, checks: [], errors };
    try {
      await page.goto(`http://localhost:${process.env.PORT || 3366}/core-wallet/flows?flow=F01&state=F01-S02&embedded=1&theme=light&brand=${brand}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
      const root = page.locator('[data-core-phone]');
      await root.waitFor({ state: 'visible' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForFunction(brand => (document.documentElement.dataset.brand || 'vsp') === brand && document.documentElement.dataset.radiusProfile === 'revolut', brand);
      const input = root.getByRole('textbox', { name: 'Số tiền nạp', exact: true });
      const cta = root.locator('[data-payment-action]');
      await page.waitForFunction(() => !document.querySelector('[data-payment-action]')?.disabled);
      assert.equal(await input.inputValue(), '500.000');
      result.checks.push('Ready fixture renders 500.000đ and an enabled CTA');

      await input.fill('');
      await page.waitForFunction(() => document.querySelector('[data-payment-action]')?.disabled);
      assert.equal(await cta.isDisabled(), true);
      await root.getByRole('button', { name: '1', exact: true }).click();
      await root.getByRole('button', { name: '000', exact: true }).click();
      assert.equal(await input.inputValue(), '1.000');
      await root.getByRole('button', { name: 'Xóa', exact: true }).click();
      assert.equal(await input.inputValue(), '100');
      result.checks.push('Empty disables CTA; keypad digits, triple-zero and delete update the controlled amount');

      await input.fill('abc9.000');
      assert.equal(await input.inputValue(), '9.000');
      assert.equal(await cta.isDisabled(), true);
      await page.waitForTimeout(2300);
      assert.match(await root.locator('#payment-amount-error').innerText(), /10\.000đ/);
      result.checks.push('Digit filtering and delayed below-minimum error preserve the 10.000đ rule');

      await input.fill('500000');
      await page.waitForFunction(() => !document.querySelector('[data-payment-action]')?.disabled);
      assert.equal(await root.locator('#payment-amount-error').count(), 0);
      result.checks.push('Correcting amount clears the error and enables CTA after fee feedback');

      await root.getByRole('button', { name: 'Xem tất cả', exact: true }).click();
      await page.getByRole('radio', { name: 'Chọn nguồn VietinBank', exact: true }).click();
      await page.waitForFunction(() => document.querySelector('[data-bank-source="vietinbank"]')?.getAttribute('data-method-secondary') === null);
      assert.equal(await input.inputValue(), '500.000');
      await root.getByRole('button', { name: 'Xem tất cả', exact: true }).click();
      const selected = page.getByRole('radio', { name: 'Chọn nguồn VietinBank', exact: true });
      assert.equal(await selected.getAttribute('aria-checked'), 'true');
      await selected.click();
      await page.getByRole('dialog').waitFor({ state: 'hidden' });
      assert.equal(await input.inputValue(), '500.000');
      result.checks.push('Selecting or reselecting VietinBank closes the source sheet and preserves the amount');

      const toggle = root.getByRole('switch', { name: 'Nạp vào Sinh lời', exact: true });
      await toggle.click();
      await page.waitForFunction(() => document.querySelector('[data-core-phone]')?.getAttribute('data-header-tint') === 'earn');
      assert.equal(await toggle.getAttribute('aria-checked'), 'true');
      await root.getByRole('button', { name: 'Chi tiết', exact: true }).click();
      await page.getByRole('button', { name: 'Đóng', exact: true }).last().click();
      assert.equal(await input.inputValue(), '500.000');
      assert.equal(await toggle.getAttribute('aria-checked'), 'true');
      result.checks.push('Earn toggle changes draft; details sheet closes without resetting amount or toggle');

      await toggle.click();
      await cta.click();
      await page.waitForFunction(() => document.querySelector('[data-face-id-hud]') || document.querySelector('[data-core-phone]')?.getAttribute('data-scenario') !== 'F01-S02');
      result.checks.push('CTA hands off to existing authentication');
      assert.equal(errors.length, 0, errors.join('\n'));
    } catch (error) { result.failure = error.message; }
    results.push(result);
    console.log(brand, result.failure || `${result.checks.length} checks passed`);
    await context.close();
  }
} finally { await browser.close(); }
fs.writeFileSync(out, JSON.stringify({ scope: 'Top-up pilot interactions only', results }, null, 2) + '\n');
if (results.some(r => r.failure)) process.exitCode = 1;
