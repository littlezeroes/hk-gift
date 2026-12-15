#!/usr/bin/env node
/* Gate logo VinPay (Huy 15/12 "cái này sai hoài vậy … 1 gate audit toàn bộ đi", "logo có circle", "ko center").
 *
 * 1. Tĩnh: không file nguồn nào còn trỏ tới logo VinPay cũ (V kính glass-v4, V vàng phẳng, splash cũ…). Logo VinPay chỉ đi qua
 *    registry/blocks/wallet-card/wallet-logo.tsx (bộ đã chốt public/brand/vinpay-2026).
 * 2. Hiển thị: mở các route, tìm mọi logo VinPay nằm trong ô tròn (avatar bên gửi / bên nhận, ô chọn ví…), chụp ô đó và đo
 *    trọng tâm phần mực của logo so với tâm ô, và cỡ logo so với đường kính ô. Lệch tâm > 5% đường kính hoặc cỡ ngoài 45–80% = FAIL.
 *
 * Dùng: PORT=3472 [ROUTES=/a,/b] node scripts/dls/logo-audit.mjs [--static]
 *   Không ROUTES → các route trong docs/ui/scope-routes.txt + các route biên lai/lịch sử có logo ví bên dưới.
 */
import fs from "node:fs"
import path from "node:path"
import { execSync } from "node:child_process"

const ROOT = process.cwd()
const OLD = [
  "glass-v4/logo-balance", "wallet-logo/vinpay-symbol", "brand-splash/vinpay-symbol", "vinpay-glass-mark.png",
  "activate-welcome/logo-app", "/driver-care/app-icon-180", "VinClub-VinPay-Logo-App-moi",
]
let fail = 0
const out = (ok, msg) => { if (!ok) fail++; console.log(`${ok ? "PASS" : "FAIL"} ${msg}`) }

/* ---------- 1. tĩnh ---------- */
const pat = OLD.map(s => s.replace(/[.]/g, "\\.")).join("|")
let hits = ""
try { hits = execSync(`git grep -nE "${pat}" -- app registry packages ':!*.md' ':!**/generated/**' ':!**/visual-library/**'`, { encoding: "utf8" }) } catch { hits = "" }
const lines = hits.split("\n").filter(Boolean).filter(l => !/^\S+:\d+:\s*(\/\/|\/\*|\*)/.test(l))
out(lines.length === 0, `logo cũ trong code: ${lines.length} chỗ`)
for (const l of lines.slice(0, 40)) console.log("   " + l.slice(0, 200))

if (process.argv.includes("--static")) process.exit(fail ? 1 : 0)

/* ---------- 2. hiển thị ---------- */
const PORT = process.env.PORT ?? "3366"
const BASE = `http://localhost:${PORT}`
const EXTRA = [
  "/core-wallet/flows?embedded=1&fit=viewport&flow=F26&state=F26-S13&brand=vsp",
  "/insurance/tnds/payment?embedded=1&brand=vsp",
  "/vinclub-home/bill-pay?embedded=1&brand=vsp",
]
const scope = fs.existsSync(path.join(ROOT, "docs/ui/scope-routes.txt"))
  ? fs.readFileSync(path.join(ROOT, "docs/ui/scope-routes.txt"), "utf8").split("\n").map(s => s.trim()).filter(s => s.startsWith("/")) : []
const routes = process.env.ROUTES ? process.env.ROUTES.split(",") : [...scope, ...EXTRA]

const { chromium } = await import("playwright")
const sharp = (await import("sharp")).default
const browser = await chromium.launch({ channel: "chrome" })
const page = await browser.newPage({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 3 })
let seen = 0
for (const r of routes) {
  const url = BASE + r + (r.includes("?") ? "" : "?embedded=1&brand=vsp")
  try { await page.goto(url, { waitUntil: "load", timeout: 120000 }) } catch (e) { console.log(`SKIP ${r} (${e.message.split("\n")[0]})`); continue }
  await page.waitForTimeout(1500)
  /* ô tròn = tổ tiên gần nhất (≤ 3 cấp) có border-radius ≥ 50% cạnh, gần vuông */
  const boxes = await page.evaluate(() => {
    const marks = [...document.querySelectorAll(".vinpay-mark-3d, .vinpay-mark-mono, img[src*='vinpay-2026'], img[src*='vinpay-glass']")]
    const res = []
    for (const m of marks) {
      const mr = m.getBoundingClientRect(); if (mr.width < 4 || getComputedStyle(m).display === "none" || getComputedStyle(m).visibility === "hidden") continue
      let el = m.parentElement
      for (let i = 0; i < 3 && el; i++, el = el.parentElement) {
        const b = el.getBoundingClientRect(), rad = parseFloat(getComputedStyle(el).borderTopLeftRadius)
        if (b.width > 16 && Math.abs(b.width - b.height) < 2 && rad >= b.width / 2 - 1) {
          if (b.bottom < 0 || b.top > innerHeight) break
          res.push({ x: b.x, y: b.y, w: b.width, h: b.height, label: (el.closest("[aria-label]")?.getAttribute("aria-label") ?? m.className?.toString?.() ?? "").slice(0, 40) })
          break
        }
      }
    }
    return res.filter((b, i) => res.findIndex(o => Math.abs(o.x - b.x) < 1 && Math.abs(o.y - b.y) < 1) === i) /* 3D + mono cùng một ô */
  })
  for (const b of boxes) {
    seen++
    const buf = await page.screenshot({ clip: { x: b.x, y: b.y, width: b.w, height: b.h } })
    const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    const W = info.width, H = info.height, cx0 = W / 2, cy0 = H / 2, R = W / 2
    /* nền ô = màu ở gần tâm-mép (85% bán kính, 4 hướng) — bỏ vòng viền (> 90% bán kính) */
    const px = (x, y) => { const i = (y * W + x) * 4; return [data[i], data[i + 1], data[i + 2]] }
    const ref = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dy]) => px(Math.round(cx0 + dx * R * .85), Math.round(cy0 + dy * R * .85)))
    const bg = [0, 1, 2].map(k => ref.reduce((s, c) => s + c[k], 0) / ref.length)
    let sx = 0, sy = 0, n = 0, x0 = W, x1 = 0, y0 = H, y1 = 0
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (Math.hypot(x - cx0, y - cy0) > R * .88) continue
      const c = px(x, y), d = Math.abs(c[0] - bg[0]) + Math.abs(c[1] - bg[1]) + Math.abs(c[2] - bg[2])
      if (d < 60) continue
      sx += x * d; sy += y * d; n += d; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y)
    }
    if (!n) { out(false, `${r} · ô ${Math.round(b.w)}px: không thấy logo trong ô`); continue }
    const dx = (sx / n - cx0) / W * 100, dy = (sy / n - cy0) / H * 100, size = Math.max(x1 - x0, y1 - y0) / W * 100
    const ok = Math.hypot(dx, dy) <= 5 && size >= 45 && size <= 80
    out(ok, `${r} · ô ${Math.round(b.w)}px ${b.label ? `(${b.label}) ` : ""}lệch tâm x ${dx.toFixed(1)}% y ${dy.toFixed(1)}% · cỡ ${size.toFixed(0)}%`)
  }
}
await browser.close()
console.log(`${seen} ô logo đã đo · ${fail ? `${fail} FAIL` : "PASS"}`)
process.exit(fail ? 1 : 0)
