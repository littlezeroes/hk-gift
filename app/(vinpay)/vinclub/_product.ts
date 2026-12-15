export const product = {
  promise: "Quyền lợi của bạn, dùng được trong cả hệ sinh thái.",
  primaryUser: "Thành viên đã có quan hệ với ít nhất một thương hiệu Vingroup, cần tìm và dùng quyền lợi phù hợp.",
  firstRelease: "Biết mình có gì → tìm quyền lợi dùng được → đổi/dùng → theo dõi kết quả và nhận hỗ trợ.",
  releaseScope: ["Tài khoản thành viên", "VPoint và quyền lợi", "Đổi và sử dụng voucher", "Khám phá dịch vụ", "Đặt kỳ nghỉ với nguồn cung sẵn sàng", "Hoạt động và hỗ trợ"],
  later: ["Chat và cộng đồng", "Chia hóa đơn", "Trợ lý AI thực hiện tác vụ", "Không gian 3D và căn hộ số"],
  metric: "Thành viên có ít nhất một lần sử dụng quyền lợi hoặc giao dịch nhận lợi ích được xác nhận trong tháng.",
} as const

export type Screen = "home" | "discover" | "wallet" | "member" | "benefit" | "redeem" | "voucher" | "activity" | "travel" | "booking" | "booking-result" | "support" | "tier"
export type VoucherState = "none" | "ready" | "used"
export type BookingState = "none" | "pending" | "confirmed" | "failed"
export interface DemoState {
  points: number
  voucher: VoucherState
  booking: BookingState
  guests: number
  nights: number
}
export const initialState: DemoState = { points: 2480, voucher: "none", booking: "none", guests: 2, nights: 1 }
export const voucherCost = 500
export const roomRate = 1800000
export const money = (value: number) => new Intl.NumberFormat("vi-VN").format(value) + " ₫"

export function restoreDemo(value: string | null): DemoState {
  if (!value) return { ...initialState }
  try {
    const candidate = JSON.parse(value) as Partial<DemoState>
    if (!Number.isInteger(candidate.points) || candidate.points! < 0 || candidate.points! > initialState.points) return { ...initialState }
    if (!["none", "ready", "used"].includes(candidate.voucher ?? "")) return { ...initialState }
    if (!["none", "pending", "confirmed", "failed"].includes(candidate.booking ?? "")) return { ...initialState }
    if (!Number.isInteger(candidate.nights) || candidate.nights! < 1 || candidate.nights! > 5) return { ...initialState }
    if (!Number.isInteger(candidate.guests) || candidate.guests! < 1 || candidate.guests! > 4) return { ...initialState }
    return { ...initialState, ...candidate } as DemoState
  } catch {
    return { ...initialState }
  }
}
