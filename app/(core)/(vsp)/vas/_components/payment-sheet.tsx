"use client"

/**
 * The ONE payment module for every VAS service: the screen itself confirms (<PaymentDock>: voucher · source · amount · CTA,
 * same on bill page, Nạp tiền, Mua data, Mua mã thẻ) → Face ID → Smart OTP → /vas/result. No separate confirmation sheet (bỏ 26/11).
 * Figma: bill 40018622:29422 (no fee) · 29449 (provider fee) · 29476 (VinPay fee) · 29504 (both) · 29742 (grouped
 * layout) · Face ID 28181 / 29750; topup 28279 · 29558 · 29585 · 29613 · Face ID 28305; data 29196 / 29197;
 * "Số dư ví không đủ" dialog 28188 · 28308 · 29028 · 29313.
 *
 * URL contract (read here, never by the screen):
 *   ?sheet=pay            legacy catalog link: shows the screen with its dock (no sheet)
 *   ?sheet=faceid         sheet + Face ID HUD. Opened by URL it stays (for capture); after a tap on
 *                         "Xác thực giao dịch" it moves to Smart OTP after 1.4s
 *   ?sheet=faceid-retry   Face ID missed once (dialog: Thử lại Face ID / Hủy)
 *   ?sheet=faceid-failed  Face ID missed twice (dialog: Nhập mã PIN)
 *   ?sheet=pin            PIN Smart OTP
 *   ?sheet=otp            Smart OTP (Core Wallet PaymentAuthentication) → bank OTP (bank source) or result
 *   ?sheet=bank           bank OTP of the linked bank, after Smart OTP (D031; Core OtpScreen) → result
 *   ?sheet=activate       Smart OTP not activated: Core activation flow, then back to Face ID (D031)
 *   ?sotp=inactive        device has no Smart OTP: start() opens the activation first
 *   ?source=bank|vietinbank|earn   payment source on the bill page (default wallet; only the wallet can be short)
 *   ?sheet=insufficient   dialog "Số dư ví không đủ" (no sheet)
 *   ?fee=none|fixed|percent|both   fee variant; default = draft.fee ?? defaultFee(kind)
 *   ?balance=low          wallet balance 10.000đ: start() opens the dialog; a sheet opened directly shows
 *                         "Số dư không đủ, cần nạp thêm …" and disables the CTA
 *   ?outcome=processing|failed     result status of a tap-through (default success)
 *
 * API
 *   const payment = usePayment(draft)          draft: PaymentDraft | null (see _lib/store)
 *   footer = <PaymentDock> + overlay <VoucherSheet> / <PaymentDetailsSheet>; start() goes straight to Face ID
 *     payment.start()      CTA of the dock ("Thanh toán" / "Nạp ngay"): balance check → dialog or Face ID
 *     payment.overlay      ReactNode | null → <VasScreen overlay={payment.overlay ?? yourOtherOverlay}>
 *     payment.step         current PaymentStep | null
 *     payment.fee · payment.total · payment.balance · payment.insufficient · payment.close()
 *   <PaymentSheet draft />                     same thing as a component (returns null when no payment step is open)
 *   On success the transaction is stored (vasStore.setTx) and the router pushes
 *   /vas/result?kind=…&status=…&saved=0|1&tx=<id>[&back=…]; a paid saved bill loses its debt.
 */

