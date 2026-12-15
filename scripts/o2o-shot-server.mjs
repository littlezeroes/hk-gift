/* Chụp PNG một màn cho trang phụ lục (nút "Copy PNG"). Chỉ chạy máy local: node scripts/o2o-shot-server.mjs → http://localhost:3479/shot?u=<url>
   Huy 07/12 "thêm nút copy PNG cho các frame". Khung 393×852, @2x, giống khung trên trang phụ lục. */
import http from "node:http"
import { chromium } from "playwright"
const PORT = 3479, BASE = "http://localhost:3477"
let browser
const getBrowser = async () => (browser ??= await chromium.launch({ channel: "chrome" })) /* dùng Chrome có sẵn trên máy, khỏi tải trình duyệt Playwright */
http.createServer(async (req, res) => {
  const cors = { "Access-Control-Allow-Origin": "*" }
  const q = new URL(req.url, `http://localhost:${PORT}`)
  if (q.pathname !== "/shot") { res.writeHead(404, cors); return res.end() }
  const target = new URL(q.searchParams.get("u") || "/", BASE)
  if (!["localhost", "127.0.0.1"].includes(target.hostname)) { res.writeHead(400, cors); return res.end("chỉ chụp localhost") }
  let page
  try {
    const ctx = await (await getBrowser()).newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2 })
    page = await ctx.newPage()
    await page.goto(target.href, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {})
    await page.waitForTimeout(2500)
    const png = await page.screenshot({ type: "png" })
    await ctx.close()
    res.writeHead(200, { ...cors, "Content-Type": "image/png" }); res.end(png)
  } catch (e) { res.writeHead(500, cors); res.end(String(e)) }
}).listen(PORT, () => console.log(`o2o-shot http://localhost:${PORT}/shot?u=`))
