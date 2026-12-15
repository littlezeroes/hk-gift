/*
 * VinClub Home v2 — design loop measurer.
 * Captures the original Home and the v2 clone at phone widths, audits each render
 * (console errors, overflow, tap targets, contrast, type scale, radii, 4px grid, images, axe WCAG 2.2 AA),
 * pixel-diffs v2 against the original and against the previous round, and writes a report.
 *
 * Usage (dev server on :3300):
 *   node scripts/vinclub-v2/loop.cjs            # next round number
 *   node scripts/vinclub-v2/loop.cjs --round 3  # explicit round
 *   VINCLUB_STATE='tier=Vàng&user=member' node scripts/vinclub-v2/loop.cjs
 * Output: output/vinclub-v2/round-N/{original,v2}-{width}.png, diff-*.png, report.json, summary.md
 */
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");
const { PNG } = require("pngjs");

const BASE = process.env.VINCLUB_BASE_URL || "http://localhost:3300";
const STATE = process.env.VINCLUB_STATE || "tier=Th%C3%A0nh+vi%C3%AAn&tierBg=0&user=member";
const WIDTHS = (process.env.VINCLUB_WIDTHS || "360,390,430").split(",").map(Number);
const OUT_ROOT = path.resolve(process.env.VINCLUB_QA_OUTPUT || "output/vinclub-v2");
const argRound = process.argv.indexOf("--round");
fs.mkdirSync(OUT_ROOT, { recursive: true });
const existing = fs.readdirSync(OUT_ROOT).filter(n => /^round-\d+$/.test(n)).map(n => +n.slice(6)).sort((a, b) => a - b);
const round = argRound > -1 ? +process.argv[argRound + 1] : (existing.length ? existing[existing.length - 1] + 1 : 0);
const out = path.join(OUT_ROOT, `round-${round}`);
fs.mkdirSync(out, { recursive: true });
const prev = existing.filter(n => n < round).pop();
const ROUTES = { original: "/vinclub-home", v2: "/vinclub-home/v2" };

function audit() {
  const phone = document.querySelector(".vk-phone"); const pb = phone.getBoundingClientRect();
  const W = pb.width, H = pb.height;
  const vis = el => { const b = el.getBoundingClientRect(); const cs = getComputedStyle(el); return b.width > 0 && b.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && b.x >= pb.x - 1 && b.x < pb.x + W && b.y >= pb.y && b.y < pb.y + H; };
  const all = [...phone.querySelectorAll("*")].filter(vis);
  const parse = c => { if (!c) return null; const srgb = c.match(/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\)/); if (srgb) return { r: +srgb[1] * 255, g: +srgb[2] * 255, b: +srgb[3] * 255, a: srgb[4] === undefined ? 1 : +srgb[4] }; const m = c.match(/[\d.]+/g); if (!m) return null; const [r, g, b, a = 1] = m.map(Number); return { r, g, b, a }; };
  const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05); };
  const effAlpha = el => { let a = 1, e = el; while (e && e !== document.body) { a *= +getComputedStyle(e).opacity; e = e.parentElement; } return a; };
  const bgOf = el => { let e = el; while (e && e !== document.body) { const cs = getComputedStyle(e); const c = parse(cs.backgroundColor); if (c && c.a > 0.9) return { c }; if (cs.backgroundImage !== "none" || (c && c.a > 0.05)) return { img: true }; e = e.parentElement; } return { c: { r: 255, g: 255, b: 255, a: 1 } }; };
  const texts = [];
  for (const el of all) {
    const direct = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join(" ");
    if (!direct) continue;
    const cs = getComputedStyle(el); const b = el.getBoundingClientRect(); const fg = parse(cs.color); const bg = bgOf(el); const alpha = effAlpha(el);
    let contrast = null; if (bg.c && fg) { const mixed = { r: fg.r * alpha + bg.c.r * (1 - alpha), g: fg.g * alpha + bg.c.g * (1 - alpha), b: fg.b * alpha + bg.c.b * (1 - alpha) }; contrast = +ratio(mixed, bg.c).toFixed(2); }
    texts.push({ t: direct.slice(0, 40), cls: (el.className || "").toString().split(" ").slice(0, 2).join("."), x: Math.round(b.x - pb.x), y: Math.round(b.y - pb.y), w: Math.round(b.width), h: Math.round(b.height), fs: parseFloat(cs.fontSize), fw: +cs.fontWeight, lh: cs.lineHeight, ls: cs.letterSpacing, contrast, alpha: +alpha.toFixed(2), bg: bg.img ? "image" : "flat" });
  }
  const fonts = {}, radii = {};
  for (const el of all) { const cs = getComputedStyle(el); if ([...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) { const k = `${parseFloat(cs.fontSize)}/${cs.fontWeight}`; fonts[k] = (fonts[k] || 0) + 1; } const rad = cs.borderTopLeftRadius; if (rad && rad !== "0px") radii[rad] = (radii[rad] || 0) + 1; }
  const targets = [...phone.querySelectorAll("button, a, [role=button], input:not([type=hidden])")].filter(vis).map(e => { const b = e.getBoundingClientRect(); return { label: (e.getAttribute("aria-label") || e.textContent.trim() || e.className).toString().slice(0, 40), w: Math.round(b.width), h: Math.round(b.height), x: Math.round(b.x - pb.x), y: Math.round(b.y - pb.y) }; });
  const boxes = all.filter(e => !["svg", "path", "SVG"].includes(e.tagName)).map(e => { const b = e.getBoundingClientRect(); return { cls: (e.className || "").toString().split(" ").slice(0, 2).join("."), x: +(b.x - pb.x).toFixed(1), y: +(b.y - pb.y).toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) }; }).filter(e => e.w >= 24 && e.h >= 24 && e.cls && !/^(relative|flex|absolute)/.test(e.cls));
  const originY = (document.querySelector(".vk-status")?.getBoundingClientRect().bottom ?? pb.y) - pb.y;
  /* x is measured from the 22px content axis; y from the bottom of the status bar. Full-width boxes are skipped. */
  const offgrid = boxes.filter(e => e.w < W - 1).filter(e => [e.x - 22, e.y - originY, e.h].some(v => Math.abs(v - Math.round(v / 4) * 4) > 0.6));
  const images = [...phone.querySelectorAll("img")].filter(vis).map(i => { const b = i.getBoundingClientRect(); return { src: i.src.split("/").slice(-2).join("/"), w: Math.round(b.width), h: Math.round(b.height), nw: i.naturalWidth, nh: i.naturalHeight, ok: i.complete && i.naturalWidth > 0, dpr: +(i.naturalWidth / Math.max(1, b.width)).toFixed(2) }; });
  const scroller = document.querySelector(".vk-scroll[data-keep-home]") || document.querySelector(".vk-scroll");
  const overflowX = [...phone.querySelectorAll("*")].filter(e => { const cs = getComputedStyle(e); return e.scrollWidth > e.clientWidth + 1 && !/auto|scroll/.test(cs.overflowX) && cs.overflow !== "hidden" && cs.overflowX !== "hidden"; }).map(e => (e.className || "").toString().split(" ")[0]).slice(0, 10);
  return { texts, fonts, radii, targets, offgrid, images, overflowX, scrollH: scroller?.scrollHeight, clientH: scroller?.clientHeight, main: Object.fromEntries([...document.querySelector("main").attributes].filter(a => a.name.startsWith("data-")).map(a => [a.name, a.value])) };
}

