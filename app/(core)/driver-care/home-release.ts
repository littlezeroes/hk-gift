import { reached, type Phase } from "./_content"

/* Timeline Home theo tài liệu (Brief 12/10 · "Chốt quyền lợi theo phân hạng" 15/10):
 *  t11 = 30/11/2026 Giai đoạn 1 (MVP): Ví VinPay · Sinh lời tự động · Quỹ dự phòng (Vay nhanh) · NOXH
 *  t12 = T12/2026 Giai đoạn 2: + thanh tiến trình/nhiệm vụ lên hạng, mã Green SM online, QR đặc quyền offline
 *  t1  = T1/2027: Ứng thu nhập (ứng lương)
 *  t3  = T3/2027: Trả góp (thiết bị, nhu yếu phẩm, xe EV)
 * Brief mục 3.2 ghi hiển thị "Sắp ra mắt" — 20/10 đổi: chưa ra mắt thì ẩn hẳn trên Home. */
export const HOME_RELEASE_PHASES = ["t11", "t12", "t1", "t3"] as const

/** Đặc quyền tài chính trên Home (21/10): 1 danh sách cấu hình, thêm dịch vụ = thêm 1 dòng.
 *  group "wallet"  → 2 card số dư xếp 2 cột (Ví VinPay · Smart Earn)
 *  group "service" → mỗi dịch vụ 1 card ngang bên dưới, cùng khuôn: icon · tên + giá trị · CTA (Vay nhanh, Ứng lương, Trả góp, Bảo hiểm xe…)
 *  promo: giá trị chạy luân phiên với `sub` (chữ vàng ánh kim)
 *  from: mốc ra mắt (chưa tới → ẩn) · null = chưa có mốc, chỉ hiện khi xem thử ?svc=all
 *  icon: key trong rankVisual().financeIcons (đổi màu theo hạng) */
export type FinanceIcon = "wallet" | "saving" | "vay" | "ungLuong" | "traSau" | "insurance" | "noxh"
/** badge: nhãn khuyến mãi ngắn trên dịch vụ (ưu tiên hơn "Mới") · minRank: chỉ hiện từ hạng này (0–4) · placeholder: ô chờ data khi xem thử ?svc=N */
export type FinanceItem = { key: string; group: "wallet" | "service"; name: string; sub: string; promo?: string; badge?: string; cta?: string; icon: FinanceIcon; path: string | null; from: Phase | null; minRank?: number; placeholder?: boolean; category?: FinanceCategory }
/** Nhóm trong sheet "Tất cả dịch vụ" (thứ tự hiển thị) — danh sách nhóm chưa chốt, tiêu đề kèm {chờ data}. Thiếu category → "Khác". */
export const FINANCE_CATEGORIES = ["Tài chính", "Nhà ở", "Bảo hiểm", "Khác"] as const
export type FinanceCategory = (typeof FINANCE_CATEGORIES)[number]

export const HOME_FINANCE: FinanceItem[] = [
  { key: "vinpay", group: "wallet", name: "Ví VinPay", sub: "Nhận thu nhập, thanh toán", cta: "Xem ví", icon: "wallet", path: "/driver-care/home/vi", from: "t11" },
  { key: "earn", group: "wallet", name: "Sinh lời", sub: "Lên đến 5,7%/năm", cta: "Sinh lời", icon: "saving", path: "/driver-care/services/saving", from: "t11" },
  { key: "loan", group: "service", name: "Vay nhanh", sub: "Đến 100 triệu", promo: "Vay 3tr lãi 0%", badge: "Lãi 0%", cta: "Khám phá ngay", icon: "vay", path: "/driver-care/vay-nhanh/gioi-thieu/onboarding", from: "t11", category: "Tài chính" },
  // NOXH Vinhomes (22/10): từ card riêng → 1 icon dịch vụ + 1 banner; chỉ hạng Tốt trở lên như card cũ
  { key: "noxh", group: "service", name: "Nhà ở xã hội", sub: "Giảm 1,5–3,5% · vay đến 90%", cta: "Khám phá", icon: "noxh", path: "/driver-care/opt/h4/noxh", from: "t11", minRank: 3, category: "Nhà ở" },
  { key: "advance", group: "service", name: "Ứng lương", sub: "Nhận trước thu nhập đã chạy", cta: "Ứng ngay", icon: "ungLuong", path: "/driver-care/home/ung-luong/gioi-thieu", from: "t1", category: "Tài chính" },
  { key: "installment", group: "service", name: "Trả góp", sub: "Mua xe điện, thiết bị, trả dần", cta: "Khám phá", icon: "traSau", path: null, from: "t3", category: "Tài chính" },
  { key: "insurance", group: "service", name: "Bảo hiểm xe", sub: "Thêm an tâm trên mỗi hành trình", cta: "Khám phá", icon: "insurance", path: "/driver-care/services/insurance", from: null, category: "Bảo hiểm" },
]

/** Mục đã ra mắt ở mốc `phase` và mở cho hạng `rank`. all = xem thử mọi mục kể cả chưa có mốc. */
export const homeFinance = (phase: Phase, all = false, rank = 4) =>
  HOME_FINANCE.filter(item => (all || (item.from !== null && reached(phase, item.from))) && rank >= (item.minRank ?? 0))

/** Xem thử ?svc=N (1–12): 2 ví + N dịch vụ theo thứ tự cấu hình; thiếu dịch vụ → ô "Service N" (icon gen chung, chờ data thật). */
export const previewFinance = (n: number): FinanceItem[] => {
  const services = HOME_FINANCE.filter(item => item.group === "service")
  const pad = Array.from({ length: Math.max(0, n - services.length) }, (_, i): FinanceItem =>
    ({ key: `service-${services.length + i + 1}`, group: "service", name: `Service ${services.length + i + 1}`, sub: "{chờ data}", icon: "wallet", path: null, from: null, placeholder: true }))
  return [...HOME_FINANCE.filter(item => item.group === "wallet"), ...services.slice(0, n), ...pad]
}
