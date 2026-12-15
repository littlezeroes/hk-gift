"use client"
import { isFlowPreview } from "@registry/lib/flow-preview"

import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { ArrowLeft01Icon, ArrowRight01Icon, ArrowUpRight01Icon, Copy01Icon, Layers01Icon, Moon02Icon, RotateLeft01Icon, Sun03Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import * as React from "react"
import Link from "next/link"
import { installTapHaptics } from "@vinclub/lib/haptic"
import "./mobile-fit.css"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { HomeTabBar } from "../../driver-home/_home-tab-bar"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Dropdown } from "@vsp/design-system/components/composite/dropdown/dropdown"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { useWalletPreviewTheme } from "../_preview-theme"
import { useBrand } from "@core/components/providers/brand-provider"
import { earnName, walletName } from "../_brand-name"
import { BRAND_DEFINITIONS, parseBrand } from "@core/lib/brands"
import { cn } from "@core/lib/utils"
import { FLOWS, GROUPS, findScenario, figmaUrl, type Scenario, type View } from "./_catalog"
import { DEFAULT_FILTERS, INITIAL_TRANSACTIONS, SERVICES, sourceOptions, seedDraft, setPreviewQuery, totalOf, valueOf, purposeTitle, transactionTitle, type Draft, type Transaction, type Filters } from "./_model"
import { MoneyScreen, ConfirmScreen, SourcesScreen, fundingSlots } from "./_money-screens"
import { OtpScreen, BiometricScreen, BankHandoffScreen, HelpScreen } from "./_auth-screens"
import QuickTransfer from "./_quick-transfer"
import { RecipientScreen, AccountScreen, ContactsScreen, InviteScreen } from "./_recipient-screens"
import { QrScanScreen, QrConfirmScreen, FaceCaptureScreen } from "./_qr-pay"
import { PaymentCodeView, ReceiveCodeView } from "./_qr-codes"
import { ResultScreen, DetailScreen, HistoryScreen, FilterScreen } from "./_history-screens"
import { PartnerScreen } from "./_partner-screens"
import { LinkScreen } from "./_link-screens"
import { GatewayScreen } from "./_gateway-screens"
import type { ScreenProps } from "./_types"
import css from "./flows.module.css"

const subscribeHydration = () => () => {}

function Screen(props: ScreenProps) {
  switch (props.scenario.view) {
    /* Nạp / Rút bật slot tuỳ chọn của màn số tiền (gợi ý số tiền · Rút tối đa + thời gian dự kiến); luồng khác không đổi. */
    case "amount": return <MoneyScreen {...props} {...fundingSlots(props.draft)} />
    /* Merchant QR (VNPAY / VietQR): the shared amount screen — open amount for "nhập số tiền", keypad hidden when the QR fixes it. */
    case "confirm": return props.draft.purpose === "merchant" ? <MoneyScreen {...props} fixedAmount={props.scenario.id !== "F15-S02"} /> : <ConfirmScreen {...props} />
    /* Figma D1: editing the note is a sheet over the amount screen, not its own page. */
    case "note": return <MoneyScreen {...props} noteSheet />
    case "sources": return <SourcesScreen {...props} />
    case "otp": return <OtpScreen {...props} />
    case "biometric": return <BiometricScreen {...props} />
    case "bank-handoff": return <BankHandoffScreen {...props} />
    case "activation": case "help": return <HelpScreen {...props} />
    case "recipients": return <RecipientScreen {...props} />
    case "banks": return <QuickTransfer bankVariant={props.scenario.variant} onExit={props.back} onBankPick={bank => { props.update({ bank, origin: "F07", purpose: "transfer" }); props.show("account", "empty") }} />
    case "account": return <AccountScreen {...props} />
    case "contacts": return <ContactsScreen {...props} />
    case "invite": return <InviteScreen {...props} />
    /* One camera scanner (F10) for every QR flow; F15/F16 scanner states (VNPAY, mã hết hạn) render it too. */
    case "scanner": return <QrScanScreen {...props} />
    case "qr-confirm": return <QrConfirmScreen {...props} />
    case "face": return <FaceCaptureScreen {...props} />
    /* Mã nhận tiền / Mã thanh toán: Figma [Handoff] QR sections 4002:14266 / 4002:14256. */
    case "receive": return <ReceiveCodeView {...props} />
    case "payment-code": return <PaymentCodeView {...props} />
    case "result": return <ResultScreen {...props} />
    case "detail": return <DetailScreen {...props} />
    case "history": return <HistoryScreen {...props} />
    case "filters": return <FilterScreen {...props} />
    /* Điểm vào từ app đối tác Xanh SM (host mock) → Nạp tiền F01. */
    case "partner": return <PartnerScreen {...props} />
    /* Liên kết / Huỷ liên kết ngân hàng (F26, phiếu docs/payment/flows/link). */
    case "link": return <LinkScreen {...props} />
    /* Thanh toán VinPay qua cổng V-Smart Pay (F27–F29, F31). */
    case "gateway": return <GatewayScreen {...props} />
  }
}