function summarize(a, width) {
  const smallWCAG = a.targets.filter(t => t.w < 24 || t.h < 24);
  const smallHIG = a.targets.filter(t => (t.w < 44 || t.h < 44) && !(t.w < 24 || t.h < 24));
  const lowContrast = a.texts.filter(t => t.contrast !== null && t.contrast < ((t.fs >= 24 || (t.fs >= 18.66 && t.fw >= 700)) ? 3 : 4.5));
  const tiny = a.texts.filter(t => t.fs < 11);
  const fontCombos = Object.keys(a.fonts).length;
  const oddWeights = Object.keys(a.fonts).filter(k => ![400, 500, 600, 700].includes(+k.split("/")[1]));
  const radiiOff = Object.keys(a.radii).filter(r => !["8px", "14px", "28px", "50%", "999px", "9999px", "27px", "31px"].includes(r) && !/e\+/.test(r)); /* 27/31 = fully-round 54/62px pills in the tab bar */
  const brokenImages = a.images.filter(i => !i.ok);
  const lowResImages = a.images.filter(i => i.ok && i.dpr < 1.5);
  return { width, smallWCAG, smallHIG, lowContrast, tiny, fontCombos, fonts: a.fonts, oddWeights, radii: a.radii, radiiOff, offgrid: a.offgrid.length, offgridList: a.offgrid.slice(0, 30), brokenImages, lowResImages, overflowX: a.overflowX, scrollH: a.scrollH, clientH: a.clientH };
}

function diffPng(aPath, bPath, outPath) {
  if (!fs.existsSync(aPath) || !fs.existsSync(bPath)) return null;
  const a = PNG.sync.read(fs.readFileSync(aPath)), b = PNG.sync.read(fs.readFileSync(bPath));
  if (a.width !== b.width || a.height !== b.height) return { note: "size mismatch" };
  const d = new PNG({ width: a.width, height: a.height }); let n = 0;
  for (let i = 0; i < a.data.length; i += 4) { const delta = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]); const hit = delta > 40; if (hit) n++; d.data[i] = hit ? 255 : a.data[i] * .25 + 190; d.data[i + 1] = hit ? 0 : a.data[i + 1] * .25 + 190; d.data[i + 2] = hit ? 60 : a.data[i + 2] * .25 + 190; d.data[i + 3] = 255; }
  fs.writeFileSync(outPath, PNG.sync.write(d));
  return { pixels: n, pct: +(100 * n / (a.width * a.height)).toFixed(2) };
}

