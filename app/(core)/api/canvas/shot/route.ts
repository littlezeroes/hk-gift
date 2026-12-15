import { promises as fs } from "fs"
import path from "path"
import crypto from "crypto"
import { NextResponse } from "next/server"
import type { Browser } from "playwright-core"

/* Ảnh chụp tĩnh 1 màn cho canvas (giống thumbnail Figma) + quét link/data-todo cùng lúc.
 *   GET ?url=/driver-care/...&meta=1   → { height, links, todos, at }  (chụp nếu chưa có cache)
 *   GET ?url=/driver-care/...          → PNG
 *   thêm &fresh=1 để chụp lại. Cache: canvas-data/shots/<sha1>.{png,json} — chỉ dùng localhost */
export const dynamic = "force-dynamic"
export const runtime = "nodejs"

const DIR = path.join(process.cwd(), "canvas-data", "shots")
const W = 390, H = 844, MAX_H = 3200, CONCURRENCY = 3

type Meta = { height: number; links: { label: string; href: string; back: boolean }[]; todos: string[]; at: string }

// Ảnh cũ hơn file code/asset mới nhất → chụp lại (quét mtime, nhớ 3s)
const WATCH = ["app/driver-care", "app/(vsp)/core-wallet", "app/(vsp)/driver-home", "app/brand-themes.css", "public/core-wallet", "app/globals.css", "app/layout.tsx", "components", "lib", "public/driver-care"].map(d => path.join(process.cwd(), d))
let latest = { at: 0, value: 0 }
async function newestMtime(): Promise<number> {
  if (Date.now() - latest.at < 3000) return latest.value
  let max = 0
  const walk = async (dir: string): Promise<void> => {
    const st0 = await fs.stat(dir).catch(() => null)
    if (st0?.isFile()) { if (st0.mtimeMs > max) max = st0.mtimeMs; return }
    const items = await fs.readdir(dir, { withFileTypes: true }).catch(() => [])
    await Promise.all(items.map(async it => {
      if (it.name.startsWith(".") || it.name === "node_modules") return
      const p = path.join(dir, it.name)
      if (it.isDirectory()) return walk(p)
      const st = await fs.stat(p).catch(() => null); if (st && st.mtimeMs > max) max = st.mtimeMs
    }))
  }
  await Promise.all(WATCH.map(walk))
  latest = { at: Date.now(), value: max }
  return max
}

const g = globalThis as unknown as { __dcBrowser?: Promise<Browser>; __dcJobs?: Map<string, Promise<Meta>>; __dcActive?: number; __dcWait?: (() => void)[] }
g.__dcJobs ??= new Map(); g.__dcActive ??= 0; g.__dcWait ??= []

async function browser() {
  if (!g.__dcBrowser) g.__dcBrowser = import("playwright-core").then(m => m.chromium.launch())
  const b = await g.__dcBrowser
  if (!b.isConnected()) { g.__dcBrowser = undefined; return browser() }
  return b
}
async function slot<T>(fn: () => Promise<T>) {
  if (g.__dcActive! >= CONCURRENCY) await new Promise<void>(r => g.__dcWait!.push(r))
  g.__dcActive!++
  try { return await fn() } finally { g.__dcActive!--; g.__dcWait!.shift()?.() }
}

const SCAN = `(() => {
  const clean = s => (s || "").replace(/\\s+/g, " ").trim()
  const BACK = /quay lại|trở về|đóng|back/i, seen = new Set(), links = []
  document.querySelectorAll("a[href]").forEach(a => {
    const href = a.getAttribute("href") || ""
    if (!href.startsWith("/driver-care") || seen.has(href)) return
    seen.add(href)
    const label = clean(a.getAttribute("aria-label")) || clean(a.textContent).slice(0, 60) || clean(a.querySelector("img")?.getAttribute("alt")) || "(không có nhãn)"
    links.push({ label, href, back: BACK.test(label) })
  })
  const todos = [...document.querySelectorAll("[data-todo]")].map(el => clean(el.getAttribute("data-todo")) || clean(el.textContent).slice(0, 80)).filter((t, i, a) => t && a.indexOf(t) === i)
  const main = document.querySelector("main")
  return { links, todos, height: Math.max(main ? main.scrollHeight : 0, document.body.scrollHeight) }
})()`

