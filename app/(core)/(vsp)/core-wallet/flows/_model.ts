import type { Scenario } from "./_catalog"

/* Draft and Transaction moved to registry/lib/contracts (Phase 2 · step 0); re-exported here for existing callers. */
import type { Draft } from "@registry/lib/contracts/payment-draft"
import type { Transaction } from "@registry/lib/contracts/history"
export type { Draft, Transaction }
/** `types` = "Loại giao dịch" of the Ví tab (HISTORY_TYPES.wallet values); absent = all types. */
export type Filters = { month: string; sources: string[]; status: string; types?: string[] }
/** status: nguồn không khả dụng ngoài thiếu số dư (bảng trạng thái nguồn tiền 2026-11-19). */
export type Source = { id: string; name: string; detail: string; balance?: number; bank?: boolean; status?: "unsupported" | "maintenance" | "unavailable" }
export const SOURCES: Source[] = [
  { id: "wallet", name: "VinPay", detail: "20.000.000đ", balance: 20_000_000 },
  { id: "bank", name: "Techcombank", detail: "*789", bank: true },
  { id: "vietinbank", name: "VietinBank", detail: "*122", bank: true },
  { id: "earn", name: "VinPay Earn", detail: "2.137.500đ", balance: 2_137_500 },
]
/** Reviewer QD-open-empty (23/11) + QD-open-free (26/11): như app độc lập, chỉ 3 số cuối với 1 dấu sao "*789" (gọn hơn "•• 789")
 *  ở thẻ nguồn, sheet nguồn, số thẻ bước xác thực, chuyển nhanh và lịch sử. */
export const lastDigits = (value: string) => `*${value.replace(/\D/g, "").slice(-3)}`
export const PEOPLE = [
  { name: "Nguyễn Văn A", phone: "0939 399 222", contactName: "Anh Văn A", initials: "NA" },
  { name: "Phạm Minh Nhật", phone: "0907 781 921", initials: "PN" },
  { name: "Nguyễn Văn An", phone: "0901 232 512", initials: "NA" },
  { name: "Trần Thị Thu Thảo", phone: "0916 788 828", initials: "TT" },
  { name: "Minh Anh", phone: "0904 883 192", initials: "MA" },
  { name: "Cường Cao", phone: "0935 671 256", initials: "CC" },
]
export const BANKS = ["Techcombank", "Vietcombank", "VietinBank", "BIDV", "MB Bank", "ACB", "VPBank", "Sacombank", "Agribank"]
export const SERVICES = ["Nạp tiền vào ví", "Rút tiền", "Chuyển tiền P2P", "Chuyển tiền đến ngân hàng", "Nhận tiền từ ví VinPay", "Nhận tiền từ ngân hàng", "Quét QR", "Thanh toán VNPAY QR", "VietQR global", "VinPay Earn", "Cashloan", "VinPaylater", "Thanh toán dịch vụ GSM", "Hoàn tiền", "Cổng thanh toán", "Nạp tiền điện thoại", "Thanh toán hóa đơn", "Payment hub", "Mua mã thẻ"]
export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: "VSP20261030001", title: "Nạp tiền", recipient: "Từ Techcombank *789", amount: 1_000_000, status: "success", source: "bank", date: "30/10/2026" },
  { id: "VSP20261030002", title: "Chuyển tiền", recipient: "Nguyễn Văn A", amount: -250_000, status: "success", source: "wallet", date: "30/10/2026" },
  { id: "VSP20261029003", title: "Thanh toán", recipient: "Hoá đơn Internet", type: "bill", amount: -85_000, status: "pending", source: "wallet", date: "29/10/2026" },
  { id: "VSP20261029004", title: "Thanh toán VNPAY QR", recipient: "Highlands Coffee", amount: -65_000, status: "failed", source: "wallet", date: "29/10/2026" },
  { id: "VSP20260928005", title: "Nhận tiền", recipient: "Phạm Minh Nhật", amount: 200_000, status: "success", source: "wallet", date: "28/09/2026" },
]
export const DEFAULT_FILTERS: Filters = { month: "all", sources: [], status: "all" }
// Compatibility for currency slots and editable inputs; formatter owned by Shared/DLS.
export { formatMoneyNumber as money } from "@core/lib/money"
import { formatMoneyNumber as money } from "@core/lib/money"
export const valueOf = (draft: Draft) => Math.round(Number(draft.amount || 0) * (draft.currency === "LAK" ? draft.rate : 1))
export const totalOf = (draft: Draft) => valueOf(draft) + draft.fee
export const purposeTitle = (draft: Draft) => ({ topup: "Nạp tiền", withdraw: "Rút tiền", transfer: "Chuyển tiền", merchant: "Thanh toán" })[draft.purpose]
/** Tên giao dịch ghi vào lịch sử / chọn mẫu Kết quả. Quét V-Smart QR của cổng (F30) có mẫu riêng "Thanh toán V-Smart QR" (FigJam 672:23669). */
export const transactionTitle = (draft: Draft) => draft.origin === "F30" ? "Thanh toán VinPay QR" /* PO QD-qr-result-* 05/12 */ : purposeTitle(draft)
/** Nguồn ngân hàng vừa liên kết (F26 → Nạp / Rút): id cố định "linked", đứng đầu danh sách nguồn ngân hàng. */
export const linkedSource = (bank: string): Source => ({ id: "linked", name: bank, detail: "*393", bank: true })
/** Bank authentication follows the selected funding source, including a newly linked bank. */
export function fundingAuthentication(draft: Draft): "napas" | "app-approval" | "app-code" {
  const bank = draft.source === "linked" ? draft.linkedBank : SOURCES.find(s => s.id === draft.source)?.name
  if (draft.source === "napas") return "napas"
  return bank === "Techcombank" ? "app-approval" : "app-code"
}
export const sourceOptions = (draft: Draft) => draft.product === "earn" ? [...SOURCES.filter(s => s.id === "wallet").map(s => ({ ...s, balance: draft.walletBalance, detail: `${money(draft.walletBalance)}đ` })), ...(draft.linkedBank ? [linkedSource(draft.linkedBank)] : []), ...SOURCES.filter(s => s.bank)] : draft.purpose === "topup" || draft.purpose === "withdraw" ? [...(draft.linkedBank ? [linkedSource(draft.linkedBank)] : []), ...SOURCES.filter(s => s.bank)] : SOURCES.filter(s => !(draft.noBanks && s.id !== "wallet")).map(s => s.id === "wallet" ? { ...s, balance: draft.walletBalance, detail: `${money(draft.walletBalance)}đ` } : s.id === "earn" && draft.earnBalance !== undefined ? { ...s, balance: draft.earnBalance, detail: `${money(draft.earnBalance)}đ` } : s)

