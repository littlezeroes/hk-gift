"use client"

import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import { useState } from "react"
import { Home } from "./home"
import { LAYOUTS } from "./screens"
import { CREATIVE } from "./creative"

const GROUPS = [
  { title: "Đi khỏi khuôn hàng", items: CREATIVE },
  { title: "Bám khuôn Revolut", items: LAYOUTS },
]
const ALL = GROUPS.flatMap(g => g.items)

export default function Gallery() {
  const [at, setAt] = useState(0)
  const cur = ALL[at]
  return <div style={{ display: "flex", height: "100dvh", background: "var(--vp-color-component-vinclub-layout-preview-canvas)", color: "var(--vp-color-component-vinclub-layout-preview-ink)", fontFamily: "var(--font-inter), Inter, sans-serif" }}>
    <aside style={{ width: 286, flexShrink: 0, borderRight: "1px solid var(--vp-color-component-vinclub-layout-preview-divider)", background: "var(--vp-color-component-vinclub-layout-preview-sidebar)", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "var(--vp-space-card-padding)", borderBottom: "1px solid var(--vp-color-component-vinclub-layout-preview-divider)" }}>
        <h1 style={{ fontSize: 15, fontWeight: 600 }}>VinClub UI · các kiểu layout</h1>
        <p style={{ fontSize: 12, color: "var(--vp-color-component-vinclub-layout-preview-caption)", marginTop: "var(--vp-space-stack-xs)" }}>{ALL.length} dạng bố cục · dữ liệu demo</p>
      </div>
      <nav style={{ flex: 1, overflowY: "auto", padding: "var(--vp-space-inline-md)" }}>
        {GROUPS.map((g, gi) => <div key={g.title}>
          <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: .6, color: "var(--vp-color-component-vinclub-layout-preview-caption)", padding: "var(--vp-space-surface-block-inset) var(--vp-space-surface-block-inset) var(--vp-space-detail-stack)" }}>{g.title}</p>
          {g.items.map((s, i) => {
            const idx = GROUPS.slice(0, gi).reduce((n, x) => n + x.items.length, 0) + i
            return <button key={s.id + g.title} onClick={() => setAt(idx)} style={{
              display: "flex", flexDirection: "column", gap: "var(--vp-space-detail-gap)", width: "100%", textAlign: "left",
              padding: "var(--vp-space-stack-sm) var(--vp-space-surface-block-inset)", borderRadius: "var(--vp-radius-surface-key)", marginBottom: "var(--vp-space-detail-gap)",
              background: idx === at ? "var(--vp-color-component-vinclub-layout-preview-selected-surface)" : "transparent", color: idx === at ? "var(--vp-color-component-vinclub-layout-preview-selected-ink)" : "var(--vp-color-component-vinclub-layout-preview-ink)",
            }}>
              <span style={{ fontSize: 13, fontWeight: idx === at ? 600 : 400 }}>
                <code style={{ fontFamily: "ui-monospace, monospace", fontSize: 11, opacity: .7, marginRight: "var(--vp-space-inline-sm)" }}>{s.id}</code>{s.name}
              </span>
              <span style={{ fontSize: 11, opacity: .7 }}>{s.kind}</span>
            </button>
          })}
        </div>)}
      </nav>
    </aside>
    <main style={{ flex: 1, minWidth: 0, overflowY: "auto", display: "flex", justifyContent: "center", alignItems: "flex-start", padding: "var(--vp-space-section-heading-inset)" }}>
      <DeviceFrameSurface profile="wallet-display" style={{ overflow: "hidden", boxShadow: "0 1px 2px var(--vp-color-component-vinclub-gallery-card-contact-shadow), 0 18px 44px var(--vp-color-component-vinclub-gallery-card-ambient-shadow)" }}>
        {cur.el ?? <Home />}
      </DeviceFrameSurface>
    </main>
  </div>
}