async function capture(origin: string, url: string, file: string, viewport?: { width: number; height: number; tokens: Record<string, string> }): Promise<Meta> {
  return slot(async () => {
    const ctx = await (await browser()).newContext({ viewport: { width: viewport?.width ?? W, height: viewport?.height ?? H }, deviceScaleFactor: 2 })
    try {
      const page = await ctx.newPage()
      if (viewport) await page.route("https://mcp.figma.com/**", route => route.abort())
      await page.goto(origin + url, { waitUntil: viewport ? "domcontentloaded" : "load", timeout: 45000 })
      if (viewport) {
        await page.locator("main, [data-wallet-screen]").first().waitFor({ timeout: 20000 })
        await page.evaluate(async ({ tokens, dark }) => {
          document.documentElement.classList.toggle("dark", dark)
          const names: Record<string, string[]> = {
            "--wallet-editor-primary": ["--brand", "--primary", "--foreground-brand"],
            "--wallet-editor-secondary": ["--wallet-header-color"],
            "--wallet-editor-opacity": ["--wallet-header-opacity"],
            "--wallet-editor-radius": ["--btn-radius"],
          }
          if (Object.keys(tokens).length) {
            document.body.dataset.walletCustomized = "true"
            for (const [key, value] of Object.entries(tokens)) document.body.style.setProperty(key, value)
          }
          for (const [key, value] of Object.entries(tokens)) for (const name of names[key] ?? []) document.documentElement.style.setProperty(name, value)
          if (Object.keys(tokens).length) document.documentElement.style.setProperty("--wallet-header-start", "color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent)")
          await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 2000))])
          await Promise.all(Array.from(document.images).map(img => img.complete ? Promise.resolve() : Promise.race([img.decode().catch(() => {}), new Promise(resolve => setTimeout(resolve, 2000))])))
        }, { tokens: viewport.tokens, dark: new URL(url, origin).searchParams.get("theme") === "dark" })
      }
      if (!viewport) await page.waitForLoadState("networkidle", { timeout: 6000 }).catch(() => {})
      await page.waitForTimeout(500)
      const scan = await page.evaluate(SCAN) as Omit<Meta, "at">
      const height = viewport?.height ?? Math.min(MAX_H, Math.max(H, Math.ceil(scan.height)))
      const width = viewport?.width ?? W
      await page.setViewportSize({ width, height })
      await page.waitForTimeout(250)
      await fs.mkdir(DIR, { recursive: true })
      await page.screenshot({ path: file + ".png", clip: { x: 0, y: 0, width, height }, animations: "disabled" })
      const meta = { ...scan, height, at: new Date().toISOString() }
      await fs.writeFile(file + ".json", JSON.stringify(meta))
      return meta
    } finally { await ctx.close() }
  })
}

export async function GET(req: Request) {
  const u = new URL(req.url)
  const url = u.searchParams.get("url") ?? ""
  const target = new URL(url || "/", u.origin)
  const gallery = u.searchParams.get("viewport") === "1"
  const allowed = target.origin === u.origin && (target.pathname === "/driver-care" || target.pathname.startsWith("/driver-care/") ||
    (gallery && ["/core-wallet/flows", "/core-wallet/reference", "/driver-home"].includes(target.pathname)))
  if (!allowed) return NextResponse.json({ error: "Route xem trước không được hỗ trợ" }, { status: 400 })
  let tokens: Record<string, string> = {}
  try {
    const candidate = JSON.parse(u.searchParams.get("tokens") || "{}")
    if (candidate && typeof candidate === "object") tokens = Object.fromEntries(Object.entries(candidate).filter(([key, value]) =>
      ["--wallet-editor-primary", "--wallet-editor-secondary", "--wallet-editor-opacity", "--wallet-editor-radius"].includes(key) &&
      typeof value === "string" && /^(#[a-fA-F0-9]{6}|\d+(?:\.\d+)?(?:%|px))$/.test(value))) as Record<string, string>
  } catch { return NextResponse.json({ error: "Tokens không hợp lệ" }, { status: 400 }) }
  const viewport = gallery ? { width: Math.min(500, Math.max(320, Number(u.searchParams.get("w")) || W)), height: Math.min(1500, Math.max(600, Number(u.searchParams.get("h")) || H)), tokens } : undefined
  const key = viewport ? JSON.stringify({ url, viewport }) : url
  const file = path.join(DIR, crypto.createHash("sha1").update(key).digest("hex"))
  const fresh = u.searchParams.get("fresh") === "1"

  let meta: Meta | null = null
  if (!fresh) meta = await fs.readFile(file + ".json", "utf8").then(s => JSON.parse(s) as Meta).catch(() => null)
  if (meta && Date.parse(meta.at) < await newestMtime()) meta = null
  if (!meta) {
    const job = g.__dcJobs!.get(file) ?? capture(u.origin, url, file, viewport).finally(() => g.__dcJobs!.delete(file))
    g.__dcJobs!.set(file, job)
    try { meta = await job } catch (e) { return NextResponse.json({ error: String(e) }, { status: 500 }) }
  }
  if (u.searchParams.get("meta") === "1") return NextResponse.json(meta, { headers: { "cache-control": "no-store" } })
  const png = await fs.readFile(file + ".png")
  return new NextResponse(new Uint8Array(png), { headers: { "content-type": "image/png", "cache-control": gallery ? "no-cache" : "public, max-age=31536000, immutable" } })
}
