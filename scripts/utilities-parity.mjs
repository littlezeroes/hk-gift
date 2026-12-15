#!/usr/bin/env node
/* GATE "giống trang Tiện ích": đo phong cách hiển thị thật (393×852) của trang Tiện ích VinClub (chuẩn) và của màn cần kiểm,
 * rồi báo mọi giá trị màn kiểm dùng mà trang Tiện ích KHÔNG dùng:
 *   T  kiểu chữ   (font-family đầu · size · weight · line-height · letter-spacing)
 *   C  màu chữ / màu nền đặc (rgb, sai số ±6 mỗi kênh)
 *   R  bo góc của bề mặt có nền/viền/bóng
 *   S  đổ bóng (box-shadow)
 *   I  cỡ icon svg (w×h) và độ dày nét (stroke-width)
 * Dùng:
 *   node scripts/utilities-parity.mjs [--origin http://localhost:3300] [--ref <url>] [--json] [--allow <file.json>] <url|path> […]
 *   (url/path tương đối được nối với --origin). Ảnh, video, canvas, iframe và vùng có [data-parity-exempt="<lý do>"] bỏ qua.
 * --allow: JSON {"T":[…],"C":[…],"R":[…],"S":[…],"I":[…]} các giá trị đã được user duyệt riêng cho khu (ghi lý do trong file).
 * Exit 1 khi có lệch. */
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(new URL('../package.json', import.meta.url));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const origin = opt('origin') || 'http://localhost:3300';
const REF = opt('ref') || '/ui-templates/sumeria/vsp?host=vinclub&header=glass&walletLook=whiteglass&homeUI=v15&reminders=0&embedded=1&hostBack=1&hostTab=1&mode=light&tier=V%C3%A0ng';
/* --inject-css "<css>": thử nghiệm what-if trên màn kiểm (không sửa code). */
const injectCss = opt('inject-css');
const allow = opt('allow') ? JSON.parse(fs.readFileSync(opt('allow'), 'utf8')) : {};
const targets = args.filter((a, i) => !a.startsWith('--') && !['origin', 'ref', 'allow', 'inject-css'].includes((args[i - 1] || '').slice(2)));
if (!targets.length) { console.error('cần ít nhất 1 url'); process.exit(2); }
const abs = u => /^https?:/.test(u) ? u : origin + u;
const exe = process.env.CHR || '/Users/huykieu/Library/Caches/ms-playwright/chromium-1217/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';

function collect() {
  const out = { T: {}, C: {}, R: {}, S: {}, I: {} };
  const add = (k, v, sample) => { if (!v) return; (out[k][v] ??= sample || ''); };
  const vis = el => { const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1 || r.bottom < 0 || r.top > 852 || r.right < 0 || r.left > 393) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0.05; };
  const skip = el => el.closest('[data-parity-exempt],img,video,canvas,iframe,picture,[data-status-bar],.vk-status,.vk-indicator,.xs-indicator,[aria-hidden="true"] [class*=status]');
  const rgb = c => { const m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); if (p.length > 3 && p[3] < 0.95) return null; return `rgb(${p.slice(0, 3).map(Math.round).join(',')})`; };
  for (const el of document.querySelectorAll('body *')) {
    if (!vis(el) || skip(el)) continue;
    const cs = getComputedStyle(el);
    const ownText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    const text = ownText ? [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').slice(0, 40) : '';
    if (ownText && /^\d{1,2}:\d{2}$/.test(text)) continue; /* device status-bar clock */
    if (ownText) {
      add('T', `${cs.fontFamily.split(',')[0].replace(/["']/g, '').trim()} ${cs.fontSize}/${cs.lineHeight} w${cs.fontWeight} ls${cs.letterSpacing}`, text);
      const tc = rgb(cs.color); if (tc) add('C', 'text ' + tc, text);
    }
    const bg = rgb(cs.backgroundColor);
    const painted = !!bg || parseFloat(cs.borderTopWidth) > 0 || (cs.boxShadow !== 'none' && !/^(rgba\(0, 0, 0, 0\) 0px 0px 0px 0px,? ?)+$/.test(cs.boxShadow.trim()));
    if (bg) add('C', 'bg ' + bg, el.className?.toString().slice(0, 40) || el.tagName);
    const rad = cs.borderTopLeftRadius;
    if (painted && rad && rad !== '0px') { const r = el.getBoundingClientRect(); const pill = parseFloat(rad) >= Math.min(r.width, r.height) / 2 - 1; add('R', pill ? 'pill' : rad, el.className?.toString().slice(0, 40) || el.tagName); }
    const realShadow = cs.boxShadow !== 'none' && !/^(rgba\(0, 0, 0, 0\) 0px 0px 0px 0px,? ?)+$/.test(cs.boxShadow.trim());
    if (realShadow) add('S', cs.boxShadow.replace(/\s+/g, ' '), el.className?.toString().slice(0, 40) || el.tagName);
    if (el.tagName.toLowerCase() === 'svg') { const r = el.getBoundingClientRect(); const sw = el.querySelector('[stroke-width]')?.getAttribute('stroke-width') || cs.strokeWidth; add('I', `${Math.round(r.width)}x${Math.round(r.height)} sw${sw}`, el.closest('[aria-label]')?.getAttribute('aria-label') || ''); }
  }
  return out;
}