export function seedDraft(s: Scenario): Draft {
  s = withPreviewContext(s)
  const topup = ["F01", "F02", "F03", "F04"].includes(s.flowId) || s.variant === "topup"
  const merchant = ["F15", "F16", "F17", "F30"].includes(s.flowId)
  const foreign = s.variant.startsWith("foreign")
  const bank = s.flowId === "F07" || s.flowId === "F05" || s.variant === "bank"
  /* VietQR global (Figma WIP wROJ 40026078:36080 · 40026086:68248/69418/69724 · 40026668:38890/39097 · 40025674:52206):
     `foreign[-fixed][-<edge>]` = same LAK amount screen, edge picked by data (LAK amount / wallet balance), not a new screen. */
  const foreignEdge = foreign ? s.variant.replace(/^foreign(-fixed)?-?/, "") : ""
  const foreignFixed = s.variant.startsWith("foreign-fixed")
  const amount = foreign ? (foreignEdge === "min" ? (foreignFixed ? "30" : "20") : foreignEdge === "max" ? (foreignFixed ? "5000000" : "99000000") : foreignFixed || foreignEdge === "insufficient" ? "750000" : "888888")
    : s.variant === "empty" || s.variant === "add-empty" ? "" : s.variant === "over-wallet" ? "25000000" : s.variant === "min" ? "1000" : s.variant === "max" ? "2000000000" : s.variant.includes("insufficient") ? "25000000" : s.flowId === "F11" ? "100000" : "500000"
  return withPreviewFee({ ...{
    purpose: topup ? "topup" : s.flowId === "F05" ? "withdraw" : merchant ? "merchant" : "transfer",
    amount, currency: foreign && s.variant !== "foreign-vnd" ? "LAK" : "VND", rate: 12,
    beneficiary: topup || s.flowId === "F05" ? "Nguyễn Văn An" : merchant ? "Highlands Coffee" : s.flowId === "F07" ? "NGUYỄN VĂN MẠNH" : "Nguyễn Văn A",
    contactName: s.flowId === "F06" ? "Anh Văn A" : undefined,
    account: s.flowId === "F05" ? "1900 3328 6789" : bank ? "1900 3328 2393" : "0939 399 222", bank: bank ? "Techcombank" : "VinPay",
    note: s.variant === "long-note" ? (bank ? "Nguyen Van A chuyen tien an trua va ca phe ngay thu sau" : "Nguyễn Văn A chuyển tiền ăn trưa và cà phê ngày thứ sáu") : merchant ? "Thanh toán đơn hàng" : bank ? "Nguyen Van An chuyen tien" : "Nguyễn Văn An chuyển tiền",
    source: topup || s.flowId === "F05" || s.variant === "bank-source" ? "bank" : "wallet",
    fee: foreign ? (foreignEdge === "free" ? 0 : 12000) : s.variant === "paid" || s.variant === "fee-sheet" ? 5000 : bank && s.flowId !== "F05" ? 1100 : 0,
    origin: s.flowId,
    ...(topup && s.variant === "daily" ? { depositDailyRemaining: 200_000 } : {}),
    ...(topup && s.variant === "wallet-capacity" ? { walletCapacityRemaining: 0 } : {}),
    /* State "không đủ số dư" = mọi nguồn đều không khả dụng (luật hàng Nguồn thanh toán) → không có ngân hàng liên kết. */
    ...(s.variant.includes("insufficient") && !topup && s.flowId !== "F05" ? { noBanks: true } : {}),
    walletBalance: foreignEdge === "insufficient" ? 137_500 : s.flowId === "F07" ? 2_328_000 : 20_000_000,
    earnBalance: 2_137_500,
  } as Draft, ...qrSeed(s) })
}

