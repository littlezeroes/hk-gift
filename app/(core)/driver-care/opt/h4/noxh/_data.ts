/* Dữ liệu dùng chung cho luồng NOXH: ① onboarding → ② chọn căn → ③ lộ trình sở hữu. */
export const assets = "/driver-care/noxh/"

/* Ước tính khoản vay: trả góp đều (annuity) với lãi suất GIẢ ĐỊNH — cần chốt với đối tác ngân hàng. */
export const RATE = 0.08 // /năm
export const TERMS = [10, 15, 20, 25]
export const MIN_DOWN = 10 // % — hỗ trợ đến 90% giá nhà
export const monthly = (loan: number, years: number) => { const r = RATE / 12, n = years * 12; return loan * r / (1 - (1 + r) ** -n) }
export const fmt = (n: number, d = 0) => n.toLocaleString("vi-VN", { maximumFractionDigits: d })
export const trd = (n: number) => `${fmt(Math.round(n * 1000) * 1000)}đ` // n: triệu → hiển thị đủ đồng, làm tròn nghìn

/* Bảng giá căn — "Quy hoạch quyền lợi HST VGR" sheet "NOXH - Ngọc tạm tính" (20/10): dùng chung Happy Homes Tràng Cát & Phố Hiến.
 * price: triệu đồng. Sheet chưa có diện tích → ẩn. */
export type Unit = { id: string; type: "Studio" | "1PN" | "2PN" | "3PN"; name: string; area?: number; price: number; image: string; discount: number }
/* Mức giảm theo hạng + thời gian tích lũy (sheet tạm tính, chờ MKP xác nhận; ngân sách VHM):
 *   Diamond 6 tháng / Platinum 12 tháng → 1,5% · Diamond 12 tháng / Platinum 24 tháng → 3,5% */
export const DISCOUNT_TIERS = [
  { pct: 1.5, when: "Hạng cao nhất tích lũy 6 tháng, hạng kế tiếp 12 tháng" },
  { pct: 3.5, when: "Hạng cao nhất tích lũy 12 tháng, hạng kế tiếp 24 tháng" },
] as const
export const UNITS: Unit[] = [
  { id: "studio", type: "Studio", name: "Căn Studio", price: 708, image: "unit-studio.jpg", discount: 1.5 },
  { id: "1pn", type: "1PN", name: "Căn 1 phòng ngủ", price: 777, image: "unit-1pn.jpg", discount: 1.5 },
  { id: "2pn", type: "2PN", name: "Căn 2 phòng ngủ", price: 1300, image: "unit-2pn.jpg", discount: 1.5 },
  { id: "3pn", type: "3PN", name: "Căn 3 phòng ngủ", price: 1700, image: "unit-2pn-goc.jpg", discount: 1.5 },
]
export const netPrice = (u: Unit) => Math.round(u.price * (1 - u.discount / 100))
export const unitOf = (id: string | null) => UNITS.find(u => u.id === id) ?? UNITS[1]
/* "Trả từ": trả trước tối thiểu, kỳ hạn dài nhất. */
export const payFrom = (price: number) => monthly(price * (1 - MIN_DOWN / 100), TERMS[TERMS.length - 1])

export const STEPS = [
  ["step1-save.png", "Tích lũy 3,4 triệu đồng mỗi tháng vào VinPay Earn"],
  ["step2-sign.png", "Ký hợp đồng mua nhà sau 6 tháng"],
  ["step3-support.png", "Hỗ trợ lên đến 90% giá nhà"],
  ["step4-pay.png", "Trả góp phù hợp thu nhập"],
] as const

/* Lộ trình Gói An cư — công thức suy ra từ sheet "Chạy GSM - Mua nhà Vinhomes" (thu nhập 16 triệu/tháng),
 * khớp 3 nhóm mẫu (0 / 50 / 100 triệu với căn 800 triệu → ký sau 24 / 9 / 6 tháng, trả ~7,2 / 7,2 / 6,2 triệu):
 * để dành 3,4 triệu/tháng vào Hũ An cư (sinh lời 5,7%/năm) · ký khi đủ ~10,35% giá căn (sớm nhất tháng 6)
 * · GSM ứng phần còn thiếu tới 30% (trần 19,5% giá căn) · năm 1–5 ≈ 0,4% giá căn + 2,57% khoản ứng
 * · từ năm 6 ≈ 3,4 triệu cho căn 800 triệu (tỉ lệ theo giá căn) — cần business xác nhận. Đơn vị: triệu đồng. */
export const SAVE = 3.4
export const PRICES = [600, 800, 1000]
export const READY = [0, 50, 100]
export const readyLabel = (r: number) => r ? `Khoảng ${trd(r)}` : "Chưa có tiền"
export const readyHint = (r: number) => r ? "Rút ngắn thời gian để dành" : "Để dành từ đầu"
export function roadmap(price: number, ready: number) {
  const r = 0.057 / 12
  const at = (n: number) => ready * (1 + r) ** n + SAVE * (((1 + r) ** n - 1) / r)
  let sign = 6
  while (at(sign) < price * 0.1035 && sign < 240) sign++
  const ancu = Math.max(0, Math.min(price * 0.195, price * 0.3 - at(sign)))
  return { sign, ancu, early: price * 0.004 + ancu * 0.0257, later: SAVE * price / 800 }
}
