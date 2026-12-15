"use client"

import * as React from "react"
import { usePaymentAmountFeedback } from "@registry/hooks/use-payment-amount-feedback"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { Clock01Icon, SecurityCheckIcon } from "@hugeicons/core-free-icons"
import { PaymentHeaderRecipient } from "@vsp/design-system/components/composite/item-list/item-list"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { Keyboard } from "@vsp/design-system/components/composite/keyboard/keyboard"
import { PaymentNoteAction as NoteButton } from "@vsp/design-system/components/composite/payment-note/payment-note"
import { PayBill } from "@vsp/design-system/components/composite/pay-bill/pay-bill"
import { FundingSummary } from "@vsp/design-system/components/composite/funding-summary/funding-summary"
import { EarnOfferCard } from "./_earn-offer"
import { AmountInput } from "@vsp/design-system/components/composite/payment-amount/payment-amount"
import { CW } from "../_style"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { fundingYield, EarnFundingSheet } from "./_earn-funding"
import { cn } from "@core/lib/utils"
import { Phone, Footer, Button, TextButton, ContentSection, DetailsRows, SourceCards, SourcePicker, PaymentDetails, DraftHeader, Sheet, Notice, Identity, ContactIdentity, RECIPIENT_UNAVAILABLE, useWalletName , useEarnName } from "./_ui"
import { money, purposeTitle, SOURCES, sourceOptions, totalOf, valueOf, type Draft } from "./_model"
import type { ScreenProps } from "./_types"
import { transitionPayment } from "../_transaction-check"
import { PaymentAuthentication } from "../_payment-authentication"
import { HistoryKeyboard } from "./_history-keyboard"
import { AppSwitch, FaceIdHud } from "./_auth-layout"
import flowCss from "./flows.module.css"
import layout from "./money-screen.module.css"
import { MoneyV2, useAmountUi } from "./_money-v2"

/** Luồng Liên kết ngân hàng (phiếu link, D030): Nạp / Rút chưa có nguồn hoặc "Thêm ngân hàng liên kết" → danh sách ngân hàng (giữ draft để quay lại). */
const LINK_FLOW = "F26"
/** Slot tuỳ chọn của MoneyScreen chỉ Nạp / Rút ví bật (Chuyển tiền / QR / Sinh lời không đổi). */
export function fundingSlots(draft: Draft): Pick<MoneyScreenProps, "withdrawInfo" | "withdrawalConfirmation"> {
  /* user 02/12 "rút tiền có sheet confirm mà" — Figma k8O7 40035390:253536: Rút từ Sinh lời có sheet xác nhận (số tiền · Dịch vụ · Số tiền · Phí) trước Face ID.
     User 02/12 "làm hết đi": Rút ví cũng có sheet xác nhận (thay D029). */
  if (draft.product === "earn") return draft.purpose === "withdraw" ? { withdrawalConfirmation: true } : {}
  if (draft.purpose !== "topup" && draft.purpose !== "withdraw") return {}
  /* user 2026-11-19: bỏ hàng gợi ý số tiền (không yêu cầu) — D038. */
  return { withdrawInfo: draft.purpose === "withdraw", withdrawalConfirmation: draft.purpose === "withdraw" }
}


/** PRD_10 UC_1.1.5.1 · popup xác thực Techcombank trên màn số tiền: đếm ngược 03:00, về 00:00 → Nạp tiền thất bại. */
const APPROVAL_SECONDS = 180
function BankApprovalSheet({ bank, live, onClose, onOpen, onTimeout }: { bank: string; live: boolean; onClose: () => void; onOpen: () => void; onTimeout: () => void }) {
  const [count, setCount] = React.useState(APPROVAL_SECONDS)
  const timeoutRef = React.useRef(onTimeout)
  React.useEffect(() => { timeoutRef.current = onTimeout }, [onTimeout])
  React.useEffect(() => { const id = setInterval(() => setCount(n => Math.max(0, n - 1)), 1000); return () => clearInterval(id) }, [])
  React.useEffect(() => { if (count === 0 && live) timeoutRef.current() }, [count, live])
  const clock = `${Math.floor(count / 60).toString().padStart(2, "0")}:${(count % 60).toString().padStart(2, "0")}`
  return <Sheet onClose={onClose}>
    <div data-bank-approval className="flex flex-col items-center gap-[var(--vp-space-stack-lg)] text-center">
      <AppSwitch bank={bank} align="center" />
      <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">
        <p className="[font:var(--vp-type-title-m-weight)_var(--vp-type-title-m-size)/var(--vp-type-title-m-line-height)_var(--vp-type-title-m-family)] [letter-spacing:var(--vp-type-title-m-letter-spacing)] text-foreground">Vui lòng mở ứng dụng {bank} Mobile và thực hiện xác thực giao dịch</p>
        <p className="[font:var(--vp-type-body-s-weight)_var(--vp-type-body-s-size)/var(--vp-type-body-s-line-height)_var(--vp-type-body-s-family)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] text-foreground-secondary">Bạn cần xác nhận giao dịch trong ứng dụng ngân hàng để tiếp tục. Hãy mở ứng dụng và hoàn tất bước xác thực.</p>
      </div>
      <p className="[font:var(--vp-type-body-s-weight)_var(--vp-type-body-s-size)/var(--vp-type-body-s-line-height)_var(--vp-type-body-s-family)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] text-foreground" role="timer">Thời gian còn lại <span className="[font:var(--vp-type-title-xs-weight)_var(--vp-type-title-xs-size)/var(--vp-type-title-xs-line-height)_var(--vp-type-title-xs-family)] [letter-spacing:var(--vp-type-title-xs-letter-spacing)] text-foreground-info tabular-nums">{clock}</span></p>
    </div>
    <Button disabled={!count} onClick={onOpen}>Mở {bank} để xác thực</Button>
  </Sheet>
}

type MoneyScreenProps = Pick<ScreenProps, "scenario" | "draft" | "update" | "go" | "show" | "back" | "fund" | "home"> & {
  complete?: ScreenProps["complete"]
  toast?: ScreenProps["toast"]
  /** Rút (PRD_8 Hành trình C): dòng "Rút tối đa …đ" dưới số tiền. Mặc định tắt. */
  withdrawInfo?: boolean
  /** Techcombank: popup xác thực trên app ngân hàng nổi trên màn số tiền (thay màn chờ toàn màn). Mặc định tắt. */
  bankApproval?: boolean
  withdrawalConfirmation?: boolean
  transfer?: { onRecipient: () => void; onContinue: () => void }
  /** QR with a fixed amount (VNPAY / VietQR / chuyển tiền QR): same screen, keypad hidden (Figma). */
  fixedAmount?: boolean
  /** Open the "Nội dung chuyển tiền" sheet over this screen (Figma D1) — F18 note states. */
  noteSheet?: boolean
  /** Face ID nổi trên màn số tiền (state catalog): đang quét · sai lần 1 · sai lần 2 (Figma 40026645:184536 / 184539 / 184551). */
  fido?: "scan" | "retry" | "failed"
  /** Figma Handoff Smart OTP 40021115:13784: chưa bật sinh trắc (hoặc fallback) → bottom sheet "Nhập mã PIN Smart OTP" nổi trên màn giao dịch. */
  pinSheet?: "pin" | "pin-wrong"
  /** Sheet "Nguồn thanh toán" của Scan QR mở sẵn trên màn số tiền (F19 · Figma 40028124:19345 / 19348). */
  sourceSheet?: "bank" | "no-bank"
}

const QR_EXPIRY = "30/10/2026 16:30"
/** Scan QR amount screens (P2P F11/F12, VNPAY F15/F16, VietQR F17): back / đổi người nhận = quét lại ở máy quét F10. */
const QR_FLOWS = ["F11", "F12", "F15", "F16", "F17", "F30"]
const NOTE_DEFAULT = "NGUYEN VAN AN chuyen tien"
const NOTE_LONG = "Nguyen Van An chuyen tien an trua va ca phe ngay thu sau. Cam on ban!"
function noteSeed(variant: string, current: string, max: number) {
  if (["empty", "error"].includes(variant)) return ""
  if (variant === "long") return NOTE_LONG.slice(0, max)
  if (variant === "limit") return (NOTE_LONG + " " + NOTE_LONG + " " + NOTE_LONG).slice(0, max)
  if (variant === "default") return NOTE_DEFAULT
  if (variant === "filled") return "Tra tien an trua thu sau"
  return current
}

