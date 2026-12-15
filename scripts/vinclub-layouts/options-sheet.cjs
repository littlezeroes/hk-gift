/* Render the 20 options (v2/options-20/options.ts) into full-page PNGs + a 4×5 contact sheet.  node scripts/vinclub-layouts/options-sheet.cjs */
const fs = require("node:fs"), path = require("node:path"), os = require("node:os"); const { chromium } = require("playwright"); const { PNG } = require("pngjs");
const OUT = path.resolve("output/vinclub-options-20"); fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.VINCLUB_BASE_URL || "http://localhost:3300"; const STATE = "tier=Th%C3%A0nh+vi%C3%AAn&tierBg=0&user=member";
const src = fs.readFileSync(path.resolve("app/(vinclub)/vinclub-home/v2/options-20/options.ts"), "utf8");
const specs = [...src.matchAll(/\{ n: (\d+), name: "([^"]+)".*?spec: (\{.*?\}) \},?\n/gs)].map(m => ({ n: +m[1], name: m[2], spec: eval("(" + m[3].replace(/B\("([^"]+)"(?:, (\{[^}]*\}))?\)/g, (_, t, ex) => `({type:"${t}"${ex ? "," + ex.slice(1, -1) : ""}})`) + ")") }));
const DIG = ["111101101101111", "010110010010111", "111001111100111", "111001111001111", "101101111001001", "111100111001111", "111100111101111", "111001001001001", "111101111101111", "111101111001111"];
const drawNum = (png, x0, y0, num, sc) => { for (const ch of String(num).padStart(2, "0")) { const bits = DIG[+ch]; for (let yy = 0; yy < 5; yy++) for (let xx = 0; xx < 3; xx++) if (bits[yy * 3 + xx] === "1") for (let sy = 0; sy < sc; sy++) for (let sx = 0; sx < sc; sx++) { const X = x0 + xx * sc + sx, Y = y0 + yy * sc + sy; const i = (Y * png.width + X) * 4; png.data[i] = 20; png.data[i + 1] = 20; png.data[i + 2] = 20; png.data[i + 3] = 255; } x0 += 4 * sc; } };
const down = (s, f) => { const w = Math.floor(s.width / f), h = Math.floor(s.height / f), o = new PNG({ width: w, height: h }); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let r = 0, g = 0, b = 0; for (let yy = 0; yy < f; yy++) for (let xx = 0; xx < f; xx++) { const i = ((y * f + yy) * s.width + x * f + xx) * 4; r += s.data[i]; g += s.data[i + 1]; b += s.data[i + 2]; } const j = (y * w + x) * 4; o.data[j] = r / (f * f); o.data[j + 1] = g / (f * f); o.data[j + 2] = b / (f * f); o.data[j + 3] = 255; } return o; };
(async () => {
  const EXE = (() => { try { const root = os.homedir() + "/Library/Caches/ms-playwright"; const dir = fs.readdirSync(root).filter(n => n.startsWith("chromium_headless_shell-")).sort().pop(); return dir ? path.join(root, dir, "chrome-headless-shell-mac-arm64", "chrome-headless-shell") : undefined; } catch { return undefined; } })();
  const browser = await chromium.launch(EXE && fs.existsSync(EXE) ? { executablePath: EXE } : {}); const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", e => errors.push(e.message.slice(0, 160)));
  const files = [];
  for (const o of specs) {
    await page.goto(`${BASE}/vinclub-home/v2?${STATE}&layout=${encodeURIComponent(JSON.stringify(o.spec))}`, { waitUntil: "load", timeout: 90000 }); await page.waitForTimeout(6500);
    const m = await page.evaluate(() => { const s = document.querySelector(".vk-scroll[data-keep-home]"); return { scrollH: s.scrollHeight }; });
    const maxTop = Math.max(0, m.scrollH - 844); const tops = []; for (let y = 0; y <= maxTop + 1 && tops.length < 3; y += 724) tops.push(Math.min(y, maxTop)); if (tops[tops.length - 1] !== maxTop && tops.length < 3) tops.push(maxTop);
    const shots = []; for (const t of tops) { await page.evaluate(y => { document.querySelector(".vk-scroll[data-keep-home]").scrollTop = y; }, t); await page.waitForTimeout(300); shots.push({ top: t, png: PNG.sync.read(await page.screenshot({ clip: { x: 0, y: 0, width: 390, height: 844 }, animations: "disabled", timeout: 20000 })) }); }
    const fullH = Math.min((maxTop + 844) * 2, 1688 + 2 * 1448); const full = new PNG({ width: 780, height: fullH }); full.data.fill(255); shots.forEach(sh => { for (let y = 0; y < 1688; y++) { const Y = sh.top * 2 + y; if (Y >= fullH) break; sh.png.data.copy(full.data, (Y * 780) * 4, (y * 780) * 4, (y * 780 + 780) * 4); } });
    const file = `opt-${String(o.n).padStart(2, "0")}.png`; fs.writeFileSync(path.join(OUT, file), PNG.sync.write(full)); files.push({ n: o.n, name: o.name, file, scrollH: m.scrollH }); process.stdout.write(`${file} ${o.name} scroll=${m.scrollH}\n`);
  }
  await browser.close();
  const F = 5, cols = 4, cw = 156, pad = 10, hdr = 24; const rows = Math.ceil(files.length / cols);
  const hs = files.map(f => Math.floor(PNG.sync.read(fs.readFileSync(path.join(OUT, f.file))).height / F)); const ch = Math.max(...hs);
  const sheet = new PNG({ width: cols * (cw + pad) + pad, height: rows * (ch + pad + hdr) + pad }); sheet.data.fill(235);
  files.forEach((f, i) => { const small = down(PNG.sync.read(fs.readFileSync(path.join(OUT, f.file))), F); const x0 = pad + (i % cols) * (cw + pad), y0 = pad + Math.floor(i / cols) * (ch + pad + hdr) + hdr; for (let y = 0; y < small.height; y++) small.data.copy(sheet.data, ((y0 + y) * sheet.width + x0) * 4, (y * small.width) * 4, (y * small.width + small.width) * 4); drawNum(sheet, x0, y0 - 20, f.n, 3); });
  fs.writeFileSync(path.join(OUT, "sheet.png"), PNG.sync.write(sheet)); fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify({ files, errors }, null, 1));
  console.log(`→ ${OUT}/sheet.png  errors: ${errors.length}`);
})();
