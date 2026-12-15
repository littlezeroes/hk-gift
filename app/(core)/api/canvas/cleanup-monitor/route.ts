import { NextResponse } from "next/server"
import { readdir, open, stat } from "node:fs/promises"
import path from "node:path"
import { execFile } from "node:child_process"
import { promisify } from "node:util"
import { derivePipeline } from "@core/lib/cleanup-monitor-state"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"
const root = path.join(process.cwd(), ".claude/workflows/figma-ds-cleanup/runs")
const slugs = new Set(["bnpl", "vsmart-earn", "home", "account", "wallet-core", "identity", "verifications", "cashloan", "inbox"])
let brokerCache: { at: number; plugins: Record<string, unknown>[] } | null = null
let brokerRequest: Promise<Record<string, unknown>[]> | null = null
async function brokerPlugins() {
  if (brokerCache && Date.now() - brokerCache.at < 4000) return brokerCache.plugins
  if (brokerRequest) return brokerRequest
  brokerRequest = (async () => {
    try {
      const result = await promisify(execFile)(process.execPath, [path.join(process.cwd(), "tools/design-os-figma-plugin/cli/dist/figma-agent.js"), "status"], { timeout: 4000, maxBuffer: 4 * 1024 * 1024 })
      const plugins = JSON.parse(result.stdout).plugins ?? []
      brokerCache = { at: Date.now(), plugins }
      return plugins as Record<string, unknown>[]
    } catch { return [] }
    finally { brokerRequest = null }
  })()
  return brokerRequest
}
async function tail(file: string, bytes = 16000) {
  try {
    const handle = await open(file, "r")
    try {
      const info = await handle.stat()
      const buffer = Buffer.alloc(Math.min(bytes, info.size))
      await handle.read(buffer, 0, buffer.length, Math.max(0, info.size - buffer.length))
      return buffer.toString("utf8")
    } finally { await handle.close() }
  } catch { return "" }
}
export async function GET() {
  try {
    const entries = await readdir(root, { withFileTypes: true })
    const dates = entries.map(e => e.name.match(/^(\d{8})-/)?.[1]).filter(Boolean).sort()
    const date = dates.at(-1)
    const plugins = await brokerPlugins()
    let processes = "", processAvailable = true
    try { processes = (await promisify(execFile)("ps", ["-axo", "pid,etime,command"], { maxBuffer: 4 * 1024 * 1024 })).stdout }
    catch { processAvailable = false }
    const relevant = processes.split("\n").filter(p => /codex exec|figma-ds-cleanup\/codex\/(company|run-worker|pipeline|gate|token)\.sh/.test(p))
    const runs = await Promise.all(entries.filter(e => e.isDirectory() && e.name.startsWith(`${date}-`) && slugs.has(e.name.slice(9))).map(async e => {
      const dir = path.join(root, e.name)
      const files = await readdir(dir)
      const raw = await tail(path.join(dir, "progress.md"), 64000)
      const start = raw.lastIndexOf("===== XƯỞNG CODEX:")
      const progress = start >= 0 ? raw.slice(raw.lastIndexOf("\n", start) + 1) : raw
      const related = relevant.filter(p => p.includes(e.name) || (p.includes("/codex/company.sh") && p.trim().endsWith(`${date} ${e.name.slice(9)}`)))
      const live = related.length > 0
      const finished = progress.includes("===== XONG")
      const failed = /✗|exit=[1-9]/.test(progress)
      const logs = await Promise.all(files.filter(f => f.endsWith(".log")).map(async name => ({ name, mtime: (await stat(path.join(dir, name))).mtimeMs })))
      logs.sort((a, b) => b.mtime - a.mtime)
      const latest = logs[0]
      const updated = Math.max((await stat(path.join(dir, "progress.md")).catch(() => ({ mtimeMs: 0 }))).mtimeMs, latest?.mtime ?? 0)
      const report = await tail(path.join(dir, "report.md"), 32000)
      const json = async (name: string) => { try { return JSON.parse(await tail(path.join(dir, name), 128000)) } catch { return null } }
      const acceptance = await json("status.json")
      const recheck = await json("strict-recheck/summary.json")
      const execution = await json("execution.json")
      const meta = await json("run-meta.json")
      const attemptStarted = Date.parse(meta?.startedAt ?? "")
      const freshJson = async (filename: string) => {
        if (Number.isFinite(attemptStarted) && (await stat(path.join(dir, filename)).catch(() => ({ mtimeMs: 0 }))).mtimeMs < attemptStarted) return null
        return json(filename)
      }
      const roles: Record<string, unknown> = {}
      await Promise.all(["scout", "gate", "qa-struct", "qa-visual", "qa-visual-recheck", "fix", "recheck", "status", ...files.filter(f => /^worker-.*\.json$/.test(f) && !f.includes(".pending.")).map(f => f.slice(0, -5))].map(async name => {
        const value = await freshJson(`${name}.json`)
        if (value) roles[name] = value
      }))
      const freshRecheck = await freshJson("strict-recheck/summary.json")
      if (freshRecheck) roles["strict-recheck"] = freshRecheck
      const pages = await freshJson("pages.json")
      const pipeline = derivePipeline({ progress, execution, roles, pages })
      const plugin = plugins.find(p => p.fileName === execution?.file) ?? plugins.find(p => String(p.fileName) === progress.match(/XƯỞNG CODEX: (.*?) =====/)?.[1])
      const broker = plugin ? { connected: plugin.state === "connected", ready: plugin.appReady === true, runningJob: plugin.runningJob, queueDepth: plugin.queueDepth, zombie: plugin.suspectedZombie === true } : null
      const supervisorFresh = execution && Date.now() - Date.parse(execution.updatedAt) < 60000
      const supervisedStatus = supervisorFresh ? ({ RUNNING: "running", WAITING: "waiting", BLOCKED: "stopped", FINISHED: "stopped" } as Record<string, string>)[execution.state] : null
      return { slug: e.name.slice(9), name: progress.match(/XƯỞNG CODEX: (.*?) =====/)?.[1] ?? e.name.slice(9),
        status: acceptance?.status === "PASS" && !live && supervisedStatus !== "running" ? "done" : supervisedStatus ?? (live ? "running" : failed ? "error" : processAvailable ? "stopped" : "unknown"),
        execution,
        pipeline, broker, acceptanceCurrent: Boolean(roles.status),
        acceptance: acceptance?.status ?? "UNVERIFIED", blockers: acceptance?.blockers ?? [], recheck,
        progress, updated, report, logName: latest?.name, log: latest ? await tail(path.join(dir, latest.name)) : "", processes: related }
    }))
    return NextResponse.json({ date, now: Date.now(), runs, processAvailable, processCount: relevant.filter(p => p.includes("codex exec")).length,
      companyLog: date ? await tail(path.join(root, `${date}-supervisor.log`)) : "" }, { headers: { "Cache-Control": "no-store" } })
  } catch { return NextResponse.json({ error: "Không đọc được thư mục runs" }, { status: 500 }) }
}
