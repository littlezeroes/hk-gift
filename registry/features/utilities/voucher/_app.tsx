"use client"
/* Tiện ích › VPoint › Đổi ưu đãi. Entry: the "Đổi ưu đãi" tile on the VPoint screen (wallet deck), opened in Tiện ích's
   mini-flow iframe: /core-wallet/voucher?embedded=1&hostCanvas=sumeria   (?flow=mine opens Voucher của tôi first,
   ?voucher=<id> opens a detail, ?outcome=failed|pending forces the redeem result for review).
   Host messages: {type:"vsp:home"} = close the flow; {type:"vsp:vpoint", flow:"topup"} = open VPoint › Nạp. */
import * as React from "react"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { cn } from "@core/lib/utils"
import { useWalletPreviewTheme } from "@core-app/(vsp)/core-wallet/_preview-theme"
import { HOST_ACCENT, SUMERIA_EMBED_CSS, hostSkin } from "@core-app/(vsp)/core-wallet/flows/_app"
import css from "@core-app/(vsp)/core-wallet/flows/flows.module.css"
import { historyStyles as h } from "@core-app/(vsp)/core-wallet/flows/_history-parts"
import fid from "@core-app/(vsp)/core-wallet/fidelity.module.css"
import { VoucherProvider, type Outcome, type Route } from "./_shared"
import { Brands, Explore, SearchScreen, VoucherList } from "./_explore"
import { Confirm, RedeemResult, Stores, VoucherDetail } from "./_redeem"
import { Mine, OwnedDetail, Pending, Scan } from "./_mine"
import { voucherOf } from "./_data"

function Screen({ route }: { route: Route }) {
  switch (route.screen) {
    case "explore": return <Explore />
    case "brands": return <Brands />
    case "brand": return <VoucherList kind="brand" id={route.id} />
    case "category": return <VoucherList kind="category" id={route.id} />
    case "search": return <SearchScreen />
    case "detail": return <VoucherDetail id={route.id} />
    case "stores": return <Stores id={route.id} />
    case "confirm": return <Confirm id={route.id} />
    case "result": return <RedeemResult id={route.id} />
    case "mine": return <Mine />
    case "owned": return <OwnedDetail code={route.code} />
    case "scan": return <Scan code={route.code} />
    case "pending": return <Pending />
  }
}

