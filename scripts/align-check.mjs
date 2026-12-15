#!/usr/bin/env node
/* Alignment gate — đo trên màn chạy thật (393×852), không đoán theo code.
 *   node scripts/align-check.mjs --catalog "<Design Engine>/public/catalog/bundle.json" [--prefix ND,CD] [--origin http://localhost:3300] [--json] [--verbose]
 *   node scripts/align-check.mjs <url> [<url>…]
 *
 * Luật (spec DLS: organisms/Header/header.spec.json + top-nav-bar.spec.json, BottomSheet slot.padding, Card padding;
 * layout.screenInset = 22). Đơn vị px CSS, dung sai ±1.
 *
 *  R1  BACK INK      Nét chevron back (ink = bbox hình học − ½ stroke, KHÔNG phải hit-area / ô icon) x = 22.
 *                    Đúng spec khi: Header row pl 6 + <IconButton icon="back"> (pl 8, glyph 24) ⇒ ô icon x 14 ⇒ ink 22.
 *                    Chỉ đo nút back (aria-label Quay lại/Back/Trở về). Nút Đóng (×) không đo.
 *  R2  SCREEN EDGE   Mép trái nhỏ nhất của nội dung cấp màn (text, icon, ảnh, và mép card) dưới header = 22.
 *                    Bỏ qua: phần tử full-bleed (rộng ≥ viewport − 2: hero, banner, divider, list row không nền —
 *                    nhưng chữ bên trong row vẫn đo), nội dung căn giữa (text-align:center hoặc tâm ≈ tâm màn),
 *                    (cũng: con của flex-column align-items:center, grid place-items:center), thanh cuộn ngang, status bar, home indicator, vùng > 640px (footer/keypad).
 *  R3  CONTAINER     Nội dung trong card / sheet / dialog / list có nền (container = ancestor hẹp hơn viewport có
 *                    nền ≠ trong suốt hoặc border hoặc shadow, kèm border-radius ≥ 4) đo theo mép container +
 *                    padding spec: mép nội dung nhỏ nhất − mép container ∈ inset hợp lệ của container đó:
 *                      · bottom sheet / [role=dialog] sheet: 22 (BottomSheet slotPaddingHorizontal)
 *                      · Dialog card: 24 (content) — footer 22
 *                      · InformMessage / [role=alert]: 14 (spec container padding 12 × 14)
 *                      · card hẹp căn giữa màn (popup trong trang): như Dialog 22 | 24
 *                      · Card / ô nền khác: 12 | 16 (Card md | lg) hoặc 22; bề mặt lồng trong card (Card spec "nested surface")
 *                        được tự do inset ≥ 4
 *                    Ô tròn (avatar, icon well) không phải container — mép của nó là ink. Container lồng nhau:
 *                    hộp của container con là ink của container cha (TextField trong sheet).
 *                    Đo theo container gần nhất. Mép container cấp màn rơi vào R2.
 *  R4  LARGE TITLE   h1 / [data-slot=header-large-title] x = 22.
 *  R5  BACK ↔ CONTENT  back ink và mép nội dung cấp màn lệch ≤ 1.5 (đây là lỗi user thấy bằng mắt).
 *
 * Lệch → FAIL (exit 1). --json in kết quả máy đọc. Ngoại lệ có lý do: gắn data-align-exempt="<lý do>" lên phần tử
 * (gate bỏ qua cả cây con và liệt kê lý do trong báo cáo) — không dùng để che lỗi lề thật. */
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(new URL('../package.json', import.meta.url));
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const origin = opt('origin') || 'http://localhost:3300';
const VALUED = new Set(['catalog', 'prefix', 'origin']);
let targets = args.filter((a, i) => !a.startsWith('--') && !(i && VALUED.has(args[i - 1].replace(/^--/, ''))));
if (opt('catalog')) {
  const pre = (opt('prefix') || '').split(',').filter(Boolean);
  const b = JSON.parse(fs.readFileSync(opt('catalog'), 'utf8'));
  for (const f of b.files) for (const s of f.screens) for (const st of s.states) {
    const p = s.prefix || f.prefix; if (pre.length && !pre.includes(p)) continue;
    if (st.url && !st.url.includes('need-figma')) targets.push({ id: `${p}-${st.key}`, url: origin + st.url, title: `${s.title} · ${st.title}` });
  }
}
targets = targets.map(t => typeof t === 'string' ? { id: t, url: t, title: t } : t);
const exe = '/Users/huykieu/Library/Caches/ms-playwright/chromium-1217/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const browser = await chromium.launch(fs.existsSync(exe) ? { executablePath: exe } : {});
const page = await browser.newPage({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 1 });

