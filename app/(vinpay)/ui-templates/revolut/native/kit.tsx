"use client"

/*
 * Khối dựng lại Revolut iOS, đối chiếu ảnh gốc; chưa đạt pixel parity. Token chung ở tokens.css; hình học và style ở rev.css.
 * Giữ bố cục sản phẩm; Card/Pill dùng primitive chung của thư viện template.
 */

import * as React from "react"
import { CurrencyFlag } from "./flags"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { TemplateButton, TemplateCard } from "../../_components/primitives"

export function Frame({ raised, children }: { raised?: boolean; children: React.ReactNode }) {
  return <div className="rev-frame" data-rev={raised ? "raised" : ""}>{children}</div>
}

/** Vùng nội dung cuộn được. Dùng cho màn dài hơn 852pt để nút dưới
 *  và home indicator vẫn ghim, không bị đẩy ra ngoài khung. */
export function Body({ children }: { children: React.ReactNode }) {
  return <div className="rev-scroll" tabIndex={0} role="region" aria-label="Screen content">{children}</div>
}

export function BackControl({close=false}:{close?:boolean}) {
  return <button type="button" className="rev-icon-action" aria-label={close?'Close':'Back'} onClick={()=>window.dispatchEvent(new CustomEvent('ui-template-back'))}>{close?<X size={23} strokeWidth={2.3}/>:<><ChevronLeft className="rev-back-chevron" size={22} strokeWidth={2.3}/><svg className="rev-back-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg></>}</button>
}

export function StatusBar() {
  return <div className="rev-status">
    <span>9:41</span>
    <span style={{ display: "flex", alignItems: "center", gap: "var(--uit-space-optical-6)" }}>
      <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
      <svg width="17" height="12" viewBox="0 0 17 12" fill="none"><path d="M8.5 10.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" fill="currentColor"/><path d="M5.1 7.7a5 5 0 0 1 6.8 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><path d="M2.2 4.9a9 9 0 0 1 12.6 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
      <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--uit-space-optical-1)" }}>
        <span style={{ width: 24, height: 12, borderRadius: "var(--uit-radius-3_5)", border: "1px solid currentColor", padding: "var(--uit-space-optical-1_5)", display: "block" }}>
          <span style={{ display: "block", width: "100%", height: "100%", borderRadius: "var(--uit-radius-1_5)", background: "currentColor" }} />
        </span>
        <span style={{ width: 1.5, height: 4, borderRadius: "var(--uit-radius-1)", background: "currentColor", opacity: .4 }} />
      </span>
    </span>
  </div>
}

/** NavBar: back chevron hoặc X ở trái, tiêu đề giữa chỉ khi màn có */
export function Nav({ close, title, trailing }: { close?: boolean; title?: string; trailing?: React.ReactNode }) {
  return <div className="rev-nav">
    <BackControl close={close}/>
    {title ? <span className="rev-nav-title">{title}</span> : <span style={{ flex: 1 }} />}
    {trailing}
  </div>
}

/** tight = ngay dưới là nhãn nhóm (<Section>), khe do .rev-section lo */
export function LargeTitle({ children, sub, tight }: { children: React.ReactNode; sub?: React.ReactNode; tight?: boolean }) {
  return <div style={{ paddingBottom: tight ? "var(--uit-space-grid-8)" : "var(--uit-space-grid-24)" }}>
    <h1 className="rev-large-title">{children}</h1>
    {sub && <p className="rev-sub" style={{ padding: "var(--uit-space-grid-4) var(--uit-space-grid-16) 0" }}>{sub}</p>}
  </div>
}

export function Section({ children }: { children: React.ReactNode }) {
  return <h2 className="rev-section">{children}</h2>
}

