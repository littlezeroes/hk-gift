/* flows: real taps from the real entry (Home, Tiện ích tab, Quét QR, VAS home) to the result screen.
   Steps search every visible frame (Home → Tiện ích iframe → payment iframe) for a visible control by role/text,
   so the walk does not depend on frame nesting or CSS class names. Final screen of each flow → .verify/flows/<name>.png */
import fs from 'node:fs';
import path from 'node:path';
import {newContext, newPage, VERIFY_DIR, wait} from './lib.mjs';

const HOME = '/vinclub-home/visual-10?visual=V15&layout=2&tier=V%C3%A0ng&bar=labels&wallet=active';
const VAS = '/vas/home?embedded=1&hostCanvas=sumeria&brand=vsp';
const SUCCESS = 'Giao dịch thành công';

async function visibleFrames(page) {
  const viewport = page.viewportSize();
  const visible = [];
  async function collect(frame) {
    for (const child of frame.childFrames()) {
      const element = await child.frameElement().catch(() => null);
      if (!element) continue;
      const box = await element.boundingBox().catch(() => null);
      const inView = box && box.width >= 300 && box.x + box.width > 0 && box.y + box.height > 0 &&
        (!viewport || box.x < viewport.width && box.y < viewport.height);
      const shown = inView && await element.isVisible().catch(() => false);
      await element.dispose();
      if (shown) await collect(child);
    }
    visible.push(frame);
  }
  await collect(page.mainFrame());
  return visible;
}

async function find(page, make, what, timeout = 15000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    for (const frame of await visibleFrames(page)) {
      const loc = make(frame);
      const n = await loc.count().catch(() => 0);
      for (let i = 0; i < n; i++) if (await loc.nth(i).isVisible().catch(() => false)) return loc.nth(i);
    }
    await wait(200);
  }
  throw new Error(`not found: ${what}`);
}

const btn = name => [f => f.getByRole('button', {name, exact: true}), `button "${name}"`];
const txt = t => [f => f.getByText(t, {exact: false}), `text "${t}"`];
const exact = t => [f => f.getByText(t, {exact: true}), `text "${t}"`];
const sel = s => [f => f.locator(s), s];
/* Find + click, re-finding if the control moved or was covered mid-transition (frames swap while the app animates).
   A click can land and still report a timeout on a slow machine: if the control is gone afterwards, the tap counted
   and the next step is the judge (it fails when the screen did not advance). */
const tap = async (page, [make, what]) => {
  let loc = await find(page, make, what);
  for (let attempt = 1; ; attempt++) {
    try { await loc.click({timeout: 5000}); break; }
    catch (e) {
      if (attempt >= 3) throw e;
      await wait(500);
      try { loc = await find(page, make, what, 2000); } catch { break; }
    }
  }
  await wait(350);
};
const see = (page, [make, what]) => find(page, make, what, 20000);
const keys = async (page, digits) => { for (const d of digits) await tap(page, btn(d)); };
const maybe = async (page, [make, what], ms = 2500) => { try { await (await find(page, make, what, ms)).click(); await wait(350); } catch { /* optional step */ } };

const openUtilities = async page => { await tap(page, sel('[data-vsp-glass-bar] button:has-text("Tiện ích")')); await see(page, btn('Nạp / Rút')); };
const openScanner = async page => { await tap(page, btn('Quét QR')); await tap(page, btn('Tải ảnh QR')); };

