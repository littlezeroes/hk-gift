/* Ứng lương — số liệu mẫu theo Proposal (Concept 3: chạy độc lập với Ví tài xế).
 * ⚠ Giả định chờ PO chốt: phí khoản vay 1,5%/7 ngày, giảm 50% phí khi nhận về Ví VinPay,
 *   hạn mức ứng thêm 600.000đ, hạn trả 26/10/2026.
 * Params giữ qua URL: amt (số tiền) · to (vsmart | bank) · pay (once | daily) · adv=1 (đang có khoản ứng) */

export const EARNED = 1_400_000 // thu nhập đã chạy, chờ quyết toán T4 → vùng "ứng lương"
export const LIMIT = 2_000_000 // hạn mức tối đa; phần vượt EARNED là khoản vay
export const MIN = 100_000
export const STEP = 50_000
export const RATE_EWA = 0.007 // 0,7% / 7 ngày (Proposal: ứng 1tr phí 7.000đ)
export const RATE_LOAN = 0.015 // ⚠ giả định
export const VSMART_OFF = 0.5 // ⚠ giả định
export const DAYS = 7
export const DUE = "26/10/2026"
export const SETTLE = "T4, 21/10"

export type To = "vsmart" | "bank"
export type Pay = "once" | "daily"

export const vnd = (n: number) => `${Math.round(n).toLocaleString("vi-VN")}đ`
const round100 = (n: number) => Math.round(n / 100) * 100

export function quote(amt: number, to: To) {
  const ewa = Math.min(amt, EARNED)
  const loan = Math.max(0, amt - EARNED)
  const base = round100(ewa * RATE_EWA + loan * RATE_LOAN)
  const fee = to === "vsmart" ? round100(base * (1 - VSMART_OFF)) : base
  const total = amt + fee
  return { ewa, loan, base, fee, total, daily: round100(total / DAYS) }
}

export function readParams(sp: URLSearchParams) {
  const raw = Number(sp.get("amt") ?? 1_000_000)
  const amt = Math.min(LIMIT, Math.max(MIN, Number.isFinite(raw) ? raw : 1_000_000))
  const to: To = sp.get("to") === "bank" ? "bank" : "vsmart"
  const pay: Pay = sp.get("pay") === "daily" ? "daily" : "once"
  return { amt, to, pay, active: sp.get("adv") === "1" }
}

export const STEPS = ["gioi-thieu", "vi-tai-xe", "tong-quan", "so-tien", "xac-nhan", "thanh-cong", "chi-tiet", "khong-du-tien"] as const
export type Step = (typeof STEPS)[number]
