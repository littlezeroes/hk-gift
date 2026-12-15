"use client"
/* Tiện ích › VPoint flows. Opened by the VPoint screen (wallet deck in Tiện ích) inside its mini-flow iframe:
   /core-wallet/vpoint?flow=topup|transfer|history|terms|guide|policy&embedded=1&hostCanvas=sumeria
   ?outcome=failed|pending forces the result so review can reach the non-happy states. */
import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import * as React from "react"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { cn } from "@core/lib/utils"
import { useWalletPreviewTheme } from "@core-app/(vsp)/core-wallet/_preview-theme"
import { HOST_ACCENT, SUMERIA_EMBED_CSS, hostSkin } from "@core-app/(vsp)/core-wallet/flows/_app"
import css from "@core-app/(vsp)/core-wallet/flows/flows.module.css"
import { historyStyles as h } from "@core-app/(vsp)/core-wallet/flows/_history-parts"
import vp from "./vpoint.module.css"
import fid from "@core-app/(vsp)/core-wallet/fidelity.module.css"
import { VPointProvider, type Outcome, type Route } from "./_shared"
import { TopupAmount, TopupConfirm, TopupGateway, TopupQr } from "./_topup"
import { TransferAmount, TransferConfirm, TransferRecipient } from "./_transfer"
import { VPointDetail, VPointHistory, VPointResult } from "./_history"
import { EarnGuide, Policy, TermsUpdate } from "./_info"
import { Sheet } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { WalletButtonGroup as ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import { EkycShareConsent } from "@core-app/driver-care/activate/ekyc-share-consent"
const TIER_CANVAS: Record<string, { bg: string; dark?: boolean }> = {
  "Thành viên": { bg: "var(--vp-color-component-vpoint-tier-member-canvas)", dark: true },
  "Vàng": { bg: "var(--vp-color-component-vpoint-tier-gold-canvas)" },
  "Bạch Kim": { bg: "var(--vp-color-component-vpoint-tier-platinum-canvas)" },
  "Kim Cương": { bg: "var(--vp-color-component-vpoint-tier-diamond-canvas)", dark: true },
}

const ENTRY: Record<string, Route> = {
  topup: { screen: "topup" }, transfer: { screen: "transfer" }, history: { screen: "history" },
  terms: { screen: "terms" }, guide: { screen: "guide" }, policy: { screen: "policy" },
}

function Screen({ route }: { route: Route }) {
  switch (route.screen) {
    case "topup": return <TopupAmount />
    case "topup-confirm": return <TopupConfirm />
    case "topup-qr": return <TopupQr />
    case "topup-gateway": return <TopupGateway />
    case "transfer": return <TransferRecipient />
    case "transfer-amount": return <TransferAmount />
    case "transfer-confirm": return <TransferConfirm />
    case "result": return <VPointResult id={route.id} />
    case "history": return <VPointHistory />
    case "detail": return <VPointDetail id={route.id} />
    case "terms": return <TermsUpdate />
    case "guide": return <EarnGuide />
    case "policy": return <Policy />
  }
}

export function VPointApp({ initialFlow, onExit }: { initialFlow?: string; onExit?: () => void }) {
  useWalletPreviewTheme()
  const query = useSearchParams()
  const hydrated = React.useSyncExternalStore(() => () => {}, () => true, () => false)
  const embedded = query.get("embedded") === "1"
  /* Tiện ích look (VinClub skin over the yellow backdrop) inside Tiện ích, and also when opened on its own. */
  const sumeria = !embedded || query.get("hostCanvas") === "sumeria"
  const dark = query.get("theme") === "dark"
  /* Header canvas = the member's card colour (user 2026-11-12), not the generic VinClub yellow. */
  const tierCanvas = TIER_CANVAS[query.get("tier") ?? "Vàng"] ?? TIER_CANVAS["Vàng"]
  const reviewState = query.get("reviewState") ?? ""
  const reviewRoutes: Record<string, Route> = {
    "topup-ready": { screen: "topup" }, "topup-min": { screen: "topup" },
    "topup-fee": { screen: "topup-confirm" }, "topup-invoice": { screen: "topup-confirm" }, "topup-galaxy": { screen: "topup-gateway" }, "topup-international": { screen: "topup-gateway" },
    "topup-confirm": { screen: "topup-confirm" }, "topup-qr": { screen: "topup-qr" }, "topup-gateway": { screen: "topup-gateway" },
    "transfer-amount": { screen: "transfer-amount" }, "transfer-min": { screen: "transfer-amount" }, "transfer-insufficient": { screen: "transfer-amount" },
    "transfer-confirm": { screen: "transfer-confirm" }, "transfer-auth": { screen: "transfer-confirm" },
    ...Object.fromEntries(["topup", "transfer"].flatMap(kind => ["success", "pending", "failed"].map(status => [`${kind}-${status}`, { screen: "result", id: "VP-REVIEW" } as Route]))),
    ...Object.fromEntries(["VP2611070646R", "VP2611070646S", "VP2611051647E", "01a1a5f4-04d4-709d-9be3-b769d6726809", "P26110410802SQVHJ7", "VP2611021530T"].map(id => [`detail-${id}`, { screen: "detail", id } as Route])),
  }
  const first = reviewRoutes[reviewState] ?? ENTRY[initialFlow ?? ""] ?? ENTRY.topup
  const [stack, setStack] = React.useState<Route[]>([first])
  const [message, setMessage] = React.useState("")
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const outcome = query.get("outcome")
  const forcedOutcome: Outcome | null = outcome === "failed" || outcome === "pending" ? outcome : null

  const exit = React.useCallback(() => {
    if (onExit) { onExit(); return }
    if (embedded && window.parent !== window) { window.parent.postMessage({ type: "vsp:home" }, document.referrer ? new URL(document.referrer).origin : window.location.origin); return }
    setStack([first])
  }, [embedded, first, onExit])
  const stackRef = React.useRef(stack)
  React.useEffect(() => { stackRef.current = stack }, [stack])
  const back = React.useCallback(() => { if (stackRef.current.length > 1) setStack(s => s.slice(0, -1)); else exit() }, [exit])
  const push = React.useCallback((route: Route) => setStack(s => [...s, route]), [])
  const reset = React.useCallback((route: Route) => setStack([route]), [])
  const toast = React.useCallback((text: string) => { if (timer.current) clearTimeout(timer.current); setMessage(text); timer.current = setTimeout(() => setMessage(""), 2600) }, [])
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  React.useEffect(() => { const key = (e: KeyboardEvent) => { if (e.key === "Escape" && !document.querySelector("[role=dialog]")) back() }; window.addEventListener("keydown", key); return () => window.removeEventListener("keydown", key) }, [back])

  const route = stack[stack.length - 1]
  /* Teams UXUI 08/12 (Trâm, PRD "VinPay - VinClub PRD Chia sẻ dữ liệu eKYC"): bấm Nạp / Chuyển VPoint khi VinClub chưa có định danh
     → sheet hỏi đồng ý chia sẻ định danh eKYC VinPay (nội dung như màn eKYC thành công). ?ekycShare=ask mở sẵn cho chart Authen. */
  const [shareAsk, setShareAsk] = React.useState(query.get("ekycShare") === "ask")
  const [shareChecked, setShareChecked] = React.useState(false)
  /* hostStatus=1: Tiện ích (inside Home) already draws the 9:41 bar over this frame, so keep the 54/44px slot but hide ours
     (same rule as Chuyển tiền's quick transfer). */
  const hostStatus = query.get("hostStatus") === "1"
  /* One status-bar rule for every VPoint screen (VinPay's Phone hides its 9:41 under 500px, HistoryFrame never does):
     host draws it → hide ours · desktop preview / framed → show ours · real phone (coarse pointer, not framed) → hide ours. */
  const [fakeStatus, setFakeStatus] = React.useState<"show" | "hide">(hostStatus ? "hide" : "show")
  React.useEffect(() => { setFakeStatus(!hostStatus ? "show" : "hide") }, [hostStatus])
  /* Every screen is exactly the phone: HistoryFrame's detail carries Figma page heights (881/961px) that pushed its footer off-screen. */
  const fit = `[data-vpoint-flow] [data-core-phone]{width:100%;max-width:none;height:${embedded ? "100dvh" : "852px"}!important}
[data-vpoint-flow] .${h.metadataRow}>span:first-child{flex:0 0 auto;white-space:nowrap}
[data-vpoint-flow] .${h.metadataRow}>strong{flex:1 1 auto;min-width:0;text-align:right;overflow-wrap:anywhere}
${fakeStatus === "show"
    /* Page header (Phone) and the recipient header (PayHeader); HistoryFrame already draws its own bar. */
    ? `[data-vpoint-flow] [data-status-bar]>*,[data-vpoint-flow] .${fid.status} .h-\\[54px\\].shrink-0>*{visibility:visible!important}`
    : `[data-vpoint-flow] [data-status-bar]>*,[data-vpoint-flow] .${fid.status} *,[data-vpoint-flow] .${h.status}>*{visibility:hidden!important}`}`
  const app = <main className={cn("w-full bg-background text-foreground max-w-none", embedded && css.embeddedViewport)} data-core-workspace data-core-ready={hydrated || undefined} data-core-embedded={embedded || undefined} data-vpoint-flow={route.screen}>
    <style>{(sumeria ? SUMERIA_EMBED_CSS + hostSkin(HOST_ACCENT, dark, false) : "") + fit}</style>
    <Screen key={`${stack.length}-${route.screen}`} route={route} />
    {shareAsk && <Sheet title="Chia sẻ thông tin định danh" onClose={exit}>
      <EkycShareConsent checked={shareChecked} onChange={setShareChecked} />
      <ButtonGroup layout="horizontal" secondaryLabel="Để sau" primaryLabel="Đồng ý" secondaryProps={{ onClick: exit }} primaryProps={{ disabled: !shareChecked, onClick: () => setShareAsk(false) }} />
    </Sheet>}
    <div className="fixed bottom-[96px] left-1/2 -translate-x-1/2 z-[100] max-w-[calc(100%-var(--vp-space-card-padding)-var(--vp-space-card-padding))]" role="status" aria-live="polite">{message && <p className="rounded-[var(--vp-radius-card)] bg-[var(--vp-color-component-background-toast)] text-[var(--vp-color-foreground-inverse)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)] vp-type-body-s shadow-soft">{message}</p>}</div>
  </main>
  return <VPointProvider value={{ push, back, reset, exit, toast, forcedOutcome, reviewState: reviewRoutes[reviewState] ? reviewState : undefined }}>
    {/* Opened on its own: a fixed 393×852 phone, never reflowing with the window. Inside Tiện ích the iframe is the phone. */}
    {embedded ? app : <div className={vp.stage}><DeviceFrameSurface profile="showcase-frame" className={vp.device} style={{ "--vp-tier": tierCanvas.bg } as React.CSSProperties} data-tier-dark={tierCanvas.dark || undefined}>{app}</DeviceFrameSurface></div>}
  </VPointProvider>
}
