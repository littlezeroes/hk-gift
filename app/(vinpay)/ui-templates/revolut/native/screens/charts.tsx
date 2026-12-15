"use client"

/*
 * Bộ vẽ dữ liệu cho template T13 — nến, đường, cột, nhiều chuỗi, thanh tỉ lệ.
 * Số liệu là chuỗi tự sinh bằng hàm tất định (seed), không chép chuỗi giá thật.
 * Đường tự vẽ khi mở màn qua .rev-m-draw (shot: revolut-graph-trail-load-animation).
 */

import * as React from "react"

/** sinh số giả ngẫu nhiên tất định — cùng seed cho cùng hình, không nhảy mỗi lần render */
function rng(seed: number) {
  let s = seed >>> 0
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
}

/* ── Đường giá ──────────────────────────────────────────────────── */
export function LineChart({ w = 361, h = 150, seed = 7, color = "var(--rev-green)", glow, drift = 0.5, hi, lo }: {
  w?: number; h?: number; seed?: number; color?: string; glow?: boolean; drift?: number; hi?: string; lo?: string
}) {
  const { d, len } = React.useMemo(() => {
    const r = rng(seed), n = 64, pad = 14
    let v = 0.5
    const pts: (readonly [number, number])[] = []
    for (let i = 0; i < n; i++) {
      v = Math.min(0.94, Math.max(0.06, v + (r() - 0.5) * 0.17 + (drift - 0.5) * 0.012))
      pts.push([pad + (i / (n - 1)) * (w - pad * 2), pad + (1 - v) * (h - pad * 2)])
    }
    const path = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")
    let L = 0
    for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
    return { d: path, len: Math.ceil(L) }
  }, [w, h, seed, drift])

  return <div style={{ position: "relative" }}>
    <svg width={w} height={h} className="rev-m-draw" style={{ display: "block", ["--rev-len" as string]: len }} aria-hidden>
      {glow && <path d={d} fill="none" stroke={color} strokeWidth="7" className="rev-m-draw-glow" />}
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
    {hi && <span className="rev-meta" style={{ position: "absolute", right: "var(--uit-space-0)", top: "var(--uit-space-4)", fontSize: "var(--uit-type-size-11)" }}>{hi}</span>}
    {lo && <span className="rev-meta" style={{ position: "absolute", right: "var(--uit-space-0)", bottom: "var(--uit-space-4)", fontSize: "var(--uit-type-size-11)" }}>{lo}</span>}
  </div>
}

/* ── Nến ────────────────────────────────────────────────────────── */
export function Candles({ w = 361, h = 210, seed = 11, n = 34, axis }: {
  w?: number; h?: number; seed?: number; n?: number; axis?: string[]
}) {
  const bars = React.useMemo(() => {
    const r = rng(seed), pad = 10, cw = (w - pad * 2) / n
    let v = 0.55
    const result = []
    for (let i = 0; i < n; i++) {
      const open = v
      v = Math.min(0.92, Math.max(0.08, v + (r() - 0.52) * 0.13))
      const close = v
      const hi = Math.min(0.97, Math.max(open, close) + r() * 0.06)
      const lo = Math.max(0.03, Math.min(open, close) - r() * 0.06)
      const Y = (t: number) => pad + (1 - t) * (h - pad * 2)
      result.push({ x: pad + i * cw + cw / 2, cw: Math.max(2.4, cw * 0.56),
        yO: Y(open), yC: Y(close), yH: Y(hi), yL: Y(lo), up: close >= open })
    }
    return result
  }, [w, h, seed, n])

  return <svg width={w} height={h} style={{ display: "block" }} aria-hidden>
    {bars.map((b, i) => {
      const c = b.up ? "var(--rev-green)" : "var(--rev-red)"
      return <g key={i}>
        <line x1={b.x} x2={b.x} y1={b.yH} y2={b.yL} stroke={c} strokeWidth="1.2" />
        <rect x={b.x - b.cw / 2} y={Math.min(b.yO, b.yC)} width={b.cw}
          height={Math.max(1.4, Math.abs(b.yC - b.yO))} fill={c} rx=".8" />
      </g>
    })}
    {axis?.map((t, i) => <text key={t} x={10 + (i / (axis.length - 1)) * (w - 20)} y={h - 1}
      fontSize="10" fill="var(--rev-fg-2)" textAnchor={i === 0 ? "start" : i === axis.length - 1 ? "end" : "middle"}>{t}</text>)}
  </svg>
}