export function MoneyScreen(p: MoneyScreenProps) {
  const { scenario: s, draft, update } = p
  const amountUi = useAmountUi()
  const router = useRouter()
  const reviewQuery = useSearchParams()
  // Card và heo Sinh lời dùng cùng hạng đã xác nhận như Ví của tôi; mặc định Cơ bản khi chưa có hạng.
  const rankParam = reviewQuery.get("earnTier")
  const earnRank = rankParam === "companion" || rankParam === "priority" || rankParam === "privilege" ? rankParam : "base"
  const funding = draft.purpose === "topup" || draft.purpose === "withdraw"
  /* user 2026-11-27 "nạp rút phải đồng bộ nạp rút hiện tại": Sinh lời dùng cùng khối FundingSummary như ví — số dư sinh lời, không toggle (earnToggle loại product earn). */
  const compactFunding = funding
  const [overlay, setOverlay] = React.useState<"source" | "kyc-required" | "link-required" | "details" | "note" | "confirm" | "earn-info" | null>(draft.customerLevel === 1 ? "kyc-required" : draft.customerLevel === 2 ? "link-required" : reviewQuery.get("earnDetails") === "1" && draft.purpose === "topup" ? "earn-info" : p.withdrawalConfirmation && reviewQuery.get("confirm") === "1" ? "confirm" /* 02/12: sheet xác nhận chỉ mở khi bấm Tiếp tục; confirm=1 để chụp case */ : reviewQuery.get("kb") === "note" ? "note" : reviewQuery.get("kb") === "source" ? "source" /* Huy 08/12: case bàn phím tự đóng khi mở sheet nội dung / nguồn tiền */ : p.noteSheet ? "note" : s.variant === "fee-sheet" || s.variant === "foreign-sheet" ? "details" : s.variant === "no-linked" ? "link-required" : s.variant === "account-list" || s.variant.startsWith("source-states") || p.sourceSheet ? "source" : null)
  const [dismissed, setDismissed] = React.useState(false)
  /* user 2026-11-17: "Vượt hạn mức" opens only when the CTA is tapped (the inline error shows first). */
  const [limitShown, setLimitShown] = React.useState(false)
  const [edited, setEdited] = React.useState(false)
  /* F18 note sheet (Figma k8O7 40030173:238077/238084, 40026645:219962/219995): đang sửa nội dung đã có · nội dung dài đang nhập
     · đạt giới hạn (bank 70 / ví 160) thì ngừng nhập, không báo lỗi · QR chưa có nội dung → mặc định "{tên} chuyen tien". */
  /* PRD Quét QR (Nội dung chuyển tiền → Napas/Bank): tối đa 25 ký tự, chặn gõ thêm, dán chuỗi dài tự cắt còn 25, không báo lỗi.
     user 2026-11-17 "ưu tiên theo PRD" (Figma ghi bank 70 / ví 160). Ngoài QR giữ 70 / 160. */
  /* Reviewer QD-vn1-open-empty (26/11): ghi chú thanh toán merchant tối đa 50 ký tự, không bắt buộc. */
  const noteMax = draft.purpose === "merchant" ? 50 : QR_FLOWS.includes(s.flowId) && !funding ? 25 : draft.bank === "VinPay" ? 160 : 70
  const [note, setNote] = React.useState(p.noteSheet ? noteSeed(s.variant, draft.note, noteMax) : draft.note)
  const fixed = (s.flowId === "F11" && !s.id.startsWith("live")) || !!p.fixedAmount
  const isLoading = s.variant === "loading" && !edited
  const qrFlow = QR_FLOWS.includes(s.flowId) && !funding
  const vnpay = s.flowId === "F15" || s.flowId === "F16"
  /* Figma 40030343:284965 / 40033287:360684: QR có số tiền → dòng "Thời hạn thanh toán" ngay trên CTA. */
  /* Reviewer QD-fixed-wallet (26/11): QR chuyển tiền (ví / ngân hàng) không có thời hạn → chỉ QR merchant hiện dòng hết hạn. */
  const qrExpiry = qrFlow && fixed && draft.currency === "VND" && draft.purpose === "merchant"
  /* user 2026-11-18: thời hạn QR = InformMessage secondary dưới ghi chú (thay dòng chữ + đồng hồ). Dùng chung màn cũ và màn số tiền mới
     (Scan QR 10/12: màn mới mất dòng "Thời hạn thanh toán" ở QD-qr-confirm, QD-vn1-insufficient → truyền vào slot extra dưới số tiền / phí). */
  const qrExpiryNode = qrExpiry ? <div data-qr-expiry className="w-full self-stretch px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-md)]"><InformMessage hierarchy="secondary" icon={/* user 2026-11-19: đồng hồ glass 3D thay icon nét */ <ImageFrame src="/core-wallet/qr-pay/timer-glass.webp" alt="" className="size-full shrink-0 bg-transparent" /* Reviewer QD-vn1-insufficient (30/11) "đồng hồ lỗi": ảnh 24px tràn ô icon 18px → lệch xuống; ảnh lấp đúng ô icon */ />} body={s.flowId === "F30" ? `Thời hạn thanh toán ${QR_EXPIRY}` /* PO QD-qr-confirm 05/12 (v.thanhmt12): V-Smart QR của cổng ghi "Thời hạn thanh toán DD/MM/YYYY HH:MM" */ : `Mã QR hết hạn lúc ${QR_EXPIRY.split(" ")[1]} ${QR_EXPIRY.split(" ")[0]}` /* Reviewer QD-vn1-fixed (26/11): "16:30 30/10/2026", không dấu phẩy */} /></div> : null
  const onQrBack = qrFlow ? () => p.go("F10", 0, false) : p.back
  const injectedError = !edited && ["min", "max", "daily", "monthly"].includes(s.variant)
  /* Figma wROJ8 C2/C3 (user 2026-11-17: PRD không ghi → theo Figma): QR vượt hạn mức ngày/tháng = dialog "Thông báo" khi bấm CTA, không lỗi inline. */
  /* PO CD-amount-daily/monthly + CD-amount-bank-daily/monthly (nhidny2 03/12 "khôi phục về dạng popup"): Chuyển tiền ví / ngân hàng vượt hạn mức ngày/tháng
     cũng là dialog "Thông báo" như Figma k8O7 40027734:253572 ("Bạn đã vượt quá hạn mức giao dịch trong ngày" · Đóng), không lỗi inline. */
  const qrLimit = (QR_FLOWS.includes(s.flowId) || draft.purpose === "transfer") && draft.purpose !== "topup" && draft.purpose !== "withdraw" && !edited && ["daily", "monthly"].includes(s.variant)
  const amount = Number(draft.amount || 0)
  /* R18 + PRD Nạp/Rút: tối thiểu 10.000đ, tối đa 100.000.000đ mỗi giao dịch (Chuyển/QR giữ mốc fixture 50.000.000đ); ngày/tháng kèm hạn mức còn lại.
     Mọi lỗi số tiền báo dưới ô số tiền, CTA tắt, không dialog. Hạn mức còn lại là số liệu fixture. */
  const minAmount = 10_000, maxAmount = funding ? 100_000_000 : 50_000_000
  const limitLeft = draft.depositDailyRemaining ?? (s.variant === "monthly" ? 300_000 : 200_000)
  /* PRD_10 bảng hạn mức (Nạp tháng "không giới hạn với điều kiện đảm bảo sức chứa ví"): số dư ví sẽ vượt hạn mức → đỏ ngay, nút khoá. */
  const walletCapacity = draft.purpose === "topup" && draft.walletCapacityRemaining !== undefined && valueOf(draft) > draft.walletCapacityRemaining
  const dailyExceeded = draft.purpose === "topup" && draft.depositDailyRemaining !== undefined && valueOf(draft) > draft.depositDailyRemaining
  const error = amount > 0 && valueOf(draft) < minAmount ? `Hạn mức tối thiểu cho một giao dịch là ${money(minAmount)}đ` : valueOf(draft) > maxAmount ? `Hạn mức tối đa cho một giao dịch là ${money(maxAmount)}đ` : walletCapacity ? "Giao dịch không thể thực hiện do số dư ví đã vượt quá hạn mức cho phép" : (dailyExceeded || (injectedError && !funding)) && !qrLimit ? `Vượt hạn mức trong ${s.variant === "monthly" ? "tháng" : "ngày"}. Hạn mức còn lại: ${money(limitLeft)}đ` : undefined
  // Nạp/Rút qua ngân hàng có thể đi thẳng vào/ra Số dư sinh lời (toggle, mặc định tắt = số dư ví).
  const viaEarn = funding && draft.product !== "earn" && !!draft.viaEarn
  /* Toggle "Nạp vào Sinh lời" chỉ có ở tab Nạp của ví (không phải sản phẩm Sinh lời, không phải màn tiền điều kiện). */
  /* PO 745ca069 (v.aintn2, ND-deposit-ready): "Không đăng ký Sinh lời thì có hiện dòng Nhận thêm +78đ/ngày không?" → Không.
     Khối "Nạp vào Sinh lời / Nhận thêm …/ngày" chỉ có khi đã đăng ký Sinh lời; chưa đăng ký (?earn=off) thì màn Nạp tiền như ví thường, lời mời bật Sinh lời ở Tiện ích / Ví của tôi. */
  const earnRegistered = reviewQuery.get("earn") !== "off"
  const earnToggle = draft.purpose === "topup" && draft.product !== "earn" && earnRegistered
  const earnBalanceCard = viaEarn || draft.product === "earn"
  const available = (draft.product === "earn" || viaEarn) && draft.purpose === "withdraw" ? draft.earnBalance ?? 0 : sourceOptions(draft).find(source => source.id === draft.source)?.balance ?? draft.walletBalance
  const insufficient = (draft.source === "wallet" || draft.source === "earn" || draft.purpose === "withdraw") && totalOf(draft) > available
  /* user 02/12 "nạp ko đủ số dư thì auto chọn method khác": Nạp vào Sinh lời mà ví VinPay không đủ → tự chọn nguồn kế tiếp còn dùng được (ngân hàng liên kết). */
  const autoSource = draft.product === "earn" && draft.purpose === "topup" && draft.source === "wallet" && totalOf(draft) > available
    ? sourceOptions(draft).find(o => o.id !== "wallet" && !("status" in o && o.status) && (o.balance === undefined || o.balance >= totalOf(draft)))?.id : undefined
  React.useEffect(() => { if (autoSource) update({ source: autoSource }) }, [autoSource]) // eslint-disable-line react-hooks/exhaustive-deps
  // Rút: nguồn tiền là số dư (ví/sinh lời), đổi ngân hàng nhận không giải quyết được thiếu số dư → khoá CTA thay vì mở picker "Rút tiền về".
  const withdrawShort = insufficient && draft.purpose === "withdraw"
  const earnShort = (draft.product === "earn" || viaEarn) && draft.purpose === "withdraw"
  const inlineInsufficient = ["insufficient-inline", "insufficient"].includes(s.variant) && !edited
  /* Review ND-withdraw-insufficient: "Không đủ số dư" + Nạp thêm (and the red source card) only exist when the paying
     source card is the VinPay balance (ví / sinh lời). A bank card never shows it — Rút lists the receiving banks, so a
     wallet shortfall there is an amount error under the balance chip instead. */
  const balanceShort = (insufficient || inlineInsufficient) && draft.purpose !== "withdraw" && (draft.source === "wallet" || draft.source === "earn")
  const shortText = draft.purpose === "withdraw" ? (earnShort ? "Số dư sinh lời không đủ" : "Số dư ví không đủ để rút số tiền này") : draft.source === "earn" ? "Số dư sinh lời không đủ để thanh toán" : "Số dư ví không đủ để thanh toán"
  const amountError = error ?? (withdrawShort || (inlineInsufficient && draft.purpose === "withdraw") || balanceShort ? shortText : undefined)
  /* Tờ hoá đơn (user 2026-11-19 "apply vào scan QR"): không tính phí realtime — gõ xong dừng 0,9s mới hỏi phí (skeleton 0,6s) rồi hiện
     Phí + Tổng. Chưa nhập / số tiền sai hạn mức → ẩn nhưng giữ chỗ (nội dung bên dưới không giật). Thiếu số dư vẫn hiện tổng. */
  /* QR có sẵn số tiền: tờ hoá đơn luôn hiện (số tiền là một dòng của nó); sai hạn mức thì Phí + Tổng thành "—". */
  const billValid = valueOf(draft) > 0 && (!error || fixed)
  const { bill, minimumSettled: minStale } = usePaymentAmountFeedback(draft.amount, billValid, !fixed && amount > 0 && valueOf(draft) < minAmount, { edited, loading: isLoading })
  /* Nạp: ngân hàng nguồn đang gián đoạn — thẻ nguồn đỏ (SourceCards invalid) + dòng báo; đổi sang ngân hàng khác thì hết lỗi. */
  const sourceDown = s.variant === "source-error" && draft.source === "bank"
  /* Rút/Nạp khi chưa liên kết ngân hàng: sheet "Rút tiền về" chỉ còn lối Thêm ngân hàng liên kết. */
  const noLinked = s.variant === "no-linked" || draft.customerLevel === 2
  const needsKyc = draft.customerLevel === 1
  /* Nạp/Rút giữ chung một MoneyScreen khi đổi state (key "funding-amount"): mở lại sheet / dialog của state mới. */
  React.useEffect(() => { setDismissed(false); setLimitShown(false); if (["no-linked", "account-list"].includes(s.variant)) setOverlay(s.variant === "no-linked" ? "link-required" : "source") }, [s.id, s.variant])
  /* R18: không đủ số dư không còn là dialog. Dialog chỉ còn cho người nhận không hợp lệ / QR đã thanh toán. */
  const overLimit = funding && (valueOf(draft) > maxAmount || dailyExceeded)
  const limitDialog = overLimit && limitShown
  const modal = limitDialog || (!dismissed && (qrLimit || ["recipient-error", "recipient-capacity", "qr-paid", "qr-expired"].includes(s.variant)))
  /* VietQR global (Figma k8O7 40052173:138476): LAK/VND switch above the amount. A QR that fixes the LAK amount
     (WIP wROJ 40025674:52206) has no switch: amount in LAK + "≈ …đ" only. */
  const foreignQr = s.variant.startsWith("foreign") && !fixed
  const switchCurrency = (next: string) => { if (next === draft.currency) return; const n = Number(draft.amount || 0); update({ currency: next as "VND" | "LAK", amount: n ? String(next === "VND" ? Math.round(n * draft.rate) : Math.round(n / draft.rate)) : "" }) }
  /* Device authentication overlays the transaction. Funding follows its bank-specific branch;
     Smart OTP remains a method, not an extra mandatory step after every successful Face ID. */
  const [fido, setFido] = React.useState<"scan" | "done" | "retry" | "failed" | null>(p.fido ?? null)
  const fidoTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useEffect(() => () => { if (fidoTimer.current) clearTimeout(fidoTimer.current) }, [])
  const toSmartOtp = () => p.transfer ? p.transfer.onContinue() : transitionPayment(() => p.show("otp", "smart"), "entry")
  /* D031 (PRD Soft OTP v63): Nạp / Rút ví đi Face ID → Smart OTP dùng chung (như QR) → rồi mới tới bước ngân hàng (afterAuthentication:
     Napas webview · popup Techcombank · Rút → kết quả). Chưa kích hoạt Smart OTP → luồng kích hoạt. Chỉ Auto topup (F04, đã rút khỏi flow) giữ nhánh cũ. */
  const fundingWithoutSmartOtp = draft.product !== "earn" && draft.origin === "F04"
  const afterDeviceAuthentication = () => {
    if (!fundingWithoutSmartOtp) { toSmartOtp(); return }
    if (draft.origin === "F01") p.show("otp", "empty")
    else if (draft.origin === "F02") p.show("bank-handoff", "countdown")
    else if (p.complete) p.complete("success")
    else p.show("result", "success")
  }
  const scanFaceId = () => {
    if (!fundingWithoutSmartOtp && draft.smartOtpActive === false) { p.show("activation", "default"); return }
    if (fidoTimer.current) clearTimeout(fidoTimer.current)
    setFido("scan")
    fidoTimer.current = setTimeout(() => { setFido("done"); fidoTimer.current = setTimeout(() => { setFido(null); afterDeviceAuthentication() }, 1150 /* check hiện → ẩn → island co về đúng island (qr-pay.module.css .fidoPill[data-done], 1,1s) */) }, 1100)
  }
  const [pinSheet, setPinSheet] = React.useState(p.pinSheet ?? null)
  /* Techcombank (PRD_10): popup trên màn số tiền; Mở app → quay lại chưa có callback → hỏi đã hoàn tất xác thực chưa. */
  const approvalBank = SOURCES.find(x => x.id === draft.source && x.bank)?.name ?? "Techcombank"
  const [approval, setApproval] = React.useState<"open" | "ask" | null>(p.bankApproval ? "open" : null)
  const approvalTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useEffect(() => () => { if (approvalTimer.current) clearTimeout(approvalTimer.current) }, [])
  const finish = (status: "success" | "failed") => p.complete ? p.complete(status) : p.show("result", status)
  const approvalNode = approval === "ask" ? <Notice iconType="none" title={`Bạn đã hoàn tất xác thực trên ${approvalBank} Mobile?`} description="Chỉ tiếp tục khi bạn đã hoàn tất xác thực." action="Đã xác thực" onAction={() => { setApproval(null); finish("success") }} secondary="Chưa xác thực" onSecondary={() => { setApproval(null); p.home() }} onClose={() => setApproval("open")} />
    : approval === "open" ? <BankApprovalSheet bank={approvalBank} live={s.id.startsWith("live")} onClose={() => p.bankApproval ? p.back() : setApproval(null)} onTimeout={() => { setApproval(null); finish("failed") }}
        onOpen={() => { p.toast?.(`Đang mở ứng dụng ${approvalBank}`); if (approvalTimer.current) clearTimeout(approvalTimer.current); approvalTimer.current = setTimeout(() => setApproval("ask"), 1200) }} />
    : null
  const fidoNode = fido === "scan" || fido === "done" ? <FaceIdHud done={fido === "done"} />
    : pinSheet ? <SmartPinSheet wrong={pinSheet === "pin-wrong"} onClose={() => setPinSheet(null)} onDone={() => { setPinSheet(null); toSmartOtp() }} />
    : fido === "retry" ? <Notice iconType="none" layout="vertical" title="Không nhận diện được khuôn mặt" description="Vui lòng thử lại." action="Thử lại Face ID" onAction={scanFaceId} secondary="Hủy" onSecondary={() => setFido(null)} onClose={() => setFido(null)} />
    : fido === "failed" ? <Notice iconType="error" title="Không nhận diện được khuôn mặt" description="Bạn đã thử Face ID 2 lần chưa thành công. Vui lòng nhập mã PIN Smart OTP để tiếp tục." action="Nhập mã PIN" onAction={() => { setFido(null); toSmartOtp() }} onClose={() => setFido(null)} />
    : null
  const hasOverlay = !!overlay || modal || !!fido || !!approval
  const changeAmount = (next: string) => { setDismissed(false); setEdited(true); update({ amount: next.replace(/\D/g, "").slice(0, 12) }) }
  const key = (value: string) => changeAmount(value === "del" ? draft.amount.slice(0, -1) : draft.amount === "0" ? value : draft.amount + value)
  const requiredNote = draft.purpose === "transfer"
  const continuePayment = () => {
    if (bill !== "shown") return
    if (overLimit) { setLimitShown(true); return }
    if (qrLimit) { setDismissed(false); return }
    if (amountError || noLinked || needsKyc || sourceDown) return
    if (insufficient) { setDismissed(false); setOverlay("source"); return }
    /* Phiếu deposit 2026-11-19 (MOM review, D029): Rút gộp nhập số tiền + xác nhận — bấm "Rút tiền" xác thực thẳng, không sheet xác nhận. */
    if (draft.purpose === "withdraw" && p.withdrawalConfirmation) setOverlay("confirm")
    else scanFaceId()
  }
  /* Figma k8O7 40032956:295558: VNPAY "đã thanh toán" dialog sits over the payment screen; Đã hiểu → back to the scanner. */
  const modalContent = limitDialog ? { title: "Vượt hạn mức giao dịch", description: error, action: "Đã hiểu", iconType: "none" as const, onAction: () => setLimitShown(false) } : s.variant === "qr-paid" ? { title: "Mã QR đã được thanh toán", description: "Mã QR này đã được thanh toán thành công trước đó. Vui lòng kiểm tra và thử lại.", action: "Đã hiểu", onAction: () => p.go("F10", 0, false) }
    /* Reviewer QD-vnpay-paid-open (26/11): thêm trường hợp mã QR đã hết hạn (copy reviewer). */
    : s.variant === "qr-expired" ? { title: "Mã QR đã hết hạn", description: "Thời hạn thanh toán của mã QR này đã kết thúc. Vui lòng kiểm tra và thử lại.", action: "Đã hiểu", onAction: () => p.go("F10", 0, false) }
    /* Chuyển tiền (Figma 40027734:253570 / 248372, "Lỗi khác"): thông báo thuần "Thông báo", không icon (R10), nút Đóng. QR giữ RECIPIENT_UNAVAILABLE. */
    : qrLimit ? { title: "Thông báo", description: `Bạn đã vượt quá hạn mức giao dịch trong ${s.variant === "monthly" ? "tháng" : "ngày"}`, action: qrFlow ? "Đã hiểu" : "Đóng", iconType: "none" as const, onAction: () => setDismissed(true) }
    /* Figma wROJ8 C2/C3 "Lỗi khác" (QR): "Ví người nhận …" + Đã hiểu. */
    /* PRD 9 Edge case (đối chiếu 2026-11-19): ví → ví, kiểm số dư ví nhận TRƯỚC khi thực hiện giao dịch; vượt sức chứa → không giao dịch. */
    : s.variant === "recipient-capacity" ? { title: "Thông báo", description: "Người nhận đang có số dư ví vượt quá hạn mức cho phép", action: "Đã hiểu", iconType: "none" as const, onAction: () => setDismissed(true) }
    /* Reviewer QD-vn1-ineligible (26/11): merchant không nhận nguồn tiền nào của khách. */
    : s.variant === "recipient-error" && qrFlow && draft.purpose === "merchant" ? { title: "Thông báo", description: "Đơn vị chấp nhận thanh toán này hiện chưa hỗ trợ các nguồn thanh toán đang có của bạn.", action: "Đã hiểu", iconType: "none" as const, onAction: () => setDismissed(true) }
    : s.variant === "recipient-error" && qrFlow ? { title: "Thông báo", description: "Ví người nhận đang không đáp ứng điều kiện nhận tiền. Vui lòng thử lại sau.", action: "Đã hiểu", iconType: "none" as const, onAction: () => setDismissed(true) }
    : s.variant === "recipient-error" ? (draft.purpose === "transfer" ? { title: "Thông báo", description: "Vì người nhận đang không đáp ứng điều kiện nhận tiền. Vui lòng thử lại sau.", action: "Đóng", iconType: "none" as const, onAction: () => setDismissed(true) } : { ...RECIPIENT_UNAVAILABLE, onAction: () => setDismissed(true) })
    : { title: "Đã đạt hạn mức giao dịch", description: s.variant === "monthly" ? "Bạn đã vượt quá hạn mức giao dịch trong tháng. Vui lòng thử lại vào kỳ tiếp theo." : "Bạn đã vượt quá hạn mức giao dịch trong ngày. Vui lòng thử lại sau.", action: "Đã hiểu", onAction: () => setDismissed(true) }
  /* VNPAY QR Type 4 (Figma 0NxS 40018601:53497 / 40018649:29118): fixed-amount confirm lists the QR data instead of a note row. */
  /* Figma 40033287:360684 / 357514: Type 4 không còn bảng Dịch vụ/Thời hạn/Phí/Mô tả — mô tả là dòng ghi chú, thời hạn ở trên CTA. */
  /* Figma 40050945:146877 "Chi tiết phí" VietQR: từng khoản phí + Tổng phí, nút Đóng. */
  const partnerFee = Math.round(draft.fee * 0.4 / 100) * 100
  const walletLabel = useWalletName()
  const close = () => setOverlay(null)
  /* Figma k8O7 40035441:57008 / 62296 "Confirm payment" (Rút): sheet header chỉ có X · "Rút tiền" Title/M + số tiền Heading/M
     · divider · Dịch vụ / Số tiền / Phí dịch vụ (Miễn phí = success) · divider · CTA "Xác nhận giao dịch". */
  const overlayNode = overlay === "kyc-required" ? <Notice iconType="none" title="Xác thực tài khoản" description="Bạn cần xác thực tài khoản để nạp hoặc rút tiền." action="Xác thực ngay" onAction={() => router.push("/driver-care/ekyc?lv=l1")} secondary="Để sau" onSecondary={close} onClose={close} />
    : overlay === "link-required" ? <Notice iconType="none" title="Liên kết ngân hàng" description="Bạn cần liên kết tài khoản ngân hàng để nạp hoặc rút tiền." action="Thêm ngân hàng" onAction={() => p.go(LINK_FLOW, 0, true)} secondary="Để sau" onSecondary={close} onClose={close} />
    : overlay === "confirm" ? <Sheet onClose={close}>
      <div className="flex flex-col gap-[var(--vp-space-stack-sm)]"><p className="[font:var(--vp-type-title-m-weight)_var(--vp-type-title-m-size)/var(--vp-type-title-m-line-height)_var(--vp-type-title-m-family)] [letter-spacing:var(--vp-type-title-m-letter-spacing)] text-foreground">{draft.product === "earn" ? "Rút tiền từ Sinh lời" : "Rút tiền"}</p><p className="[font:var(--vp-type-heading-m-weight)_var(--vp-type-heading-m-size)/var(--vp-type-heading-m-line-height)_var(--vp-type-heading-m-family)] [letter-spacing:var(--vp-type-heading-m-letter-spacing)] text-foreground tabular-nums">{money(totalOf(draft))}đ</p></div>
      <Divider lineStyle="dash" />
      <DetailsRows rows={[{label:"Dịch vụ",value:"Rút tiền"},...(viaEarn ? [{label:"Rút từ",value:"Số dư sinh lời"}] : []),{label:"Số tiền",value:`${money(amount)}đ`},{label:"Phí dịch vụ",value:draft.fee ? `${money(draft.fee)}đ` : <span className="text-foreground-success">Miễn phí</span>}]}/>
      <Divider lineStyle="dash" />
      <Button isLoading={fido === "scan" || fido === "done" /* Huy 10/12 "lúc đang faceID phải loading button" */} disabled={!!amountError || insufficient || noLinked || sourceDown} onClick={() => { if (amountError || insufficient || noLinked || sourceDown || fido) return; scanFaceId() }}>Xác thực giao dịch</Button></Sheet>
    : overlay === "earn-info" ? <EarnFundingSheet onClose={close} />
    : overlay === "source" ? <SourcePicker draft={draft} update={update} onClose={close} onTopup={p.fund} onAddLink={funding ? () => p.go(LINK_FLOW, 0, true) : undefined} noLinked={noLinked} qrSheet={p.sourceSheet} expanded={p.sourceSheet === "no-bank"} />
    : overlay === "details" && draft.purpose === "merchant" && draft.currency === "VND" ? <Sheet onClose={close}>
        <DetailsRows rows={draft.fee ? [{ label: `Phí dịch vụ ${walletLabel}` /* GSM ghi V-Smart (Huy 10/12, _brand-name) */, value: `${money(draft.fee - partnerFee)}đ` }, { label: "Phí thu hộ đối tác", value: `${money(partnerFee)}đ` }] : [{ label: "Phí giao dịch", value: <span className="text-foreground-success">Miễn phí</span> }]} />
        <Divider lineStyle="dash" />
        <div className="flex items-center justify-between gap-[var(--vp-space-stack-lg)]"><span className="[font:var(--vp-type-body-m-weight)_var(--vp-type-body-m-size)/var(--vp-type-body-m-line-height)_var(--vp-type-body-m-family)] [letter-spacing:var(--vp-type-body-m-letter-spacing)] text-foreground">Tổng phí</span><span className="[font:var(--vp-type-title-l-weight)_var(--vp-type-title-l-size)/var(--vp-type-title-l-line-height)_var(--vp-type-title-l-family)] [letter-spacing:var(--vp-type-title-l-letter-spacing)] text-foreground tabular-nums">{money(draft.fee)}đ</span></div>
        <Button variant="secondary" onClick={close}>Đóng</Button></Sheet>
    : overlay === "details" ? <PaymentDetails draft={draft} onClose={close} />
    /* user 2026-11-17: tiêu đề sheet và nhãn ô không trùng chữ — nhãn ô là "Nội dung". */
    : overlay === "note" ? <Sheet title={draft.purpose === "merchant" ? "Ghi chú thanh toán" : "Nội dung chuyển tiền"} onClose={close}>{/* user 2026-11-18: nội dung chuyển tiền = TextField một dòng, không phải TextArea. Reviewer QD-vn1-open-empty (26/11): merchant = "Ghi chú thanh toán" / nhãn "Ghi chú". */}<TextField label={draft.purpose === "merchant" ? "Ghi chú" : "Nội dung"} value={note} onChange={e => setNote(e.target.value)} maxLength={noteMax} autoFocus error={requiredNote && !note.trim() ? "Nội dung chuyển tiền là bắt buộc" : undefined}
        helpText={note.length >= noteMax ? `Đã đạt tối đa ${noteMax} ký tự` : undefined} /><Button disabled={requiredNote && !note.trim()} onClick={() => { update({ note: note.trim() }); close() }}>Lưu</Button><div className={flowCss.noteKeyboard}><HistoryKeyboard onKey={k => setNote(v => (k === "delete" ? v.slice(0, -1) : v + k).slice(0, noteMax))} onSubmit={() => { if (requiredNote && !note.trim()) return; update({ note: note.trim() }); close() }} onAccessory={() => {}} /></div></Sheet>
    : modal ? <Notice {...modalContent} onClose={() => setDismissed(true)} /> : null

  /* Figma 23148: insufficient balance shows the red notice and disables the CTA (pick another source or Nạp thêm). */
  /* QR có bàn phím: dòng Tổng thanh toán nằm trong khối dưới (ngay trên CTA) để bàn phím không che (verify V1). */
  /* user 2026-11-18 chọn "A · Bản cũ Core Wallet": Tổng thanh toán + "Bao gồm phí … / Miễn phí giao dịch" nằm ngay trên CTA, mọi luồng. */
  /* user 2026-11-19 (bản nháp "Số tiền và Tổng thanh toán"): Phí + Tổng rời khỏi khối trên CTA, vào tờ hoá đơn ngay dưới số tiền. */
  const lak = draft.currency === "LAK"
  const billRows = [
    ...(fixed ? [{ label: "Số tiền", value: `${money(amount)}${lak ? " LAK" : "đ"}`, strong: true }] : []),
    ...(lak ? [{ label: "Tỷ giá", value: `1 LAK = ${money(draft.rate)}đ` }, { label: "Số tiền quy đổi", value: `${money(valueOf(draft))}đ` }] : []),
    /* Reviewer QD-fixed-min (23/11) "không đồng nhất với case có bàn phím": số tiền cố định sai hạn mức → không tính phí, bỏ dòng
       Phí GD và khối Tổng số tiền (case bàn phím cũng không hiện), chỉ còn Số tiền + lỗi hạn mức. */
    ...(fixed && error ? [] : [{ label: lak ? "Phí dịch vụ" : "Phí giao dịch", value: draft.fee ? `${money(draft.fee)}đ` : <span className="text-foreground-success">Miễn phí</span> }]),
  ]
  const billTotal = fixed && error ? null : { label: draft.purpose === "merchant" ? "Tổng thanh toán" : "Tổng số tiền" /* user 2026-11-19 "đừng viết tổng chuyển tổng nạp, viết chung là Tổng số tiền"; chỉ thanh toán merchant là "Tổng thanh toán" */, value: `${money(totalOf(draft))}đ` }
  const amountLabel = draft.purpose === "topup" ? "Số tiền nạp" : draft.purpose === "withdraw" ? "Số tiền rút" : "Số tiền" /* user 2026-11-19: Chuyển tiền / QR / merchant đều ghi "Số tiền" */
  /* Dòng lỗi dưới số tiền: khi tờ hoá đơn đang ẩn thì chồng lên chỗ trống của nó (không đẩy nội dung). */
  /* Nạp/Rút có dòng "Số dư ví" ngay dưới số tiền: dòng lỗi thay đúng chỗ dòng đó (cùng cao 24px) thay vì chồng lên nó. */
  const errorOverlay = bill === "hidden" && !funding
  /* user 2026-11-19 "hạn mức tối thiểu ko cần hiện, UX ko tốt": đang gõ dở dưới tối thiểu → gợi ý xám "Tối thiểu …đ", nút vẫn khoá;
     ngừng gõ 2s mới chuyển đỏ. Vượt tối đa / hạn mức / thiếu số dư vẫn đỏ ngay. QR có sẵn số tiền (không sửa được) vẫn đỏ. */
  const belowMin = !fixed && amount > 0 && valueOf(draft) < minAmount
  /* Reviewer QD-open-max / QD-vn1-max (26/11) "thiếu hạn mức tối thiểu": state review "min" hiện lỗi đỏ ngay (không chờ gõ). */
  const minHint = belowMin && !minStale && !(injectedError && s.variant === "min")
  /* user 2026-11-19 "ko viết tối thiểu helptext": đang gõ dở dưới tối thiểu thì KHÔNG hiện dòng gợi ý (nút vẫn khoá); ngừng gõ 2s mới hiện lỗi đỏ. */
  /* Reviewer QD-open-min / QD-vn1-min (26/11): QR thiếu số dư ví → hiện "Số dư ví không đủ để thanh toán" + Nạp thêm (cùng copy luồng Nạp/Chuyển). */
  const amountErrorNode = amountError && !minHint && !(balanceShort && !error && !qrFlow) ? <div className={cn(layout.amountError, errorOverlay && layout.errorOverlay)}>{/* Chữ + TextButton cùng dòng: cùng cỡ chữ (TextButton 20 ↔ body-s), căn baseline — lint inline-text-action. */}<p id="payment-amount-error" role="alert" className={layout.errorText}>{amountError}</p>{balanceShort && !error && <TextButton size="20" onClick={p.fund}>Nạp thêm</TextButton>}</div> : null
  /* CTA: Nạp theo PRD "Xác thực giao dịch"; Rút "Tiếp tục" (mở sheet xác nhận); Chuyển/QR theo Figma "Xác nhận giao dịch", có phí thì kèm tổng. */
  /* user 2026-11-17: the CTA never carries the amount ("Xác nhận giao dịch • 6.655đ" removed everywhere); the total sits in the fee rows. */
  /* Benchmark VietQRPay (user 2026-11-19 "thử sửa từ UI này"): nhãn nút theo đúng loại giao dịch — trả cửa hàng = "Thanh toán", không dùng chung "Xác nhận giao dịch". Rút giữ "Tiếp tục" (mở sheet xác nhận). */
  /* Phiếu deposit 2026-11-19: Rút gộp màn xác nhận → nút ghi đúng loại giao dịch "Rút tiền" (D013). Còn sheet xác nhận cũ thì "Tiếp tục". */
  /* Reviewer QD-open-empty + QD-vn1-open-empty (26/11): QR (chuyển tiền + merchant) bấm là xác thực ngay → "Xác thực giao dịch" như app độc lập. */
  const ctaLabel = qrFlow ? "Xác thực giao dịch" : draft.purpose === "withdraw" ? (p.withdrawalConfirmation ? "Tiếp tục" : "Rút tiền") : draft.purpose === "topup" ? "Nạp tiền" : draft.purpose === "merchant" ? "Thanh toán" : "Chuyển tiền"
  const ctaDisabled = bill !== "shown" || !amount || noLinked || needsKyc || (!!error && (funding || !overLimit)) || insufficient || inlineInsufficient || sourceDown || isLoading || withdrawShort || (draft.product === "earn" && insufficient) || Boolean(p.transfer && !draft.note.trim())
  // Keep funding choices above the CTA; the amount and bill may scroll on short screens.
  const footer = <>
      {(draft.purpose === "transfer" || qrFlow) && <NoteButton labeled text={draft.note} placeholder={draft.purpose === "merchant" ? "Nhập ghi chú" : undefined} onEdit={() => { setNote(draft.note); setOverlay("note") }} />}
      {/* Figma 40032883:144846: đang kiểm tra phí → che cả hàng Nguồn thanh toán. */}
      {isLoading && qrFlow ? <div className="px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-md)] flex flex-col gap-[var(--vp-space-stack-md)]" role="status" aria-label="Đang tải nguồn thanh toán"><Skeleton width={140} height={20} /><div className="flex gap-[var(--vp-space-inline-md)]"><Skeleton variant="card" width={144} height={56} /><Skeleton variant="card" width={104} height={56} /><Skeleton variant="card" width={104} height={56} /></div></div>
        : <SourceCards draft={draft} update={update} onAll={() => setOverlay("source")} noLinked={noLinked} noAdd={s.variant === "bank-only"} invalid={(balanceShort && !error) || sourceDown} />}
      {sourceDown && <p role="alert" className={layout.sourceError}>Ngân hàng gián đoạn. Vui lòng đổi nguồn tiền.</p>}
  <Footer label={ctaLabel} /* user 2026-11-19 "ko có check ở nút chuyển tiền": bỏ icon khiên */ loading={isLoading || (billValid && bill !== "shown") || fido === "scan" || fido === "done" /* Huy 10/12: đang Face ID → nút loading */} disabled={ctaDisabled} onAction={continuePayment} keypad={!fixed} onKey={key} muted={hasOverlay} showHomeIndicator
 /></>
  const content = <div className={layout.content}>
      <div className={layout.amountSection}>
        {/* review SL-deposit-empty bf4dec2d (PO 02/12 "chỗ này giống cái nút"): Nạp/Rút Sinh lời — số dư là dòng chữ thông tin, không nền, không viền, không dáng thẻ/nút. Nạp/Rút ví giữ thẻ số dư trên sheet (Huy 03–05/12). */}
        {compactFunding && draft.product === "earn" && <p className={layout.headerBalance} data-funding-balance><span>Số dư Sinh lời</span><strong>{money(draft.earnBalance ?? 0)}đ</strong></p>}
        {/* Figma VietQR Pay · QR global (wROJ8 40025674:43826): chỉ nhập LAK, dòng "≈ …đ" bên dưới — không có tab LAK/VND (user 2026-11-19 "global sai rồi coi lại figma"). */}
        {/* user 2026-11-19: hàng "nhãn · số tiền" căn phải. QR có sẵn số tiền không có ô nhập — số tiền là một dòng trong tờ hoá đơn (không sửa được). */}
        {!fixed && <AmountInput inlineLabel amountSize={compactFunding ? "total" : "default"} label={amountLabel} value={draft.amount ? money(amount) : ""} unit={lak ? "LAK" : "đ"} invalid={!!amountError} describedBy={amountError ? "payment-amount-error" : undefined} onChange={changeAmount} />}
        {/* user 2026-11-18 "bỏ cái này": thiếu số dư không hiện dòng lỗi dưới số tiền — thẻ nguồn đỏ + CTA khoá đã đủ; lỗi khác (hạn mức…) vẫn hiện. */}
        {/* PRD P2P:99 / NH:106 "hiển thị hạn mức còn lại" (user 2026-11-19 "thêm vào luôn"): help text dưới số tiền, chỉ khi chưa có lỗi. */}
        {s.variant === "limit-left" && !amountError && <p className={layout.limitNote}>Hạn mức còn lại hôm nay: 45.000.000đ</p>}
        {!fixed && amountErrorNode}
        {/* PRD_8 Hành trình C "Số tiền tối đa có thể rút": min(số dư ví, hạn mức một giao dịch); ẩn khi đang báo lỗi số tiền. */}

        {compactFunding ? <>
          <div data-funding-fees={bill} aria-hidden={bill === "hidden" || !!amountError || undefined} className={layout.fundingFees} data-hidden={bill === "hidden" || !!amountError || undefined}>
            <div className={layout.feeRow} data-funding-fee-note>{bill === "loading" ? <Skeleton width="var(--vp-size-product-fee-placeholder-width)" height="var(--vp-size-product-fee-placeholder-height)" /> : <p className={layout.feeNote}>Miễn phí giao dịch</p>}</div>
          </div>
          {earnToggle && <div className={layout.summaryRegion}>
            {/* user 03/12 (review ND-deposit-ready 745ca069 + ce28428b): toggle → nút Bật. PO ND-deposit-empty 9ac17b12 "bật lên thì xảy ra điều gì?": nhãn nói hành động — "Nạp vào Sinh lời đến 5,75%/năm", có số tiền "Nạp vào Sinh lời +…đ/ngày" (trùng tiêu đề sheet Chi tiết). */}
            <FundingSummary hideBalance balanceLabel={viaEarn ? "Số dư Sinh lời" : "Tài khoản chính"}
              balance={money(viaEarn ? draft.earnBalance ?? 0 : draft.walletBalance) + "đ"}
              enabled={viaEarn} yieldLabel={amount > 0 ? "Nạp vào Sinh lời" : "Nạp vào Sinh lời đến"}
              yieldText={earnToggle ? fundingYield(amount) : undefined}
              onEnabledChange={next => update({ viaEarn: next })} onDetails={() => setOverlay("earn-info")} />
          </div>}
        </> : <>
          {funding && !amountErrorNode && <p data-funding-balance className="w-full px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-xs)] text-right [font:var(--vp-type-body-s-weight)_var(--vp-type-body-s-size)/var(--vp-type-body-s-line-height)_var(--vp-type-body-s-family)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] text-foreground-secondary">{draft.product === "earn" ? "Số dư sinh lời" : "Số dư ví"} <span className="[font:var(--vp-type-title-xs-weight)_var(--vp-type-title-xs-size)/var(--vp-type-title-xs-line-height)_var(--vp-type-title-xs-family)] [letter-spacing:var(--vp-type-title-xs-letter-spacing)] text-foreground">{money(draft.product === "earn" ? draft.earnBalance ?? 0 : draft.walletBalance)}đ</span></p>}
          <PayBill rows={billRows} total={billTotal} state={bill} invalid={fixed && !!error} details={!billTotal ? undefined : { label: "Xem chi tiết giao dịch" /* Reviewer QD-vn1-open-free (26/11): đồng bộ mọi tính năng */, onPress: () => setOverlay("details") }} />
        </>}
        {/* QR có sẵn số tiền: lỗi hạn mức nằm ngay dưới tờ hoá đơn (số tiền ở trong đó). */}
        {fixed && amountErrorNode}
        {/* WIP wROJ 40026078:36080 / 40026086:68248: an over/under-limit LAK amount shows only the limit message, no "≈ …đ". */}
        {/* LAK: tỷ giá + số tiền quy đổi nằm trong tờ hoá đơn (user 2026-11-19 "chia 2 dòng"), bỏ dòng "≈ …đ". */}
        {draft.purpose !== "topup" && draft.purpose !== "withdraw" && draft.purpose !== "transfer" && !qrFlow && <NoteButton text={draft.note} placeholder={draft.purpose === "merchant" ? "Nhập ghi chú" : undefined}
            /* user 2026-11-19 "button nhập ghi chú ko đồng bộ": nút ghi chú LUÔN cùng một dạng (chữ + bút sửa, bấm mở sheet) ở mọi màn,
               kể cả QR có sẵn số tiền (Figma VietQR global 40025674:44659 "Ghi chú có thể edit"); bỏ nhánh khoá nội dung QR động. */
            onEdit={() => { setNote(draft.note); setOverlay("note") }} />}
        {/* user 2026-11-18 "cái thời gian … để đây bị rối": hạn thanh toán của QR có số tiền rời khỏi khối trên CTA, nằm cùng nhóm
            thông tin đơn hàng (dưới nội dung), một dòng phụ có icon đồng hồ. */}
        {/* user 2026-11-18: thời hạn QR = InformMessage secondary dưới ghi chú (thay dòng chữ + đồng hồ). */}
        {qrExpiryNode}
      </div>


    </div>
  /* One amount screen for every flow (Nạp · Rút · Chuyển · QR · merchant): same black header; recipient/merchant chip,
     or the Nạp/Rút tabs. Never a per-flow header. */
  const onRecipient = p.transfer?.onRecipient ?? onQrBack
  /* Reviewer QD-fixed-bank (23/11): khách cần kiểm tra lại STK ở bước này → hiện đủ số tài khoản ngân hàng, không mask. */
  const recipientAccount = draft.account
  const prerequisite = overlay === "kyc-required" || overlay === "link-required"
  /* Sheet ngân hàng xuất hiện trên màn Smart OTP vừa xác thực, giữ đúng màn trước trong luồng. */
  /* Huy 08/12 "Header bên nhận apply cho tất cả": màn số tiền mặc định = header bên nhận cho mọi luồng ví (VinClub + GSM);
     ?amountUi=ab (thẻ A → B) và ?amountUi=old (màn cũ bên dưới) giữ để so sánh. Chỉ đổi trình bày, giữ nguyên logic ở trên. */
  /* Tab Nạp | Rút (DLS Tab funding) — dùng chung cho màn cũ và màn số tiền mới (Huy 09/12 "Nạp rút thiếu cái tab phía trên"). */
  const fundingTab = <Tab variant="funding" size="32" tabs={[{ value: "topup", label: "Nạp tiền" }, { value: "withdraw", label: "Rút tiền" }]} activeTab={draft.purpose} onTabChange={value => { if (value !== draft.purpose) p.go(value === "topup" ? "F01" : "F05", 0, false) }} />
  if (amountUi && !p.bankApproval) return <MoneyV2 ui={amountUi} draft={draft} update={update} onBack={onQrBack} onKey={key} onPay={continuePayment}
    disabled={ctaDisabled || isLoading || (billValid && bill !== "shown")} loading={isLoading || (billValid && bill !== "shown")} amountError={minHint ? undefined : amountError} fixed={fixed} muted={hasOverlay}
    onFund={balanceShort && !error ? p.fund : undefined} authing={!!fido || !!pinSheet}
    overlay={overlayNode || fidoNode || approvalNode ? <>{overlayNode}{fidoNode}{approvalNode}</> : undefined}
    openSource={() => setOverlay("source")} openNote={() => { setNote(draft.note); setOverlay("note") }}
    showNote={draft.purpose === "transfer" || draft.purpose === "merchant" || qrFlow} noteLabel={draft.purpose === "merchant" ? "Nhập ghi chú" : undefined}
    offer={earnToggle ? (head?: React.ReactNode) => <div data-earn-on={viaEarn || undefined}><EarnOfferCard head={head}
      enabled={viaEarn} yieldLabel={amount > 0 ? "Nạp vào Sinh lời" : "Nạp vào Sinh lời đến"} yieldText={fundingYield(amount)} onEnabledChange={next => update({ viaEarn: next })} onDetails={() => setOverlay("earn-info")} /></div> : undefined}
    extra={qrExpiryNode}
    noLinked={noLinked} noAdd={s.variant === "bank-only"} invalidSource={(balanceShort && !error) || sourceDown} scenarioId={s.id}
    tint={(earnToggle && viaEarn) || draft.product === "earn" ? "earn" : undefined}
    fundingTab={funding ? fundingTab : undefined}
    wallets={compactFunding ? { main: draft.product === "earn" ? undefined : `${money(draft.walletBalance)}đ`, earn: `${money(draft.earnBalance ?? 0)}đ`, earnOpen: earnBalanceCard } : undefined} />
  if (p.bankApproval && approvalNode) return <div className={flowCss.approvalStage} data-core-phone>
    <div inert aria-hidden="true"><PaymentAuthentication amount={`${money(totalOf(draft))}đ`} recipient={draft.product === "earn" || viaEarn ? "Nạp vào Số dư sinh lời" : "Nạp vào ví VinPay"} onBack={p.back} onComplete={() => {}} autoAdvance={false} /></div>
    {approvalNode}
  </div>
  return <Phone title="" headerTone={prerequisite ? undefined : "black"} headerTint={(earnToggle && viaEarn) || draft.product === "earn" ? "earn" : undefined /* user 27/11 "nền phía sau phải xanh đậm" — Nạp/Rút Sinh lời */} hideUnderlay={prerequisite}
    /* user 03/12 "chỉ riêng cái số dư nằm ở trên sheet được đè xuống": số dư là thẻ trên sheet (đen = Tài khoản chính, xanh = Số dư Sinh lời), sheet đè mép dưới. */
    /* user 05/12 "chỗ rút tiền phải đồng bộ": Rút (và Nạp/Rút Sinh lời) dùng cùng thẻ số dư trên sheet, bỏ pill số dư ở header. */
    balanceSheet={compactFunding && draft.product !== "earn" ? <div className={layout.balanceSheet} data-enabled={earnBalanceCard || undefined} data-funding-balance>
      <span className={layout.balanceCardLabel}>{earnBalanceCard ? "Số dư Sinh lời" : "Tài khoản chính"}</span>
      <strong className={layout.balanceCardValue}>{money(earnBalanceCard ? draft.earnBalance ?? 0 : draft.walletBalance)}đ</strong>
    </div> : undefined}
    fundingHeader={funding} headerTabs={!funding ? <PaymentHeaderRecipient onClick={onRecipient}
      accessibleLabel={`${draft.purpose === "merchant" ? "Thanh toán cho" : "Chuyển tiền cho"} ${draft.beneficiary}, ${draft.purpose === "merchant" ? "" : draft.bank + " "}${recipientAccount}. ${qrFlow ? "Quét mã khác" : "Đổi người nhận"}`}
      label={draft.contactName ?? draft.beneficiary} contact={draft.contactName ? draft.beneficiary : undefined}
      account={draft.purpose === "merchant" ? draft.account : `${draft.bank} · ${recipientAccount}`}
      leading={draft.purpose === "merchant" ? <Identity name={draft.beneficiary} merchant size="lg" flag={draft.currency === "LAK" ? "laos" : undefined} /> : draft.bank === "VinPay" ? <Identity name="VinPay" size="lg" /* Reviewer QD-open-empty (30/11): người nhận ví hiện logo VinPay như logo bank, không chữ viết tắt */ /> : <Identity name={draft.beneficiary} bank bankName={draft.bank} size="lg" />} /> : funding ? fundingTab : undefined} payment scenarioId={s.id} onBack={onQrBack} overlay={overlayNode || fidoNode || approvalNode ? <>{overlayNode}{fidoNode}{approvalNode}</> : undefined} footer={footer}>
    {content}
  </Phone>
}

