"use client"

import * as React from "react"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { parseBrand } from "@core/lib/brands"
import { WALLET_SOURCES, sourceURL, type WalletSource } from "../_sources"
import { findScenario } from "../flows/_catalog"
import css from "./all.module.css"

/** Màn nhập số tiền của Nạp / Rút, Chuyển tiền, QR trên một trang, chia loại nhập được và không nhập được số tiền
 *  (user 2026-12-07: "show hết các màn của core wallet lên 1 page", "nạp/rút QR chuyển tiền loại có thể nhập và ko thể nhập"). */
const SCALE = 0.4
const HOME = { services: "2", actions: "4", reminders: "2", bg: "layout", bal: "5m", earn: "off", loan: "off", otp: "off" }
const FLOWS = ["F01", "F02", "F03", "F04", "F05", "F06", "F07", "F11", "F12", "F15", "F16", "F17"]
const SECTIONS = [
  { id: "input", label: "Nhập được số tiền", note: "Người dùng tự nhập số tiền (Nạp, Rút, Chuyển tiền, QR chưa có số tiền)" },
  { id: "fixed", label: "Không nhập được số tiền", note: "Số tiền có sẵn từ QR, người dùng chỉ xác nhận" },
] as const

function kind(source: WalletSource): "input" | "fixed" {
  const { view, variant, label } = findScenario(source.flow, source.state)
  if (/QR có (sẵn )?số tiền|cố định|đã được thanh toán/.test(label)) return "fixed"
  if (/nhập số tiền|nhập LAK|Nạp thêm/.test(label)) return "input"
  if (variant.includes("fixed")) return "fixed"
  if (source.flow === "F11" && view === "amount" && variant !== "topup") return "fixed"
  if (source.flow === "F16" && view === "confirm") return "fixed"
  return "input"
}

export default function CoreWalletAmountScreens() {
  const params = useSearchParams()
  const brand = parseBrand(params.get("brand") ?? "") ?? "vsp"
  const theme = params.get("theme") === "dark" ? "dark" : "light"
  const sources = WALLET_SOURCES.filter(item => item.kind === "payment" && FLOWS.includes(item.flow!) && ["amount", "confirm"].includes(findScenario(item.flow, item.state).view))
  return <main className={css.page}>
    <header className={css.header}>
      <p className="typo-title-m">Core Wallet · Màn nhập số tiền</p>
      <p className="typo-body-s text-foreground-secondary">{sources.length} màn · Nạp / Rút · Chuyển tiền · QR · {brand.toUpperCase()}</p>
      <nav className={css.jump} aria-label="Loại màn">{SECTIONS.map(section => <a key={section.id} href={`#${section.id}`} className="typo-body-s">{section.label} <span>{sources.filter(item => kind(item) === section.id).length}</span></a>)}</nav>
    </header>
    {SECTIONS.map(section => {
      const items = sources.filter(item => kind(item) === section.id)
      const groups = [...new Set(items.map(item => item.group))]
      return <section key={section.id} id={section.id} className={css.category}>
        <div><p className="typo-title-s">{section.label}</p><p className="typo-body-s text-foreground-secondary">{section.note}</p></div>
        {groups.map(group => {
          const entries = items.filter(item => item.group === group)
          return <div key={group} className={css.group}>
            <p className="typo-title-xs">{entries[0].groupLabel} <span className="typo-body-xs text-foreground-secondary">{entries.length}</span></p>
            <div className={css.grid}>{entries.map(item => <Thumb key={item.id} source={item} url={sourceURL(item, brand, theme, HOME)!} />)}</div>
          </div>
        })}
      </section>
    })}
  </main>
}

function Thumb({ source, url }: { source: WalletSource; url: string }) {
  const host = React.useRef<HTMLAnchorElement>(null)
  const [visible, setVisible] = React.useState(false)
  React.useEffect(() => {
    const node = host.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } }, { rootMargin: "600px" })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <a ref={host} href={url.replace("&embedded=1", "")} target="_blank" rel="noreferrer" className={css.thumb} title={source.title}>
    <div className={css.frame} style={{ width: source.width * SCALE, height: source.height * SCALE }}>
      {visible && <iframe src={url} title={source.title} loading="lazy" tabIndex={-1}
        style={{ width: source.width, height: source.height, transform: `scale(${SCALE})` }} />}
    </div>
    <span className="typo-body-xs">{source.title}</span>
  </a>
}
