"use client"
/* Shared plumbing for Đổi ưu đãi: navigation, the session's VPoint balance, owned / pending vouchers, location and recent
   searches. Screens are built from the same Core Wallet parts as the VPoint flows (Phone, ContentSection, Footer, Sheet,
   HistoryFrame, PaymentAuthentication), so the voucher flow reads as the same app. */
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { Call02Icon, Copy01Icon, HeadphonesIcon, Mail01Icon } from "@hugeicons/core-free-icons"
import * as React from "react"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Sheet } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { AREAS, OWNED, RECENT_SEARCHES, SUPPORT, TODAY, VPOINT_AVAILABLE, voucherOf, type Area, type Owned } from "./_data"
import css from "./voucher.module.css"

export type Outcome = "success" | "pending" | "failed"
export type Route =
  | { screen: "explore" } | { screen: "brands" } | { screen: "brand"; id: string } | { screen: "category"; id: string }
  | { screen: "search" } | { screen: "detail"; id: string } | { screen: "stores"; id: string } | { screen: "confirm"; id: string }
  | { screen: "result"; id: string } | { screen: "mine" } | { screen: "owned"; code: string } | { screen: "scan"; code: string }
  | { screen: "pending" }

/** One redeem attempt (v1 VoucherPurchase). Kept for the result screen and the pending list. */
export type Redeem = { id: string; voucherId: string; cost: number; status: Outcome; date: string; time: string; code?: string }

type Nav = {
  presentation?: "default" | "shopping"
  reviewState?: string
  push: (route: Route) => void
  back: () => void
  /** Replace the whole stack (results: back must not return to a spent screen). */
  reset: (routes: Route[]) => void
  exit: () => void
  toast: (text: string) => void
  /** ?outcome=failed|pending so review can reach the non-happy results. */
  forcedOutcome: Outcome | null
  /** Opens VPoint › Nạp (host wiring; standalone shows a note). */
  topup: () => void
}
type Ctx = Nav & {
  available: number
  owned: Owned[]
  redeems: Redeem[]
  area: Area
  setArea: (area: Area) => void
  recent: string[]
  remember: (query: string) => void
  clearRecent: () => void
  redeem: (voucherId: string, cost: number, status: Outcome) => Redeem
  markUsed: (code: string, store: string) => void
  support: (ref?: string) => void
}

const VoucherContext = React.createContext<Ctx | null>(null)
export function useVoucher() {
  const ctx = React.useContext(VoucherContext)
  if (!ctx) throw new Error("useVoucher outside VoucherProvider")
  return ctx
}

const pad = (n: number) => String(n).padStart(2, "0")
export const nowStamp = () => {
  const d = new Date()
  const [y, m, day] = TODAY.split("-")
  return { date: `${day}/${m}/${y}`, time: `${pad(d.getHours())}:${pad(d.getMinutes())}` }
}
const newId = (prefix: string) => `${prefix}${Date.now().toString(36).toUpperCase()}`
const addDays = (days: number) => { const [y, m, d] = TODAY.split("-").map(Number); const t = new Date(Date.UTC(y, m - 1, d + days)); return `${pad(t.getUTCDate())}/${pad(t.getUTCMonth() + 1)}/${t.getUTCFullYear()}` }