export function VoucherApp({ presentation="default", initialFlow, initialVoucher, initialReviewState, onExit, onTopup, sessionKey }: { presentation?:"default"|"shopping"; initialFlow?: string; initialVoucher?: string; initialReviewState?: string; onExit?: () => void; onTopup?: () => void; sessionKey?: string }) {
  useWalletPreviewTheme()
  const query = useSearchParams()
  const hydrated = React.useSyncExternalStore(() => () => {}, () => true, () => false)
  const embedded = query.get("embedded") === "1"
  const sumeria = embedded && query.get("hostCanvas") === "sumeria"
  const dark = query.get("theme") === "dark"
  const reviewState = initialReviewState ?? query.get("reviewState") ?? ""
  const first = React.useMemo<Route[]>(() => {
    const base: Route[] = onExit && (initialFlow === "mine" || initialVoucher || reviewState) ? [] : [{ screen: "explore" }]
    if (initialFlow === "mine") base.push({ screen: "mine" })
    if (initialVoucher && voucherOf(initialVoucher)) base.push({ screen: "detail", id: initialVoucher })
    const review: Record<string, Route> = {
      confirm: { screen: "confirm", id: initialVoucher || "cw" }, auth: { screen: "confirm", id: initialVoucher || "cw" },
      stores: { screen: "stores", id: initialVoucher || "cw" }, owned: { screen: "owned", code: initialVoucher && /^[A-Z0-9]{8,}$/.test(initialVoucher) ? initialVoucher : "WM50T4X9R3" } /* Mua sắm 24/12: card Ưu đãi của tôi mở đúng voucher (mã) */,
      success: { screen: "result", id: "VC-REVIEW" }, pending: { screen: "result", id: "VC-REVIEW" }, failed: { screen: "result", id: "VC-REVIEW" },
    }
    if (review[reviewState]) base.push(review[reviewState])
    return base
  }, [initialFlow, initialVoucher, reviewState])
  const [stack, setStack] = React.useState<Route[]>(first)
  const [message, setMessage] = React.useState("")
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const outcome = query.get("outcome")
  const forcedOutcome: Outcome | null = outcome === "failed" || outcome === "pending" ? outcome : null

  const toast = React.useCallback((text: string) => { if (timer.current) clearTimeout(timer.current); setMessage(text); timer.current = setTimeout(() => setMessage(""), 2600) }, [])
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  const post = React.useCallback((data: object) => {
    if (!embedded || window.parent === window) return false
    window.parent.postMessage(data, document.referrer ? new URL(document.referrer).origin : window.location.origin)
    return true
  }, [embedded])
  const exit = React.useCallback(() => { if (onExit) onExit(); else if (!post({ type: "vsp:home" })) setStack(first) }, [post, first, onExit])
  const topup = React.useCallback(() => { if (onTopup) onTopup(); else if (!post({ type: "vsp:vpoint", flow: "topup" })) toast("Mở VPoint › Nạp khi chạy trong Tiện ích") }, [post, toast, onTopup])
  const stackRef = React.useRef(stack)
  React.useEffect(() => { stackRef.current = stack }, [stack])
  const back = React.useCallback(() => { if (stackRef.current.length > 1) setStack(s => s.slice(0, -1)); else exit() }, [exit])
  const push = React.useCallback((route: Route) => setStack(s => [...s, route]), [])
  const reset = React.useCallback((routes: Route[]) => setStack(routes), [])
  React.useEffect(() => { const key = (e: KeyboardEvent) => { if (e.key === "Escape" && !document.querySelector("[role=dialog]")) back() }; window.addEventListener("keydown", key); return () => window.removeEventListener("keydown", key) }, [back])

  const route = stack[stack.length - 1]
  /* Same status-bar rule as VPoint (vpoint/_app.tsx), so every screen carries one 9:41 bar:
     host draws it (hostStatus=1: Tiện ích, the flows review page) → hide ours but keep the 54/44px slot ·
     desktop preview / framed → show ours · real phone (coarse pointer, not framed) → hide ours. */
  const hostStatus = query.get("hostStatus") === "1"
  const [fakeStatus, setFakeStatus] = React.useState<"show" | "hide">(hostStatus ? "hide" : "show")
  React.useEffect(() => { setFakeStatus(!hostStatus ? "show" : "hide") }, [hostStatus])
  const statusCss = fakeStatus === "show"
    ? `[data-voucher-flow] [data-status-bar]>*,[data-voucher-flow] .${fid.status} .h-\\[54px\\].shrink-0>*{visibility:visible!important}`
    : `[data-voucher-flow] [data-status-bar]>*,[data-voucher-flow] .${fid.status} *,[data-voucher-flow] .${h.status}>*{visibility:hidden!important}`
  return <VoucherProvider sessionKey={sessionKey} value={{ push, back, reset, exit, toast, forcedOutcome, topup, reviewState,presentation }}>
    <main className={cn("w-full bg-background text-foreground", embedded ? "max-w-none" : "mx-auto max-w-[390px]", css.embeddedViewport)} data-core-workspace data-core-ready data-core-embedded={embedded || undefined} data-voucher-flow={route.screen}>
      <style>{(sumeria ? SUMERIA_EMBED_CSS + hostSkin(HOST_ACCENT, dark, false) : "") + statusCss}</style>
      <Screen key={`${stack.length}-${route.screen}`} route={route} />
      <div className="fixed bottom-[96px] left-1/2 -translate-x-1/2 z-[100] max-w-[calc(100%-2*var(--vp-space-card-padding))]" role="status" aria-live="polite">{message && <p className="rounded-[var(--vp-radius-card-compact)] bg-[var(--vp-color-background-inverse-strong)] text-[var(--vp-color-foreground-inverse)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)] vp-type-body-s shadow-soft">{message}</p>}</div>
    </main>
  </VoucherProvider>
}