function measure() {
  const W = innerWidth, round = v => Math.round(v * 10) / 10;
  const vis = el => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && +cs.opacity !== 0 && r.top < innerHeight && r.bottom > 0; };
  const hidden = el => { for (let p = el; p && p !== document.body; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.visibility === 'hidden' || +cs.opacity === 0) return true; } return false; };
  /* decor = absolutely positioned art (patterns, glows, frames) — not part of the reading edge */
  const decor = el => { for (let p = el, i = 0; p && p !== document.body && i < 3; p = p.parentElement, i++) { const cs = getComputedStyle(p); if (cs.position === 'absolute' || cs.position === 'fixed') return true; if (p.childElementCount > 1 || p.textContent.trim()) break; } return false; };
  const exempt = el => el.closest('[data-align-exempt]');
  /* R1 — ink of the back chevron, stroke included */
  const ink = btn => { let x = Infinity; for (const g of btn.querySelectorAll('path,line,polyline,polygon,circle,rect')) { const r = g.getBoundingClientRect(); if (!r.width && !r.height) continue; const cs = getComputedStyle(g); const svg = g.ownerSVGElement; const k = svg && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.getBoundingClientRect().width / svg.viewBox.baseVal.width : 1; const sw = cs.stroke && cs.stroke !== 'none' ? parseFloat(cs.strokeWidth) * k / 2 : 0; x = Math.min(x, r.left - sw); } for (const im of btn.querySelectorAll('img')) x = Math.min(x, im.getBoundingClientRect().left); return x === Infinity ? null : x; };
  const backBtn = [...document.querySelectorAll('button,a,[role=button]')].filter(b => vis(b) && !hidden(b) && !b.closest('[role=dialog]')).find(b => { const r = b.getBoundingClientRect(); const lbl = (b.getAttribute('aria-label') || b.title || '').toLowerCase(); return r.top < 160 && r.left < 80 && /(quay lại|back|trở về)/.test(lbl); });
  const backInk = backBtn ? ink(backBtn) : null;
  const header = backBtn && (backBtn.closest('header,[data-wallet-header],[data-slot=header-row]') || backBtn.parentElement);
  const hdrBottom = backBtn ? Math.max(backBtn.getBoundingClientRect().bottom, header.getBoundingClientRect().bottom > 260 ? 0 : header.getBoundingClientRect().bottom) : 100;

  /* containers (R3) */
  const transparent = c => !c || c === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(c);
  const isContainer = el => {
    if (el.getAttribute('role') === 'dialog' || el.matches('[data-slot=card],[data-slot=bottom-sheet],[data-sheet]')) return true;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (r.width >= W - 2 && !el.closest('[role=dialog]')) return false; /* full-bleed screens/bands are not cards */
    if (r.width < 120 || r.height < 36) return false; /* chips, avatars, pills, keys */
    const rad = parseFloat(cs.borderTopLeftRadius) || 0;
    if (rad >= Math.min(r.width, r.height) / 2 - 1 && Math.abs(r.width - r.height) < 2) return false; /* circle = icon well */
    const painted = !transparent(cs.backgroundColor) || cs.backgroundImage !== 'none' || parseFloat(cs.borderLeftWidth) > 0 || cs.boxShadow !== 'none';
    return painted && rad >= 4;
  };
  const containerOf = el => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (isContainer(p)) return p; return null; };
  const kind = c => { const r = c.getBoundingClientRect(); if (r.width >= W - 2) return 'sheet'; if (c.matches('[data-slot=inform-message],[role=alert]')) return 'inform'; if (c.getAttribute('role') === 'dialog' || c.closest('[role=alertdialog]') || r.left > 30 && Math.abs(r.left + r.width / 2 - W / 2) < 3) return 'dialog'; return 'card'; };
  const INSETS = { sheet: [22], dialog: [22, 24], inform: [14], card: [12, 16, 22] };
  const inScroller = el => { for (let p = el; p && p !== document.body; p = p.parentElement) { const cs = getComputedStyle(p); if (/(auto|scroll)/.test(cs.overflowX) && p.scrollWidth > p.clientWidth + 2) return true; } return false; };
  const centered = (el, r, box) => {
    for (let p = el; p && p !== document.body; p = p.parentElement) {
      const pr = p.getBoundingClientRect(), cs = getComputedStyle(p);
      if (cs.textAlign === 'center' && pr.width > r.width + 4) return true;
      const par = p.parentElement; if (!par) break; const ps = getComputedStyle(par), parR = par.getBoundingClientRect();
      if (/flex/.test(ps.display) && pr.width < parR.width - 4 && (ps.flexDirection.startsWith('column') ? ps.alignItems === 'center' : ps.justifyContent === 'center' && par.childElementCount === 1)) return true;
      if (/grid/.test(ps.display) && /center/.test(ps.placeItems + ps.justifyItems) && pr.width < parR.width - 4) return true;
      if (box && pr.left <= box.left + 1 && pr.width >= box.width - 2) break; /* reached the container */
    }
    const bx = box ? box.left + box.width / 2 : W / 2; return Math.abs((r.left + r.right) / 2 - bx) < 3 && r.left > (box ? box.left + 8 : 30);
  };

  /* ink items: text runs + glyphs/images */
  const items = [], exempts = new Set();
  const push = (el, r, label) => {
    if (r.width < 1 || r.top > 640 || r.bottom < hdrBottom + 4) return;
    if (el.closest('[data-status-bar],[data-home-indicator]')) return;
    const ex = exempt(el); if (ex) { exempts.add(ex.getAttribute('data-align-exempt')); return; }
    if (inScroller(el) || hidden(el)) return;
    if (label === 'svg' || label === 'img' || label === 'tile' || label.startsWith('[')) { if (decor(el)) return; }
    const c = containerOf(el), box = c && c.getBoundingClientRect();
    if (centered(el, r, box)) return;
    items.push({ x: r.left, label, c, cls: (c && (c.getAttribute('class') || '').toString().slice(0, 80)) || '' });
  };
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (tw.nextNode()) { const n = tw.currentNode; if (!n.textContent.trim()) continue; const el = n.parentElement; if (!el || !vis(el) || el.closest('script,style,svg')) continue; const rg = document.createRange(); rg.selectNodeContents(n); const rs = [...rg.getClientRects()]; if (!rs.length) continue; const r = rs.reduce((a, b) => (b.left < a.left ? b : a)); push(el, r, n.textContent.trim().slice(0, 24)); }
  for (const el of document.querySelectorAll('svg,img,[role=img]')) { if (!vis(el) || el.closest('button[aria-label]') && el.closest('button[aria-label]') === backBtn) continue; if (el.parentElement && el.parentElement.closest('svg')) continue; const r = el.getBoundingClientRect(); if (r.width >= W - 8) continue; push(el, r, el.tagName.toLowerCase() === 'svg' ? 'svg' : 'img'); }

  /* painted tiles (avatar / logo chip / icon well): their painted box is the visual edge */
  for (const el of document.querySelectorAll('div,span,figure,i')) { const r = el.getBoundingClientRect(); if (r.width < 16 || r.width >= 120 || r.height < 16 || !vis(el)) continue; const cs = getComputedStyle(el); const mask = (cs.maskImage || cs.webkitMaskImage || 'none') !== 'none'; if ((!transparent(cs.backgroundColor) || cs.backgroundImage !== 'none' || parseFloat(cs.borderLeftWidth) > 0) && el.querySelector('img,svg,[role=img]') || cs.backgroundImage.startsWith('url') || mask) push(el, r, 'tile'); }

  /* every painted box (container or field outline) is ink for the level above it, even with no text inside */
  for (const el of document.querySelectorAll('div,section,ul,li,label,textarea,input,button,a')) { if (!vis(el)) continue; const r = el.getBoundingClientRect(); if (r.width >= W - 2) continue; if (isContainer(el) || /^(INPUT|TEXTAREA)$/.test(el.tagName) && parseFloat(getComputedStyle(el).borderLeftWidth) > 0) push(el, r, `[${el.getAttribute('data-slot') || el.tagName.toLowerCase()}]`); }

  /* nested containers: each container's own box is an ink item of the next container up (field inside a sheet, row card inside a card) */
  const seenC = new Set(), work = items.map(i => i.c).filter(Boolean);
  while (work.length) { const c = work.pop(); if (seenC.has(c)) continue; seenC.add(c); const parent = containerOf(c); const r = c.getBoundingClientRect(); if (parent && !centered(c, r, parent.getBoundingClientRect())) items.push({ x: r.left, label: `[${c.getAttribute('data-slot') || 'box'}]`, c: parent, cls: (parent.getAttribute('class') || '').toString().slice(0, 80) }); if (parent) work.push(parent); }

  /* R2 — screen level: items outside containers + outermost containers' edges */
  const screen = items.filter(i => !i.c).map(i => ({ x: i.x, label: i.label }));
  const outer = new Set(); for (const i of items) if (i.c) { let top = i.c; for (let p = top.parentElement; p && p !== document.body; p = p.parentElement) if (isContainer(p)) top = p; outer.add(top); }
  for (const c of outer) { const r = c.getBoundingClientRect(); if (r.width < W - 2 && !(c.closest('[role=dialog]')) && !centered(c, r, null) && !decor(c)) screen.push({ x: r.left, label: `[card ${c.getAttribute('data-slot') || c.tagName.toLowerCase()}]` }); }
  const edge = screen.sort((a, b) => a.x - b.x)[0] || null;

  /* R3 — each container: nearest-container items */
  const byC = new Map(); for (const i of items) if (i.c) { (byC.get(i.c) || byC.set(i.c, []).get(i.c)).push(i); }
  const containers = [];
  for (const [c, list] of byC) { const r = c.getBoundingClientRect(); const min = list.sort((a, b) => a.x - b.x)[0]; const k = kind(c); const inset = round(min.x - r.left); const nested = k === 'card' && min.label.startsWith('['); /* Card spec: nested surface inside a padded card — inset free, radius follows */
    const ok = nested && inset >= 4 || INSETS[k].some(v => Math.abs(inset - v) <= 1); if (!ok) containers.push({ kind: k, left: round(r.left), inset, allowed: INSETS[k], text: min.label, cls: min.cls }); }

  const title = [...document.querySelectorAll('h1,[data-slot=header-large-title] > :first-child')].filter(e => vis(e) && !hidden(e) && !e.closest('[role=dialog]') && !exempt(e))[0];
  return { backInk: backInk == null ? null : round(backInk), content: edge && { x: round(edge.x), text: edge.label }, titleX: title ? round(title.getBoundingClientRect().left) : null, containers, exempts: [...exempts] };
}

