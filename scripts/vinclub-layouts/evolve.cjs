/*
 * VinClub Home layout evolution. One generation = 100 layouts, each scored /100. The winner seeds the next 100.
 *   node scripts/vinclub-layouts/evolve.cjs --gen 0                      # 100 random genomes
 *   node scripts/vinclub-layouts/evolve.cjs --gen 1 --parent gen-0/012   # 100 mutants of a winner (+ the parent as 000)
 *   node scripts/vinclub-layouts/evolve.cjs --gen 1 --parents gen-0/012,gen-0/044   # crossover of two winners
 * Output: output/vinclub-layouts/gen-N/{opt-NNN.png, sheet-K.png, genomes.json, scores.json, leaderboard.html}
 * Auto score (0-100) encodes HOME-USER-NEEDS.md for the registered Member tier; the critic agent adds the human-eye half (critic.json).
 */
const fs = require("node:fs"), path = require("node:path"), os = require("node:os");
const { chromium } = require("playwright"); const { PNG } = require("pngjs");
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : d; };
const GEN = +arg("--gen", 0), COUNT = +arg("--count", 100), SEED = +arg("--seed", 11 + GEN);
const ROOT = path.resolve(arg("--out", "output/vinclub-layouts")); const OUT = path.join(ROOT, `gen-${GEN}`); fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.VINCLUB_BASE_URL || "http://localhost:3300"; const STATE = process.env.VINCLUB_STATE || "tier=Th%C3%A0nh+vi%C3%AAn&tierBg=0&user=member";
let seed = SEED; const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; const pick = a => a[Math.floor(rnd() * a.length)];
const BODY_POOL = (arg("--pool", "") || "rail,offers,utilities,benefits,flash,news,vpoint,game,bill").split(",");
const TOP_POOL = ["tier", "balance", "game", "bill"];
const TITLES = { rail: ["", "Sự kiện dành cho bạn", "Cuối tuần này"], offers: [""], news: [""] };
const uniq = a => a.filter((x, i) => a.findIndex(y => y.type === x.type) === i);

function randomGenome(i) {
  const tier = pick(["big", "big", "strip", "type", "none"]);
  const top = uniq([{ type: "tier" }, ...(rnd() < .35 ? [{ type: pick(TOP_POOL.slice(1)) }] : [])]).filter(b => !(tier === "none" && b.type === "tier"));
  const n = 2 + Math.floor(rnd() * 4); const body = []; const pool = [...BODY_POOL];
  while (body.length < n && pool.length) { const t = pool.splice(Math.floor(rnd() * pool.length), 1)[0]; if (top.some(b => b.type === t)) continue; body.push({ type: t, ...(t === "rail" && rnd() < .5 ? { title: pick(TITLES.rail) } : {}), ...(t === "game" ? { variant: pick(["checkin", "scratch"]) } : {}) }); }
  if (!body.some(b => b.type === "rail") && rnd() < .6) body.splice(Math.floor(rnd() * (body.length + 1)), 0, { type: "rail" });
  return { id: `g${GEN}-${String(i).padStart(3, "0")}`, tier, sheet: pick(["tuck", "flat"]), search: rnd() < .8, rail: pick(["today", "today", "poster"]), top, body };
}
const OPS = ["move", "swap", "add", "remove", "replaceTier", "toggleSheet", "toggleSearch", "toggleRail", "title", "topAdd", "topRemove", "gameVariant"];
function mutate(parent, i) {
  const g = JSON.parse(JSON.stringify(parent)); g.id = `g${GEN}-${String(i).padStart(3, "0")}`; g.ops = [];
  const k = 1 + Math.floor(rnd() * 3);
  for (let j = 0; j < k; j++) {
    const op = pick(OPS); const body = g.body; const idx = () => Math.floor(rnd() * body.length);
    if (op === "move" && body.length > 1) { const a = idx(); const [b] = body.splice(a, 1); const to = idx(); body.splice(to, 0, b); g.ops.push(`move ${b.type}→${to}`); }
    else if (op === "swap" && body.length > 1) { const a = idx(), b = idx(); [body[a], body[b]] = [body[b], body[a]]; g.ops.push(`swap ${a}↔${b}`); }
    else if (op === "add") { const free = BODY_POOL.filter(t => !body.some(b => b.type === t) && !g.top.some(b => b.type === t)); if (free.length) { const t = pick(free); const at = idx(); body.splice(at, 0, { type: t, ...(t === "game" ? { variant: pick(["checkin", "scratch"]) } : {}) }); g.ops.push(`add ${t}@${at}`); } }
    else if (op === "remove" && body.length > 2) { const a = idx(); g.ops.push(`remove ${body[a].type}`); body.splice(a, 1); }
    else if (op === "replaceTier") { const prev = g.tier; g.tier = pick(["big", "strip", "type", "none"].filter(t => t !== prev)); if (g.tier !== "none" && !g.top.some(b => b.type === "tier")) g.top.unshift({ type: "tier" }); g.ops.push(`tier ${prev}→${g.tier}`); }
    else if (op === "toggleSheet") { g.sheet = g.sheet === "flat" ? "tuck" : "flat"; g.ops.push(`sheet ${g.sheet}`); }
    else if (op === "toggleSearch") { g.search = !g.search; g.ops.push(`search ${g.search}`); }
    else if (op === "toggleRail") { g.rail = g.rail === "poster" ? "today" : "poster"; g.ops.push(`rail ${g.rail}`); }
    else if (op === "title") { const r = body.find(b => b.type === "rail"); if (r) { r.title = pick(TITLES.rail); g.ops.push(`rail title "${r.title}"`); } }
    else if (op === "topAdd") { const free = TOP_POOL.filter(t => t !== "tier" && !g.top.some(b => b.type === t) && !body.some(b => b.type === t)); if (free.length && g.top.length < 2) { const t = pick(free); g.top.push({ type: t }); g.ops.push(`top+ ${t}`); } }
    else if (op === "topRemove") { const i2 = g.top.findIndex(b => b.type !== "tier"); if (i2 > -1) { g.ops.push(`top- ${g.top[i2].type}`); g.top.splice(i2, 1); } }
    else if (op === "gameVariant") { const gm = body.find(b => b.type === "game"); if (gm) { gm.variant = gm.variant === "scratch" ? "checkin" : "scratch"; g.ops.push(`game ${gm.variant}`); } }
  }
  g.top = g.top.filter(b => !(b.type === "tier" && g.tier === "none"));
  return g;
}
function crossover(a, b, i) { const g = JSON.parse(JSON.stringify(a)); g.id = `g${GEN}-${String(i).padStart(3, "0")}`; const cut = Math.floor(rnd() * (a.body.length + 1)); g.body = uniq([...a.body.slice(0, cut), ...b.body.filter(x => !a.body.slice(0, cut).some(y => y.type === x.type))]); if (rnd() < .5) { g.tier = b.tier; g.top = JSON.parse(JSON.stringify(b.top)); } if (rnd() < .5) g.sheet = b.sheet; if (rnd() < .5) g.search = b.search; g.ops = [`cross ${a.id}×${b.id}@${cut}`]; g.top = g.top.filter(x => !(x.type === "tier" && g.tier === "none")); return g; }

