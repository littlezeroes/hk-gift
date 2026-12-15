"use client"


/* Thanh toán Bảo hiểm TNDS — D040: flow giữ đúng Figma, chỉ BỎ màn xác nhận giao dịch. Bấm "Thanh toán" ở Xác nhận thông tin
   (Figma 1:14740 · 1:14879) → kiểm số dư / hạn mức → Face ID nổi trên chính màn đó → Smart OTP (D031: sai 1 lần thử lại ·
   sai 2 lần → PIN Smart OTP · chưa kích hoạt → kích hoạt) → kết quả chung (Figma "Trạng thái thanh toán" 1:14746 / 2117:17858).
   Không còn trang hoá đơn kiểu VAS: lớp này chỉ là overlay trên màn Xác nhận; dialog dựng thẳng bằng DLS Dialog.
   Nguồn chỉ ví VinPay (PRD US05). */

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Home01Icon } from "@hugeicons/core-free-icons"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { money } from "@core/lib/money"
import { PAYMENT_LEDGER_KEY } from "@vinpay/lib/wallet-history"
import { SOURCES } from "../../core-wallet/flows/_model"
import { FaceIdHud } from "../../core-wallet/flows/_auth-layout"
import { HelpScreen } from "../../core-wallet/flows/_auth-screens"
import { SmartPinSheet } from "../../core-wallet/flows/_money-screens"
import type { ScreenProps } from "../../core-wallet/flows/_types"
import { PaymentAuthentication } from "../../core-wallet/_payment-authentication"
import { ReceiptDetailScreen, ReceiptResultScreen, type ReceiptData } from "../../core-wallet/flows/_receipt-adapter"
import { HistoryAsset, historyStyles as h } from "../../core-wallet/flows/_history-parts"
import { VINPAY_GLASS_MARK } from "../../core-wallet/_wallet-logo"
import { type Outcome, type PayStep } from "./model"
import { ProductArt } from "../_ui"

const WALLET = SOURCES.find(s => s.id === "wallet")!
export const WALLET_BALANCE = WALLET.balance ?? 20_000_000
export const LOW_BALANCE = 10_000
/** Hạn mức tháng còn lại khi demo "Vượt hạn mức" (copy hạn mức chung của ví, _money-screens). */
const LIMIT_LEFT = 50_000
const FACE_ID_MS = 1400

export type PaymentInput = {
  service: string
  provider: string
  amount: number
  contract: { id: string; years: number; start: string; end: string }
}

/* Dialog DLS (R10: action = dọc · choice = 50/50). */
function Notice({ title, description, iconType, primaryLabel, onPrimary, secondaryLabel, onSecondary, intent, onClose }: {
  title: string; description?: string; iconType?: "warning" | "error" | "info"; primaryLabel: string; onPrimary?: () => void
  secondaryLabel?: string; onSecondary?: () => void; intent?: "action" | "choice"; onClose: () => void
}) {
  return <Dialog open onClose={onClose} type={iconType ? "icon" : "default"} iconType={iconType} title={title} description={description}
    primaryLabel={primaryLabel} secondaryLabel={secondaryLabel} intent={intent ?? (secondaryLabel ? "choice" : "action")}
    footerProps={{ showSecondary: Boolean(secondaryLabel), primaryProps: { onClick: onPrimary ?? onClose }, secondaryProps: { onClick: onSecondary ?? onClose } }} />
}