const pageErrors = [];
page.on("pageerror", error => pageErrors.push(error.message));
const out = [];
for (const t of targets) {
  try {
    pageErrors.length = 0;
    const response = await page.goto(t.url, { waitUntil: 'load', timeout: 45000 });
    // Core Wallet signals hydration readiness; measuring SSR alone can inspect a stale/unstyled screen.
    if (await page.locator('[data-core-workspace]').count()) await page.locator('[data-core-ready=true]').waitFor({ timeout: 30000 });
    await page.waitForTimeout(1500);
    const m = await page.evaluate(measure);
    const issues = [];
    if (!response?.ok()) issues.push(`RENDER HTTP ${response?.status() ?? "no response"}`);
    for (const message of pageErrors) issues.push(`RENDER pageerror: ${message.split("\n")[0]}`);
    if (await page.locator("nextjs-portal").evaluateAll(nodes => nodes.some(n => n.shadowRoot?.querySelector("[data-nextjs-error-overlay]")))) issues.push("RENDER Next error overlay");
    if (m.backInk != null && Math.abs(m.backInk - 22) > 1) issues.push(`R1 back ink x=${m.backInk} (cần 22)`);
    if (m.content && Math.abs(m.content.x - 22) > 1) issues.push(`R2 mép nội dung "${m.content.text}" x=${m.content.x} (cần 22)`);
    for (const c of m.containers) issues.push(`R3 ${c.kind}@${c.left} "${c.text}" inset ${c.inset} (spec ${c.allowed.join('|')})`);
    if (m.titleX != null && Math.abs(m.titleX - 22) > 1) issues.push(`R4 tiêu đề x=${m.titleX} (cần 22)`);
    if (m.backInk != null && m.content && Math.abs(m.backInk - m.content.x) > 1.5) issues.push(`R5 back ↔ nội dung lệch ${Math.round((m.content.x - m.backInk) * 10) / 10}px`);
    out.push({ ...t, ...m, issues });
  } catch (e) { out.push({ ...t, issues: ['không mở được: ' + e.message.split('\n')[0]] }); }
}
await browser.close();
const bad = out.filter(r => r.issues.length);
const exempts = [...new Set(out.flatMap(r => r.exempts || []))];
if (args.includes('--json')) console.log(JSON.stringify({ ok: !bad.length, checked: out.length, bad, exempts, all: args.includes('--verbose') ? out : undefined }, null, 1));
else { for (const r of bad) console.log(`✗ ${r.id}  ${r.title}\n    ${r.issues.join(' · ')}`); if (exempts.length) console.log(`\nNgoại lệ khai báo (data-align-exempt): ${exempts.join(' | ')}`); console.log(`\nAlign gate: ${bad.length ? 'FAIL' : 'PASS'} — ${bad.length}/${out.length} state lệch`); }
process.exit(bad.length ? 1 : 0);
