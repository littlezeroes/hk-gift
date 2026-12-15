"use client"
import { color as dlsColors } from "../../../../packages/tokens/generated/color"


/* So sánh phương án màu Warning (user 2026-11-23: "warning gớm quá"). Chỉ để chọn, chưa đổi token. */

const OPTIONS = [
  { id: "A", name: "A · DLS hiện tại", text: dlsColors["vp-light"]["color-component-warning-preview-a-text"], solid: dlsColors["vp-light"]["color-component-warning-preview-a-solid"], subtle: dlsColors["vp-light"]["color-component-warning-preview-a-subtle"], border: dlsColors["vp-light"]["color-component-warning-preview-a-border"] },
  { id: "B", name: "B · Figma", text: dlsColors["vp-light"]["color-component-warning-preview-b-text"], solid: dlsColors["vp-light"]["color-component-warning-preview-b-solid"], subtle: dlsColors["vp-light"]["color-component-warning-preview-b-subtle"], border: dlsColors["vp-light"]["color-component-warning-preview-b-border"] },
  { id: "C", name: "C · Đề xuất: hổ phách dịu", text: dlsColors["vp-light"]["color-component-warning-preview-c-text"], solid: dlsColors["vp-light"]["color-component-warning-preview-c-solid"], subtle: dlsColors["vp-light"]["color-component-warning-preview-c-subtle"], border: dlsColors["vp-light"]["color-component-warning-preview-c-border"] },
  { id: "D", name: "D · Đề xuất: cam đất", text: dlsColors["vp-light"]["color-component-warning-preview-d-text"], solid: dlsColors["vp-light"]["color-component-warning-preview-d-solid"], subtle: dlsColors["vp-light"]["color-component-warning-preview-d-subtle"], border: dlsColors["vp-light"]["color-component-warning-preview-d-border"] },
]

export default function WarningOptions() {
  return <main style={{ minHeight: "100vh", height: "100vh", overflow: "auto", background: "var(--vp-color-component-token-browser-canvas)", color: "var(--vp-color-component-token-browser-ink)", font: "14px/1.5 Inter,system-ui,sans-serif", padding: "var(--vp-space-section-heading-inset) var(--vp-space-section-gap) calc(2 * var(--vp-space-section-break))" }}>
    <h1 style={{ fontSize: 26, margin: "0 0 var(--vp-space-detail-stack)" }}>Màu Warning · chọn phương án</h1>
    <p style={{ color: "var(--vp-color-component-token-browser-supporting-ink)", margin: "0 0 var(--vp-space-stack-xl)" }}>Mỗi cột là một phương án, đặt trên mẫu thật. Chưa đổi gì trong token.</p>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "var(--vp-space-item-gap)" }}>
      {OPTIONS.map(o => <section key={o.id} style={{ background: "var(--vp-color-background-contextual-white)", border: "1px solid var(--vp-color-component-token-browser-panel-edge)", borderRadius: "var(--vp-radius-card-compact)", padding: "var(--vp-space-card-padding)", display: "flex", flexDirection: "column", gap: "var(--vp-space-item-content-gap)" }}>
        <h2 style={{ fontSize: 17, margin: 0 }}>{o.name}</h2>
        <div style={{ display: "flex", gap: "var(--vp-space-inline-md)", flexWrap: "wrap", fontFamily: "ui-monospace,Menlo,monospace", fontSize: 11 }}>
          {[["chữ", o.text], ["nền đậm", o.solid], ["nền nhạt", o.subtle], ["viền", o.border]].map(([l, c]) => <span key={l} style={{ display: "inline-flex", alignItems: "center", gap: "var(--vp-space-inline-xs)" }}><i style={{ width: 16, height: 16, borderRadius: "var(--vp-radius-surface-corner-small)", background: c, border: "1px solid var(--vp-color-component-token-browser-swatch-edge)", display: "inline-block" }} />{l} {c}</span>)}
        </div>
        <div style={{ background: o.subtle, border: `1px solid ${o.border}`, borderRadius: "var(--vp-radius-input)", padding: "var(--vp-space-card-padding-compact) var(--vp-space-surface-inline-inset)", display: "flex", gap: "var(--vp-space-item-gap-compact)" }}>
          <span style={{ width: 20, height: 20, borderRadius: "var(--vp-radius-chip)", background: o.solid, color: "var(--vp-color-foreground-white)", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>!</span>
          <div><b style={{ color: o.text }}>Số dư sắp hết</b><div style={{ color: "var(--vp-color-component-token-browser-example-copy)" }}>Ví còn 25.000đ. Nạp thêm để không gián đoạn thanh toán.</div></div>
        </div>
        <div style={{ display: "flex", gap: "var(--vp-space-inline-md)", alignItems: "center" }}>
          <span style={{ background: o.subtle, color: o.text, fontWeight: 600, fontSize: 12, padding: "var(--vp-space-detail-gap) var(--vp-space-surface-block-inset)", borderRadius: "var(--vp-radius-chip)" }}>Chờ xử lý</span>
          <span style={{ background: o.solid, color: "var(--vp-color-foreground-white)", fontWeight: 600, fontSize: 12, padding: "var(--vp-space-detail-gap) var(--vp-space-surface-block-inset)", borderRadius: "var(--vp-radius-chip)" }}>Sắp hết hạn</span>
        </div>
        <div style={{ borderBottom: "1px solid var(--vp-color-component-token-browser-row-divider)", paddingBottom: "var(--vp-space-surface-block-inset)" }}>
          <div style={{ fontWeight: 600 }}>Hoá đơn điện EVN</div>
          <div style={{ color: o.text, fontSize: 13 }}>Đến hạn trong 2 ngày</div>
        </div>
        <div style={{ background: "var(--vp-color-component-token-browser-inverse-example)", borderRadius: "var(--vp-radius-input)", padding: "var(--vp-space-card-padding-compact) var(--vp-space-surface-inline-inset)", color: "var(--vp-color-foreground-white)" }}>
          <span style={{ color: o.solid, fontWeight: 600 }}>Cảnh báo</span> trên nền tối
        </div>
      </section>)}
    </div>
  </main>
}