/* Embedded in a Home that paints its own shader: the page turns transparent so that shader shows behind the header, and green accents take the host brand colour. */
/** VinClub/VSP host skin for embedded payment screens (shared by Nạp tiền and Chuyển tiền). */
export const HOST_STATUS_CSS = `main[data-core-embedded] :is([data-status-bar],[data-result-header]>[class*="status"]) *{visibility:hidden!important}`
export const SUMERIA_EMBED_CSS = `
/* Preview desktop (chuột): iframe 390px khớp media "mobile thật" nên thanh giờ bị thu 10px → 9:41 (của khung VinClub phía sau) đè nút back. Giữ đủ 54px, vẫn ẩn chữ giờ của iframe để không bị đôi. */
@media (pointer:fine){main[data-core-embedded] .h-\\[54px\\].shrink-0{height:54px!important;overflow:visible!important}}
/* The Sumeria host draws the status bar behind this frame: keep each DLS status row for spacing, hide its own time and icons. */
`
/* The embedded VinClub host chooses an explicit theme independently of the wallet canvas. */
const HOST = {
  ink: { light: "var(--vp-color-component-vinclub-home-ink)", dark: "var(--vp-color-component-vinclub-flow-preview-ink)" }, muted: { light: "var(--vp-color-component-vinclub-host-supporting-ink-on-light)", dark: "var(--vp-color-component-vinclub-flow-preview-supporting-ink)" },
  champagne: "var(--vp-color-component-vinclub-host-champagne)", champagneInk: "var(--vp-color-component-vinclub-host-on-champagne)", gold: "var(--vp-color-component-header-payment-foil-hostskin)", ring: "var(--vp-color-component-wallet-success-ring-green),var(--vp-color-component-wallet-success-ring-blue),var(--vp-color-component-wallet-success-ring-mint),var(--vp-color-component-wallet-success-ring-shade) 62%,var(--vp-color-component-wallet-success-ring-shade) 80%,var(--vp-color-component-wallet-success-ring-green)",
} as const
/** Default host accent (Sumeria / VinClub embed) = DLS Yellow 500. */
export const HOST_ACCENT = "var(--color-yellow-500)"

export function hostSkin(accent: string, dark: boolean, champagne: boolean) {
  const ink = dark ? HOST.ink.dark : HOST.ink.light, muted = dark ? HOST.muted.dark : HOST.muted.light
  return `html,body,[data-core-workspace],[data-wallet-ui],[data-wallet-background]{background:transparent!important}
*{--wallet-canvas-gradient:none!important;--wallet-header-color:transparent!important;--wallet-header-start:transparent!important;--wallet-skin:${accent}${champagne ? `;--primary:${HOST.champagne}!important;--brand:${HOST.champagne}!important;--btn-primary-bg:${HOST.champagne}!important;--primary-foreground:${HOST.champagneInk}!important;--brand-foreground:${HOST.champagneInk}!important;--btn-primary-fg:${HOST.champagneInk}!important` : ""}}
[data-wallet-header]{background:transparent!important;--foreground:${ink}!important;--foreground-secondary:${muted}!important;--foreground-tertiary:${muted}!important;color:${ink}!important}
${dark ? `[data-result-status="success"]{isolation:isolate;border:0!important;padding:var(--vp-space-stack-md) var(--vp-space-card-padding);background:none}
[data-result-status="success"]::before{content:"";position:absolute;left:50%;top:50%;z-index:-2;width:150%;aspect-ratio:1;translate:-50% -50%;background:conic-gradient(${HOST.ring});animation:result-border-spin 4s linear infinite}
[data-result-status="success"]::after{content:"";position:absolute;inset:1.5px;z-index:-1;border-radius:calc(var(--radius-16) - var(--vp-x-receipt-status-outline-inset));background:var(--vp-color-background-surface-primary)}
@keyframes result-border-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){[data-result-status="success"]::before{animation:none}}` : ""}
[data-result-header]{background:var(--vp-color-background-contextual-black)!important}
[data-result-header],[data-result-header] *{color:var(--vp-color-foreground-white)!important}
[data-result-header]>[role="img"]{background:var(--vp-color-background-contextual-white)!important}
[data-result-header]>svg{color:var(--vinclub-primary-gold,${HOST.gold})!important}
[data-wallet-header] button{background:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:${ink}!important}
[data-wallet-header] button svg{color:${ink}!important;stroke:currentColor}
[data-wallet-header] button>span:first-child{background:transparent!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
[data-wallet-header-layout="contextual"]>[class*="left-[var(--vp-space-section-break-spacious)]"]{translate:0 -16px}
[data-wallet-header-layout="contextual"]>[class*="bottom-[var(--vp-space-stack-lg)]"]{translate:0 -7px}
[data-wallet-header] [data-status-bar]{color:${ink}!important}
[data-wallet-header] [class*="h-[44px]"]{padding-inline:var(--vp-space-screen-inset)!important;transform:translateY(var(--vp-space-stack-lg));color:${ink}!important}`
}