/* ---- rubric (0-100), from HOME-USER-NEEDS.md §3.3/§5 for registered Member: must-do first, daily reason second, VPoint explainer, offers, events, news last ---- */
function rubric(g, m) {
  let s = 0; const why = []; const seq = [...g.top.map(b => b.type), ...g.body.map(b => b.type)]; const at = t => seq.indexOf(t);
  const has = t => seq.includes(t);
  /* content coverage (40): the Member home needs a reason to open daily + VPoint meaning + discovery */
  if (has("rail")) s += 10; else why.push("no events rail");
  if (has("offers")) s += 10; else why.push("no offers");
  if (has("vpoint")) s += 8; else why.push("Member tier gets no VPoint explainer");
  if (has("game") || has("bill")) s += 7; else why.push("no daily/must-do reason");
  if (has("news")) s += 5;
  /* order discipline (25) */
  const mustDo = ["bill"].filter(has), daily = ["game"].filter(has), discover = ["offers", "rail"].filter(has);
  if (mustDo.every(t => discover.every(d => at(t) < at(d)))) s += 8; else why.push("must-do after discovery");
  if (daily.every(t => discover.every(d => at(t) < at(d)))) s += 7; else why.push("daily hook after discovery");
  if (!has("news") || discover.every(d => at(d) < at("news"))) s += 5; else why.push("news before discovery");
  if (!has("vpoint") || discover.every(d => at("vpoint") < at(d))) s += 5; else why.push("VPoint explainer buried");
  /* first viewport (20): ≥2 blocks visible, nothing cut badly, page 1.5–3 screens */
  if (m.foldBlocks >= 2) s += 8; else why.push(`only ${m.foldBlocks} block in first viewport`);
  if (m.cardCut === 0) s += 6; else why.push(`rail card cut ${m.cardCut}px`);
  const screens = m.scrollH / 844; if (screens >= 1.4 && screens <= 3.2) s += 6; else why.push(`page ${screens.toFixed(1)} screens`);
  /* restraint (15): block count 3–6, no duplicate purposes, tier card not oversized when it is not the point */
  const n = seq.length; if (n >= 3 && n <= 6) s += 7; else why.push(`${n} blocks`);
  if (!(has("utilities") && has("flash"))) s += 4; else why.push("utilities + flash sale both: commerce overload");
  if (g.tier !== "big" || g.top.length === 1) s += 4; else why.push("big tier card plus second top block");
  return { score: Math.max(0, Math.min(100, s)), why };
}
function measure() {
  const phone = document.querySelector(".vk-phone"); const pb = phone.getBoundingClientRect();
  const bar = phone.querySelector(".vk-bar").getBoundingClientRect(); const fold = bar.top;
  const blocks = [...phone.querySelectorAll(".ll-block")].map(e => { const b = e.getBoundingClientRect(); return { type: e.dataset.block, top: Math.round(b.top - pb.top), bottom: Math.round(b.bottom - pb.top), h: Math.round(b.height) }; });
  const foldBlocks = blocks.filter(b => b.top < fold - 60 && b.h > 40).length;
  const card = phone.querySelector(".vt-apple-card")?.getBoundingClientRect(); const cardCut = card && card.top < fold ? Math.max(0, Math.round(card.bottom - fold)) : 0;
  const s = document.querySelector(".vk-scroll[data-keep-home]");
  return { blocks, foldBlocks, cardCut, scrollH: s.scrollHeight, empty: blocks.filter(b => b.h < 24).map(b => b.type) };
}
const DIG = ["111101101101111", "010110010010111", "111001111100111", "111001111001111", "101101111001001", "111100111001111", "111100111101111", "111001001001001", "111101111101111", "111101111001111"];
function drawNum(png, x0, y0, num, scale) { for (const ch of String(num).padStart(3, "0")) { const bits = DIG[+ch]; for (let yy = 0; yy < 5; yy++) for (let xx = 0; xx < 3; xx++) if (bits[yy * 3 + xx] === "1") for (let sy = 0; sy < scale; sy++) for (let sx = 0; sx < scale; sx++) { const X = x0 + xx * scale + sx, Y = y0 + yy * scale + sy; if (X < png.width && Y < png.height) { const i = (Y * png.width + X) * 4; png.data[i] = 20; png.data[i + 1] = 20; png.data[i + 2] = 20; png.data[i + 3] = 255; } } x0 += 4 * scale; } }
function down(src, f) { const w = Math.floor(src.width / f), h = Math.floor(src.height / f); const o = new PNG({ width: w, height: h }); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let r = 0, g = 0, b = 0; for (let yy = 0; yy < f; yy++) for (let xx = 0; xx < f; xx++) { const i = ((y * f + yy) * src.width + x * f + xx) * 4; r += src.data[i]; g += src.data[i + 1]; b += src.data[i + 2]; } const j = (y * w + x) * 4; o.data[j] = r / (f * f); o.data[j + 1] = g / (f * f); o.data[j + 2] = b / (f * f); o.data[j + 3] = 255; } return o; }