import * as React from "react"
import { createPortal } from "react-dom"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUp01Icon, CouponPercentIcon } from "@hugeicons/core-free-icons"
import { WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { Button } from "@vsp/design-system/components/base/button/button"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { money } from "@core/lib/money"
import { MethodCards } from "../../core-wallet/_parts"
import { BankLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo"
import { Identity, useWalletName, useEarnName } from "../../core-wallet/flows/_ui"
import { WalletLogo } from "../../core-wallet/_wallet-logo"
import { SOURCES } from "../../core-wallet/flows/_model"
import { PaymentAuthentication } from "../../core-wallet/_payment-authentication"
import { FaceIdHud } from "../../core-wallet/flows/_auth-layout"
import { WALLET, billKey, defaultFee, feeLines, feeRows, getCarrier, getProvider, getService, parseFee, type FeeKind, type Provider, type TxKind, type TxStatus } from "../_lib/data"
import { useVasParams, useVasRouter } from "../_lib/nav"
import { createTx, payableTotal, vasStore, useVasStore, type PaymentDraft } from "../_lib/store"
import { PAYMENT_LEDGER_KEY } from "@vinpay/lib/wallet-history"
import { FaceIdFailedDialog, FaceIdRetryDialog, InsufficientDialog } from "./confirm-dialogs"
import { VasBankOtp, VasSmartOtpActivation } from "./core-auth-bridge"
import {PROMOTION_PREVIEW} from "../_lib/promotion"
import { InfoRows, type InfoRow } from "./info-rows"
import { VasSheet } from "./vas-sheet"

/** "Thêm ưu đãi" row of the payment dock — hidden on every VAS payment (user 2026-11-26 "hide ưu đãi ở tất cả").
 *  Voucher sheet + promotion logic stay; flip to true to show the row again. */
const SHOW_VOUCHER = false

export const PAYMENT_STEPS = ["pay", "faceid", "faceid-retry", "faceid-failed", "pin", "otp", "bank", "activate", "insufficient"] as const
/** Sources that need the bank's own authentication after Smart OTP (D031). */
const BANK_SOURCES = new Set(SOURCES.filter(item => item.bank).map(item => item.id))
export type PaymentStep = (typeof PAYMENT_STEPS)[number]
const OUTCOMES: readonly TxStatus[] = ["success", "processing", "failed"]
/** Face ID scan time before Smart OTP opens. */
const FACE_ID_MS = 1400

export interface PaymentController {
  step: PaymentStep | null
  fee: FeeKind
  total: number
  balance: number
  insufficient: boolean
  start: () => void
  close: () => void
  overlay: React.ReactNode | null
}

/** Rows above the fees: who / what is being paid. */
function partyRows(draft: PaymentDraft): InfoRow[] {
  const kind = getService(draft.service).kind
  const provider = getProvider(draft.providerId)
  const carrier = getCarrier(draft.carrierId)
  if (kind === "bill" || kind === "loan") return [
    { label: "Nhà cung cấp", value: provider?.name ?? "" },
    { label: draft.codeLabel ?? "Mã khách hàng", value: draft.customerCode ?? "" },
  ]
  if (kind === "topup") return [{ label: "Số điện thoại", value: draft.phone ?? "" }, { label: "Nhà cung cấp", value: carrier?.name ?? "" }]
  if (kind === "data") return [{ label: "Số điện thoại", value: draft.phone ?? "" }, { label: "Nhà mạng", value: carrier?.name ?? "" }]
  return [{ label: "Nhà mạng", value: carrier?.name ?? "" }]
}

/** Fee lines of the "Chi tiết thanh toán" sheet, the same for every VAS service (Teams 01/12, dev Lê Sỹ Hội: "bổ sung phần
 *  fee vào sheet chi tiết thanh toán"): each fee of feeRows() (Phí tiện ích từ nhà cung cấp / Phí giao dịch, khoản vay:
 *  Phí thu hộ / Phí giao dịch); "Phí giao dịch" always shows, "Miễn phí" when VinPay charges none (PO VS-detail-due 03/12) — one name on the slip, this sheet and Chi tiết giao dịch. */
export function feeInfoRows(kind: TxKind, amount: number, fee: FeeKind): InfoRow[] {
 return feeLines(kind, amount, fee).map(row => ({ id: `fee-${row.id}`, label: row.label, value: row.amount ? money(row.amount) : "Miễn phí" }))
}

/** "Chi tiết thanh toán" opened from the amount in <PaymentDock> (Nạp tiền, Mua data, Mua mã thẻ). The bill page opens the
 *  same sheet with one "Tổng tiền hóa đơn" line (PO 5e0b5e31); both use feeInfoRows(). */
export function PaymentDetailsSheet({draft,fee,onClose}:{draft:PaymentDraft;fee:FeeKind;onClose:()=>void}){
 const kind=getService(draft.service).kind
 const rows:InfoRow[]=[...partyRows(draft),...(draft.packageName?[{label:"Gói data",value:draft.packageName}]:[]),{label:kind==="topup"?"Số tiền nạp":"Số tiền",value:money(draft.amount)},...feeInfoRows(kind,draft.amount,fee),...(draft.discount?[{label:"Ưu đãi",value:"−"+money(draft.discount)}]:[]),{label:"Tổng thanh toán",value:<span className="[font-family:var(--vp-type-title-m-family)] [font-size:var(--vp-type-title-m-size)] [line-height:var(--vp-type-title-m-line-height)] [font-weight:var(--vp-type-title-m-weight)] [letter-spacing:var(--vp-type-title-m-letter-spacing)]">{money(payableTotal(draft,fee))}</span>}]
 return <VasSheet title="Chi tiết thanh toán" onClose={onClose}><div className="pb-[var(--vp-space-stack-lg)]"><InfoRows rows={rows}/></div></VasSheet>
}

/** Shared promotion picker. An available offer is shown only for the explicit review fixture. */
export function VoucherSheet({onClose,available=false,applied=false,onApply,onRemove}:{onClose:()=>void;available?:boolean;applied?:boolean;onApply?:()=>void;onRemove?:()=>void}){
 const [selected,setSelected]=React.useState(applied)
 return <VasSheet title="Ưu đãi" onClose={onClose}>{available?<div className="flex flex-col gap-[var(--vp-space-stack-lg)] py-[var(--vp-space-stack-lg)]">
  <div className="flex items-center gap-[var(--vp-space-inline-lg)]"><Radio checked={selected} onPress={setSelected} aria-label="Ưu đãi mẫu giảm 10.000 đồng"/><div className="flex min-w-0 flex-1 flex-col gap-[var(--vp-space-stack-xs)]"><p className="vp-type-title-s">Giảm {money(PROMOTION_PREVIEW.amount)}</p><p className="vp-type-body-s text-foreground-secondary">{PROMOTION_PREVIEW.name} · {PROMOTION_PREVIEW.code}</p></div></div>
  <Button variant="primary" disabled={!selected} onClick={onApply}>Áp dụng ưu đãi</Button>
  {applied&&<TextButton onClick={onRemove}>Bỏ áp dụng ưu đãi</TextButton>}
 </div>:<EmptyState emptyKind="vouchers-empty" title="Chưa có ưu đãi khả dụng" description="Ưu đãi phù hợp sẽ xuất hiện tại đây." actionLabel="Quay lại thanh toán" actionProps={{onClick:onClose}}/>}</VasSheet>
}

/** Voucher row + payment source of the confirmation, for a screen that confirms in place (bill page) instead of in the sheet.
 *  Place it in a 22-inset body; `onVoucher` opens <VoucherSheet> through the screen's overlay. */
export function PaymentExtras({ balance, short, onVoucher, source: controlled, onSource,promotion=0,allowedSources }: { allowedSources?:readonly string[];promotion?:number;balance: number; /** Amount missing in the wallet (0 = enough). */ short: number; onVoucher: () => void
  /** Controlled source (the screen needs it for the CTA and the auth steps). Omit to keep it inside. */ source?: string; onSource?: (id: string) => void }) {
  /* Same sources and the same cards as Core Payment (core-wallet/flows SourceCards: SOURCES + MethodCards); the wallet shows the VAS balance. */
  const [own, setOwn] = React.useState("wallet")
  const [sourcesOpen, setSourcesOpen] = React.useState(false)
  const sourceRegion = React.useRef<HTMLDivElement>(null)
  const sources = SOURCES.filter(item => !allowedSources || allowedSources.includes(item.id))
  /* Huy 08/12 "GSM thì phải hiện GSM": tên ví theo brand như màn số tiền ví (V-Smart / VinPay). */
  const wallet = useWalletName()
  const earn = useEarnName()
  const nameOf = (item: typeof sources[number]) => item.id === "wallet" ? wallet : item.id === "earn" ? earn : item.name
  const source = controlled ?? own
  const setSource = (id: string) => { setOwn(id); onSource?.(id) }
  return (
    /* Rhythm in the docked sheet: 16 between blocks (source · short line 8 below the cards); label → cards 8 (MethodCards). */
    /* Short (PRD): red line "cần nạp thêm X" only while the wallet is the source; another source clears it. */
    <div ref={sourceRegion} data-payment-extras className="flex flex-col gap-[var(--vp-space-stack-lg)]">
      {SHOW_VOUCHER && <ItemListItem onPress={onVoucher} label={promotion?`Đã giảm ${money(promotion)}`:"Thêm ưu đãi"} prefixType="icon" showChevron data-payment-voucher
        prefix={<HugeiconsIcon icon={CouponPercentIcon} size={24} strokeWidth={1.5} aria-hidden />}
        className="rounded-[var(--vp-radius-action-tile)] border-[1.5px] border-dashed border-border bg-background px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)]" />}
      <div className="-mx-[var(--vp-space-screen-inset)] [&_p]:opacity-100" data-payment-source>
        <MethodCards label="Nguồn thanh toán" selectedId={source} onSelect={setSource} onSeeAll={() => setSourcesOpen(true)} invalid={short > 0 && source === "wallet"}
          options={sources.map(item => ({ id: item.id, name: nameOf(item), desc: item.id === "wallet" ? money(balance) : item.bank ? "*" + item.detail.replace(/\D/g, "").slice(-3) : item.detail, bank: item.bank,
            icon: item.bank ? <BankLogo variant="recipient" name={item.name} /> : item.id === "earn" ? <Identity name="VinPay Earn" /> : wallet !== "VinPay" ? <WalletLogo mono width={22.4} height={13.48} /> : undefined }))} />
      </div>
      {sourcesOpen && sourceRegion.current?.closest("[data-vas-screen]") && createPortal(
        <VasSheet title="Nguồn thanh toán" onClose={() => setSourcesOpen(false)}>
          <div>{sources.map(item => <ItemListItem key={item.id} label={nameOf(item)}
            sublabel={item.id === "wallet" ? money(balance) : item.bank ? "*" + item.detail.replace(/\D/g, "").slice(-3) : item.detail}
            prefix={item.bank ? <BankLogo variant="recipient" name={item.name} /> : <Identity name={item.name} />}
            suffix={<Radio checked={item.id === source} onPress={() => { setSource(item.id); setSourcesOpen(false) }} aria-label={`Chọn nguồn ${nameOf(item)}`} />} />)}</div>
          <Button variant="secondary" className="w-full" onClick={() => setSourcesOpen(false)}>Đóng</Button>{/* user 01/12 16:43: nút Đóng full ngang như sheet nguồn ở Core */}
        </VasSheet>, sourceRegion.current.closest("[data-vas-screen]")!) }
      {/* Under the VinPay card it qualifies (comment VS-detail-pay-short "Nằm dưới card vinpay"). */}
      {short > 0 && source === "wallet" && <p role="alert" data-payment-short className="vp-type-body-s -mt-[var(--vp-space-stack-sm)] text-foreground-danger">Số dư không đủ, cần nạp thêm {money(short)}</p>}
    </div>
  )
}

/** Shared VAS dock: voucher, allowed funding sources, amount breakdown and payment action. */
export function PaymentDock({amount,balance,short=0,source="wallet",onSource,onVoucher,onDetails,onPay,disabled=false,promotion=0,allowedSources,label="Thanh toán"}:{/** CTA text: "Thanh toán" (bill, data, card) · "Nạp ngay" (topup). */label?:string;amount:number;balance:number;short?:number;source?:string;onSource?:(id:string)=>void;onVoucher:()=>void;onDetails:()=>void;onPay:()=>void;disabled?:boolean;promotion?:number;allowedSources?:readonly string[]}){
 return <div data-payment-dock className="flex flex-col gap-[var(--vp-space-stack-lg)]">
  <PaymentExtras balance={balance} short={short} source={source} onSource={onSource} promotion={promotion} onVoucher={onVoucher} allowedSources={allowedSources}/>
  <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)]">
   <div role="button" tabIndex={0} aria-haspopup="dialog" aria-label={`Số tiền ${money(amount)}, xem chi tiết`} className="min-w-0 cursor-pointer rounded-8" onClick={onDetails} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();onDetails()}}}>
    <p className="vp-type-body-xs text-foreground-secondary">Số tiền</p>
    <p className="vp-type-title-m flex items-center gap-[var(--vp-space-inline-xs)] tabular-nums">{money(amount)}<HugeiconsIcon icon={ArrowUp01Icon} size={16} className="shrink-0 text-foreground-secondary" aria-hidden/></p>
   </div>
   <Button variant="primary" className="w-[168px] shrink-0" disabled={disabled} onClick={onPay}>{label}</Button>
  </div>
 </div>
}