/* ── Overlay thanh toán trên màn Xác nhận thông tin ─────────────────────── */
export function InsurancePayment({ input, initial, outcome, lowBalance, detail, onCancel, onPaid, onContract, onHome }: {
  input: PaymentInput
  /** "start" = vừa bấm Thanh toán; ?state=… mở thẳng một bước. */
  initial: PayStep
  outcome: Outcome
  lowBalance?: boolean
  detail?: boolean
  /** Huỷ / thử lại → đóng lớp này, về màn Xác nhận thông tin (giữ hồ sơ). */
  onCancel: () => void
  /** Thanh toán xong (sau Smart OTP): lưu hợp đồng, trả mã giao dịch. */
  onPaid: (outcome: Outcome) => { contractId: string; transaction: string; time: string }
  onContract: (id: string) => void
  onHome: () => void
}) {
  const [step, setStep] = useState<PayStep>(initial)
  const [paid, setPaid] = useState({ contractId: input.contract.id, transaction: "VSP4326746805", time: "09:41 • 19/11/2026" })
  const armed = useRef(false)
  const balance = lowBalance ? LOW_BALANCE : WALLET_BALANCE

  /* Face ID bấm tay tự xong sau 1,4s → Smart OTP; mở bằng ?state=faceid thì đứng yên để chụp. */
  useEffect(() => {
    if (step !== "faceid" || !armed.current) return
    const t = window.setTimeout(() => { armed.current = false; setStep("otp") }, FACE_ID_MS)
    return () => window.clearTimeout(t)
  }, [step])

  const scan = () => { armed.current = true; setStep("faceid") }
  /* PRD US05 (4): kiểm số dư trước khi xác thực; thiếu → "Số dư ví không đủ" + Nạp thêm. Chỉ một giao dịch được tạo khi bấm nhiều lần (NFAC01). */
  useEffect(() => {
    if (step !== "start") return
    if (input.amount > balance) setStep("insufficient")
    else scan()
  }, [step, input.amount, balance])

  const complete = () => { setPaid(onPaid(outcome)); setStep("result") }
  const topUp = () => {
    onCancel()
    /* Trong app host: nạp tiền thuộc host; ngoài host là luồng Nạp của Core Wallet. PRD: nạp xong quay lại màn thanh toán. */
    if (window.parent !== window) { let origin = window.location.origin; try { if (document.referrer) origin = new URL(document.referrer).origin } catch { /* own origin */ } window.parent.postMessage({ type: "vsp:open", target: "deposit" }, origin) }
    else window.location.assign("/core-wallet/flows?flow=topup")
  }

  if (step === "result") return <InsuranceResult input={input} outcome={outcome} detail={!!detail} paid={paid} balance={balance}
    onContract={() => onContract(paid.contractId)} onHome={onHome} onRetry={onCancel} />

  let overlay: ReactNode = null
  if (step === "faceid") overlay = <FaceIdHud />
  else if (step === "faceid-retry") overlay = <Notice title="Không nhận diện được khuôn mặt" description="Vui lòng thử lại." primaryLabel="Thử lại Face ID" onPrimary={scan} secondaryLabel="Hủy" intent="action" onClose={onCancel} />
  else if (step === "faceid-failed") overlay = <Notice iconType="error" title="Không nhận diện được khuôn mặt" description="Bạn đã thử Face ID 2 lần chưa thành công. Vui lòng nhập mã PIN Smart OTP để tiếp tục." primaryLabel="Nhập mã PIN" onPrimary={() => setStep("pin")} onClose={onCancel} />
  /* review 03/12 BH-tnds-insufficient 61133d33 (v.aintn2): 2 CTA "Nạp tiền" / "Để sau". */
  else if (step === "insufficient") overlay = <Notice title="Số dư ví không đủ" description="Vui lòng nạp thêm để tiếp tục" primaryLabel="Nạp tiền" onPrimary={topUp} secondaryLabel="Để sau" intent="action" onClose={onCancel} />
  else if (step === "limit") overlay = <Notice iconType="warning" title="Vượt hạn mức giao dịch" description={`Vượt hạn mức trong tháng. Hạn mức còn lại: ${money(LIMIT_LEFT)}`} primaryLabel="Đã hiểu" onClose={onCancel} />
  /* S16 PRD mẹ (Onboarding ví): "Ví VinPay đang tạm khóa. Vui lòng liên hệ hotline … để được hỗ trợ." Không có hành động. */
  else if (step === "wallet-locked") overlay = <Notice iconType="warning" title="Ví VinPay đang tạm khóa" description="Vui lòng liên hệ hotline CSKH để được hỗ trợ." primaryLabel="Đã hiểu" onClose={onCancel} />

  return <>
    {overlay}
    {/* user 30/11 "ko đồng bộ, dùng sheet PIN sOTP": dùng chung SmartPinSheet của Core Wallet (Figma Handoff Smart OTP 40021115:13784) thay trang PIN riêng. */}
    {step === "pin" || step === "pin-locked" ? <SmartPinSheet wrong={step === "pin-locked"} onClose={onCancel} onDone={() => setStep("otp")} /> : null}
    {/* Dialog DLS mở qua portal (fixed z-50): lớp PIN z-40 nằm dưới để popup hiện trên màn PIN. */}
    {step === "pin-locked" && <Notice iconType="error" title="Bạn đã nhập sai PIN quá số lần cho phép" description="Bạn đã nhập sai mã PIN 7 lần. Vui lòng cài đặt PIN mới để tiếp tục." primaryLabel="Cài đặt lại" onPrimary={() => setStep("activate")} secondaryLabel="Để sau" onSecondary={onCancel} intent="action" onClose={onCancel} />}
    {step === "otp" && <div data-payment-otp className="absolute inset-0 z-[70] flex [&>[data-payment-auth]]:!h-full [&>[data-payment-auth]]:!max-w-none">
      <PaymentAuthentication amount={money(input.amount)} recipient={input.service} onBack={onCancel} onComplete={complete} />
    </div>}
    {step === "activate" && <div className="absolute inset-0 z-[70] flex [&>[data-core-phone]]:!h-full"><SmartOtpActivation onBack={onCancel} onDone={scan} /></div>}
  </>
}