export function VoucherProvider({ value, children, sessionKey }: { value: Nav; children: React.ReactNode; sessionKey?: string }) {
  const [available, setAvailable] = React.useState(value.reviewState === "success" ? VPOINT_AVAILABLE - voucherOf("cw")!.cost : VPOINT_AVAILABLE)
  const [owned, setOwned] = React.useState<Owned[]>(OWNED)
  const [redeems, setRedeems] = React.useState<Redeem[]>(() => ["success", "pending", "failed"].includes(value.reviewState ?? "") ? [{ id: "VC-REVIEW", voucherId: "cw", cost: voucherOf("cw")!.cost, status: value.reviewState as Outcome, date: "11/11/2026", time: "09:00", code: value.reviewState === "success" ? "WM50T4X9R3" : undefined }] : [])
  const [area, setArea] = React.useState<Area>(AREAS[1])
  const [recent, setRecent] = React.useState<string[]>(RECENT_SEARCHES)
  const [supportRef, setSupportRef] = React.useState<string | null | undefined>(undefined)
  const [restored,setRestored]=React.useState(!sessionKey)
  React.useEffect(()=>{
    if(!sessionKey)return
    try{const snapshot=JSON.parse(sessionStorage.getItem(sessionKey)||"null");if(snapshot&&typeof snapshot.available==='number'&&Array.isArray(snapshot.owned)&&Array.isArray(snapshot.redeems)){setAvailable(snapshot.available);setOwned(snapshot.owned);setRedeems(snapshot.redeems)}}catch{}
    setRestored(true)
  },[sessionKey])
  React.useEffect(()=>{if(!sessionKey||!restored)return;try{sessionStorage.setItem(sessionKey,JSON.stringify({available,owned,redeems}))}catch{}},[sessionKey,restored,available,owned,redeems])

  const redeem = React.useCallback((voucherId: string, cost: number, status: Outcome): Redeem => {
    const r: Redeem = { id: newId("VC2611"), voucherId, cost, status, ...nowStamp() }
    if (status === "success") {
      r.code = `${voucherId.slice(0, 2).toUpperCase()}${Date.now().toString(36).toUpperCase().slice(-8)}`
      setAvailable(n => n - cost)
      setOwned(list => [{ code: r.code!, voucherId, ref: r.id, redeemedAt: r.date, expiry: addDays(30), status: "active" }, ...list])
    }
    /* Pending holds the VPoint until the purchase settles (v1 13-06 says the request is recorded; nothing is lost on failure). */
    if (status === "pending") setAvailable(n => n - cost)
    setRedeems(list => [r, ...list])
    return r
  }, [])
  const markUsed = React.useCallback((code: string, store: string) => {
    setOwned(list => list.map(o => o.code === code ? { ...o, status: "used", usedAt: nowStamp().date, usedStore: store } : o))
  }, [])

  const ctx: Ctx = {
    ...value, available, owned, redeems, area, setArea, recent,
    remember: query => setRecent(list => [query, ...list.filter(q => q.toLowerCase() !== query.toLowerCase())].slice(0, 6)),
    clearRecent: () => setRecent([]),
    redeem, markUsed,
    support: ref => setSupportRef(ref ?? null),
  }
  return <VoucherContext.Provider value={ctx}>
    {children}
    {supportRef !== undefined && <SupportSheet reference={supportRef} onClose={() => setSupportRef(undefined)} />}
  </VoucherContext.Provider>
}

/** v1 05-05 "Yêu cầu hỗ trợ": mã tham chiếu · Hotline · Email hỗ trợ. */
function SupportSheet({ reference, onClose }: { reference: string | null; onClose: () => void }) {
  const { toast } = useVoucher()
  return <Sheet title="Hỗ trợ" onClose={onClose}>
    <div className="flex flex-col">
      {reference && <ItemListItem prefixType="icon" prefix={<Icon icon={HeadphonesIcon} size={22} />} label="Mã tham chiếu" sublabel={reference} suffix={<CopyButton text={reference} label="mã tham chiếu" onDone={toast} />} />}
      <ItemListItem prefixType="icon" prefix={<Icon icon={Call02Icon} size={22} />} label="Hotline" sublabel={`${SUPPORT.hotline} (${SUPPORT.hotlineNote})`} onPress={() => { window.location.href = `tel:${SUPPORT.hotline.replace(/\s/g, "")}` }} />
      <ItemListItem prefixType="icon" prefix={<Icon icon={Mail01Icon} size={22} />} label="Email hỗ trợ" sublabel={SUPPORT.email} onPress={() => { window.location.href = `mailto:${SUPPORT.email}` }} />
    </div>
    <Button variant="secondary" onClick={onClose}>Đóng</Button>
  </Sheet>
}

export function CopyButton({ text, label, onDone }: { text: string; label: string; onDone: (msg: string) => void }) {
  const copy = async () => { try { await navigator.clipboard.writeText(text); onDone(`Đã sao chép ${label}`) } catch { onDone(`Bạn có thể ghi lại ${label} hiển thị trên màn hình`) } }
  return <IconButton icon={Copy01Icon} iconSize={20} strokeWidth={1.75} label={`Sao chép ${label}`} onClick={copy} className="size-[32px] !p-[var(--vp-space-detail-stack)] text-foreground" />
}

/** The VPoint coin (same art as the VPoint rows in Tiện ích · Lịch sử). */
export function Coin({ size = 16 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/vinclub/dls/vpoint.png" alt="" width={size} height={size} className="shrink-0" />
}
