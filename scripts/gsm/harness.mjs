/* GSM Smart OTP harness: chụp màn local (390x844 @1x) và so với ảnh Figma @2x trong ref/.
   Dùng: node scripts/gsm/harness.mjs [id ...]   (không truyền id = chạy hết screens.json)
   Kết quả: out/<id>.local.png, out/<id>.diff.png, out/report.json; in ra % điểm lệch và vùng lệch. */
import { chromium } from 'playwright';
import { PNG } from 'pngjs';
import fs from 'node:fs';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const screens = JSON.parse(fs.readFileSync(path.join(dir, 'screens.json'), 'utf8'));
const want = process.argv.slice(2);
const list = want.length ? screens.filter(s => want.includes(s.id)) : screens;
const base = process.env.GSM_ORIGIN || 'http://localhost:3366';
const TOL = Number(process.env.GSM_TOL || 24); // sai số kênh màu cho khử răng cưa chữ
const browser = await chromium.launch({ channel: 'chrome', args: ['--font-render-hinting=none'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const report = fs.existsSync(path.join(dir, 'out/report.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'out/report.json'))) : {};
for (const s of list) {
  const refFile = path.join(dir, 'ref', s.id + '.png');
  if (!fs.existsSync(refFile)) { console.log(s.id, 'THIẾU ref'); continue; }
  await page.goto(`${base}/gsm/smart-otp?screen=${s.id}&brand=gsm&embedded=1&fit=viewport&harness=1`, { waitUntil: 'networkidle' });
  const isGsm = () => page.waitForFunction(() => document.documentElement.dataset.brand === 'gsm', null, { timeout: 30000 }).then(() => true, () => false);
  if (!(await isGsm())) { await page.reload({ waitUntil: 'networkidle' }); if (!(await isGsm())) console.log(s.id, 'brand chưa áp sau khi tải lại'); }
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200); // chờ brand áp xong và transition màu nút chạy hết
  const buf = await page.screenshot({ animations: 'disabled', caret: 'hide' });
  fs.writeFileSync(path.join(dir, 'out', s.id + '.local.png'), buf);
  const a = PNG.sync.read(fs.readFileSync(refFile)), b = PNG.sync.read(buf);
  if (a.width !== b.width || a.height !== b.height) { console.log(s.id, `SAI KÍCH THƯỚC ref ${a.width}x${a.height} local ${b.width}x${b.height}`); continue; }
  const d = new PNG({ width: a.width, height: a.height });
  let bad = 0; const rows = new Uint32Array(a.height), cols = new Uint32Array(a.width);
  for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 4;
    const m = Math.max(Math.abs(a.data[i] - b.data[i]), Math.abs(a.data[i + 1] - b.data[i + 1]), Math.abs(a.data[i + 2] - b.data[i + 2]));
    const g = (a.data[i] + a.data[i + 1] + a.data[i + 2]) / 3;
    if (m > TOL) { bad++; rows[y]++; cols[x]++; d.data[i] = 255; d.data[i + 1] = 0; d.data[i + 2] = 0; d.data[i + 3] = 255; }
    else { d.data[i] = d.data[i + 1] = d.data[i + 2] = 255 - (255 - g) * 0.25; d.data[i + 3] = 255; }
  }
  fs.writeFileSync(path.join(dir, 'out', s.id + '.diff.png'), PNG.sync.write(d));
  // vùng lệch theo dải hàng (đơn vị pt)
  const bands = []; let st = -1;
  for (let y = 0; y <= a.height; y++) { const on = y < a.height && rows[y] > 0; if (on && st < 0) st = y; if (!on && st >= 0) { bands.push([st, y]); st = -1; } }
  const pct = +(bad / (a.width * a.height) * 100).toFixed(3);
  report[s.id] = { pct, bad, bands: bands.slice(0, 20), at: new Date().toISOString() };
  console.log(`${s.id.padEnd(28)} lệch ${pct}%  (${bad} px)  ${bands.slice(0, 8).map(b => b.join('–')).join(', ')}`);
}
fs.writeFileSync(path.join(dir, 'out/report.json'), JSON.stringify(report, null, 1));
await browser.close();
