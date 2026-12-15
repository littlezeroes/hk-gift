/* Huy 07/12 "tính năng copy bấm vào đứng luôn": chụp sẵn mọi màn trên trang phụ lục (một màn một lượt, máy local: dev :3477, CSKH :3388)
   vào public/o2o-shots/<pl>-<bước>-<thứ tự>.png và ghi đường dẫn vào s.shot. Khung trên trang vẫn là màn sống; nút Copy PNG chỉ chép ảnh có sẵn.
   Chạy lại khi màn đổi, trước khi đưa link share lên: node scripts/o2o-share-build.mjs */
import fs from "node:fs"
import { chromium } from "playwright"
const P = new URL("../public/o2o-phu-luc.html", import.meta.url), DIR = new URL("../public/o2o-shots/", import.meta.url)
fs.mkdirSync(DIR, { recursive: true })
const html = fs.readFileSync(P, "utf8"), m = html.match(/const T=(\[.*?\]);/s), T = JSON.parse(m[1])
const browser = await chromium.launch({ channel: "chrome" })
const ctx = await browser.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2 })
for (const t of T) for (const [b, s] of t.screens.entries()) {
  if (!s.u) continue
  const name = `pl${t.pl.match(/\d/)[0]}-${t.n}-${b + 1}.png`, page = await ctx.newPage()
  await page.goto(new URL(s.u, "http://localhost:3477").href, { waitUntil: "load", timeout: 60000 }).catch(() => {})
  await page.waitForTimeout(4000)
  await page.screenshot({ path: new URL(name, DIR).pathname }).catch(e => console.log("lỗi", name, e.message))
  await page.close(); s.shot = `/o2o-shots/${name}`; console.log(name, s.t)
}
await browser.close()
fs.writeFileSync(P, html.replace(m[1], JSON.stringify(T)))
