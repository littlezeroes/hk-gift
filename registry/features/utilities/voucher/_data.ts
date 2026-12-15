/* Tiện ích › VPoint › Đổi ưu đãi — sample data.
   Every field maps to something VinClub v1 already returns (STAGING flows 12 Tab Voucher, 13 Mua voucher, 05 Voucher của bạn;
   FigJam "VinClub v1 → X mapping", section Tiện ích), so the flow needs no new API route:
   - voucher list / brand list / category list / search     → v1 Tab Voucher, ListBrand, VoucherOfCategory, SearchVoucher
   - location filter (tỉnh/thành)                             → v1 "Địa điểm áp dụng" sheet
   - detail, applicable stores (+ search), terms              → v1 VoucherDetail, AvailableStore
   - check info (1 × voucher, phí, tổng, VPoint khả dụng)     → v1 VoucherPurchase
   - PIN → processing → pending / success                     → v1 13-04…13-07 (status polling)
   - owned list (còn hạn · đã dùng/hết hạn), pending, detail  → v1 05 Voucher của bạn, PendingVoucher
   - code, barcode, QR, reference code, support, use by QR    → v1 05-04…05-07
   Titles and VPoint prices reuse the prototype's redemption catalogue (december/benefits.tsx); none of it is live data. */

export const VPOINT_AVAILABLE = 12450
export const SUPPORT = { hotline: "1900 2323 89", hotlineNote: "Nhánh 0", email: "support@vinclub.vn" }
/** Preview "today" so expiry labels stay stable in review screenshots. */
export const TODAY = "2026-11-11"

/** logo = the merchant thumbnail on the voucher detail card (v1 VoucherDetail thumbnail, drawn flat). */
export type Brand = { id: string; name: string; logo?: string; art: string }
const LOGO = "/vinclub-vouchers/logos-cut"
/** Voucher banners: stand-ins for the v1 campaign key visuals, generated with Codex (docs/imagegen/voucher-banners-v1.md). */
const BANNER = "/vinclub-vouchers/banners"
/** v1 default banner when the API sends none (STAGING 13-01, 13-09): warm dark gradient + gold ticket. */
export const DEFAULT_BANNER = `${BANNER}/default.webp`
/** Voucher thumbnails: the voucher's square key visual (production All vouchers grid), a separate asset from the wide banner and
    the one picture of the voucher in every small slot (VoucherThumb). Generated with Codex as the banners' square companions
    (docs/imagegen/voucher-thumbs-v1.md). */
const THUMB = "/vinclub-vouchers/thumbs"
export const DEFAULT_THUMB = `${THUMB}/default.webp`
/** One visual family for everything that is not a voucher's own picture: the silver-gold set (brand art, category icons, state art). */
export const SG = "/vinclub-visual/silver-gold"
const ART = `${SG}/illus-voucher`
export const STATE_ART = { voucher: `${SG}/icon-task/voucher.webp`, success: `${SG}/illus-occasion/ticket-success.webp`, failed: "/visual-system/glass-champagne-v3/illustration/voucher-failed.webp", pending: `${SG}/icon-task/queue.webp`, empty: `${SG}/icon-category/voucher.webp` }
/** v1 "Thương hiệu Vingroup" (only brands with a real logo asset; v1 showed blank tiles for the rest). */
export const BRANDS: Brand[] = [
  { id: "winmart", name: "WinMart", logo: `${LOGO}/winmart.png`, art: `${ART}/winmart.webp` },
  { id: "vinwonders", name: "VinWonders", logo: `${LOGO}/vinwonders.png`, art: `${ART}/vinwonders.webp` },
  { id: "vinpearl", name: "Vinpearl", logo: `${LOGO}/vinpearl.png`, art: `${ART}/vinpearl.webp` },
  { id: "vinmec", name: "Vinmec", logo: `${LOGO}/vinmec.png`, art: `${ART}/vinmec.webp` },
  { id: "xanhsm", name: "Xanh SM", logo: `${LOGO}/xanh-sm.png`, art: `${ART}/xanhsm.webp` },
  { id: "vinbus", name: "VinBus", logo: `${LOGO}/vinbus.png`, art: `${ART}/vinbus.webp` },
  { id: "vincom", name: "Vincom", logo: `${LOGO}/vincom.png`, art: `${SG}/icon-category/food.webp` },
]
export const brandOf = (id: string) => BRANDS.find(b => b.id === id) ?? BRANDS[0]