(async () => {
  const EXE = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || (() => { try { const root = require("node:os").homedir() + "/Library/Caches/ms-playwright"; const dir = fs.readdirSync(root).filter(n => n.startsWith("chromium_headless_shell-")).sort().pop(); return dir ? path.join(root, dir, "chrome-headless-shell-mac-arm64", "chrome-headless-shell") : undefined; } catch { return undefined; } })();
  const browser = await chromium.launch(EXE && fs.existsSync(EXE) ? { executablePath: EXE } : {});
  const report = { round, state: STATE, time: new Date().toISOString(), renders: {}, diffs: {} };
  for (const [name, route] of Object.entries(ROUTES)) for (const width of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "no-preference" });
    const page = await ctx.newPage(); const errors = [];
    page.on("pageerror", e => errors.push(e.message.slice(0, 200))); page.on("console", m => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
    await page.goto(`${BASE}${route}?${STATE}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(6500);
    const phone = page.locator(".vk-phone").first();
    await phone.screenshot({ path: path.join(out, `${name}-${width}.png`) });
    const a = await page.evaluate(audit);
    let axe = null;
    try { await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") }); axe = await page.evaluate(async () => { const r = await window.axe.run(document.querySelector(".vk-phone"), { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] } }); return { violations: r.violations.map(v => ({ id: v.id, impact: v.impact, count: v.nodes.length, sample: v.nodes[0]?.target?.join(" ") })), incomplete: r.incomplete.map(v => ({ id: v.id, count: v.nodes.length })) }; }); } catch (e) { axe = { error: String(e).slice(0, 200) }; }
    report.renders[`${name}-${width}`] = { errors, ...summarize(a, width), axe, texts: a.texts, targets: a.targets, images: a.images, main: a.main };
    await ctx.close();
  }
  for (const width of WIDTHS) {
    report.diffs[`v2-vs-original-${width}`] = diffPng(path.join(out, `original-${width}.png`), path.join(out, `v2-${width}.png`), path.join(out, `diff-original-${width}.png`));
    if (prev !== undefined) report.diffs[`v2-vs-round${prev}-${width}`] = diffPng(path.join(OUT_ROOT, `round-${prev}`, `v2-${width}.png`), path.join(out, `v2-${width}.png`), path.join(out, `diff-prev-${width}.png`));
  }
  await browser.close();
  fs.writeFileSync(path.join(out, "report.json"), JSON.stringify(report, null, 1));
  const lines = [`# Round ${round} · ${report.time}`, `State: \`${STATE}\``, ""];
  for (const [k, r] of Object.entries(report.renders)) {
    lines.push(`## ${k}`, `- errors: ${r.errors.length}${r.errors.length ? " → " + r.errors[0] : ""}`, `- overflowX: ${r.overflowX.length ? r.overflowX.join(", ") : "none"} · scroll ${r.scrollH}/${r.clientH}`, `- targets <24px (WCAG 2.5.8 fail): ${r.smallWCAG.length}${r.smallWCAG.length ? " → " + r.smallWCAG.map(t => `${t.label} ${t.w}×${t.h}`).join("; ") : ""}`, `- targets <44px (HIG): ${r.smallHIG.length}${r.smallHIG.length ? " → " + r.smallHIG.map(t => `${t.label} ${t.w}×${t.h}`).join("; ") : ""}`, `- low contrast (flat bg): ${r.lowContrast.length}${r.lowContrast.length ? " → " + r.lowContrast.map(t => `"${t.t}" ${t.contrast}`).join("; ") : ""}`, `- text <11px: ${r.tiny.length}${r.tiny.length ? " → " + r.tiny.map(t => `"${t.t}" ${t.fs}px`).join("; ") : ""}`, `- font size/weight combos: ${r.fontCombos} (${Object.keys(r.fonts).sort((a, b) => parseFloat(a) - parseFloat(b)).join(", ")}) · off-scale weights: ${r.oddWeights.join(", ") || "none"}`, `- radii: ${Object.keys(r.radii).join(", ")} · off-token: ${r.radiiOff.join(", ") || "none"}`, `- off 4px grid boxes: ${r.offgrid}${r.offgrid ? " → " + r.offgridList.slice(0, 8).map(b => `${b.cls} @${b.x},${b.y} ${b.w}×${b.h}`).join("; ") : ""}`, `- images: broken ${r.brokenImages.length}, low-res(<1.5x) ${r.lowResImages.length}${r.lowResImages.length ? " → " + r.lowResImages.map(i => `${i.src} ${i.dpr}x`).join("; ") : ""}`, `- axe: ${r.axe?.violations ? r.axe.violations.length + " violations" + (r.axe.violations.length ? " → " + r.axe.violations.map(v => `${v.id}(${v.impact}×${v.count})`).join(", ") : "") : JSON.stringify(r.axe)}`, "");
  }
  lines.push("## Pixel diffs"); for (const [k, d] of Object.entries(report.diffs)) lines.push(`- ${k}: ${d ? (d.note || d.pct + "%") : "n/a"}`);
  fs.writeFileSync(path.join(out, "summary.md"), lines.join("\n"));
  console.log(lines.join("\n"));
})();