export const FLOWS = [
  {name: 'nap-tien', title: 'Nạp tiền', start: HOME, run: async page => {
    await openUtilities(page); await tap(page, btn('Nạp / Rút'));
    await keys(page, '500000'); await tap(page, btn('Nạp tiền'));
    await tap(page, btn('Xác thực'));
    await tap(page, btn('Mở Techcombank để xác thực')); await tap(page, btn('Đã xác thực'));
    await see(page, txt(SUCCESS)); await see(page, txt('500.000đ'));
  }},
  {name: 'rut-tien', title: 'Rút tiền', start: HOME, run: async page => {
    await openUtilities(page); await tap(page, btn('Nạp / Rút'));
    await tap(page, exact('Rút tiền')); await see(page, txt('Số tiền rút'));
    await keys(page, '200000'); await tap(page, btn('Rút tiền'));
    await tap(page, btn('Xác thực'));
    await see(page, txt(SUCCESS)); await see(page, txt('200.000đ'));
  }},
  {name: 'chuyen-vi', title: 'Chuyển tiền đến ví', start: HOME, run: async page => {
    await openUtilities(page); await tap(page, btn('Chuyển'));
    await see(page, sel('[data-core-view="transfer"][data-transfer-ready]'));
    await tap(page, sel('[data-transfer-recipients] button:has(> span:text-is("VinPay"))'));
    await maybe(page, btn('Bỏ qua'));
    await tap(page, exact('Phạm Minh Nhật')); await see(page, btn('Chuyển tiền'));
    await keys(page, '100000'); await tap(page, btn('Chuyển tiền')); await tap(page, btn('Xác thực'));
    await see(page, txt(SUCCESS)); await see(page, txt('100.000đ'));
  }},
  {name: 'chuyen-bank', title: 'Chuyển tiền đến ngân hàng', start: HOME, run: async page => {
    await openUtilities(page); await tap(page, btn('Chuyển'));
    await see(page, sel('[data-core-view="transfer"][data-transfer-ready]'));
    await tap(page, sel('[data-transfer-recipients] button:has(> span:text-is("Techcombank"))')); await see(page, btn('Tiếp tục'));
    await keys(page, '1903456789'); await tap(page, btn('Tiếp tục'));
    await see(page, txt('NGUYEN MINH KHOA'));
    await keys(page, '150000'); await tap(page, btn('Chuyển tiền')); await tap(page, btn('Xác thực'));
    await see(page, txt(SUCCESS)); await see(page, txt('NGUYEN MINH KHOA'));
  }},
  {name: 'qr-khong-so-tien', title: 'QR không số tiền', start: HOME, run: async page => {
    await openScanner(page); await tap(page, txt('Ví VinPay · không số tiền'));
    await see(page, txt('Số tiền'));
    await keys(page, '50000'); await tap(page, btn('Chuyển tiền')); await tap(page, btn('Xác thực'));
    await see(page, txt(SUCCESS)); await see(page, txt('50.000đ'));
  }},
  {name: 'qr-co-so-tien', title: 'QR có số tiền', start: HOME, run: async page => {
    await openScanner(page); await tap(page, txt('Ví VinPay · có số tiền'));
    await tap(page, btn('Chuyển tiền')); await tap(page, btn('Xác thực'));
    await see(page, txt(SUCCESS)); await see(page, txt('100.000đ'));
  }},
  {name: 'vas-nap-dien-thoai', title: 'VAS · Nạp tiền điện thoại', start: VAS, run: async page => {
    await tap(page, btn('Nạp tiền')); await tap(page, btn('Mẹ')); await tap(page, btn('100.000đ'));
    await tap(page, btn('Nạp ngay')); await tap(page, btn('Nạp tiền')); await tap(page, btn('Xác thực'));
    await see(page, txt(SUCCESS)); await see(page, txt('100.000đ'));
  }},
  {name: 'lich-su-chi-tiet', title: 'Lịch sử → chi tiết giao dịch', start: HOME, run: async page => {
    await openUtilities(page); await tap(page, btn('Lịch sử'));
    await tap(page, txt('Giao dịch tại Vinpearl'));
    await see(page, txt('Chi tiết giao dịch')); await see(page, txt('+59'));
  }},
];

export async function runFlows(browser, base, {only = '', log = () => {}} = {}) {
  const dir = path.join(VERIFY_DIR, 'flows');
  fs.mkdirSync(dir, {recursive: true});
  const list = FLOWS.filter(f => !only || f.name.includes(only) || f.title.includes(only));
  const failures = [];
  let passed = 0;
  for (const flow of list) {
    const context = await newContext(browser);
    const page = await newPage(context);
    const t = Date.now();
    try {
      await page.goto(base + flow.start, {waitUntil: 'load', timeout: 90000});
      await flow.run(page);
      passed++;
      log(`  flow ${flow.title}: ok (${((Date.now() - t) / 1000).toFixed(1)}s)`);
    } catch (e) {
      failures.push(`${flow.title}: ${String(e.message).split('\n')[0]} → .verify/flows/${flow.name}.png`);
    } finally {
      await page.screenshot({path: path.join(dir, flow.name + '.png')}).catch(() => {});
      await context.close();
    }
  }
  return {failures, passed, total: list.length};
}