/** v1 "Thương hiệu đối tác" — partner vouchers are grouped by category, not by brand. */
export type Category = { id: string; name: string; art: string }
export const CATEGORIES: Category[] = [
  { id: "food", name: "Ăn uống", art: `${SG}/icon-category/food.webp` },
  { id: "finance", name: "Ngân hàng, tài chính", art: `${SG}/icon-category/events.webp` },
  { id: "family", name: "Tiện ích, gia đình", art: `${SG}/icon-category/home.webp` },
  { id: "fashion", name: "Thời trang", art: `${SG}/icon-category/fashion.webp` },
  { id: "electronics", name: "Điện tử", art: `${SG}/icon-category/electronics.webp` },
  { id: "health", name: "Sức khỏe", art: `${SG}/icon-category/health.webp` },
]

/** v1 "Địa điểm áp dụng" (STAGING only had Hà Nội; production lists every province with a voucher). */
export const AREAS = ["Toàn quốc", "Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng", "Khánh Hòa", "Quảng Ninh", "Kiên Giang"] as const
export type Area = (typeof AREAS)[number]

export type Store = { name: string; address: string }
export type Voucher = {
  id: string; brandId: string; categoryId?: string; title: string
  /** VPoint price; 0 = free (v1 showed "0"). */ cost: number
  /** Struck-through original price (v1 13-11 "15 ~~100~~"). */ listCost?: number
  /** v1 STG-A01: the server already says OUT_OF_STOCK; X shows it instead of letting people reach PIN. */ soldOut?: boolean
  areas: Area[] | "all"
  /** "all" = v1 "Áp dụng tại tất cả chi nhánh trên toàn quốc". */ stores: Store[] | "all"
  /** Total store count from the API (the list itself pages in). */ storeCount?: number
  /** v1 13-11: the store list can fail on its own; the detail still opens. */ storesError?: boolean
  /** v1 VoucherDetail banner (campaign key visual, 13-11). Omitted = the prototype file /vinclub-vouchers/banners/<id>.webp;
      null = the API sent none, so the detail shows DEFAULT_BANNER (13-01, 13-09). */ banner?: string | null
  /** Card thumbnail (square key visual). Omitted = /vinclub-vouchers/thumbs/<id>.webp; null = none, so the card shows DEFAULT_THUMB. */ thumb?: string | null
  terms: string[]
}

const WINMART_STORES: Store[] = [
  { name: "WinMart Times City", address: "458 Minh Khai, Hai Bà Trưng, Hà Nội" },
  { name: "WinMart Royal City", address: "72A Nguyễn Trãi, Thanh Xuân, Hà Nội" },
  { name: "WinMart Ocean Park", address: "Vinhomes Ocean Park, Gia Lâm, Hà Nội" },
  { name: "WinMart Landmark 81", address: "720A Điện Biên Phủ, Bình Thạnh, TP. Hồ Chí Minh" },
  { name: "WinMart Grand Park", address: "Vinhomes Grand Park, TP. Thủ Đức, TP. Hồ Chí Minh" },
  { name: "WinMart Đà Nẵng", address: "910A Ngô Quyền, Sơn Trà, Đà Nẵng" },
]
const VINWONDERS_STORES: Store[] = [
  { name: "VinWonders Nha Trang", address: "Đảo Hòn Tre, Nha Trang, Khánh Hòa" },
  { name: "VinWonders Phú Quốc", address: "Bãi Dài, Phú Quốc, Kiên Giang" },
  { name: "VinKE & Thủy cung Times City", address: "458 Minh Khai, Hai Bà Trưng, Hà Nội" },
  { name: "VinWonders Wave Park", address: "Vinhomes Ocean Park 2, Văn Giang, Hưng Yên" },
]
const VINPEARL_STORES: Store[] = [
  { name: "Vinpearl Resort Nha Trang", address: "Đảo Hòn Tre, Nha Trang, Khánh Hòa" },
  { name: "Vinpearl Resort & Spa Hạ Long", address: "Đảo Rều, Bãi Cháy, Quảng Ninh" },
  { name: "Vinpearl Resort & Golf Nam Hội An", address: "Bình Minh, Thăng Bình, Quảng Nam" },
  { name: "Vinpearl Hotel Riverfront Đà Nẵng", address: "341 Trần Hưng Đạo, Sơn Trà, Đà Nẵng" },
]
const VINMEC_STORES: Store[] = [
  { name: "Vinmec Times City", address: "458 Minh Khai, Hai Bà Trưng, Hà Nội" },
  { name: "Vinmec Central Park", address: "208 Nguyễn Hữu Cảnh, Bình Thạnh, TP. Hồ Chí Minh" },
  { name: "Vinmec Nha Trang", address: "Khu đô thị Vĩnh Điềm Trung, Nha Trang, Khánh Hòa" },
]
/** Shared conditions on every partner voucher (v1 "Điều khoản sử dụng" runs long — user 2026-12-08 "can be very long"). The short
    Xanh SM / VinBus vouchers keep only the first two, so both a short and a long list stay in review. */
