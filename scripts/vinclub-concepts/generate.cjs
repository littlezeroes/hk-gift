/*
 * VinClub Home concept explorer — generate N concepts across 8 visual axes, render each, score automatically, build contact sheets.
 * Usage (dev server on :3300):  node scripts/vinclub-concepts/generate.cjs [--count 100] [--seed 7] [--out output/vinclub-concepts]
 * Axes (see app/(vinclub)/vinclub-home/v2/concept.css):
 *   g ground 0-4 · c card 0-5 · s sheet 0-3 · q search 0-2 · r rail 0-2 · t type 0-2 · a accent 0-2 · b bar 0-2
 * Output: <out>/opt-NNN.png, scores.json, sheet-K.png (12 per sheet, row-major, numbered), leaderboard.html
 */
const fs = require("node:fs"), path = require("node:path"), os = require("node:os");
const { chromium } = require("playwright");
const { PNG } = require("pngjs");
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : d; };
const COUNT = +arg("--count", 100), SEED = +arg("--seed", 7);
const OUT = path.resolve(arg("--out", "output/vinclub-concepts"));
const BASE = process.env.VINCLUB_BASE_URL || "http://localhost:3300";
const STATE = process.env.VINCLUB_STATE || "tier=Th%C3%A0nh+vi%C3%AAn&tierBg=0&user=member";
const AXES = { g: 5, c: 6, s: 4, q: 3, r: 3, t: 3, a: 3, b: 3 };
const LABELS = { g: ["shader đỏ", "đen", "wine gradient", "ivory sáng", "ảnh blur"], c: ["anodized", "glass", "chữ lớn không thẻ", "wine metal", "gold foil", "dải mỏng"], s: ["sheet đè thẻ", "sheet phẳng dưới thẻ", "sheet tối", "sheet ivory"], q: ["search Siri", "search phẳng", "ẩn search"], r: ["today 320", "poster 346", "editorial trắng"], t: ["SF", "serif display", "caps tracked"], a: ["wine", "gold", "mono"], b: ["bar kính", "bar đen", "bar tối giản"] };
fs.mkdirSync(OUT, { recursive: true });

/* seeded PRNG + Latin-hypercube-ish sampling: every level of every axis appears at least ceil(COUNT/levels) times, then shuffled. */
let seed = SEED; const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const columns = {}; for (const [k, n] of Object.entries(AXES)) { const col = []; while (col.length < COUNT) for (let v = 0; v < n && col.length < COUNT; v++) col.push(v); columns[k] = shuffle(col); }
const concepts = []; const seen = new Set();
concepts.push({ id: 0, code: Object.keys(AXES).map(k => `${k}0`).join("-"), axes: Object.fromEntries(Object.keys(AXES).map(k => [k, 0])) }); seen.add(concepts[0].code);
for (let i = 0; concepts.length < COUNT && i < COUNT * 3; i++) {
  const axes = Object.fromEntries(Object.keys(AXES).map(k => [k, columns[k][(i) % COUNT]]));
  if (i >= COUNT) for (const k of Object.keys(AXES)) axes[k] = Math.floor(rnd() * AXES[k]);
  const code = Object.entries(axes).map(([k, v]) => `${k}${v}`).join("-");
  if (seen.has(code)) continue; seen.add(code); concepts.push({ id: concepts.length, code, axes });
}