export function ConfirmScreen(p: ScreenProps) {
  const wallet = useWalletName()
  const earn = useEarnName()
  const { draft, scenario: s } = p
  const [source, setSource] = React.useState(false)
  const [details, setDetails] = React.useState(false)
  const selected = sourceOptions(draft).find(x => x.id === draft.source) ?? SOURCES[0]
  const amountError = s.variant === "daily" ? "Số tiền vượt hạn mức còn lại trong ngày" : s.variant === "monthly" ? "Số tiền vượt hạn mức còn lại trong tháng" : undefined
  const insufficient = selected.balance !== undefined && selected.balance < totalOf(draft)
  /* Rút gộp nhập số tiền + xác nhận (phiếu deposit 2026-11-19): state confirm:* giờ là Face ID nổi trên chính màn số tiền, không sheet xác nhận. */
  if (draft.purpose === "withdraw") return <MoneyScreen {...p} {...fundingSlots(draft)} fido={s.variant === "fido-scan" ? "scan" : s.variant === "fido-retry" ? "retry" : s.variant === "fido-failed" ? "failed" : undefined} />
  return <Phone title={`Xác nhận ${purposeTitle(draft).toLocaleLowerCase("vi")}`} subtitle="Kiểm tra thông tin trước khi xác thực" headerTone={draft.purpose === "topup" ? "black" : "home-light"} scenarioId={s.id} onBack={p.back}
    overlay={source ? <SourcePicker draft={draft} update={p.update} onClose={() => setSource(false)} onTopup={p.fund} /> : details ? <PaymentDetails draft={draft} onClose={() => setDetails(false)} /> : undefined}
    footer={<Footer disabled={!!amountError} label={insufficient ? "Nạp thêm để tiếp tục" : "Xác thực giao dịch"} onAction={insufficient ? p.fund : () => p.show("biometric", "waiting")} muted={source || details} secondary={<p className="[font:var(--vp-type-body-xs-weight)_var(--vp-type-body-xs-size)/var(--vp-type-body-xs-line-height)_var(--vp-type-body-xs-family)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] text-foreground-secondary flex items-start gap-[var(--vp-space-inline-md)]"><Icon icon={SecurityCheckIcon} size={16} className="shrink-0" />Thông tin giao dịch được bảo mật và chỉ dùng để xác thực.</p>} />}>
    <ContentSection><p className="[font:var(--vp-type-body-s-weight)_var(--vp-type-body-s-size)/var(--vp-type-body-s-line-height)_var(--vp-type-body-s-family)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] text-foreground-secondary">{purposeTitle(draft)}</p><p className="[font:var(--vp-type-heading-m-weight)_var(--vp-type-heading-m-size)/var(--vp-type-heading-m-line-height)_var(--vp-type-heading-m-family)] [letter-spacing:var(--vp-type-heading-m-letter-spacing)] tabular-nums">{money(totalOf(draft))}<span className="[font:var(--vp-type-title-m-weight)_var(--vp-type-title-m-size)/var(--vp-type-title-m-line-height)_var(--vp-type-title-m-family)] [letter-spacing:var(--vp-type-title-m-letter-spacing)] text-foreground-tertiary">đ</span></p>{amountError && <p role="alert" className="[font:var(--vp-type-body-s-weight)_var(--vp-type-body-s-size)/var(--vp-type-body-s-line-height)_var(--vp-type-body-s-family)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] text-foreground-danger">{amountError}</p>}</ContentSection>
    <ContentSection title="Thông tin giao dịch"><DetailsRows rows={[
      { label: draft.purpose === "topup" ? "Nạp vào" : draft.purpose === "merchant" ? "Đơn vị thụ hưởng" : "Người nhận", value: draft.purpose === "topup" ? (draft.product === "earn" ? `${earn} của bạn` : `Ví ${wallet} của bạn`) : draft.beneficiary },
      { label: "Tài khoản", value: draft.purpose === "topup" ? "Nguyễn Văn An" : `${draft.bank} • ${draft.account}` },
      { label: "Số tiền", value: `${money(Number(draft.amount || 0))}${draft.currency === "LAK" ? " LAK" : "đ"}` },
      ...(draft.currency === "LAK" ? [{ label: "Quy đổi", value: `${money(valueOf(draft))}đ` }] : []),
      { label: "Phí giao dịch", value: draft.fee ? `${money(draft.fee)}đ` : "Miễn phí" },
      ...(draft.note && draft.purpose !== "topup" ? [{ label: "Nội dung", value: draft.note }] : []),
    ]} /></ContentSection>
    {["expiry", "description"].includes(s.variant) && <ContentSection><InformMessage icon={<Icon icon={Clock01Icon} />} body="Thời hạn thanh toán: 30/10/2026 16:30" /></ContentSection>}
    <SourceCards draft={draft} update={p.update} onAll={() => setSource(true)} />
    <div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-md)] pb-[var(--vp-space-stack-lg)]"><TextButton size="20" onClick={() => setDetails(true)}>Xem chi tiết thanh toán</TextButton></div>
  </Phone>
}