function PinStep({ onDone, onClose }: { onDone: () => void; onClose: () => void }) {
  const [pin, setPin] = React.useState("")
  const change = (next: string) => { const value = next.slice(0, 6); setPin(value); if (value.length === 6) window.setTimeout(onDone, 250) }
  return (
    <VasSheet title="Nhập mã PIN Smart OTP" onClose={onClose}>
      <div data-payment-pin className="flex flex-col gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-lg)]">
        {/* Huy 10/12 "icon glass" cho mọi màn PIN: khoá glass 3D như sheet Nhập mã PIN Smart OTP của ví */}<div className="flex justify-center"><ImageFrame src="/core-wallet/otp/lock@3x.png" alt="" ratio={null} className="!size-[72px] shrink-0 !bg-transparent [&_img]:object-contain" /></div>
        <p className="vp-type-body-m text-center text-foreground-secondary">Nhập mã PIN gồm 6 số để mở Smart OTP</p>
        <div className="flex justify-center"><PinInput length={6} secure value={pin} onChange={change} autoFocus /></div>
        <div className="-mx-[var(--vp-space-screen-inset)] -mb-[var(--vp-space-stack-lg)]"><KeypadIOS onPress={digit => change(pin + digit)} onDel={() => change(pin.slice(0, -1))} /></div>
      </div>
    </VasSheet>
  )
}