function audit() {
  const phone = document.querySelector(".vk-phone"); const pb = phone.getBoundingClientRect(); const W = pb.width, H = pb.height;
  const vis = el => { const b = el.getBoundingClientRect(); const cs = getComputedStyle(el); return b.width > 0 && b.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && b.x >= pb.x - 1 && b.x < pb.x + W && b.y >= pb.y && b.y < pb.y + H; };
  const all = [...phone.querySelectorAll("*")].filter(vis);
  const parse = c => { if (!c) return null; const srgb = c.match(/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\)/); if (srgb) return { r: +srgb[1] * 255, g: +srgb[2] * 255, b: +srgb[3] * 255, a: srgb[4] === undefined ? 1 : +srgb[4] }; const m = c.match(/[\d.]+/g); if (!m) return null; const [r, g, b, a = 1] = m.map(Number); return { r, g, b, a }; };
  const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05); };
  const effAlpha = el => { let a = 1, e = el; while (e && e !== document.body) { a *= +getComputedStyle(e).opacity; e = e.parentElement; } return a; };
  const bgOf = el => { let e = el; while (e && e !== document.body) { const cs = getComputedStyle(e); const c = parse(cs.backgroundColor); if (c && c.a > 0.9) return { c }; if (cs.backgroundImage !== "none" || (c && c.a > 0.05)) return { img: true }; if (e.classList.contains("vk-bar")) { /* transparent bar floats over the sheet, not over the phone ground */ const sheet = phone.querySelector(".vl-tab-surface"); const sc = sheet && parse(getComputedStyle(sheet).backgroundColor); if (sc && sc.a > 0.9) return { c: sc }; } e = e.parentElement; } return { c: { r: 255, g: 255, b: 255, a: 1 } }; };
  let lowContrast = 0, tiny = 0, textCount = 0; const fonts = new Set();
  for (const el of all) { const direct = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (!direct) continue; const cs = getComputedStyle(el); const fs = parseFloat(cs.fontSize); fonts.add(`${fs}/${cs.fontWeight}`); textCount++; if (fs < 10) tiny++; const fg = parse(cs.color); const bg = bgOf(el); if (bg.c && fg) { const a = effAlpha(el); const mixed = { r: fg.r * a + bg.c.r * (1 - a), g: fg.g * a + bg.c.g * (1 - a), b: fg.b * a + bg.c.b * (1 - a) }; const need = (fs >= 24 || (fs >= 18.66 && +cs.fontWeight >= 700)) ? 3 : 4.5; if (ratio(mixed, bg.c) < need) lowContrast++; } }
  const targets = [...phone.querySelectorAll("button, a, [role=button], input:not([type=hidden])")].filter(vis).map(e => e.getBoundingClientRect());
  const smallTargets = targets.filter(b => b.width < 24 || b.height < 24).length;
  const overflow = [...phone.querySelectorAll("*")].filter(e => { const cs = getComputedStyle(e); return e.scrollWidth > e.clientWidth + 1 && !/auto|scroll/.test(cs.overflowX) && cs.overflow !== "hidden" && cs.overflowX !== "hidden"; }).length;
  const scroller = document.querySelector(".vk-scroll[data-keep-home]");
  /* first-viewport cut: is a rail card's bottom edge below the tab bar top? */
  const bar = phone.querySelector(".vk-bar")?.getBoundingClientRect(); const card = phone.querySelector(".vt-apple-card")?.getBoundingClientRect();
  const cardCut = bar && card ? Math.max(0, card.bottom - bar.top) : 0;
  return { lowContrast, tiny, textCount, fontCombos: fonts.size, smallTargets, overflow, scrollH: scroller?.scrollHeight, cardCut: Math.round(cardCut) };
}

/* pixel aesthetics from the screenshot: hue clusters (restraint), calm ratio (flat areas), edge density (clutter), vertical luminance balance. */
function pixelMetrics(png) {
  const { width: w, height: h, data } = png; const step = 4; const hues = new Array(12).fill(0); let sat = 0, n = 0, calm = 0, edges = 0, lumTop = 0, lumBot = 0, nTop = 0, nBot = 0;
  const lumAt = (x, y) => { const i = (y * w + x) * 4; return .2126 * data[i] + .7152 * data[i + 1] + .0722 * data[i + 2]; };
  for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
    const i = (y * w + x) * 4; const r = data[i] / 255, g = data[i + 1] / 255, b = data[i + 2] / 255; const max = Math.max(r, g, b), min = Math.min(r, g, b); const s = max ? (max - min) / max : 0; n++;
    if (s > .3 && max > .2) { sat++; let hh = 0; const d = max - min; if (max === r) hh = ((g - b) / d) % 6; else if (max === g) hh = (b - r) / d + 2; else hh = (r - g) / d + 4; hues[((Math.round(hh * 60) + 360) % 360 / 30) | 0]++; }
    const L = lumAt(x, y); if (y < h / 2) { lumTop += L; nTop++; } else { lumBot += L; nBot++; }
    if (x + step < w && y + step < h) { const dx = Math.abs(L - lumAt(x + step, y)), dy = Math.abs(L - lumAt(x, y + step)); if (dx + dy < 6) calm++; if (dx + dy > 60) edges++; }
  }
  const hueClusters = hues.filter(c => c / n > .01).length;
  return { hueClusters, satRatio: +(sat / n).toFixed(3), calmRatio: +(calm / n).toFixed(3), edgeRatio: +(edges / n).toFixed(3), lumTop: Math.round(lumTop / nTop), lumBot: Math.round(lumBot / nBot) };
}
function autoScore(a, p) {
  let s = 100;
  s -= a.lowContrast * 6 + a.smallTargets * 8 + a.overflow * 2 + a.tiny * 3;      /* hard usability */
  s -= Math.min(30, a.cardCut * .25);                                             /* first viewport cuts the rail card */
  s -= Math.max(0, a.fontCombos - 12) * 2;                                        /* type discipline */
  s -= Math.max(0, p.hueClusters - 3) * 4;                                        /* colour restraint: ≤3 hue families */
  s += Math.round((p.calmRatio - .5) * 20);                                       /* whitespace / calm */
  s -= Math.round(Math.max(0, p.edgeRatio - .08) * 100);                          /* clutter */
  return Math.max(0, Math.round(s));
}