/* Kích hoạt Smart OTP (PRD Soft OTP, dùng chung Core Wallet): Kích hoạt ngay → SMS OTP → PIN 2 lần → thành công → "Tiếp tục giao dịch".
   PRD US05 (3): thiết lập xong quay lại giao dịch, giữ hồ sơ. Màn của Core Wallet nhận ScreenProps; Bảo hiểm chỉ nối back/done. */
function SmartOtpActivation({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const props = {
    scenario: { id: "ins-pay-activate", view: "help", variant: "activation" },
    back: onBack, update: () => undefined, toast: () => undefined,
    show: (view: string) => { if (view === "amount") onDone() },
  } as unknown as ScreenProps
  return <HelpScreen {...props} />
}

/* ── Kết quả + Chi tiết giao dịch = receipt chung Core Payment, câu chữ + nút theo Figma "Trạng thái thanh toán" (1:14746) ── */
const STATUS = { success: "success", processing: "pending", failed: "failed" } as const
const INFO = {
  success: "Giấy chứng nhận bảo hiểm đang được phát hành, bạn sẽ nhận thông báo khi hoàn tất hoặc có thể kiểm tra tại mục Hợp đồng sau ít phút.",
  processing: "Giao dịch đã được tiếp nhận và chờ xử lý. Vui lòng kiểm tra lại trong ít phút hoặc liên hệ chăm sóc khách hàng để được tư vấn.",
  failed: null,
} as const

function InsuranceResult({ input, outcome, detail: detailInit, paid, balance, onContract, onHome, onRetry }: {
  input: PaymentInput; outcome: Outcome; detail: boolean; paid: { contractId: string; transaction: string; time: string }; balance: number
  onContract: () => void; onHome: () => void; onRetry: () => void
}) {
  const [detail, setDetail] = useState(detailInit)
  const data = (forDetail: boolean): ReceiptData => ({
    amount: input.amount, status: STATUS[outcome], id: paid.transaction, time: paid.time,
    title: "Thanh toán dịch vụ", service: input.service,
    statusDescription: forDetail && outcome === "success" ? null : INFO[outcome],
    parties: [
      { name: "NGUYEN VAN A", description: "Ví VinPay︱Tài khoản ***2321", icon: <HistoryAsset file={VINPAY_GLASS_MARK} size={44} className={h.partyLogo} /> },
      { name: input.service, description: input.provider, icon: <ProductArt product={input.service} className="size-[44px]" /> },
    ],
    hero: <HistoryAsset file="detail-40027987-230256.png" size={56} />,
    detailTrailing: <IconButton icon={Home01Icon} label="Về trang chủ" shape="circle" tone="default" onClick={onHome} />,
    balance: forDetail ? { label: "Số dư ví sau giao dịch", value: money(balance - (outcome === "success" ? input.amount : 0)) } : undefined,
    fee: forDetail ? { label: "Phí dịch vụ", value: "Miễn phí" } : undefined,
    /* Figma kết quả: Dịch vụ · Nhà cung cấp · Nguồn thanh toán · Số tiền · Phí dịch vụ. */
    metadata: forDetail ? [
      { label: "Nhà cung cấp", value: input.provider },
      { label: "Nguồn thanh toán", value: "Ví VinPay" },
    ] : undefined,
    /* Figma: thành công / đang xử lý = Xem hợp đồng · Về trang chủ; thất bại = Về trang chủ · Thử lại (giữ hồ sơ). */
    resultActions: outcome === "failed"
      ? [{ label: "Về trang chủ", variant: "secondary", onClick: onHome }, { label: "Thử lại", onClick: onRetry }]
      : [{ label: "Xem hợp đồng", variant: "secondary", onClick: onContract }, { label: "Về trang chủ", onClick: onHome }],
    /* Figma chi tiết: thành công có "Xem hợp đồng"; đang xử lý / thất bại không có nút. */
    detailActions: outcome === "success" ? [{ label: "Xem hợp đồng", variant: "secondary", onClick: onContract }] : [],
  })
  return <>
    <div className="absolute inset-0 z-40 flex flex-col bg-[var(--vp-color-background-surface-primary)] overflow-hidden">
      <ReceiptResultScreen data={data(false)} onClose={onHome} onDetail={() => setDetail(true)} onSupport={() => undefined} />
    </div>
    {detail && <section className="absolute inset-0 z-50 flex flex-col bg-[var(--vp-color-background-surface-primary)] overflow-hidden" aria-label="Chi tiết giao dịch">
      <ReceiptDetailScreen data={data(true)} onClose={() => setDetail(false)} onSupport={() => undefined} />
    </section>}
  </>
}

/** Ghi giao dịch vào sổ ví VinPay dùng chung (Lịch sử Home ví, PRD FAC03: loại Bảo hiểm, có mã HĐ) — cùng dạng dòng như VAS. */
export function writeLedger(entry: { id: string; title: string; amount: number; contractId: string; plate: string }) {
  try {
    const raw = localStorage.getItem(PAYMENT_LEDGER_KEY)
    const ledger = raw ? JSON.parse(raw) : { balance: WALLET_BALANCE, linked: true, transactions: [], bills: [] }
    if (!Array.isArray(ledger.transactions)) return
    const balance = (typeof ledger.balance === "number" ? ledger.balance : WALLET_BALANCE) - entry.amount
    const row = { id: entry.id, title: entry.title, amount: entry.amount, kind: "insurance", at: new Date().toISOString(), source: "wallet", detail: `Mã hợp đồng ${entry.contractId} · ${entry.plate}` }
    localStorage.setItem(PAYMENT_LEDGER_KEY, JSON.stringify({ ...ledger, balance, transactions: [row, ...ledger.transactions.filter((t: { id: string }) => t.id !== entry.id)] }))
    window.dispatchEvent(new CustomEvent("vinclub:wallet-change", { detail: { balance } }))
  } catch { /* preview storage có thể không có; kết quả vẫn mở */ }
}
