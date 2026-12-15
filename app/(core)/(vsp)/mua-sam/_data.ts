/* Dữ liệu hub Mua sắm cho bản redesign (user 2026-11-19 "redesign lại toàn bộ, không dùng UI này").
 * Nội dung theo PRD-MKP-01 (EP_MHUB, EP_MFEA, EP_MSTO, EP_MPIK, EP_MEXP, EP_MRAI). Sự kiện dùng chung dữ liệu với bản cũ (shows.ts);
 * ưu đãi, gian hàng, gợi ý chép từ bản cũ (events.tsx, offers.ts, december/benefits) vì các file đó kéo theo UI cũ. */
import { SHOWS, showStatus, statusLabel, showPrice, HERO_SHOW_ID, type Show } from "../../../(vinclub)/vinclub-home/experience/shows"

export { SHOWS, showStatus, statusLabel, showPrice, HERO_SHOW_ID, type Show }

export const HUB = { title: "Mua sắm", description: "Chợ VinClub · chọn đúng cho bạn" } as const

/** EP_MHUB.US01 AC 02 — thứ tự mặc định. */
export const SECTION_TITLES = { stores: "Gian hàng", picks: "VinClub chọn cho bạn", experience: "Trải nghiệm trước khi mua", events: "Sự kiện", offers: "Tất cả ưu đãi" } as const

/** EP_MFEA.US01 — ba loại poster, xếp theo thứ tự: ưu đãi/flash sale → sa bàn → sự kiện HOT. */
export type Poster =
  | { kind: "flash"; id: string; brand: string; logo: string; title: string; line: string; image: string }
  | { kind: "map"; id: string; project: string; zone: string; line: string; image: string }
  | { kind: "hot"; id: string; title: string; when: string; price: string; presale: boolean; image: string }
export const POSTERS: Poster[] = [
  { kind: "flash", id: "flash-vinpearl", brand: "Vinpearl", logo: "/vinclub-vouchers/logos-cut/vinpearl.png", title: "Ưu đãi 40% đêm nghỉ Vinpearl", line: "Còn 12 ngày · hạng Gold, Platinum, Diamond", image: "/vinclub-assets/shows/sunset.webp" },
  { kind: "map", id: "map-dao-ngoc", project: "Vinhomes", zone: "Biệt thự Đảo Ngọc", line: "Xem toàn cảnh phân khu trên sa bàn 3D", image: "/vinclub-assets/shows/dao-ngoc.webp" },
  { kind: "hot", id: HERO_SHOW_ID, title: "8Wonder · World Tour 2026", when: "T12/2026", price: "Từ 1.500.000đ", presale: true, image: "/vinclub-assets/shows/show-8wonder.webp" },
]

/** EP_MSTO.US01/US02 — nhóm và ô; Sắp có theo bản khởi tạo (AC 03). Icon bộ 3D anodized của Tiện ích. */
export type StoreTile = { id: string; label: string; icon: string; soon?: boolean }
export const STORE_GROUPS: { id: string; name: string; items: StoreTile[] }[] = [
  { id: "vin", name: "Sản phẩm & Dịch vụ Vingroup", items: [
    { id: "events", label: "Sự kiện", icon: "events" }, { id: "deals", label: "Ưu đãi", icon: "deals" }, { id: "stay", label: "Khách sạn", icon: "stay", soon: true }, { id: "parks", label: "Vui chơi", icon: "experience", soon: true },
    { id: "sa-ban", label: "Sa bàn ảo", icon: "sa-ban" }, { id: "home", label: "Dự án BĐS", icon: "home" }, { id: "car", label: "Xe điện", icon: "car" }, { id: "health", label: "Đặt lịch khám", icon: "health", soon: true },
  ] },
  { id: "essential", name: "Dịch vụ thiết yếu", items: [
    { id: "fashion", label: "Thời trang", icon: "fashion", soon: true }, { id: "consumer", label: "Tiêu dùng", icon: "consumer", soon: true }, { id: "electronics", label: "Điện tử", icon: "electronics", soon: true }, { id: "flight", label: "Vé máy bay", icon: "flight", soon: true },
  ] },
]
export const tileIcon = (icon: string) => `/vinclub-visual/anodized/icon-category/${icon}.webp`