const BASE_TERMS = [
  "Mỗi voucher chỉ được sử dụng 01 lần.",
  "Voucher không có giá trị quy đổi ra tiền mặt.",
  "Không áp dụng đồng thời với chương trình khuyến mãi khác, trừ khi đối tác có thông báo riêng.",
  "Voucher đã đổi không được hoàn lại VPoint, không chuyển nhượng cho tài khoản VinClub khác và không được gia hạn. Voucher hết hạn sẽ tự động chuyển sang mục Đã dùng · Hết hạn trong Voucher của tôi.",
  "Khi thanh toán, khách hàng đưa mã vạch hoặc mã QR cho nhân viên trước khi xuất hoá đơn. Voucher không áp dụng cho hoá đơn đã xuất hoặc giao dịch đã hoàn tất.",
  "Nếu giá trị sử dụng nhỏ hơn giá trị voucher, phần chênh lệch không được hoàn lại và không được quy đổi thành tiền mặt hay VPoint.",
  "Khách hàng tự bảo mật mã voucher. VinClub và đối tác không chịu trách nhiệm với voucher bị lộ mã, bị người khác sử dụng hoặc bị mất do thiết bị của khách hàng.",
  "VinClub và đối tác có quyền thay đổi, tạm ngưng hoặc kết thúc chương trình theo quy định của pháp luật. Trường hợp có tranh chấp, quyết định của VinClub và đối tác là quyết định cuối cùng.",
  `Mọi thắc mắc vui lòng liên hệ hotline ${SUPPORT.hotline} (${SUPPORT.hotlineNote.toLowerCase()}) hoặc gửi yêu cầu hỗ trợ trong mục Voucher của tôi.`,
]
/** Partner-specific conditions, ahead of the shared ones. */
const WINMART_TERMS = [
  "Áp dụng tại hệ thống siêu thị WinMart và cửa hàng WinMart+ trên toàn quốc, trừ cửa hàng nhượng quyền và kênh mua sắm trực tuyến.",
  "Không áp dụng cho rượu bia, thuốc lá, sữa công thức cho trẻ dưới 24 tháng tuổi, thẻ cào điện thoại, thẻ quà tặng và các sản phẩm pháp luật hạn chế khuyến mãi.",
  "Mỗi hoá đơn chỉ áp dụng tối đa 01 voucher; không cộng dồn với phiếu mua hàng hoặc voucher giấy của WinMart.",
]
const VINWONDERS_TERMS = [
  "Áp dụng tất cả các ngày trong tuần, trừ ngày lễ, Tết và các ngày sự kiện đặc biệt theo thông báo của VinWonders.",
  "Không áp dụng cho vé combo, vé vào cổng buổi tối, vé show diễn và vé đã mua qua đại lý.",
  "Đổi vé tại quầy vé hoặc cổng soát vé điện tử. Trẻ em cao dưới 100 cm được miễn vé theo chính sách của công viên.",
]
const VINPEARL_TERMS = [
  "Đặt phòng trước tối thiểu 7 ngày qua tổng đài Vinpearl và cung cấp mã voucher khi đặt; phòng được xác nhận theo tình trạng phòng trống.",
  "Không áp dụng cho giai đoạn cao điểm: 30/4 – 1/5, 2/9, 24/12 – 1/1 và kỳ nghỉ Tết Nguyên đán.",
  "Ưu đãi tính trên giá phòng công bố, chưa gồm phụ thu cuối tuần, phụ thu người thứ ba và dịch vụ ăn uống ngoài gói.",
  "Huỷ hoặc đổi ngày nhận phòng theo chính sách của từng cơ sở; voucher đã dùng để đặt phòng không được hoàn lại khi huỷ.",
]
const VINMEC_TERMS = [
  "Khách hàng cần kích hoạt voucher trong vòng 30 ngày kể từ ngày đổi thành công. Sau 30 ngày, voucher chưa kích hoạt sẽ tự động hết hiệu lực và không được hoàn lại VPoint.",
  "Đặt lịch khám trước qua tổng đài Vinmec hoặc ứng dụng MyVinmec; xuất trình mã voucher và giấy tờ tuỳ thân tại quầy đón tiếp.",
  "Không áp dụng cho khám cấp cứu, điều trị nội trú và các dịch vụ phát sinh ngoài danh mục gói khám.",
  "Voucher không thay thế bảo hiểm y tế hay bảo lãnh viện phí; kết quả khám được trả theo quy trình của Vinmec.",
]