(async () => {
  const parents = (arg("--parents", arg("--parent", "")) || "").split(",").filter(Boolean).map(p => { const [gen, id] = p.split("/"); const gs = JSON.parse(fs.readFileSync(path.join(ROOT, gen, "genomes.json"), "utf8")); const g = gs.find(x => x.id.endsWith(id) || x.id === id); if (!g) throw new Error("parent not found " + p); return g; });
  let genomes = []; const seen = new Set();
  if (!parents.length) { for (let i = 0; genomes.length < COUNT; i++) { const g = randomGenome(genomes.length); const key = JSON.stringify([g.tier, g.sheet, g.search, g.rail, g.top, g.body]); if (!seen.has(key)) { seen.add(key); genomes.push(g); } } }
  else { const elite = JSON.parse(JSON.stringify(parents[0])); elite.id = `g${GEN}-000`; elite.ops = ["elite (parent unchanged)"]; genomes.push(elite); seen.add(JSON.stringify([elite.tier, elite.sheet, elite.search, elite.rail, elite.top, elite.body])); let tries = 0; while (genomes.length < COUNT && tries++ < COUNT * 20) { const g = parents.length > 1 && rnd() < .3 ? crossover(pick(parents), pick(parents), genomes.length) : mutate(pick(parents), genomes.length); const key = JSON.stringify([g.tier, g.sheet, g.search, g.rail, g.top, g.body]); if (!seen.has(key)) { seen.add(key); genomes.push(g); } } }
  fs.writeFileSync(path.join(OUT, "genomes.json"), JSON.stringify(genomes, null, 1));
  const EXE = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || (() => { try { const root = os.homedir() + "/Library/Caches/ms-playwright"; const dir = fs.readdirSync(root).filter(n => n.startsWith("chromium_headless_shell-")).sort().pop(); return dir ? path.join(root, dir, "chrome-headless-shell-mac-arm64", "chrome-headless-shell") : undefined; } catch { return undefined; } })();
  const browser = await chromium.launch(EXE && fs.existsSync(EXE) ? { executablePath: EXE } : {});
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", e => errors.push(e.message.slice(0, 120)));
  await page.goto(`${BASE}/vinclub-home/v2?${STATE}&layout=1`, { waitUntil: "load", timeout: 90000 }); await page.waitForTimeout(8000);
  const phone = page.locator(".vk-phone").first(); const results = [];
  for (const g of genomes) { try {
    await page.evaluate(spec => { document.querySelector(".vk-scroll[data-keep-home]").scrollTop = 0; window.dispatchEvent(new CustomEvent("vinclub:layout", { detail: spec })); }, g);
    await page.waitForTimeout(700);
    const m = await page.evaluate(measure);
    /* full page = stacked viewports placed at their real scroll offsets (no repetition when the page is short) */
    const maxTop = Math.max(0, m.scrollH - 844); const tops = []; for (let y = 0; y <= maxTop + 1 && tops.length < 3; y += 724) tops.push(Math.min(y, maxTop)); if (tops[tops.length - 1] !== maxTop && tops.length < 3) tops.push(maxTop);
    const shots = [];
    for (const t of tops) { await page.evaluate(y => { document.querySelector(".vk-scroll[data-keep-home]").scrollTop = y; }, t); await page.waitForTimeout(300); let buf; for (let k = 0; k < 3; k++) { try { buf = await page.screenshot({ clip: { x: 0, y: 0, width: 390, height: 844 }, animations: "disabled", caret: "hide", timeout: 20000 }); break; } catch (e) { if (k === 2) throw e; await page.waitForTimeout(1500); } } shots.push({ top: t, png: PNG.sync.read(buf) }); }
    const fullH = Math.min((maxTop + 844) * 2, 1688 + 2 * 1448); const full = new PNG({ width: 780, height: fullH }); full.data.fill(255);
    shots.forEach(sh => { for (let y = 0; y < 1688; y++) { const Y = sh.top * 2 + y; if (Y >= fullH) break; sh.png.data.copy(full.data, (Y * 780) * 4, (y * 780) * 4, (y * 780 + 780) * 4); } });
    const file = `opt-${g.id.slice(-3)}.png`; fs.writeFileSync(path.join(OUT, file), PNG.sync.write(full));
    const r = rubric(g, m); results.push({ id: g.id, file, genome: g, measure: m, auto: r.score, why: r.why });
    process.stdout.write(`${g.id} auto=${String(r.score).padStart(3)} ${g.tier}/${g.sheet}/${g.search ? "search" : "nosearch"}/${g.rail} top=[${g.top.map(b => b.type)}] body=[${g.body.map(b => b.type + (b.title ? "*" : ""))}]${g.ops ? "  ops: " + g.ops.join(", ") : ""}\n`);
  } catch (e) { results.push({ id: g.id, file: null, genome: g, measure: {}, auto: 0, why: ["render failed: " + String(e.message).slice(0, 80)] }); process.stdout.write(`${g.id} FAILED ${String(e.message).slice(0, 60)}\n`); } }
  await browser.close();
  fs.writeFileSync(path.join(OUT, "scores.json"), JSON.stringify({ gen: GEN, seed: SEED, parents: parents.map(p => p.id), errors, results }, null, 1));
  /* contact sheets: 12 per sheet, full pages at 1/5 scale */
  const F = 5, cols = 4, rows = 3, per = 12, cw = 156, chMax = Math.floor((1688 + 2 * 1448) / F);
  for (let s = 0; s * per < results.length; s++) {
    const batch = results.slice(s * per, (s + 1) * per).filter(r => r.file); if (!batch.length) continue; const ch = Math.max(...batch.map(r => Math.floor(PNG.sync.read(fs.readFileSync(path.join(OUT, r.file))).height / F)));
    const sheet = new PNG({ width: cols * (cw + 10) + 10, height: rows * (ch + 34) + 10 }); sheet.data.fill(235);
    batch.forEach((r, i) => { const small = down(PNG.sync.read(fs.readFileSync(path.join(OUT, r.file))), F); const x0 = 10 + (i % cols) * (cw + 10), y0 = 10 + Math.floor(i / cols) * (ch + 34) + 24; for (let y = 0; y < small.height; y++) small.data.copy(sheet.data, ((y0 + y) * sheet.width + x0) * 4, (y * small.width) * 4, (y * small.width + small.width) * 4); drawNum(sheet, x0, y0 - 20, +r.id.slice(-3), 3); drawNum(sheet, x0 + 60, y0 - 20, r.auto, 3); });
    fs.writeFileSync(path.join(OUT, `sheet-${s}.png`), PNG.sync.write(sheet));
  }
  const top = [...results].sort((a, b) => b.auto - a.auto).slice(0, 10);
  console.log(`\nGen ${GEN}: ${results.length} layouts, auto top: ${top.map(r => `${r.id.slice(-3)}=${r.auto}`).join(" ")}. Errors ${errors.length}. → ${OUT}`);
})();