function PaymentOverlay({ draft, step, fee, armed, go, close, complete, topUp, activated }: {
  draft: PaymentDraft; step: PaymentStep; fee: FeeKind; armed: React.RefObject<boolean>
  go: (step: PaymentStep | null) => void; close: () => void; complete: () => void; topUp: () => void; /** Activation done: continue with Face ID. */ activated: () => void
}) {
  const paymentParams=useVasParams()
  const service = getService(draft.service)
  const total = payableTotal(draft,fee)

  /* Face ID started by a tap resolves by itself; a catalog URL (?sheet=faceid) keeps the HUD on screen. */
  React.useEffect(() => {
    if (step !== "faceid" || !armed.current) return
    const timer = window.setTimeout(() => { armed.current = false; go("otp") }, FACE_ID_MS)
    return () => window.clearTimeout(timer)
  }, [step, armed, go])

  if (step === "insufficient") return <InsufficientDialog onClose={close} onTopUp={topUp} />
  if (step === "pin") return <PinStep onDone={() => go("otp")} onClose={() => go("pay")} />
  /* D031: chưa kích hoạt Smart OTP → luồng kích hoạt dùng chung, xong quay lại xác thực giao dịch. */
  if (step === "activate") return <VasSmartOtpActivation onBack={() => go("pay")} onActivated={activated} />
  /* D031: bước xác thực của ngân hàng đến SAU Smart OTP. */
  if (step === "bank") return <VasBankOtp source={draft.source ?? "bank"} onBack={() => go("otp")} onComplete={complete} />
  if (step === "otp") {
    const party = getProvider(draft.providerId)?.name ?? getCarrier(draft.carrierId)?.name ?? service.payTitle
    return (
      <div data-payment-otp className="absolute inset-0 z-[70] [&>[data-payment-auth]]:h-full!">
        <PaymentAuthentication amount={money(total)} recipient={party} onBack={() => go("pay")} onComplete={BANK_SOURCES.has(draft.source ?? "") ? () => go("bank") : complete} />
      </div>
    )
  }
  const scan = () => {if(paymentParams.get("sotp")==="inactive"){go("activate");return} armed.current = true; go("faceid") }
  return (
    <>
      {step === "faceid" && <FaceIdHud />}
      {step === "faceid-retry" && <FaceIdRetryDialog onClose={() => go("pay")} onRetry={scan} />}
      {step === "faceid-failed" && <FaceIdFailedDialog onClose={() => go("pay")} onPin={() => go("pin")} />}
    </>
  )
}