export function CorePaymentApp({ initialFlow, initialState, initialDraft, initialService, embedded = false, startAuthentication = false, onExit, onBalancesChange, onTransactionComplete, onRepeatTransfer }: { initialFlow?: string; initialState?: string; initialDraft?: Partial<Draft>; initialService?: string; embedded?: boolean; startAuthentication?: boolean; onExit?: () => void; onBalancesChange?: (value: { walletBalance: number; earnBalance: number }) => void; onTransactionComplete?: (transaction: Transaction) => void; onRepeatTransfer?: () => void }) {
  /* Haptic khi bấm bàn phím số (iOS 18+ / Android) */
  React.useEffect(() => { if (!isFlowPreview()) return installTapHaptics("[data-payment-keypad] button") }, [])
  const query = useSearchParams()
  setPreviewQuery(query)
  const router = useRouter()
  const homeNavigation = embedded && query.get("nav") === "home"
  /* Host VinClub cùng origin mới vẽ được canvas phía sau iframe. */
  const [hostPaints, setHostPaints] = React.useState(true)
  React.useEffect(() => { let same = false; if (isFlowPreview()) { setHostPaints(false); return } try { same = window.parent !== window && window.parent.location.origin === window.location.origin } catch { same = false } setHostPaints(same) }, [])
  const mergedPayHost = embedded && query.get("hostCanvas") === "sumeria" && (isFlowPreview() || !query.get("brand") || ["vsp", "vinclub"].includes(query.get("brand")!))
  const hostAccent = embedded && /^[0-9a-f]{6}$/i.test(query.get("accent") ?? "") ? "#" + query.get("accent") : mergedPayHost ? HOST_ACCENT : null
  const initial = findScenario(initialFlow, initialState)
  const [fixture, setFixture] = React.useState(initial)
  const [stage, setStage] = React.useState<Scenario | null>(() => initialDraft?.smartOtpActive === false && initial.flowId === "F03" ? { ...initial, id: "live-activation-entry", view: "activation", variant: "default" } : startAuthentication ? { ...initial, id: "live-otp-entry", view: "otp", variant: "smart" } : null)
  const [draft, setDraft] = React.useState<Draft>(() => ({ ...seedDraft(initial), ...initialDraft }))
  const [transactions, setTransactions] = React.useState<Transaction[]>(INITIAL_TRANSACTIONS)
  const [transaction, setTransaction] = React.useState<Transaction | null>(null)
  const [filters, setFilters] = React.useState<Filters>(DEFAULT_FILTERS)
  const [service, setService] = React.useState(initialService ?? "")
  const [tab, setTab] = React.useState("ui")
  const [message, setMessage] = React.useState("")
  const [brand, setBrand] = useBrand(!isFlowPreview())
  const [theme, selectTheme] = useWalletPreviewTheme()
  const dark = theme === "dark"
  const ready = React.useSyncExternalStore(subscribeHydration, () => true, () => false)
  const history = React.useRef<Scenario[]>([])
  const paymentId = React.useRef("")
  const credited = React.useRef(new Set<string>())
  const [returnDraft, setReturnDraft] = React.useState<Draft | null>(null)
  const notification = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const active = stage ?? fixture
  const flow = FLOWS.find(f => f.id === fixture.flowId)!
  const stateIndex = flow.states.findIndex(s => s.id === fixture.id)
  React.useEffect(() => () => { if (notification.current) clearTimeout(notification.current) }, [])

  const toast = (text: string) => { if (notification.current) clearTimeout(notification.current); setMessage(text); notification.current = setTimeout(() => setMessage(""), 3000) }
  const choose = (next: Scenario, preserve = false) => {
    setFixture(next); setStage(null); history.current = []; setTab("ui")
    if (!preserve) { setDraft({ ...(draft.product === "earn" ? { ...seedDraft(next), product: "earn" as const, earnBalance: draft.earnBalance, walletBalance: draft.walletBalance, source: "wallet", amount: "" } : seedDraft(next)), smartOtpActive: draft.smartOtpActive, customerLevel: draft.customerLevel }); setTransaction(null); setService(""); setReturnDraft(null); paymentId.current = "" }
    const params = new URLSearchParams(window.location.search)
    params.set("flow", next.flowId); params.set("state", next.id)
    if (!preserve) params.delete("service")
    window.history.replaceState(null, "", `${window.location.pathname}?${params}`)
  }
  const go = (id: string, state = 0, preserve = true) => choose(FLOWS.find(f => f.id === id)?.states[state] ?? FLOWS[0].states[0], preserve)
  const show = (view: View, variant = "default") => {
    history.current.push(active)
    setStage({ ...active, id: `live-${view}-${history.current.length}`, view, variant, label: `${purposeTitle(draft)} · ${view}` })
  }
  /* Mở từ trang khác với ?exitTo (chỉ Nạp tiền ngay ở màn Kích hoạt VinPay thành công đặt): xong / quay lại từ bước đầu thì về đúng trang đó (Home ví).
     Không dùng returnTo — returnTo của Liên kết ngân hàng (từ kích hoạt) chỉ dành cho lúc liên kết thành công. */
  const returnTarget = () => { const target = new URLSearchParams(window.location.search).get("exitTo"); return target && target.startsWith("/") && !target.startsWith("//") && !target.includes("\\") ? target : null }
  const back = () => {
    if (onExit && history.current.length === 0 && !startAuthentication) { onExit(); return }
    if (history.current.length === 0 && returnTarget()) { window.location.assign(returnTarget()!); return }
    if (embedded && history.current.length === 0 && new URLSearchParams(window.location.search).get("hostCanvas") === "sumeria" && window.parent !== window) {
      window.parent.postMessage({ type: "vsp:home", purpose: draft.purpose }, document.referrer ? new URL(document.referrer).origin : window.location.origin)
      return
    }
    if (onExit && startAuthentication && history.current.length === 0 && active.view === "otp") { onExit(); return }
    const previous = history.current.pop()
    if (previous) setStage(previous.id === fixture.id ? null : previous)
    else if (active.view === "account") show("banks")
    else if (["otp", "biometric", "confirm", "bank-handoff"].includes(active.view)) show("amount", "ready")
    else go("F22", 2, true)
  }
  const update = (patch: Partial<Draft>) => setDraft(prev => ({ ...prev, ...patch }))
  const complete = (status: Transaction["status"] = "success") => {
    if (!paymentId.current) paymentId.current = `VSP${Date.now()}`
    const id = paymentId.current
    const amount = totalOf(draft)
    const now = new Date()
    const date = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
    const t: Transaction = { id, title: transactionTitle(draft), /* Figma k8O7 bảng dòng giao dịch: Nạp "Từ <ngân hàng>", Rút "Về <ngân hàng>", Chuyển "Đến <người nhận>" (user 2026-11-17). */
      recipient: draft.product === "earn" ? (draft.purpose === "topup" ? `Vào ${earnName(brand)}` : `Về ví ${walletName(brand)}`) : draft.purpose === "topup" ? (draft.viaEarn ? "Vào Số dư sinh lời" : `Từ ${sourceOptions(draft).find(s => s.id === draft.source)?.name ?? "Techcombank"}`) : draft.purpose === "withdraw" ? `Về ${sourceOptions(draft).find(s => s.id === draft.source)?.name ?? "Techcombank"}` : draft.purpose === "transfer" ? `Đến ${draft.beneficiary}` : draft.beneficiary, amount: draft.purpose === "topup" ? valueOf(draft) : -amount, status, source: draft.source, date, time, draft: { ...draft } }
    setTransactions(prev => [t, ...prev.filter(x => x.id !== id)])
    setTransaction(t)
    if (status === "success" && !credited.current.has(id)) {
      credited.current.add(id)
      if (draft.product === "earn") { const next = { walletBalance: draft.walletBalance + (draft.source === "wallet" ? (draft.purpose === "withdraw" ? valueOf(draft) : -amount) : 0), earnBalance: (draft.earnBalance ?? 0) + (draft.purpose === "topup" ? valueOf(draft) : -amount) }; update(next); onBalancesChange?.(next) }
      else if (draft.viaEarn && (draft.purpose === "topup" || draft.purpose === "withdraw")) update({ earnBalance: Math.max(0, (draft.earnBalance ?? 0) + (draft.purpose === "topup" ? valueOf(draft) : -amount)) })
      else if (draft.purpose === "topup") update({ walletBalance: draft.walletBalance + valueOf(draft) })
      else if (draft.source === "wallet" || draft.purpose === "withdraw") update({ walletBalance: Math.max(0, draft.walletBalance - amount) })
    }
    onTransactionComplete?.(t)
    show("result", status)
  }
  const fund = () => {
    setReturnDraft({ ...draft })
    const next = findScenario("F01", "F01-S02")
    setDraft({ ...seedDraft(next), walletBalance: draft.walletBalance, amount: String(Math.max(500000, totalOf(draft) - draft.walletBalance)) })
    paymentId.current = ""; setTransaction(null); setStage(null); setFixture(next); history.current = []
  }
  const resume = () => {
    const previous = returnDraft
    if (!previous) return
    setDraft({ ...previous, walletBalance: draft.walletBalance }); setReturnDraft(null); paymentId.current = ""; setTransaction(null)
    const next = FLOWS.find(f => f.id === previous.origin)?.states.find(s => s.view === "amount" && ["ready", "fixed", "foreign"].includes(s.variant)) ?? findScenario("F12", "F12-S03")
    setFixture(next); setStage(null); history.current = []
  }
  /* Back to the wallet home, same target as the Home tab. A host page embedding the flow gets a message and stays on its page. */
  const home = () => {
    if (onExit) { onExit(); return }
    if (returnTarget()) { window.location.assign(returnTarget()!); return }
    if (embedded && window.parent !== window) window.parent.postMessage({ type: "vsp:home", purpose: draft.purpose, amount: valueOf(draft) }, "*")
    /* A finished top-up lands on the host's Home, which plays the deposit moment; this frame keeps the receipt. */
    if (embedded && !homeNavigation && window.parent !== window && draft.purpose === "topup") return
    /* Embedded in a page, "home" means the screen this frame was opened on: restart it in place, never load another page inside the frame. The Home tab bar variant still navigates. */
    if (embedded && !homeNavigation && window.parent !== window) {
      setFixture(initial); setStage(null); setDraft({ ...seedDraft(initial), ...initialDraft }); setTransaction(null); setReturnDraft(null)
      history.current = []; paymentId.current = ""
      return
    }
    const params = new URLSearchParams([...query.entries()].filter(([key]) => ["brand", "theme"].includes(key)))
    params.set("bar", "0")
    router.push(`/driver-home?${params}`)
  }
  const inspect = (t: Transaction) => {
    setTransaction(t); setService(t.title)
    if (t.draft) setDraft({ ...t.draft, walletBalance: draft.walletBalance })
    else setDraft(prev => ({ ...prev, amount: String(Math.abs(t.amount)), currency: "VND", fee: 0, beneficiary: t.recipient, source: t.source, purpose: t.title.includes("Rút tiền") ? "withdraw" : t.amount > 0 ? "topup" : "transfer", origin: t.title.includes("Rút tiền") ? "F05" : t.amount > 0 ? "F01" : "F06" }))
    const next = findScenario("F21", t.status === "pending" ? "F21-S02" : t.status === "failed" ? "F21-S03" : "F21-S01")
    setFixture(next); setStage({ ...next, id: "live-detail", variant: t.status }); history.current = []
  }
  const screenProps: ScreenProps = { scenario: active, draft, update, go, show, back, complete, transactions, transaction, inspect, filters, setFilters, toast, fund, resume, home, canResume: !!returnDraft, service, repeat: onRepeatTransfer }
  const switchBrand = (value: string) => { const next = parseBrand(value); if (next) { setBrand(next); const params = new URLSearchParams(window.location.search); params.set("brand", next); window.history.replaceState(null, "", `?${params}`) } }
  const copyLink = async () => { try { await navigator.clipboard.writeText(window.location.href); toast("Đã sao chép liên kết màn hình") } catch { toast("Bạn có thể sao chép liên kết trên thanh địa chỉ") } }

  if (embedded) return <main className={cn("w-full bg-background text-foreground", "max-w-none", homeNavigation && css.homeTabs, query.get("fit") === "viewport" && css.embeddedViewport)} data-core-workspace data-core-ready={ready || undefined} data-core-embedded aria-busy={!ready || undefined} inert={!ready}>
    {hostAccent && query.get("canvas") !== "native" && <style data-flow-vsp-only={mergedPayHost || undefined}>{hostSkin(hostAccent, query.get("theme") === "dark", query.get("primary") === "champagne")}</style>}
    {query.get("hostCanvas") === "sumeria" && (isFlowPreview() || !query.get("brand") || query.get("brand") === "vsp" || query.get("brand") === "vinclub") && <style data-flow-vsp-only>{SUMERIA_EMBED_CSS}</style>}
    {/* Bug hệ thống (user 2026-11-14): hostCanvas làm trang trong suốt chờ host vẽ nền; mở ngoài host (Design Engine, tab riêng, shot) thì lộ nền đen → tự vẽ nền. */}
    {query.get("hostCanvas") && !hostPaints && <style>{`html,body,[data-core-workspace]{background:var(--vp-color-background-surface-primary)!important}`}</style>}
    {/* hostStatus=1: the host (VinClub) draws its own status bar over this frame — hide ours so there are not two. */}
    {query.get("hostStatus") === "1" && <style>{HOST_STATUS_CSS}</style>}
    <Screen key={active.view === "amount" && ["topup", "withdraw"].includes(draft.purpose) ? "funding-amount" : active.id} {...screenProps} />
    {homeNavigation && <HomeTabBar active="history" onHistory={()=>go("F22", 2, true)}/>}
    <div role="status" aria-live="polite" className="sr-only">{message}</div>
  </main>

  return <main className="min-h-screen bg-secondary text-foreground" data-core-workspace data-core-ready={ready || undefined}>
    <header className="bg-background px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-lg)] flex flex-wrap items-center justify-between gap-[var(--vp-space-item-gap)]">
      {/* dls-allow: raw-heading-header — desktop Core Payment workspace chrome (catalog), not a phone screen */}
      <div className="flex items-center gap-[var(--vp-space-inline-lg)]"><Icon icon={Layers01Icon} size={24} /><div><h1 className="[font:var(--vp-type-title-m-weight)_var(--vp-type-title-m-size)/var(--vp-type-title-m-line-height)_var(--vp-type-title-m-family)] [letter-spacing:var(--vp-type-title-m-letter-spacing)]">Core Payment</h1><p className="[font:var(--vp-type-body-xs-weight)_var(--vp-type-body-xs-size)/var(--vp-type-body-xs-line-height)_var(--vp-type-body-xs-family)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] text-foreground-secondary">Một hệ UI · 25 nhóm flow · 209 state & điều kiện</p></div></div>
      <div className="flex flex-wrap items-center gap-[var(--vp-space-inline-md)]">
        <Link href="/core-wallet" className="[font:var(--vp-type-body-s-weight)_var(--vp-type-body-s-size)/var(--vp-type-body-s-line-height)_var(--vp-type-body-s-family)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] px-[var(--vp-space-inline-md)] inline-flex items-center gap-[var(--vp-space-inline-xs)]">UI tham chiếu<Icon icon={ArrowUpRight01Icon} size={15} /></Link>
        <div className="w-[160px]"><Dropdown label="Thương hiệu" value={brand} onChange={switchBrand} options={BRAND_DEFINITIONS.map(b => ({ value: b.id, label: b.label }))} /></div>
        <Button variant="secondary" size="32" aria-label="Đổi sáng tối" onClick={() => { const next = dark ? "light" : "dark"; selectTheme(next); const params = new URLSearchParams(window.location.search); params.set("theme", next); window.history.replaceState(null, "", `?${params}`) }}>{dark ? <Icon icon={Sun03Icon} size={18} /> : <Icon icon={Moon02Icon} size={18} />}</Button>
      </div>
    </header>
    <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] md:hidden"><Dropdown label="Chọn flow" value={flow.id} onChange={id => go(id, 0, false)} options={FLOWS.map(f => ({ value: f.id, label: `${f.id} · ${f.title}` }))} /></div>
    <div className={css.workspace}>
      <nav className={cn(css.flowList, "px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-gap)]")} aria-label="Danh sách flow">{GROUPS.map(group => <section key={group.title} className="pb-[var(--vp-space-section-gap)]"><h2 className="[font:var(--vp-type-caption-m-weight)_var(--vp-type-caption-m-size)/var(--vp-type-caption-m-line-height)_var(--vp-type-caption-m-family)] [letter-spacing:var(--vp-type-caption-m-letter-spacing)] text-foreground-secondary pb-[var(--vp-space-stack-md)]">{group.title}</h2><div className="flex flex-col gap-[var(--vp-space-stack-xs)]">{group.flows.map(id => { const f = FLOWS.find(x => x.id === id)!; return <Button key={id} data-flow-choice={id} variant="secondary" size="32" className={cn("w-full justify-start h-auto py-[var(--vp-space-surface-block-inset)] px-[var(--vp-space-card-padding-compact)] whitespace-normal text-left [&>span:last-child]:w-full", flow.id !== id && "[&>span:first-child]:bg-transparent")} onClick={() => go(id, 0, false)}><span className="[font:var(--vp-type-body-xs-weight)_var(--vp-type-body-xs-size)/var(--vp-type-body-xs-line-height)_var(--vp-type-body-xs-family)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] text-foreground-secondary shrink-0 w-[28px]">{id}</span><span className="[font:var(--vp-type-title-xs-subtle-weight)_var(--vp-type-title-xs-subtle-size)/var(--vp-type-title-xs-subtle-line-height)_var(--vp-type-title-xs-subtle-family)] [letter-spacing:var(--vp-type-title-xs-subtle-letter-spacing)] flex-1">{f.title}</span></Button> })}</div></section>)}</nav>
      <section className="min-w-0 flex flex-col items-center pt-[var(--vp-space-stack-xl)]" aria-label="Thiết kế core payment">
        <div className="w-full max-w-[390px] px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-sm)]"><Tab variant="secondary" size="32" activeTab={tab} onTabChange={setTab} tabs={[{ label: "UI", value: "ui" }, { label: "Flow", value: "flow" }]} /></div>
      {/* dls-allow: raw-heading-header — desktop Core Payment workspace chrome (catalog), not a phone screen */}
        {tab === "ui" ? <div className={cn(css.preview, "w-full")}><div className={css.phoneBorder}><Screen key={active.view === "amount" && ["topup", "withdraw"].includes(draft.purpose) ? "funding-amount" : active.id} {...screenProps} /></div></div> : <div className="w-full max-w-[430px] px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-gap)]"><h2 className="[font:var(--vp-type-title-m-weight)_var(--vp-type-title-m-size)/var(--vp-type-title-m-line-height)_var(--vp-type-title-m-family)] [letter-spacing:var(--vp-type-title-m-letter-spacing)] pb-[var(--vp-space-section-gap)]">{flow.title}</h2><ol className="flex flex-col gap-[var(--vp-space-stack-lg)]">{flow.steps.split("→").map((step, i) => <li key={i} className="flex items-start gap-[var(--vp-space-inline-lg)] rounded-14 bg-background p-[var(--vp-space-card-padding-compact)]"><span className="size-[28px] rounded-[var(--vp-radius-indicator-round)] bg-secondary shrink-0 grid place-items-center [font:var(--vp-type-title-xs-weight)_var(--vp-type-title-xs-size)/var(--vp-type-title-xs-line-height)_var(--vp-type-title-xs-family)] [letter-spacing:var(--vp-type-title-xs-letter-spacing)]">{i + 1}</span><p className="[font:var(--vp-type-body-s-weight)_var(--vp-type-body-s-size)/var(--vp-type-body-s-line-height)_var(--vp-type-body-s-family)] [letter-spacing:var(--vp-type-body-s-letter-spacing)]">{step.trim()}</p></li>)}</ol><Button variant="secondary" className="w-full mt-[var(--vp-space-section-gap)]" onClick={() => setTab("ui")}>Xem UI của flow</Button></div>}
      </section>
      <aside className={cn(css.inspector, "bg-background px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-gap)]")} aria-label="State và nguồn nghiệp vụ">
      {/* dls-allow: raw-heading-header — desktop Core Payment workspace chrome (catalog), not a phone screen */}
        <p className="[font:var(--vp-type-caption-m-weight)_var(--vp-type-caption-m-size)/var(--vp-type-caption-m-line-height)_var(--vp-type-caption-m-family)] [letter-spacing:var(--vp-type-caption-m-letter-spacing)] text-foreground-secondary">{flow.id} · {flow.states.length} state & điều kiện</p><h2 className="[font:var(--vp-type-title-m-weight)_var(--vp-type-title-m-size)/var(--vp-type-title-m-line-height)_var(--vp-type-title-m-family)] [letter-spacing:var(--vp-type-title-m-letter-spacing)] pt-[var(--vp-space-stack-sm)]">{flow.title}</h2>
        {/* dls-allow: icon-only-button — desktop Core Payment workspace chrome (catalog state stepper), not a phone screen */}
        <div className="flex gap-[var(--vp-space-inline-md)] py-[var(--vp-space-stack-lg)]"><Button variant="secondary" size="32" aria-label="State trước" disabled={stateIndex === 0} onClick={() => choose(flow.states[stateIndex - 1])}><Icon icon={ArrowLeft01Icon} size={16} /></Button><Button variant="secondary" size="32" aria-label="State sau" disabled={stateIndex === flow.states.length - 1} onClick={() => choose(flow.states[stateIndex + 1])}><Icon icon={ArrowRight01Icon} size={16} /></Button><Button variant="secondary" size="32" aria-label="Đặt lại state" onClick={() => choose(fixture)}><Icon icon={RotateLeft01Icon} size={15} /></Button><Button variant="secondary" size="32" aria-label="Sao chép liên kết" onClick={copyLink}><Icon icon={Copy01Icon} size={15} /></Button></div>
        <div className={cn(css.stateList, "flex flex-col gap-[var(--vp-space-stack-sm)]")}>{flow.states.map(s => <Button key={s.id} data-state-choice={s.id} variant="secondary" size="32" className={cn("justify-start whitespace-normal h-auto text-left py-[var(--vp-space-card-padding-compact)] px-[var(--vp-space-card-padding-compact)] [&>span:last-child]:items-start", fixture.id !== s.id && "[&>span:first-child]:bg-transparent")} onClick={() => choose(s)}><span className="flex flex-col gap-[var(--vp-space-stack-xs)]"><span className="[font:var(--vp-type-caption-s-weight)_var(--vp-type-caption-s-size)/var(--vp-type-caption-s-line-height)_var(--vp-type-caption-s-family)] [letter-spacing:var(--vp-type-caption-s-letter-spacing)] text-foreground-secondary">{s.id}</span><span className="[font:var(--vp-type-body-s-weight)_var(--vp-type-body-s-size)/var(--vp-type-body-s-line-height)_var(--vp-type-body-s-family)] [letter-spacing:var(--vp-type-body-s-letter-spacing)]">{s.label}</span></span>{fixture.id === s.id && <Icon icon={Tick02Icon} size={14} className="shrink-0" />}</Button>)}</div>
        <div className="pt-[var(--vp-space-section-gap)]"><h3 className="[font:var(--vp-type-title-xs-weight)_var(--vp-type-title-xs-size)/var(--vp-type-title-xs-line-height)_var(--vp-type-title-xs-family)] [letter-spacing:var(--vp-type-title-xs-letter-spacing)] pb-[var(--vp-space-stack-md)]">Bằng chứng nghiệp vụ</h3><div className="flex flex-col gap-[var(--vp-space-stack-sm)]">{fixture.evidence.map(ref => <a key={ref.node} href={figmaUrl(ref.source, ref.node)} target="_blank" rel="noreferrer" className="[font:var(--vp-type-body-xs-weight)_var(--vp-type-body-xs-size)/var(--vp-type-body-xs-line-height)_var(--vp-type-body-xs-family)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] text-foreground-secondary inline-flex items-center gap-[var(--vp-space-inline-xs)]">Figma · {ref.node}<Icon icon={ArrowUpRight01Icon} size={13} /></a>)}</div></div>
        {["result", "detail"].includes(active.view) && <div className="pt-[var(--vp-space-section-gap)]"><Dropdown label="Mẫu dịch vụ" value={service || "default"} onChange={value => { const selected = value === "default" ? "" : value; setService(selected); const params = new URLSearchParams(window.location.search); if (selected) params.set("service", selected); else params.delete("service"); window.history.replaceState(null, "", `${window.location.pathname}?${params}`) }} options={[{ value: "default", label: "Theo giao dịch hiện tại" }, ...SERVICES.map(s => ({ value: s, label: s }))]} /></div>}
        <p className="[font:var(--vp-type-body-xs-weight)_var(--vp-type-body-xs-size)/var(--vp-type-body-xs-line-height)_var(--vp-type-body-xs-family)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] text-foreground-secondary pt-[var(--vp-space-section-gap)]">Bản thiết kế tương tác cục bộ. Dữ liệu và xác thực được mô phỏng; chưa kết nối hệ thống thanh toán.</p>
      </aside>
    </div>
    <div className="fixed bottom-[var(--vp-space-stack-lg)] left-1/2 -translate-x-1/2 z-[100] max-w-[calc(100%-32px)]" role="status" aria-live="polite">{message && <p className="rounded-[var(--vp-radius-list-group)] bg-foreground text-background px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)] [font:var(--vp-type-body-s-weight)_var(--vp-type-body-s-size)/var(--vp-type-body-s-line-height)_var(--vp-type-body-s-family)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] shadow-soft">{message}</p>}</div>
  </main>
}
