import { NextResponse } from "next/server"

/* Taste Lab · trạng thái từng nhánh trên bản chép :3411 (200 = đã dựng). Localhost only. */
export const dynamic = "force-dynamic"
const ARMS = ["A", "B", "C", "D", "E", "F", "G"]
const SCREENS = ["amount", "result"]

export async function GET() {
  const out: Record<string, Record<string, number>> = {}
  await Promise.all(ARMS.flatMap(a => SCREENS.map(async s => {
    let code = 0
    try { code = (await fetch(`http://localhost:3411/core-wallet/lab/${a}/${s}`, { cache: "no-store", signal: AbortSignal.timeout(60000) })).status } catch { code = 0 }
    ;(out[a] ??= {})[s] = code
  })))
  return NextResponse.json(out, { headers: { "cache-control": "no-store" } })
}
