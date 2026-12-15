/** Interactive Figma prototype: illustrative figures only; no lending API calls. */
export const LOAN_BASE = "/driver-care/home/quy-du-phong"
export const TERMS = [
  { months: 12, monthly: 5197000, rate: "3.2" },
  { months: 15, monthly: 4458000, rate: "3.2" },
  { months: 18, monthly: 3975000, rate: "3.3" },
  { months: 21, monthly: 3640000, rate: "3.3" },
  { months: 24, monthly: 3395000, rate: "3.3" },
  { months: 30, monthly: 3067000, rate: "3.4" },
  { months: 36, monthly: 2966000, rate: "3.4" },
  { months: 42, monthly: 2735000, rate: "3.4" },
]
export const money = (n: number) => new Intl.NumberFormat("vi-VN").format(n) + "đ"
export const INITIAL_DRAFT = {
  amount: 45000000, months: 12,
  occupation: "Công nhân", income: "Từ 5.000.000đ", purpose: "Mua đồ dùng, trang thiết bị gia đình",
  city: "Thành phố Hồ Chí Minh", district: "Quận 1", ward: "Phường 17", street: "24 Nguyễn Văn Trỗi",
  bank: "VinPay", sameAddress: false,
  contact1: "", relation1: "Bố/Mẹ", phone1: "", contact2: "", relation2: "Bố/Mẹ", phone2: "",
}
export type LoanDraft = typeof INITIAL_DRAFT
export function repayment(draft: LoanDraft) {
  if (draft.amount <= 3000000) return { monthly: Math.round(draft.amount / draft.months), total: draft.amount, rate: "0" }
  const term = TERMS.find(t => t.months === draft.months) ?? TERMS[0]
  const monthly = Math.round(term.monthly * draft.amount / 45000000)
  return { monthly, total: monthly * term.months, rate: term.rate }
}
export const QUESTIONS = [
  "Điều kiện để đăng ký khoản vay là gì?", "Tôi có thể vay tối đa bao nhiêu tiền?",
  "Tôi có thể chọn kỳ hạn vay bao lâu?", "Lãi suất và phí được tính như thế nào?",
  "Tôi cần chuẩn bị giấy tờ gì khi vay?", "Mất bao lâu để được phê duyệt khoản vay?",
  "Sau khi được duyệt, bao lâu tôi nhận được tiền?", "Tôi có thể tất toán khoản vay trước hạn không?",
  "Tôi có thể xem lịch thanh toán ở đâu?", "Điều gì xảy ra nếu tôi thanh toán trễ hạn?",
]