export const VOUCHERS: Voucher[] = [
  { id: "cw", brandId: "winmart", title: "Voucher mua sắm 50.000đ", cost: 5000, areas: ["Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng"], stores: WINMART_STORES, storeCount: 128, terms: ["Áp dụng cho hóa đơn từ 300.000đ.", ...WINMART_TERMS, ...BASE_TERMS, "Voucher có hiệu lực 30 ngày kể từ ngày đổi."] },
  { id: "cww", brandId: "vinwonders", title: "Giảm 25% vé vào cổng", cost: 3000, listCost: 4500, areas: ["Hà Nội", "Khánh Hòa", "Kiên Giang"], stores: VINWONDERS_STORES, terms: ["Giảm 25% giá vé vào cổng, tối đa 4 vé mỗi lần sử dụng.", ...VINWONDERS_TERMS, ...BASE_TERMS, "Voucher có hiệu lực 30 ngày kể từ ngày đổi."] },
  { id: "cgs", brandId: "xanhsm", title: "Hoàn 15% chuyến đi", cost: 1500, areas: "all", stores: "all", terms: ["Hoàn tối đa 50.000đ cho chuyến đi đủ điều kiện.", "Áp dụng cho Xanh SM Taxi và Xanh SM Bike.", ...BASE_TERMS.slice(0, 2), "Voucher có hiệu lực 14 ngày kể từ ngày đổi."] },
  { id: "cb", brandId: "vinbus", title: "Giảm 30% vé tháng", cost: 800, areas: ["Hà Nội", "TP. Hồ Chí Minh"], stores: "all", terms: ["Áp dụng cho tuyến và loại vé tham gia chương trình.", ...BASE_TERMS.slice(0, 2)] },
  { id: "cvp", brandId: "vinpearl", title: "Ưu đãi 40% đêm nghỉ", cost: 20000, areas: ["Khánh Hòa", "Quảng Ninh", "Đà Nẵng"], stores: VINPEARL_STORES, storeCount: 53, terms: ["Giảm 40% giá phòng công bố, theo cơ sở và ngày nhận phòng tham gia.", ...VINPEARL_TERMS, ...BASE_TERMS] },
  { id: "cvm", brandId: "vinmec", title: "Ưu đãi 20% gói khám", cost: 10000, areas: ["Hà Nội", "TP. Hồ Chí Minh", "Khánh Hòa"], stores: VINMEC_STORES, storesError: true, terms: ["Áp dụng cho danh mục gói khám tham gia chương trình.", ...VINMEC_TERMS, ...BASE_TERMS] },
  { id: "cbday", brandId: "vinbus", title: "Vé ngày VinBus", cost: 0, banner: null, thumb: null, areas: ["Hà Nội"], stores: "all", terms: ["Miễn phí 01 vé ngày cho thành viên VinClub.", "Mỗi thành viên đổi tối đa 01 lần.", ...BASE_TERMS.slice(0, 2)] },
  { id: "cw100", brandId: "winmart", title: "Voucher mua sắm 100.000đ", cost: 10000, soldOut: true, areas: ["Hà Nội", "TP. Hồ Chí Minh"], stores: WINMART_STORES, storeCount: 128, terms: ["Áp dụng cho hóa đơn từ 500.000đ.", ...WINMART_TERMS, ...BASE_TERMS] },
  { id: "cvpmeal", brandId: "vinpearl", title: "Giảm 20% ẩm thực", cost: 8000, areas: ["Khánh Hòa", "Quảng Ninh", "Đà Nẵng"], stores: VINPEARL_STORES, storeCount: 53, terms: ["Tại nhà hàng tham gia, theo điều kiện chương trình.", "Giảm tối đa 500.000đ mỗi hoá đơn, cho nhóm tối đa 10 khách; không áp dụng cho tiệc buffet, set menu đặc biệt và đồ uống có cồn.", ...BASE_TERMS] },
  { id: "cgs30", brandId: "xanhsm", title: "Ưu đãi chuyến đi 30.000đ", cost: 3000, areas: "all", stores: "all", terms: ["Áp dụng cho chuyến đi từ 60.000đ.", ...BASE_TERMS.slice(0, 2)] },
  { id: "cww50", brandId: "vinwonders", title: "Ưu đãi vé 50.000đ", cost: 5000, areas: ["Khánh Hòa", "Kiên Giang"], stores: VINWONDERS_STORES, terms: ["Theo địa điểm và ngày sử dụng tham gia.", ...VINWONDERS_TERMS, ...BASE_TERMS] },
  { id: "cfood", brandId: "vincom", categoryId: "food", title: "Giảm 20% tại khu ẩm thực Vincom", cost: 1200, areas: ["Hà Nội", "TP. Hồ Chí Minh"], stores: "all", terms: ["Áp dụng tại quầy ẩm thực tham gia trong Vincom.", "Giảm tối đa 100.000đ mỗi hoá đơn; danh sách quầy tham gia được niêm yết tại khu ẩm thực.", ...BASE_TERMS] },
]
export const voucherOf = (id: string) => VOUCHERS.find(v => v.id === id)
/** Banner URL for the detail, or null when the voucher has none (then DEFAULT_BANNER shows). */
export const bannerOf = (v: Voucher) => (v.banner === undefined ? `${BANNER}/${v.id}.webp` : v.banner)
/** Thumbnail URL for the voucher card, or null when the voucher has none (then DEFAULT_THUMB shows). */
export const thumbOf = (v: Voucher) => (v.thumb === undefined ? `${THUMB}/${v.id}.webp` : v.thumb)
export const inArea = (v: Voucher, area: Area) => area === "Toàn quốc" || v.areas === "all" || v.areas.includes(area)
/** v1 AvailableStore addresses end with the province, so the same "Địa điểm áp dụng" narrows the store list. */
export const storeInArea = (s: Store, area: Area) => area === "Toàn quốc" || s.address.endsWith(area)
export const countInArea = (area: Area) => VOUCHERS.filter(v => inArea(v, area)).length