/* Scan QR (F11 · F15 · F16 · F17): dữ liệu đúng tiền đề nhánh Figma k8O71 (pd-questions/scanqr.json). Merchant: tên + mô tả
   merchant (account = mô tả, không phải ví / SĐT); nội dung lấy từ QR khi QR có; QR không số tiền chưa nhập = 0đ. */
/* Reviewer QD-vn1-open-empty (26/11): mô tả merchant một thông tin, không dấu phẩy. */
const MERCHANT_DESC = "Chi nhánh Vincom Bà Triệu"
const QR_ORDER_NOTE = "Thanh toán đơn hàng HD-301026"
function qrSeed(s: Scenario): Partial<Draft> {
  const id = s.id
  /* F30 V-Smart QR của cổng V-Smart Pay (FigJam 672:23669): đơn hàng của merchant, số tiền cố định, thanh toán qua cổng. */
  if (s.flowId === "F30") return {
    beneficiary: "Vinhomes Resident", bank: "V-Smart QR", account: "Qua cổng thanh toán V-Smart Pay", note: "Thanh toán đơn hàng UB8382R", fee: 0,
    ...(s.variant.includes("insufficient") ? { amount: "6000000", walletBalance: 137_500 } : { amount: s.variant === "face" || (s.view === "biometric" && s.variant === "face") ? "12000000" : "6000000" }),
  }
  if (["F15", "F16", "F17"].includes(s.flowId)) {
    const fixedQr = id === "F15-S05" || s.flowId === "F16" || id === "F17-S05"
    return {
      bank: s.flowId === "F17" ? "VietQR" : "VNPAY", account: s.variant.startsWith("foreign") ? "Viêng Chăn, Lào" : MERCHANT_DESC,
      note: fixedQr ? QR_ORDER_NOTE : "Thanh toán đơn hàng",
      ...(id === "F15-S02" || id === "F15-S24" || id === "F15-S23" ? { amount: "" } : {}),
      /* Type 4 QR có số tiền; min / max = số tiền trong QR nằm ngoài hạn mức (Handoff VNPAY 40018649:31098 / 31165). */
      ...(s.flowId === "F16" && !s.variant.includes("insufficient") ? { amount: s.variant === "min" ? "2" : s.variant === "max" ? "2000000000" : s.variant === "over-wallet" ? "25000000" : "100000", fee: id === "F16-S03" || s.variant === "paid" ? 5000 : 0 } : {}),
      ...(id === "F17-S03" || id === "F17-S04" ? { fee: 5600 } : {}),
    }
  }
  if (id === "F11-S01") return { note: "Tiền ăn trưa" }
  if (id === "F11-S02") return { fee: 0 }
  if (id === "F11-S03") return { walletBalance: 50_000, source: "vietinbank", fee: 0 }
  if (id === "F11-S04") return { noBanks: true }
  if (id === "F12-S16") return { sourceDemo: 1, walletBalance: 137_500 }
  if (id === "F12-S17") return { sourceDemo: 2, source: "vietinbank" }
  return {}
}

/** Design Engine Type › Có phí / Miễn phí (user 2026-11-17): ?fee=paid|free forces a fee on, or off, for any transaction. */
function withPreviewFee(draft: Draft): Draft {
  const fee = previewParam("fee")
  if (fee === "free") return { ...draft, fee: 0 }
  /* PRD Nạp/Rút: phí cố định Miễn phí (TCB không Fee/Tax) — Nạp/Rút ví luôn 0đ, kể cả ?fee=paid (user 2026-11-19). */
  if ((draft.purpose === "topup" || draft.purpose === "withdraw") && draft.product !== "earn") return { ...draft, fee: 0 }
  if (fee === "paid" && !(draft.fee > 0)) return { ...draft, fee: 1100 }
  return draft
}

/** Design Engine shows a shared state (Face ID, Smart OTP…) inside one flow's page: ?ctx=F06 seeds the draft from that flow
    so the screen behind it is that transaction, not Nạp tiền (user 2026-11-17). The state's own view stays the same. */
function withPreviewContext<T extends { flowId: string; view?: string }>(s: T): T {
  const ctx = previewParam("ctx")
  if (!ctx || !/^F\d{2}$/.test(ctx) || ctx === s.flowId) return s
  return ["biometric", "otp", "amount", "confirm"].includes(s.view ?? "") ? { ...s, flowId: ctx } : s
}

/* Preview params come from the page's useSearchParams (set by CorePaymentApp before it seeds), so the server render and the
   browser seed the same draft — reading window.location here made them differ (React #418). */
let previewQuery: { get(name: string): string | null } | null = null
export function setPreviewQuery(query: { get(name: string): string | null } | null) { previewQuery = query }
function previewParam(name: string): string | null { return previewQuery?.get(name) ?? null }
