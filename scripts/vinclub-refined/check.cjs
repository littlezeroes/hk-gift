const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = process.env.VINCLUB_BASE_URL || 'http://localhost:3300';
const out = path.resolve(process.env.VINCLUB_QA_OUTPUT || 'output/vinclub-refined');
async function run() {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
  const results = []; const errors = [];
  try {
    for (const mode of ['light', 'dark']) for (const width of [320, 390, 430, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: width > 700 ? 1000 : 844 }, reducedMotion: 'reduce' });
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(`${base}/vinclub-home/refined?mode=${mode}`);
      await page.locator('.vrf-membership img').waitFor({ state: 'visible' });
      await page.evaluate(() => document.fonts.ready);
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const audit = await page.evaluate(async () => {
        const result = await axe.run(document.querySelector('.vrf-workspace'), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } });
        return { violations: result.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })), incomplete: result.incomplete.map(v => ({ id: v.id, nodes: v.nodes.length })) };
      });
      const metrics = await page.evaluate(() => {
        const phone = document.querySelector('.vrf-phone'); const scroll = document.querySelector('.vrf-scroll');
        const small = [...phone.querySelectorAll('button')].filter(e => { const r=e.getBoundingClientRect();return r.width>0 && (r.width<44 || r.height<44); }).map(e => e.getAttribute('aria-label') || e.textContent);
        return { overflow: scroll.scrollWidth > scroll.clientWidth + 1 || document.documentElement.scrollWidth > innerWidth + 1, small, broken: [...phone.querySelectorAll('img')].filter(i => i.complete && !i.naturalWidth).map(i => i.src), cardRadius: getComputedStyle(document.querySelector('.vrf-membership')).borderRadius, zoom: document.querySelector('meta[name=viewport]').content, indicator: !!phone.querySelector('.vrf-indicator') };
      });
      assert.equal(metrics.overflow, false, `${mode}/${width}: overflow`);assert.deepEqual(metrics.small, [], `${mode}/${width}: small targets`);assert.deepEqual(metrics.broken, []);assert.equal(metrics.cardRadius, '28px');assert.ok(!metrics.zoom.includes('user-scalable=no'));assert.ok(metrics.indicator);
      await page.screenshot({ path: path.join(out, `${mode}-${width}.png`) });
      if (width === 390) {
        await page.locator('.vrf-phone').evaluate(e => e.style.zoom = '2');
        assert.ok(await page.locator('.vrf-scroll').evaluate(e => e.scrollWidth <= e.clientWidth + 1), '200% CSS zoom overflow');
        await page.locator('.vrf-phone').evaluate(e => e.style.zoom = '');
      }
      const scope = page.locator('.vrf-phone');
      await scope.getByRole('button', { name: 'Khám phá quyền lợi', exact: true }).click();
      await page.getByRole('dialog').waitFor();
      await page.keyboard.press('Escape');
      await page.getByRole('dialog').waitFor({ state: 'hidden' });
      await page.waitForFunction(() => document.activeElement?.textContent.includes('Khám phá quyền lợi'), { timeout: 3000 });
      await scope.getByRole('button', { name: 'Ẩn số dư' }).click();assert.ok((await scope.locator('.vrf-balance').innerText()).includes('••'));await scope.getByRole('button', { name: 'Hiện số dư' }).click();
      await scope.getByRole('navigation').getByRole('button', { name: 'Khám phá', exact: true }).click();
      const search = scope.getByRole('searchbox');
      await search.fill('phu quoc');assert.equal(await scope.locator('.vrf-experience').count(), 2);
      await search.fill('zzzzzz');await scope.getByText('Chưa có trải nghiệm phù hợp').waitFor();await scope.getByRole('button', { name: 'Xóa bộ lọc' }).click();assert.equal(await scope.locator('.vrf-experience').count(), 5);
      await scope.getByRole('button', { name: 'Âm nhạc', exact: true }).click();assert.equal(await scope.locator('.vrf-experience').count(), 1);
      await scope.getByRole('button', { name: 'Lưu Đêm nhạc giữa đảo ngọc', exact: true }).click();
      await scope.getByRole('navigation').getByRole('button', { name: 'Đã lưu', exact: true }).click();assert.equal(await scope.locator('.vrf-experience').count(), 1);
      await page.reload();await scope.getByRole('navigation').getByRole('button', { name: 'Đã lưu', exact: true }).click();await scope.locator('.vrf-experience').waitFor();assert.equal(await scope.locator('.vrf-experience').count(), 1);
      await scope.getByRole('button', { name: 'Chi tiết Đêm nhạc giữa đảo ngọc' }).click();await page.getByRole('dialog').getByText('Lưu trải nghiệm', { exact: true }).waitFor({state:'hidden'});
      await page.getByRole('dialog').getByRole('button', {name:'Bỏ lưu trải nghiệm'}).click();await page.keyboard.press('Escape');await scope.getByText('Một nơi cho những điều bạn thích').waitFor();
      await scope.getByRole('navigation').getByRole('button', { name: 'Khám phá', exact: true }).click();
      await page.screenshot({ path: path.join(out, `${mode}-${width}-discovery.png`) });
      results.push({ mode, width, metrics, audit });
      await page.close();
    }
    assert.deepEqual(errors, [], 'runtime errors');
    fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify({ results, errors }, null, 2));
    const violations = results.flatMap(r => r.audit.violations.map(v => ({ mode:r.mode, width:r.width, ...v })));
    console.log(JSON.stringify({ cases: results.length, runtimeErrors: errors, violations }, null, 2));
    assert.equal(violations.length, 0, 'axe violations');
  } finally { await browser.close(); }
}
run().catch(e => { console.error(e); process.exitCode = 1; });
