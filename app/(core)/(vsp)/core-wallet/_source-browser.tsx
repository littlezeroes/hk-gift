"use client"

import * as React from "react"
import { usePathname, useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { ArrowUpRight, ChevronDown, RotateCcw, Layers3, Search, SlidersHorizontal } from "lucide-react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import type { Brand } from "@core/lib/brands"
import type { PreviewTheme } from "./_preview-theme"
import { SOURCE_CATEGORIES, WALLET_SOURCES, findWalletSource, sourceURL, type WalletSource } from "./_sources"
import { findScenario, type View } from "./flows/_catalog"
import { seedDraft, type Draft } from "./flows/_model"
import { CoreWalletScreen } from "./_screen"
import { CorePaymentApp } from "./flows/_app"
import { PreviewFrame } from "./_preview-frame"
import css from "./catalog.module.css"

type HomeOptions = { services: string; actions: string; reminders: string; sheet?: string; bg?: string; bal: string; earn: string; loan: string; otp: string }
type Custom = { amount?: string; note?: string }
const normalize = (value: string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d")
const viewLabels: Record<View, string> = { "qr-confirm": "Xác nhận chuyển tiền QR", face: "Chụp ảnh khuôn mặt", amount: "Nhập số tiền", confirm: "Xác nhận giao dịch", otp: "Xác thực OTP", biometric: "Sinh trắc học", activation: "Kích hoạt", "bank-handoff": "Chuyển sang ngân hàng", help: "Hướng dẫn", recipients: "Người nhận", banks: "Chọn ngân hàng", account: "Tài khoản nhận", contacts: "Danh bạ", invite: "Mời bạn", scanner: "Quét QR", receive: "Nhận tiền", "payment-code": "Mã thanh toán", note: "Nội dung chuyển tiền", sources: "Nguồn thanh toán", result: "Kết quả giao dịch", detail: "Chi tiết giao dịch", history: "Lịch sử", filters: "Bộ lọc", partner: "Ứng dụng đối tác", link: "Liên kết ngân hàng", gateway: "Cổng thanh toán V-Smart Pay" }
function screenKey(source: WalletSource) {
  return `${source.group}:${source.kind === "payment" ? findScenario(source.flow, source.state).view : (source.kind === "home" ? source.route : source.route?.split("?")[0]) ?? source.branch ?? source.id}`
}
function screenLabel(source: WalletSource) {
  return source.kind === "payment" ? viewLabels[findScenario(source.flow, source.state).view] : source.title
}
function peers(source: WalletSource) { return WALLET_SOURCES.filter(item => screenKey(item) === screenKey(source)) }

export function WalletSourceBrowser({ brand, theme, tokens, home, onHomeChange, controls }: {
  brand: Brand; theme: PreviewTheme; tokens?: React.CSSProperties; controls?: React.ReactNode; home: HomeOptions; onHomeChange: (next: HomeOptions) => void
}) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const previewHome = { ...home, bg: "layout" }

  const first = findWalletSource(params.get("source"))
  const candidates = peers(first)
  const second = params.get("compare") ? findWalletSource(params.get("compare")) : candidates.find(item => item.id !== first.id) ?? WALLET_SOURCES.find(item => item.group === first.group && item.id !== first.id) ?? WALLET_SOURCES.find(item => item.id !== first.id)!
  const sources = [first, second]
  const [active, setActive] = React.useState(0)
  const current = sources[active]
  React.useEffect(() => {
    document.querySelector<HTMLElement>('[data-screen-choice][aria-pressed="true"]')?.scrollIntoView({ block: "nearest" })
  }, [current.id])
  const [query, setQuery] = React.useState("")
  const [expanded, setExpanded] = React.useState<Set<string>>(() => new Set([first.group, second.group]))
  const [custom, setCustom] = React.useState<Record<number, Custom>>({})
  const [revision, setRevision] = React.useState([0, 0])
  const matches = WALLET_SOURCES.filter(item => !query.trim() || normalize(`${item.title} ${item.groupLabel} ${screenLabel(item)}`).includes(normalize(query.trim())))
  const groups = [...new Set(matches.map(item => item.group))]
  const variants = current.kind === "home" ? WALLET_SOURCES.filter(item => item.kind === "home") : peers(current)
  const choose = (item: WalletSource, slot = active) => {
    const next = new URLSearchParams(params.toString())
    // Persist both slots before changing either, so the other preview stays put.
    next.set("source", slot === 0 ? item.id : first.id)
    next.set("compare", slot === 1 ? item.id : second.id)
    next.set("category", (slot === 0 ? item : first).category)
    next.delete("view")
    setCustom(previous => ({ ...previous, [slot]: {} }))
    setActive(slot)
    setExpanded(previous => new Set([...previous, item.group]))
    router.replace(`${pathname}?${next}`, { scroll: false })
  }
  const changeCustom = (patch: Custom) => setCustom(previous => ({ ...previous, [active]: { ...previous[active], ...patch } }))
  const seed = current.kind === "payment" ? seedDraft(findScenario(current.flow, current.state)) : null
  const reset = () => { setCustom(previous => ({ ...previous, [active]: {} })); setRevision(previous => previous.map((value, index) => index === active ? value + 1 : value)) }

  return <div className={css.workspace} data-wallet-catalog data-source-count={WALLET_SOURCES.length}>
    <nav className={css.navigation} aria-label="Flow và màn hình">
      <div className={css.sidebarHeading}><Layers3 size={16} /><h2>Flow & màn hình</h2><span>{SOURCE_CATEGORIES.length}</span></div>
      <TextField aria-label="Tìm flow / màn hình" placeholder="Tìm flow, màn hình…" leadingIcon={<Search size={14} />} value={query} onChange={event => setQuery(event.target.value)} />
      <p className="typo-body-xs text-foreground-secondary">{WALLET_SOURCES.length} state · chọn cho khung {active + 1}</p>
      <div className={css.tree}>
        {SOURCE_CATEGORIES.map(category => {
          const categoryGroups = groups.filter(group => matches.some(item => item.group === group && item.category === category.id))
          return categoryGroups.length > 0 && <section key={category.id}>
            <h3 className={css.sectionLabel}>{category.label}</h3>
            {categoryGroups.map(group => {
              const entries = matches.filter(item => item.group === group)
              const screens = [...new Map(entries.map(item => [screenKey(item), item])).keys()].map(key => entries.find(item => screenKey(item) === key)!)
              const open = expanded.has(group) || !!query.trim()
              return <div key={group} className={css.flow}>
                <Button variant="secondary" size="32" className={css.flowButton} aria-expanded={open} onClick={() => setExpanded(previous => { const next = new Set(previous); if (next.has(group)) next.delete(group); else next.add(group); return next })}>
                  <ChevronDown size={14} className={open ? "shrink-0" : "shrink-0 -rotate-90"} /><span className="min-w-0 flex-1 text-left">{entries[0].groupLabel}</span><span className="typo-body-xs text-foreground-secondary">{screens.length}</span>
                </Button>
                {open && <div className={css.screenList}>{screens.map(item => <Button key={screenKey(item)} variant="secondary" size="32" data-screen-choice={item.id} aria-pressed={screenKey(item) === screenKey(current)} onClick={() => choose(peers(item)[0])} className={css.screenButton}>
                  <span className="min-w-0 flex-1 text-left">{screenLabel(item)}</span><span className="typo-body-xs text-foreground-secondary">{peers(item).length}</span>
                </Button>)}</div>}
              </div>
            })}
          </section>
        })}
        {!matches.length && <p className="typo-body-s text-foreground-secondary">Không tìm thấy màn hình.</p>}
      </div>
      <div className={css.sidebarFooter}><span className={css.statusDot} />{WALLET_SOURCES.length} màn hình trong thư viện</div>
    </nav>

    <div className={css.comparison}>
      {controls && <div className={css.canvasControls}><div className={css.canvasTitle}><h1>Không gian so sánh</h1><span>2 màn hình · Chọn khung để chỉnh state</span></div>{controls}</div>}
    <section className={css.canvas} aria-label="So sánh hai màn hình">
      {sources.map((source, index) => <article key={index} className={css.preview} data-preview-slot={index + 1} data-active={active === index}>
        <Button variant="secondary" size="32" aria-pressed={active === index} onClick={() => setActive(index)} className={css.slotButton}>
          <span>Khung {index + 1}</span><span className="typo-body-xs">{active === index ? "Đang chỉnh" : "Chọn để chỉnh"}</span>
        </Button>
        <div className={css.previewHeading}><h2 className="typo-title-xs" data-active-source>{source.title}</h2><p className="typo-body-xs text-foreground-secondary">{source.groupLabel}</p></div>
        {source.kind === "home" && <div role="group" aria-label="Phiên bản Home ở preview" className="flex flex-wrap gap-[var(--vp-space-inline-xs)] pb-[var(--vp-space-stack-xs)]">
          {WALLET_SOURCES.filter(item => item.kind === "home").map(item => <Button key={item.id} variant="secondary" size="32" motion="none" aria-pressed={source.id === item.id} onClick={() => choose(item, index)} className="px-[var(--vp-space-inline-md)] typo-caption-m">
            {item.title.replace("Home · ", "")}
          </Button>)}
        </div>}
        <LivePreview source={source} brand={brand} theme={theme} tokens={tokens} home={previewHome} custom={custom[index]} revision={revision[index]} />
        <div className={css.previewActions}>{sourceURL(source, brand, theme, previewHome) && <a href={sourceURL(source, brand, theme, previewHome)!.replace(/&embedded=1/, "")} target="_blank" rel="noreferrer" className="typo-body-xs inline-flex items-center gap-[var(--vp-space-inline-xs)]">Mở màn riêng <ArrowUpRight size={14} /></a>}</div>
      </article>)}
    </section>
    </div>

    <aside className={css.inspector} aria-label="Tùy chỉnh state">
      <div><h2 className="typo-title-s flex items-center gap-[var(--vp-space-inline-md)]"><SlidersHorizontal size={16} />State · Khung {active + 1}</h2><p className="typo-body-xs text-foreground-secondary pt-[var(--vp-space-stack-xs)]">{screenLabel(current)}</p></div>
      <div role="group" aria-label="Chọn khung chỉnh sửa" className="flex gap-[var(--vp-space-inline-md)]">{[0,1].map(index => <Button key={index} variant="secondary" size="32" aria-pressed={active === index} onClick={() => setActive(index)}>Khung {index + 1}</Button>)}</div>
      {current.kind === "home" && <div className="flex items-center justify-between gap-[var(--vp-space-inline-md)]"><h3 className="typo-title-xs">Phiên bản Home</h3></div>}
      <div className={css.stateOptions} role="group" aria-label={current.kind === "home" ? "Phiên bản Home" : "Trạng thái màn hình"}>{variants.map(item => <Button key={item.id} variant="secondary" size="32" data-source-choice={item.id} aria-pressed={current.id === item.id} onClick={() => choose(item)} className={css.stateButton}>{item.title}</Button>)}</div>
      {current.kind === "home" && <div className={css.customFields}>
        <TextField label="Số dịch vụ Home" type="number" min={1} max={12} value={home.services} onChange={event => onHomeChange({ ...home, services: String(Math.min(12, Math.max(1, Number(event.target.value) || 1))) })} />
        <div><p className="typo-body-xs mb-[var(--vp-space-stack-sm)]">Thao tác ví</p><div className="flex gap-[var(--vp-space-inline-xs)]">{[1,2,3,4,5].map(n => <Button key={n} variant="secondary" size="32" aria-pressed={home.actions === String(n)} onClick={() => onHomeChange({ ...home, actions: String(n) })}>{n}</Button>)}</div></div>
        <div><p className="typo-body-xs mb-[var(--vp-space-stack-sm)]">Nhắc nhở</p><div className="flex gap-[var(--vp-space-inline-xs)]">{[1,2].map(n => <Button key={n} variant="secondary" size="32" aria-pressed={home.reminders === String(n)} onClick={() => onHomeChange({ ...home, reminders: String(n) })}>{n}</Button>)}</div></div>
        {([
          { key: "bal" as const, label: "Số dư", options: [{ value: "0", label: "0đ" }, { value: "5m", label: "5 triệu" }] },
          { key: "earn" as const, label: "Sinh lời", options: [{ value: "off", label: "Chưa KH" }, { value: "on", label: "Đã KH" }] },
          { key: "loan" as const, label: "Vay tiền mặt", options: [{ value: "off", label: "Chưa KH" }, { value: "on", label: "Đã KH" }] },
          { key: "otp" as const, label: "Smart OTP", options: [{ value: "off", label: "Chưa bật" }, { value: "on", label: "Đã bật" }] },
        ]).map(group => <div key={group.key}><p className="typo-body-xs mb-[var(--vp-space-stack-sm)]">{group.label}</p><div className="flex gap-[var(--vp-space-inline-xs)]" role="group" aria-label={group.label}>
          {group.options.map(option => <Button key={option.value} variant="secondary" size="32" aria-pressed={home[group.key] === option.value} onClick={() => onHomeChange({ ...home, [group.key]: option.value })}>{option.label}</Button>)}
        </div></div>)}
      </div>}
      {(current.kind === "payment" || current.kind === "reference") && <div className={css.customFields}>
        <TextField label="Số tiền" inputMode="numeric" value={custom[active]?.amount ?? seed?.amount ?? "888888"} onChange={event => changeCustom({ amount: event.target.value.replace(/\D/g, "") })} />
        {seed && <TextField label="Ghi chú" value={custom[active]?.note ?? seed.note} onChange={event => changeCustom({ note: event.target.value })} />}
        <p className="typo-body-xs text-foreground-secondary">Áp dụng riêng cho khung {active + 1}. Chọn state khác để dùng lại dữ liệu mẫu.</p>
      </div>}
      <Button variant="secondary" size="32" leftIcon={<RotateCcw size={14} />} onClick={reset}>Đặt lại khung {active + 1}</Button>
    </aside>
  </div>
}

function LivePreview({ source, brand, theme, tokens, home, custom, revision }: {
  source: WalletSource; brand: Brand; theme: PreviewTheme; tokens?: React.CSSProperties; home: HomeOptions; custom?: Custom; revision: number
}) {
  const host = React.useRef<HTMLDivElement>(null)
  const [scale, setScale] = React.useState(1)
  const [raw, setRaw] = React.useState("888888")
  React.useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / source.width)))
    if (host.current) observer.observe(host.current)
    return () => observer.disconnect()
  }, [source.width])
  const key = `${source.id}:${revision}:${JSON.stringify(custom)}`
  const url = sourceURL(source, brand, theme, home)
  const initialDraft: Partial<Draft> = custom ?? {}
  return <div ref={host} className={css.previewHost}>
    <div style={{ width: source.width * scale, height: source.height * scale }} className={css.phone} data-active-source-id={source.id}>
      <div style={{ width: source.width, height: source.height, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        {source.kind === "reference" ? <CoreWalletScreen key={key} appearance="home" branch={source.branch!} raw={custom?.amount ?? raw} onRaw={setRaw} referenceExample={!custom?.amount && raw === "888888"} />
          : source.kind === "payment" ? <CorePaymentApp key={key} initialFlow={source.flow} initialState={source.state} initialDraft={initialDraft} embedded />
          : url ? <PreviewFrame key={`${source.id}:${revision}`} src={url} title={source.title} width={source.width} height={source.height} tokens={tokens} />
          : <p className="p-[var(--vp-space-card-padding)] typo-body-s text-foreground-secondary">Chưa có bản code cho trạng thái này.</p>}
      </div>
    </div>
  </div>
}