export type OwnedStatus = "active" | "used" | "expired"
export type Owned = {
  /** Voucher code (also the barcode / QR payload). */ code: string
  voucherId: string
  /** v1 "Yêu cầu hỗ trợ · Mã tham chiếu". */ ref: string
  redeemedAt: string
  /** dd/mm/yyyy, or null = "Không hết hạn sử dụng" (v1 05-01). */ expiry: string | null
  status: OwnedStatus
  usedAt?: string; usedStore?: string
}
export const OWNED: Owned[] = [
  { code: "VW25K8Q2N7", voucherId: "cww", ref: "VC2611080915VW", redeemedAt: "08/11/2026", expiry: "14/11/2026", status: "active" },
  { code: "WM50T4X9R3", voucherId: "cw", ref: "VC2611011620WM", redeemedAt: "01/11/2026", expiry: "01/12/2026", status: "active" },
  { code: "XS15H6M2P8", voucherId: "cgs", ref: "VC2611051102XS", redeemedAt: "05/11/2026", expiry: null, status: "active" },
  { code: "VB30D2L5K1", voucherId: "cb", ref: "VC2610200830VB", redeemedAt: "20/10/2026", expiry: "20/11/2026", status: "used", usedAt: "05/11/2026", usedStore: "VinBus tuyến E01" },
  { code: "VM20S7J3F6", voucherId: "cvm", ref: "VC2610071415VM", redeemedAt: "07/10/2026", expiry: "07/11/2026", status: "expired" },
]

/** v1 12-12 "Tìm kiếm gần đây". */
export const RECENT_SEARCHES = ["WinMart", "vé VinWonders", "Xanh SM"]

export const formatPoints = (n: number) => Math.abs(n).toLocaleString("vi-VN")
export const priceLabel = (cost: number) => (cost === 0 ? "Miễn phí" : formatPoints(cost))
const parse = (ddmmyyyy: string) => { const [d, m, y] = ddmmyyyy.split("/").map(Number); return Date.UTC(y, m - 1, d) }
/** Days left until expiry (from the preview "today"), or null when the voucher never expires. */
export function daysLeft(expiry: string | null) {
  if (!expiry) return null
  const [y, m, d] = TODAY.split("-").map(Number)
  return Math.round((parse(expiry) - Date.UTC(y, m - 1, d)) / 86400000)
}
/** Search is plain text matching on names the API already returns (v1 SearchVoucher). */
export const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase()
