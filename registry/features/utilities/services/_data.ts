/* Danh mục dịch vụ của ví trên Tiện ích, gom theo nhóm (Teams UXUI "[Tiện ích Vinclub] Home ví", Trâm 17/11, mục 2:
   "gom theo nhóm dịch vụ, trước mắt hiển thị tối đa 4 - 6 widget dịch vụ").
   Nguồn tên:
   - Hóa đơn & điện thoại: ô Tiện ích (Huy 02/12) + danh sách VAS (vas/_lib/data.ts SERVICES / SERVICE_GROUPS).
   - Bảo hiểm: ô Tiện ích + luồng /insurance (TNDS xe máy, ô tô).
   - Quỹ dự phòng: ô Tiện ích + luồng /cash-loan. Sinh lời: thẻ ví VinPay Earn.
   - Vé tàu: ô Tiện ích (case Sắp ra mắt UI-23).
   ĐỀ XUẤT (chưa có màn / chưa có nguồn): tên nhóm "Tài chính", "Du lịch & di chuyển", "Sức khoẻ"; dịch vụ Nghỉ dưỡng, Di chuyển,
   Đặt lịch khám và dòng mô tả của chúng — chờ PO chốt danh mục dịch vụ theo kênh.
   Luật hiển thị (đề xuất): widget theo thứ tự nhóm; tối đa 6 widget (3 hàng × 2); nhiều hơn 6 → 6 widget đầu + "Xem tất cả" ở tiêu đề
   khu Dịch vụ, mở trang Tất cả dịch vụ theo nhóm. Dịch vụ "Sắp ra mắt" xếp sau dịch vụ đang dùng được. */

export type ServiceGroupId = "bill-phone" | "insurance" | "finance" | "travel" | "health"
export type ServiceEntry = {
  id: string
  label: string
  sub?: string
  /** Ảnh dịch vụ (serviceVisualUrl key). */
  art: string
  /** Route mở dịch vụ trong app ví; không có = chưa có luồng (prototype báo đang phát triển). */
  href?: string
  soon?: boolean
}
export type ServiceGroup = { id: ServiceGroupId; title: string; proposal?: boolean; services: ServiceEntry[] }

export const SERVICE_CATALOG: ServiceGroup[] = [
  { id: "bill-phone", title: "Hóa đơn & điện thoại", services: [
    { id: "electric", label: "Điện", sub: "Thanh toán tiền điện", art: "electric", href: "/vas/bill/input?type=electric" },
    { id: "water", label: "Nước", sub: "Thanh toán tiền nước", art: "water", href: "/vas/bill/provider?type=water" },
    { id: "internet", label: "Internet", sub: "Thanh toán internet", art: "internet", href: "/vas/bill/provider?type=internet" },
    { id: "loan-bill", label: "Khoản vay", sub: "Thanh toán khoản vay", art: "loan", href: "/vas/bill/provider?type=loan" },
    { id: "topup", label: "Nạp tiền điện thoại", sub: "Nạp tiền điện thoại trả trước", art: "topup", href: "/vas/topup" },
    { id: "card", label: "Mua mã thẻ", /* VAS không có câu mô tả → không dòng phụ */ art: "card", href: "/vas/card" },
    { id: "data", label: "Mua data", sub: "Gói data di động", art: "data", href: "/vas/data" },
  ] },
  { id: "insurance", title: "Bảo hiểm", services: [
    { id: "insurance", label: "Bảo hiểm TNDS", sub: "Xe máy, ô tô", art: "insurance", href: "/insurance/entry" },
  ] },
  { id: "finance", title: "Tài chính", proposal: true, services: [
    { id: "earn", label: "Sinh lời", sub: "Đến 5,75%/năm", art: "saving", href: "/ui-templates/sumeria/vsp?walletDesign=noir&deck=earn" /* Huy 10/12: trang Sinh lời cũ đã xoá, về thẻ Sinh lời trong Ví của tôi */ },
    { id: "fund", label: "Quỹ dự phòng", sub: "Hạn mức đến 50 triệu", art: "fund", href: "/cash-loan" },
  ] },
  { id: "travel", title: "Du lịch & di chuyển", proposal: true, services: [
    { id: "train", label: "Vé tàu", sub: "Bắc – Nam, chọn chỗ ngồi", art: "train" },
    { id: "stay", label: "Nghỉ dưỡng", sub: "Đặt phòng khách sạn", art: "stay" },
    { id: "move", label: "Di chuyển", sub: "Đặt xe, sạc xe điện", art: "car" },
  ] },
  { id: "health", title: "Sức khoẻ", proposal: true, services: [
    { id: "clinic", label: "Đặt lịch khám", sub: "Khám bệnh, tiêm chủng", art: "health" },
  ] },
]

/** Widget trên Tiện ích, theo thứ tự nhóm. Sinh lời không có widget (đã là thẻ ví ở trên). */
export const SERVICE_WIDGETS = ["bill-phone", "insurance", "fund", "train", "stay", "move", "clinic"] as const
export type ServiceWidgetId = typeof SERVICE_WIDGETS[number]
/** Tối đa widget trên Tiện ích (3 hàng × 2). */
export const MAX_SERVICE_WIDGETS = 6

/** Số dịch vụ (widget) đang mở trên kênh: `?services=2|3|4|5|6|7` (mặc định 2 = Hóa đơn & điện thoại, Bảo hiểm). */
export function serviceWidgets(count: number): { shown: ServiceWidgetId[]; more: boolean } {
  const all = SERVICE_WIDGETS.slice(0, Math.max(0, Math.min(SERVICE_WIDGETS.length, count)))
  return { shown: all.slice(0, MAX_SERVICE_WIDGETS), more: all.length > MAX_SERVICE_WIDGETS }
}

/** Danh mục ở trang Tất cả dịch vụ ứng với số dịch vụ đang mở (`count`); nhóm không còn dịch vụ thì ẩn. */
export function serviceCatalog(count: number, soonTrain = false): ServiceGroup[] {
  const open = new Set<string>(SERVICE_WIDGETS.slice(0, count))
  const keep = (s: ServiceEntry) => {
    if (s.id === "fund" || s.id === "train" || s.id === "stay" || s.id === "move" || s.id === "clinic") return open.has(s.id)
    if (s.id === "earn") return open.has("fund") /* nhóm Tài chính hiện cùng Quỹ dự phòng */
    return true
  }
  return SERVICE_CATALOG
    .map(g => ({ ...g, services: g.services.filter(keep).map(s => s.id === "train" && soonTrain ? { ...s, sub: "Sắp ra mắt", soon: true } : s) }))
    .filter(g => g.services.length > 0)
}