export function NoteScreen(p: ScreenProps) {
  const { scenario: s } = p
  const initial = ["empty", "error"].includes(s.variant) ? "" : ["long", "limit"].includes(s.variant) ? "Nguyen Van An chuyen tien an trua va ca phe ngay thu sau. Cam on ban!" : p.draft.note
  const [note, setNote] = React.useState(initial)
  const [attempted, setAttempted] = React.useState(s.variant === "error")
  const max = s.variant === "bank" ? 70 : 160
  const error = attempted && !note.trim() ? "Nội dung chuyển tiền là bắt buộc" : undefined
  return <Phone title="Nội dung chuyển tiền" subtitle="Giúp người nhận nhận biết giao dịch" scenarioId={s.id} onBack={p.back} footer={<><Footer label="Lưu" onAction={() => { setAttempted(true); if (note.trim()) { p.update({ note: note.trim() }); p.show("amount", "ready") } }} /><div className={flowCss.noteKeyboardFooter}><HistoryKeyboard onKey={k => setNote(v => (k === "delete" ? v.slice(0, -1) : v + k).slice(0, max))} onSubmit={() => setAttempted(true)} onAccessory={() => {}} /></div></>}>
    <ContentSection><TextField label="Nội dung" value={note} onChange={e => setNote(e.target.value)} maxLength={max} error={error} autoFocus={s.variant === "filled"} /><InformMessage body={s.variant === "bank" ? "Bạn có thể nhập tiếng Việt. Nội dung gửi đến ngân hàng sẽ được chuyển thành không dấu." : "Nội dung này sẽ hiển thị trong thông tin giao dịch của bạn và người nhận."} /></ContentSection>
  </Phone>
}