const near = (a, b) => { const pa = a.match(/\d+/g)?.map(Number), pb = b.match(/\d+/g)?.map(Number); return pa && pb && pa.length === 3 && pb.length === 3 && pa.every((v, i) => Math.abs(v - pb[i]) <= 6); };
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 393, height: 852 } });
const shoot = async (url, inject) => {
  await page.goto(abs(url), { waitUntil: 'domcontentloaded', timeout: 90000 }); await page.waitForTimeout(3500);
  if (inject) { await page.addStyleTag({ content: inject }); await page.waitForTimeout(300); }
  const merged = { T: {}, C: {}, R: {}, S: {}, I: {} };
  const h = await page.evaluate(() => Math.max(...[...document.querySelectorAll('*')].map(e => e.scrollHeight > e.clientHeight + 10 && /auto|scroll/.test(getComputedStyle(e).overflowY) ? e.scrollHeight : 0), document.documentElement.scrollHeight));
  for (let y = 0; y < Math.min(h, 6000); y += 700) {
    await page.evaluate(y => { for (const e of document.querySelectorAll('*')) if (e.scrollHeight > e.clientHeight + 10 && /auto|scroll/.test(getComputedStyle(e).overflowY)) e.scrollTop = y; window.scrollTo(0, y); }, y);
    await page.waitForTimeout(300);
    const part = await page.evaluate(collect);
    for (const k in part) for (const v in part[k]) merged[k][v] ??= part[k][v];
  }
  return merged;
};
const ref = await shoot(REF);
/* Default = "giống tổng thể style" (user 2026-11-12: không bắt giống hệt Tiện ích): so theo NHÓM có dung sai.
 *   T  cùng font · cỡ ±2px · nhóm độ đậm (thường <500 · vừa 500–650 · đậm ≥700); bỏ line-height/letter-spacing
 *   C  ±24 mỗi kênh; xám với xám lệch sáng ≤24 coi là cùng
 *   R  nhóm bo góc: pill · ≤6 · 8–12 · 14–18 · 20–32 · >32
 *   S  chỉ lệch khi Tiện ích không dùng đổ bóng mà màn kiểm có
 *   I  cỡ icon ±4px, nét ±0.3
 * --strict: so từng giá trị như cũ. */
const strict = args.includes('--strict');
const px = v => parseFloat(v) || 0;
const wb = w => (w = +w, w < 500 ? 'regular' : w < 700 ? 'medium' : 'bold');
const tparse = v => { const m = v.match(/^(.*) ([\d.]+)px\/[^ ]+ w(\d+)/); return m && { fam: m[1], size: +m[2], w: wb(m[3]) }; };
const cparse = v => { const [kind, c] = v.split(' '); const p = c?.match(/\d+/g)?.map(Number); return p && { kind, p }; };
const grey = p => Math.max(...p) - Math.min(...p) <= 8;
const rb = v => v === 'pill' ? 'pill' : (r => r <= 6 ? '<=6' : r <= 12 ? '8-12' : r <= 18 ? '14-18' : r <= 32 ? '20-32' : '>32')(px(v));
const iparse = v => { const m = v.match(/(\d+)x(\d+) sw([\d.]+)?/); return m && { w: +m[1], h: +m[2], sw: parseFloat(m[3] || '0') }; };
const loose = {
  T: (v, pool) => { const a = tparse(v); return a && pool.some(x => { const b = tparse(x); return b && b.fam === a.fam && b.w === a.w && Math.abs(b.size - a.size) <= 2; }); },
  C: (v, pool) => { const a = cparse(v); return a && pool.some(x => { const b = cparse(x); if (!b || b.kind !== a.kind) return false; if (grey(a.p) && grey(b.p)) return Math.abs(a.p[0] - b.p[0]) <= 24; return a.p.every((c, i) => Math.abs(c - b.p[i]) <= 24); }); },
  R: (v, pool) => pool.some(x => rb(x) === rb(v)),
  S: (v, pool) => pool.length > 0,
  I: (v, pool) => { const a = iparse(v); return a && pool.some(x => { const b = iparse(x); return b && Math.abs(b.w - a.w) <= 4 && Math.abs(b.h - a.h) <= 4 && Math.abs(b.sw - a.sw) <= 0.3; }); },
};
const results = [];
for (const t of targets) {
  const got = await shoot(t, injectCss);
  const off = []; let total = 0;
  for (const k of ['T', 'C', 'R', 'S', 'I']) for (const [v, sample] of Object.entries(got[k])) {
    total++;
    const pool = [...Object.keys(ref[k]), ...(allow[k] || [])];
    if (pool.includes(v)) continue;
    if (strict) { if (k === 'C') { const [kind, c] = v.split(' '); if (pool.some(x => x.startsWith(kind) && near(x.split(' ')[1], c))) continue; } }
    else if (loose[k](v, pool)) continue;
    off.push({ kind: k, value: v, sample });
  }
  results.push({ url: t, off, total, match: total ? Math.round(100 * (total - off.length) / total) : 100 });
}
await browser.close();
if (args.includes('--json')) { console.log(JSON.stringify({ ref: REF, results }, null, 1)); }
else {
  const label = { T: 'kiểu chữ', C: 'màu', R: 'bo góc', S: 'đổ bóng', I: 'icon' };
  for (const r of results) {
    console.log(`${r.off.length ? '✗' : '✓'} ${r.url}  · khớp ${r.match}%`);
    for (const o of r.off) console.log(`    ${label[o.kind]}: ${o.value}${o.sample ? `  ("${o.sample}")` : ''}`);
  }
  const bad = results.filter(r => r.off.length).length;
  console.log(`\nTiện ích parity (${strict ? 'strict' : 'tổng thể'}): ${bad ? `FAIL — ${bad}/${results.length} màn lệch` : 'PASS'}`);
}
process.exit(results.some(r => r.off.length) ? 1 : 0);