export function Stack({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <div className="rev-stack" style={style}>{children}</div>
}

export function Card({ children, pad, style }: { children: React.ReactNode; pad?: boolean; style?: React.CSSProperties }) {
  return <TemplateCard pad={pad} className={pad ? "rev-card rev-card-pad" : "rev-card"} style={style}>{children}</TemplateCard>
}

/** Hàng: icon 24 accent · tiêu đề 17 · phụ 15 xám · chevron / toggle / giá trị */
export function Row({ icon, title, sub, value, chevron, toggle, danger, link, press }: {
  icon?: React.ReactNode
  title: React.ReactNode
  sub?: React.ReactNode
  value?: React.ReactNode
  chevron?: boolean
  toggle?: boolean
  danger?: boolean
  link?: boolean
  /** phản hồi chạm — shot: revolut-number-of-transactions-interaction */
  press?: boolean
}) {
  const twoLine = Boolean(sub)
  const [enabled,setEnabled] = React.useState(Boolean(toggle))
  const titleId = React.useId()
  return <div className={twoLine ? "rev-row rev-row-2" : "rev-row"} data-press={press ?? chevron ? "" : undefined}>
    {icon && <span className="rev-icon" style={{ marginTop: twoLine ? "var(--uit-space-optical-2)" : "var(--uit-space-grid-0)", color: danger ? "var(--rev-red)" : undefined }}>{icon}</span>}
    <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-4)" }}>
      <span id={titleId} className={danger ? "rev-row-title rev-danger" : link ? "rev-row-title rev-link" : "rev-row-title"}>{title}</span>
      {sub && <span className="rev-sub">{sub}</span>}
    </span>
    {value !== undefined && <span className="rev-row-value">{value}</span>}
    {toggle !== undefined && <button type="button" className="rev-toggle" data-on={String(enabled)} role="switch" aria-labelledby={titleId} aria-checked={enabled} onClick={()=>setEnabled(!enabled)}/>}
    {chevron && <ChevronRight className="rev-chevron" strokeWidth={2.2} />}
  </div>
}

/** Hàng nhãn trái xám – giá trị phải trắng (màn chi tiết) */
export function KV({ label, value }: { label: React.ReactNode; value?: React.ReactNode }) {
  return <div className="rev-row">
    <span className="rev-row-label" style={{ flex: 1, minWidth: 0 }}>{label}</span>
    {value !== undefined && <span className="rev-row-value">{value}</span>}
  </div>
}

export function Pill({ children, variant = "secondary", sm, sweep, style, onClick, label }: { children: React.ReactNode; variant?: "primary" | "secondary"; sm?: boolean; sweep?: boolean; style?: React.CSSProperties; onClick?:()=>void; label?:string }) {
  return <TemplateButton variant={variant} size={sm ? "32" : "48"} aria-label={label} onClick={onClick} className={`rev-pill rev-pill-${variant}${sm ? " rev-pill-sm" : ""}${sweep ? " rev-m-sweep" : ""}`} style={style}>{children}</TemplateButton>
}

export function Indicator() {
  return <div className="rev-indicator"><span /></div>
}

/** Đầu màn chi tiết: số lớn trái + huy hiệu 48 phải */
export function DetailHead({ amount, struck, title, meta, badge }: {
  amount: string
  struck?: boolean
  title: React.ReactNode
  meta?: string
  badge?: React.ReactNode
}) {
  return <div style={{ display: "flex", alignItems: "flex-start", gap: "var(--uit-space-grid-12)", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-20)" }}>
    <div style={{ flex: 1, minWidth: 0 }}>
      <p className="rev-hero" style={{ textDecoration: struck ? "line-through" : undefined, color: struck ? "var(--rev-fg-2)" : undefined }}>{amount}</p>
      <p className="rev-row-title" style={{ marginTop: "var(--uit-space-grid-4)" }}>{title}</p>
      {meta && <p className="rev-meta" style={{ marginTop: "var(--uit-space-grid-4)" }}>{meta}</p>}
    </div>
    {badge && <span style={{ width: 48, height: 48, borderRadius: "var(--vp-radius-chip)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>{badge}</span>}
  </div>
}

/** Shared initials/asset mark used by payment, home, lists and details. */
export function Avatar({ t, size = 38, bg = "var(--rev-pill)", ink }: { t: string; size?: number; bg?: string; ink?:string }) {
  return <span className="rev-avatar" data-mark={t} style={{ width: size, height: size, background: bg, color: ink, fontSize: size * .36 }}><span className="rev-avatar-label">{t}</span><CurrencyFlag code={t}/></span>
}