/** The screen shows the confirmation itself (<PaymentDock>), so start() goes straight to Face ID and the "pay" step does not
 *  exist (going "back to pay" returns to the screen). */
export function usePayment(draft: PaymentDraft | null | undefined): PaymentController {
  const params = useVasParams()
  const router = useVasRouter()
  const armed = React.useRef(false)
  const submitted = React.useRef(false)
  const sheet = params.sheet
  const step = draft && PAYMENT_STEPS.includes(sheet as PaymentStep) && sheet !== "pay" ? (sheet as PaymentStep) : null
  const kind = draft ? getService(draft.service).kind : "bill"
  const fee = parseFee(params.get("fee"), draft?.fee ?? defaultFee(kind))
  const account = useVasStore()
  const balance = params.get("balance") === "low" ? WALLET.lowBalance : account.balance
  const total = draft ? payableTotal(draft,fee) : 0
  /* Only the wallet can be short; a linked bank / Earn source is checked by its own provider. */
  const insufficient = (draft?.source ?? "wallet") === "wallet" && total > balance
  const inactive = params.get("sotp") === "inactive"
  const outcome = params.oneOf("outcome", OUTCOMES, "success")
  const embedded = params.embedded

  const go = React.useCallback((next: PaymentStep | null) => router.set({ sheet: next === "pay" ? null : next }), [router])
  const close = React.useCallback(() => { armed.current = false; router.set({ sheet: null }) }, [router])
  const start = React.useCallback(() => {
    if (!draft || draft.amount <= 0) return
    const pending = draft.customerCode && account.transactions.find(tx => tx.status === "processing" && tx.service === draft.service && tx.providerId === draft.providerId && tx.customerCode === draft.customerCode)
    if (pending) { router.push("/vas/result", {kind: pending.kind, status: pending.status, tx: pending.id}); return }
    submitted.current = false
    if (!insufficient && inactive) { go("activate"); return }
    if (!insufficient) armed.current = true
    go(insufficient ? "insufficient" : "faceid")
  }, [draft, go, insufficient, inactive, account.transactions, router])
  /* Activation finished: the device now has Smart OTP → continue the payment with Face ID. */
  const activated = React.useCallback(() => { armed.current = true; router.set({ sotp: null, sheet: "faceid" }) }, [router])

  const complete = React.useCallback(() => {
    if (!draft || insufficient || draft.amount <= 0 || submitted.current) return
    submitted.current = true
    const tx = createTx(draft, { status: outcome, fee, balance })
    vasStore.setTx(tx)
    if ((kind === "bill" || kind === "loan") && draft.providerId && draft.customerCode) {
      const key = billKey({ service: draft.service as Provider["service"], providerId: draft.providerId, code: draft.customerCode })
      /* Success: debt cache dropped, card back to "Kiểm tra". Processing: card "Đang xử lý", locked (PRD State 4). */
      if (outcome === "success") vasStore.clearBillDue(key)
      else if (outcome === "processing") vasStore.markBillPending(key)
    }
    if (draft.phone && draft.saved) vasStore.touchPhone(draft.phone)
    /* One wallet history: write the payment to the shared VinPay ledger that Lịch sử (core-wallet F22), the VinClub bell and
       VAS Home › Lịch sử read (same entry shape as Chuyển tiền's onTransactionComplete). */
    if (outcome === "success") try {
      const raw = localStorage.getItem(PAYMENT_LEDGER_KEY), ledger = raw ? JSON.parse(raw) : { balance, linked: true, transactions: [], bills: [] }
      if (Array.isArray(ledger.transactions)) {
        const entry = { id: tx.id, title: getService(draft.service).payTitle, amount: tx.total, kind: `vas-${kind}`, at: new Date().toISOString(), source: draft.source ?? "wallet", detail: [tx.partyName, tx.partyDetail].filter(Boolean).join(" · ") }
        localStorage.setItem(PAYMENT_LEDGER_KEY, JSON.stringify({ ...ledger, balance: tx.balanceAfter, transactions: [entry, ...ledger.transactions.filter((item: { id: string }) => item.id !== tx.id)] }))
        window.dispatchEvent(new CustomEvent("vinclub:wallet-change", { detail: { balance: tx.balanceAfter } }))
      }
    } catch { /* Preview storage can be unavailable; the receipt still opens. */ }
    router.push("/vas/result", { kind, status: outcome, saved: draft.saved ? 1 : 0, tx: tx.id, back: draft.back })
  }, [draft, outcome, fee, balance, kind, router, insufficient])

  const topUp = React.useCallback(() => {
    close()
    /* Inside the host app the wallet top-up belongs to the host; standalone it is the Core Wallet top-up flow. */
    if (embedded && window.parent !== window) {
      let origin = window.location.origin
      try { if (document.referrer) origin = new URL(document.referrer).origin } catch { /* keep own origin */ }
      window.parent.postMessage({ type: "vsp:open", target: "deposit" }, origin)
    } else window.location.assign("/core-wallet/flows?flow=topup")
  }, [close, embedded])

  const overlay = draft && step ? <PaymentOverlay draft={draft} step={step} fee={fee} armed={armed} go={go} close={close} complete={complete} topUp={topUp} activated={activated} /> : null
  return { step, fee, total, balance, insufficient, start, close, overlay }
}

/** Component form of usePayment(): renders the open payment step, or nothing. */
export function PaymentSheet({ draft }: { draft: PaymentDraft | null | undefined }) {
  return <>{usePayment(draft).overlay}</>
}
