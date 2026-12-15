"use client"
/* Shared plumbing for the VPoint flows: navigation context, drafts, the session ledger and the support sheet.
   Screens are built from the same Core Wallet parts as VinPay's Nạp / Chuyển / Lịch sử (Phone, Footer, AmountHero,
   MethodCards, HistoryFrame, Sheet, PaymentAuthentication), so VPoint reads as the same app. */
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { Call02Icon, HeadphonesIcon, HelpCircleIcon, Mail01Icon, MessageQuestionIcon } from "@hugeicons/core-free-icons"
import * as React from "react"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Sheet } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { historyStyles as h } from "@core-app/(vsp)/core-wallet/flows/_history-parts"
import { SUPPORT, VPOINT_AVAILABLE, VPOINT_LEDGER, RECENT_RECIPIENTS, type Member, type VPointTxn } from "./_data"

export type Outcome = "success" | "pending" | "failed"
export type Route =
  | { screen: "topup" } | { screen: "topup-confirm" } | { screen: "topup-qr" } | { screen: "topup-gateway" }
  | { screen: "transfer" } | { screen: "transfer-amount" } | { screen: "transfer-confirm" }
  | { screen: "result"; id: string }
  | { screen: "history" } | { screen: "detail"; id: string }
  | { screen: "terms" } | { screen: "guide" } | { screen: "policy" }

export type Invoice = { type: "personal" | "business"; name: string; idNumber: string; phone: string; email: string; address: string; company: string; taxCode: string; companyAddress: string }
export type TopupDraft = { points: string; method: "vietqr" | "galaxy" | "domestic" | "international"; invoice: Invoice | null }
export type TransferDraft = { recipient: Member | null; points: string; note: string }

type Ctx = {
  push: (route: Route) => void
  back: () => void
  /** Replace the whole stack (results: back must not return to a paid screen). */
  reset: (route: Route) => void
  exit: () => void
  toast: (text: string) => void
  /** Query override (?outcome=failed|pending) so review can reach the non-happy results. */
  reviewState?: string
  forcedOutcome: Outcome | null
  available: number
  ledger: VPointTxn[]
  record: (txn: VPointTxn) => void
  topup: TopupDraft
  setTopup: (patch: Partial<TopupDraft>) => void
  transfer: TransferDraft
  setTransfer: (patch: Partial<TransferDraft>) => void
  support: () => void
}

const VPointContext = React.createContext<Ctx | null>(null)
export function useVPoint() {
  const ctx = React.useContext(VPointContext)
  if (!ctx) throw new Error("useVPoint outside VPointProvider")
  return ctx
}

export function VPointProvider({ value, children }: { value: Omit<Ctx, "ledger" | "record" | "topup" | "setTopup" | "transfer" | "setTransfer" | "available" | "support">; children: React.ReactNode }) {
  const [ledger, setLedger] = React.useState<VPointTxn[]>(() => {
    const result = value.reviewState?.match(/^(topup|transfer)-(success|pending|failed)$/)
    if (!result) return VPOINT_LEDGER
    const original = VPOINT_LEDGER.find(t => t.kind === result[1])!
    return [{ ...original, id: "VP-REVIEW", amount: result[1] === "topup" ? 50 : -100, status: result[2] as Outcome }, ...VPOINT_LEDGER]
  })
  const [available, setAvailable] = React.useState(VPOINT_AVAILABLE + (value.reviewState === "topup-success" ? 50 : value.reviewState === "transfer-success" ? -100 : 0))
  const [topup, setTopupState] = React.useState<TopupDraft>({ points: value.reviewState?.startsWith("topup-") ? value.reviewState === "topup-min" ? "20" : "50" : "", method: value.reviewState === "topup-gateway" ? "domestic" : value.reviewState === "topup-galaxy" ? "galaxy" : value.reviewState === "topup-international" ? "international" : "vietqr", invoice: null })
  const [transfer, setTransferState] = React.useState<TransferDraft>({ recipient: value.reviewState?.startsWith("transfer-") ? RECENT_RECIPIENTS[0] : null, points: value.reviewState === "transfer-min" ? "20" : value.reviewState === "transfer-insufficient" ? "15000" : value.reviewState?.startsWith("transfer-") ? "100" : "", note: "" })
  const [supportOpen, setSupportOpen] = React.useState(false)
  const record = React.useCallback((txn: VPointTxn) => {
    setLedger(rows => [txn, ...rows.filter(row => row.id !== txn.id)])
    if (txn.status === "success") setAvailable(n => n + txn.amount)
  }, [])
  const ctx: Ctx = {
    ...value, ledger, record, available, topup, transfer,
    setTopup: patch => setTopupState(d => ({ ...d, ...patch })),
    setTransfer: patch => setTransferState(d => ({ ...d, ...patch })),
    support: () => setSupportOpen(true),
  }
  return <VPointContext.Provider value={ctx}>
    {children}
    {supportOpen && <SupportSheet onClose={() => setSupportOpen(false)} />}
  </VPointContext.Provider>
}

/** v1 16-10: Hotline · Email hỗ trợ · Gửi yêu cầu hỗ trợ · Câu hỏi thường gặp. */
function SupportSheet({ onClose }: { onClose: () => void }) {
  const { toast } = useVPoint()
  return <Sheet title="Hỗ trợ" onClose={onClose}>
    <div className="flex flex-col">
      <ItemListItem prefixType="icon" prefix={<Icon icon={Call02Icon} size={22} />} label="Hotline" sublabel={`${SUPPORT.hotline} (${SUPPORT.hotlineNote})`} onPress={() => { window.location.href = `tel:${SUPPORT.hotline.replace(/\s/g, "")}` }} />
      <ItemListItem prefixType="icon" prefix={<Icon icon={Mail01Icon} size={22} />} label="Email hỗ trợ" sublabel={SUPPORT.email} onPress={() => { window.location.href = `mailto:${SUPPORT.email}` }} />
      <ItemListItem prefixType="icon" prefix={<Icon icon={HeadphonesIcon} size={22} />} label="Gửi yêu cầu hỗ trợ" showChevron onPress={() => { onClose(); toast("Gửi yêu cầu hỗ trợ: tính năng đang được phát triển") }} />
      <ItemListItem prefixType="icon" prefix={<Icon icon={MessageQuestionIcon} size={22} />} label="Câu hỏi thường gặp" showChevron onPress={() => { onClose(); toast("Câu hỏi thường gặp: tính năng đang được phát triển") }} />
    </div>
    <Button variant="secondary" onClick={onClose}>Đóng</Button>
  </Sheet>
}

export function HelpButton() {
  const { support } = useVPoint()
  return <IconButton icon={HelpCircleIcon} label="Hỗ trợ" onClick={support} />
}

/** The VPoint coin (same art as the VPoint rows in Tiện ích · Lịch sử). */
export function Coin({ size = 40 }: { size?: number }) {
  return <ImageFrame src="/vinclub/dls/vpoint.png" alt="" style={{ width: size, height: size }} className="shrink-0" />
}

export const maskPhone = (phone: string) => `•••• ${phone.replace(/\D/g, "").slice(-4)}`
export const nowStamp = () => {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, "0")
  return { date: `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`, time: `${pad(d.getHours())}:${pad(d.getMinutes())}` }
}
export const newId = (prefix: string) => `${prefix}${Date.now().toString(36).toUpperCase()}`