/** EP_MPIK.US01 — thẻ gợi ý: ảnh, thương hiệu, tiêu đề, dòng giá/hành động theo loại, logo + lý do. */
export type Pick = { id: string; kind: "hot" | "event" | "voucher" | "map" | "car"; brand: string; logo?: string; title: string; why: string; price: string; image: string }
export const PICKS: Pick[] = [
  { id: "gd", kind: "hot", brand: "8Wonder", logo: "/vinclub-vouchers/logos-cut/vinwonders.png", title: "8Wonder · World Tour 2026", why: "Presale hạng Gold", price: "Từ 1.500.000đ", image: "/vinclub-assets/shows/show-8wonder.webp" },
  { id: "gda", kind: "event", brand: "GDA", title: "GDA – Golden Disc Awards", why: "Nhắc mở bán Đợt 1 · giữa T11", price: "Giá chưa cập nhật", image: "/vinclub-assets/shows/show-awards.webp" },
  { id: "vinpearl-voucher", kind: "voucher", brand: "Vinpearl", logo: "/vinclub-vouchers/logos-cut/vinpearl.png", title: "Giảm 20% ẩm thực", why: "Ưu đãi hội viên", price: "8.000 VPoint", image: "/vinclub-vouchers/illustrations-v2/vinpearl.webp" },
  { id: "villa", kind: "map", brand: "Vinhomes", logo: "/vinclub/dls/brand-vinhomes.png", title: "Biệt thự Đảo Ngọc", why: "Bạn đã xem 2 lần", price: "Xem sa bàn", image: "/vinclub-assets/shows/dao-ngoc.webp" },
  { id: "drive", kind: "car", brand: "VinFast", logo: "/vinclub/dls/brand-vinfast.png", title: "Lái thử VinFast", why: "VinClub sẽ liên hệ", price: "Đăng ký lái thử", image: "/vinclub-assets/shows/vinfast-vf.webp" },
]

/** EP_MEXP.US01 — poster sa bàn + hai dòng dịch vụ (giai đoạn 1: không trạng thái, không huy hiệu). */
export const EXPERIENCE = {
  poster: { project: "Vinhomes", zone: "Phân khu Đảo Ngọc", line: "Đi một vòng dự án trước khi đến xem thật", cta: "Khám phá Sa Bàn", image: "/vinclub-assets/shows/vinhomes-apt.webp" },
  rows: [
    { id: "home", label: "Đăng ký xem nhà mẫu", icon: "home" },
    { id: "car", label: "Lái thử VinFast", icon: "car" },
  ],
} as const

/** EP_MRAI.US02 — chip theo thứ tự cố định; ưu đãi (bản cũ: december/benefits REDEMPTION_CATALOG, giá VPoint mẫu). */
export type OfferCategory = "Ăn uống" | "Mua sắm" | "Nghỉ dưỡng" | "Vui chơi" | "Xe cộ" | "Sức khỏe"
export const OFFER_CATEGORIES: OfferCategory[] = ["Ăn uống", "Mua sắm", "Nghỉ dưỡng", "Vui chơi", "Xe cộ", "Sức khỏe"]
export type Offer = { id: string; brand: string; logo: string; title: string; cost: number; art: string; category: OfferCategory }
const LOGO = (f: string) => `/vinclub-vouchers/logos-cut/${f}.png`, ART = (f: string) => `/vinclub-vouchers/illustrations-v2/${f}.webp`
export const OFFERS: Offer[] = [
  { id: "cw", brand: "WinMart", logo: LOGO("winmart"), title: "Voucher mua sắm 50.000đ", cost: 5000, art: ART("winmart"), category: "Mua sắm" },
  { id: "cww", brand: "VinWonders", logo: LOGO("vinwonders"), title: "Giảm 25% vé vào cổng", cost: 3000, art: ART("vinwonders"), category: "Vui chơi" },
  { id: "cb", brand: "VinBus", logo: LOGO("vinbus"), title: "Giảm 30% vé tháng", cost: 800, art: ART("vinbus"), category: "Xe cộ" },
  { id: "cvp", brand: "Vinpearl", logo: LOGO("vinpearl"), title: "Ưu đãi 40% đêm nghỉ", cost: 20000, art: ART("vinpearl"), category: "Nghỉ dưỡng" },
  { id: "cvm", brand: "Vinmec", logo: LOGO("vinmec"), title: "Ưu đãi 20% gói khám", cost: 10000, art: ART("vinmec"), category: "Sức khỏe" },
  { id: "cgs", brand: "Xanh SM", logo: LOGO("xanh-sm"), title: "Hoàn 15% chuyến đi", cost: 1500, art: ART("xanhsm"), category: "Xe cộ" },
  { id: "cvpmeal", brand: "Vinpearl", logo: LOGO("vinpearl"), title: "Giảm 20% ẩm thực", cost: 8000, art: ART("vinpearl"), category: "Ăn uống" },
  { id: "cw100", brand: "WinMart", logo: LOGO("winmart"), title: "Voucher mua sắm 100.000đ", cost: 10000, art: ART("winmart"), category: "Mua sắm" },
]
export const vpoint = (n: number) => `${n.toLocaleString("vi-VN")} VPoint`
export const offersOf = (c: OfferCategory | "Tất cả") => (c === "Tất cả" ? OFFERS.slice(0, 6) : OFFERS.filter(o => o.category === c))
export const visibleCategories = () => OFFER_CATEGORIES.filter(c => OFFERS.some(o => o.category === c))

/** EP_MRAI.US01 — rail sự kiện: bỏ Đã diễn ra, HOT đứng trước; nhãn trạng thái viết hoa theo PRD-MKP-00 §4.2. */
export const railShows = () => {
  const list = SHOWS.filter(s => showStatus(s) !== "past")
  return [...list.filter(s => s.id === HERO_SHOW_ID), ...list.filter(s => s.id !== HERO_SHOW_ID)]
}
export const railStatus = (s: Show) => statusLabel(s).toUpperCase()
export const showWhen = (s: Show) => s.happens.label