/* tiny 3×5 digit font for sheet labels */
const DIG = ["111101101101111", "010110010010111", "111001111100111", "111001111001111", "101101111001001", "111100111001111", "111100111101111", "111001001001001", "111101111101111", "111101111001111"];
function drawNum(png, x0, y0, num, scale, rgb) { const s = String(num).padStart(3, "0"); let cx = x0; for (const ch of s) { const bits = DIG[+ch]; for (let yy = 0; yy < 5; yy++) for (let xx = 0; xx < 3; xx++) if (bits[yy * 3 + xx] === "1") for (let sy = 0; sy < scale; sy++) for (let sx = 0; sx < scale; sx++) { const X = cx + xx * scale + sx, Y = y0 + yy * scale + sy; if (X < png.width && Y < png.height) { const i = (Y * png.width + X) * 4; png.data[i] = rgb[0]; png.data[i + 1] = rgb[1]; png.data[i + 2] = rgb[2]; png.data[i + 3] = 255; } } cx += 4 * scale; } }
function downscale(src, f) { const w = Math.floor(src.width / f), h = Math.floor(src.height / f); const out = new PNG({ width: w, height: h }); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let r = 0, g = 0, b = 0; for (let yy = 0; yy < f; yy++) for (let xx = 0; xx < f; xx++) { const i = ((y * f + yy) * src.width + (x * f + xx)) * 4; r += src.data[i]; g += src.data[i + 1]; b += src.data[i + 2]; } const o = (y * w + x) * 4; out.data[o] = r / (f * f); out.data[o + 1] = g / (f * f); out.data[o + 2] = b / (f * f); out.data[o + 3] = 255; } return out; }

(async () => {
  const EXE = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || (() => { try { const root = os.homedir() + "/Library/Caches/ms-playwright"; const dir = fs.readdirSync(root).filter(n => n.startsWith("chromium_headless_shell-")).sort().pop(); return dir ? path.join(root, dir, "chrome-headless-shell-mac-arm64", "chrome-headless-shell") : undefined; } catch { return undefined; } })();
  const browser = await chromium.launch(EXE && fs.existsSync(EXE) ? { executablePath: EXE } : {});
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", e => errors.push(e.message.slice(0, 120)));
  await page.goto(`${BASE}/vinclub-home/v2?${STATE}`, { waitUntil: "networkidle" }); await page.waitForTimeout(6500);
  const phone = page.locator(".vk-phone").first();
  const results = [];
  for (const c of concepts) {
    await page.evaluate(axes => { const m = document.querySelector("main"); for (const [k, v] of Object.entries(axes)) m.setAttribute(`data-c${k}`, String(v)); }, c.axes);
    await page.waitForTimeout(450);
    const file = path.join(OUT, `opt-${String(c.id).padStart(3, "0")}.png`);
    await phone.screenshot({ path: file });
    const a = await page.evaluate(audit);
    const png = PNG.sync.read(fs.readFileSync(file)); const p = pixelMetrics(png);
    const auto = autoScore(a, p);
    results.push({ ...c, file: path.basename(file), labels: Object.fromEntries(Object.entries(c.axes).map(([k, v]) => [k, LABELS[k][v]])), audit: a, pixels: p, auto });
    process.stdout.write(`opt-${String(c.id).padStart(3, "0")} ${c.code} auto=${auto}  contrast-fail=${a.lowContrast} cut=${a.cardCut} hues=${p.hueClusters} calm=${p.calmRatio}\n`);
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, "scores.json"), JSON.stringify({ seed: SEED, state: STATE, axes: AXES, labels: LABELS, errors, results }, null, 1));
  /* contact sheets: 4 × 3 cells of 0.25-scale phones, each numbered */
  const F = 4, cw = 195, ch = 422, pad = 10, cols = 4, rows = 3, per = cols * rows;
  for (let s = 0; s * per < results.length; s++) {
    const sheet = new PNG({ width: cols * (cw + pad) + pad, height: rows * (ch + pad + 24) + pad }); sheet.data.fill(235);
    results.slice(s * per, (s + 1) * per).forEach((r, i) => { const src = PNG.sync.read(fs.readFileSync(path.join(OUT, r.file))); const small = downscale(src, F); const x0 = pad + (i % cols) * (cw + pad), y0 = pad + Math.floor(i / cols) * (ch + pad + 24) + 24; for (let y = 0; y < small.height; y++) small.data.copy(sheet.data, ((y0 + y) * sheet.width + x0) * 4, (y * small.width) * 4, (y * small.width + small.width) * 4); drawNum(sheet, x0, y0 - 20, r.id, 3, [20, 20, 20]); });
    fs.writeFileSync(path.join(OUT, `sheet-${s}.png`), PNG.sync.write(sheet));
  }
  console.log(`\n${results.length} concepts → ${OUT} (scores.json, ${Math.ceil(results.length / per)} contact sheets). Page errors: ${errors.length}`);
})();