/* F19 "Nguồn thanh toán" (draft-shared:amount-source-sheet · src-expanded): sheet nằm trên màn số tiền dùng chung, đúng tiền đề nhánh Figma
   40028124:19345 (có ngân hàng: ví 137.500đ thiếu số dư, VietinBank *122 được chọn) / 19348 (không ngân hàng). */
export function SourcesScreen(p: ScreenProps) {
  const noBank = p.scenario.variant === "expanded"
  const draft = { ...p.draft, walletBalance: 137_500, source: noBank ? "wallet" : "vietinbank", noBanks: noBank }
  return <MoneyScreen {...p} draft={draft} sourceSheet={noBank ? "no-bank" : "bank"} />
}

/** Bottom sheet "Nhập mã PIN Smart OTP" — Figma Handoff Smart OTP 40021115:13784 (PRD Soft OTP US-02 AC-04).
 *  Chỉ ghép component DS (user 2026-11-19 "lại 1 lỗi ko dùng DS"): Sheet dùng chung (có X) · khoá glass 3D · DS PinInput (secure) ·
 *  Button/TextButton DS · bàn phím PIN DLS (Keyboard transfer-pin). Sai → PinInput error + "còn {x} lần thử"; sai 7 lần → popup khoá PIN. */
export function SmartPinSheet({ wrong, onClose, onDone }: { wrong: boolean; onClose: () => void; onDone: () => void }) {
  const [pin, setPin] = React.useState(wrong ? "123456" : "")
  const [show, setShow] = React.useState(false)
  const error = wrong && pin.length === 6
  const press = (k: string) => setPin(c => { const next = ((c.length === 6 ? "" : c) + k).slice(0, 6); if (next.length === 6 && !wrong) setTimeout(onDone, 300); return next })
  return <Sheet title="" onClose={onClose}>
    <div className="flex flex-col items-center">
      <ImageFrame src="/core-wallet/otp/lock@3x.png" alt="" className="size-[72px] shrink-0 bg-transparent" />
      <p className="[font:var(--vp-type-title-s-weight)_var(--vp-type-title-s-size)/var(--vp-type-title-s-line-height)_var(--vp-type-title-s-family)] [letter-spacing:var(--vp-type-title-s-letter-spacing)] text-foreground pt-[var(--vp-space-stack-lg)]">Nhập mã PIN Smart OTP</p>
      <div className="pt-[var(--vp-space-section-gap)]"><PinInput variant="asterisk" length={6} value={pin} onChange={setPin} secure={!show} error={error} errorMessage={error ? "Mã PIN không chính xác. Bạn còn 6 lần thử" : undefined} /></div>
    </div>
    <div className="flex items-center justify-between">
      <Button size="32" variant="secondary" onClick={() => setShow(v => !v)}>{show ? "Ẩn mã PIN" : "Hiện mã PIN"}</Button>
      <TextButton size="20">Quên mã PIN?</TextButton>
    </div>
    <div className="-mx-[var(--vp-space-screen-inset)] -mb-[var(--vp-space-stack-sm)]"><Keyboard variant="transfer-pin" /* user 03/12: bàn phím PIN của DLS, không dùng bàn phím OS */ onPress={press} onDel={() => setPin(c => c.slice(0, -1))} /></div>
  </Sheet>
}