/* ── Cột đôi (báo cáo tài chính) ────────────────────────────────── */
export function BarPairs({ w = 329, h = 128, seed = 3, years, active }: {
  w?: number; h?: number; seed?: number; years: string[]; active?: string
}) {
  const r = rng(seed)
  const data = years.map(() => [0.45 + r() * 0.5, 0.12 + r() * 0.22])
  const gw = w / years.length
  return <svg width={w} height={h + 20} style={{ display: "block" }} aria-hidden>
    {data.map(([a, b], i) => {
      const x = i * gw + gw * 0.2
      return <g key={i}>
        <rect x={x} y={h - a * h} width={gw * 0.22} height={a * h} fill="var(--rev-accent)" rx="1.5" />
        <rect x={x + gw * 0.26} y={h - b * h} width={gw * 0.22} height={b * h} fill="var(--rev-art-38)" rx="1.5" />
        <text x={x + gw * 0.24} y={h + 14} fontSize="10" textAnchor="middle"
          fill={years[i] === active ? "var(--rev-fg)" : "var(--rev-fg-2)"}>{years[i]}</text>
      </g>
    })}
  </svg>
}

/* ── Nhiều chuỗi % ──────────────────────────────────────────────── */
export function MultiLine({ w = 393, h = 400, series }: {
  w?: number; h?: number; series: { label: string; color: string; seed: number; end: string }[]
}) {
  return <svg width={w} height={h} style={{ display: "block" }} aria-hidden>
    {[0, .2, .4, .6, .8, 1].map(t => <line key={t} x1="0" x2={w - 56} y1={t * h} y2={t * h} stroke="color-mix(in srgb, var(--rev-fg) 7%, transparent)" />)}
    {series.map(s => {
      const r = rng(s.seed), n = 70
      let v = 0.5
      const segments: string[] = []
      for (let i = 0; i < n; i++) {
        v = Math.min(.95, Math.max(.05, v + (r() - 0.48) * 0.11))
        segments.push(`${i ? "L" : "M"}${((i / (n - 1)) * (w - 56)).toFixed(1)} ${((1 - v) * h).toFixed(1)}`)
      }
      const pts = segments.join(" ")
      return <path key={s.label} d={pts} fill="none" stroke={s.color} strokeWidth="1.6" />
    })}
    {series.map((s, i) => <g key={s.label}>
      <rect x={w - 54} y={28 + i * 26} width={50} height={18} rx="3" fill={s.color} />
      <text x={w - 29} y={41 + i * 26} fontSize="10" fontWeight="600" textAnchor="middle" fill="var(--rev-art-39)">{s.end}</text>
    </g>)}
  </svg>
}

/* ── Thanh tỉ lệ (phân bổ danh mục) ────────────────────────────── */
export function AllocBar({ pct, color = "var(--rev-accent)" }: { pct: number; color?: string }) {
  return <span style={{ display: "block", width: 150, height: 9, borderRadius: "var(--vp-radius-chip)", background: "color-mix(in srgb, var(--rev-fg) 8%, transparent)" }}>
    <span style={{ display: "block", width: `${pct}%`, height: "100%", borderRadius: "var(--vp-radius-chip)", background: color,
      animation: "rev-grow var(--rev-spring-snap-ms,533ms) var(--rev-spring-snap,ease-out) both" }} />
  </span>
}

/* ── Hàng kỳ hạn 1D / 1W / 1M … ────────────────────────────────── */
export function Periods({ items, at = 0, trailing }: { items: string[]; at?: number; trailing?: React.ReactNode }) {
  const [selected,setSelected] = React.useState(at)
  return <div style={{ display: "flex", alignItems: "center", gap: "var(--uit-space-grid-8)", padding: "0 var(--uit-space-grid-16)" }}>
    <span className="rev-seg" style={{ flex: 1, padding: "var(--uit-space-grid-4)", background: "var(--rev-card)", borderRadius: "var(--vp-radius-chip)", justifyContent: "space-between" }}>
      {items.map((p, i) => <button key={p} type="button" data-on={String(i === selected)} aria-pressed={i===selected} onClick={()=>setSelected(i)} style={{ flex: 1, padding: "var(--uit-space-grid-0)" }}>{p}</button>)}
    </span>
    {trailing}
  </div>
}
