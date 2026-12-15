/* Vinpearl × VinWonders trong tab Mua sắm · dữ liệu dùng chung cho hai phương án.
 * Nguồn số: khảo sát 54 màn thật booking.vinpearl.com / booking.vinwonders.com ngày 07/11/2026
 * (mã hạng PLATINUM7 / MEMBERx, VietQR −15% cap 300k vé · 1,2tr phòng, Mastercard −10% cap 200k,
 * giữ phòng 7 phút, pax vé theo chiều cao, khách phòng theo tuổi, 1 voucher / đơn, 1 VPoint = 1.000 ₫).
 * Giá vé/phòng, ảnh và map hạng → mã là MINH HỌA cho prototype, không phải bảng giá thật. */

export type Brand = "vinwonders" | "vinpearl";
export const BRANDS: Record<Brand, { name: string; logo: string; site: string; bookingHost: string; locale: string; successPath: string; ordersPath: string }> = {
  vinwonders: { name: "VinWonders", logo: "/vinclub-vouchers/logos-cut/vinwonders.png", site: "vinwonders.com", bookingHost: "booking.vinwonders.com", locale: "/vi-VND", successPath: "/vi-VND/booking/success", ordersPath: "/vi-VND/account/orders" },
  vinpearl: { name: "Vinpearl", logo: "/vinclub-vouchers/logos-cut/vinpearl.png", site: "vinpearl.com", bookingHost: "booking.vinpearl.com", locale: "/vi", successPath: "/booking/confirmation", ordersPath: "/account/bookings" },
};

/* Hạng hội viên của tài khoản demo (hub hiện "hạng Vàng, 12.450 VPoint"). Map hạng → mã là giả định: chỉ PLATINUM7 và MEMBER2/3/10 thấy trên site thật. */
export const MEMBER_TIER = "Vàng";
export const TIER_RULES: Record<string, { code: string; percent: number }> = {
  "Thành viên": { code: "MEMBER2", percent: 2 },
  "Vàng": { code: "MEMBER3", percent: 3 },
  "Bạch Kim": { code: "PLATINUM7", percent: 7 },
  "Kim Cương": { code: "MEMBER10", percent: 10 },
};
export const tierRule = (tier = MEMBER_TIER) => TIER_RULES[tier] ?? TIER_RULES["Thành viên"];

/* 1 VPoint = 1.000 ₫ theo giỏ booking.vinwonders.com (07/11). Luồng vé cũ trong december/commerce.tsx dùng 10 ₫, không đổi ở đây. */
export const VPOINT_VALUE = 1000;
export const HOLD_MINUTES = 7;
export const QR_EXPIRE_MINUTES = 10;
export const PENDING_MINUTES = 10;

export type ProductKind = "ticket" | "room";
export type RailId = "vietqr" | "card" | "ewallet" | "vinpay";
export const PAYMENT_RAILS: { id: RailId; label: string; note: string; discount?: { percent: number; cap: Record<ProductKind, number> } }[] = [
  { id: "vietqr", label: "VietQR", note: "Quét bằng app ngân hàng", discount: { percent: 15, cap: { ticket: 300000, room: 1200000 } } },
  { id: "card", label: "Thẻ", note: "Mastercard −10%", discount: { percent: 10, cap: { ticket: 200000, room: 200000 } } },
  { id: "ewallet", label: "Ví", note: "MoMo · ZaloPay" },
  { id: "vinpay", label: "VinPay", note: "Trừ từ ví VinPay" },
];
export const railDiscount = (amount: number, rail: RailId, kind: ProductKind) => {
  const r = PAYMENT_RAILS.find(x => x.id === rail)?.discount; if (!r) return 0;
  return Math.min(Math.round(amount * r.percent / 100), r.cap[kind]);
};
export const tierDiscount = (amount: number, tier = MEMBER_TIER) => Math.round(amount * tierRule(tier).percent / 100);

/* ===== VinWonders ===== */
export type Park = { id: string; code: string; name: string; short: string; city: string; image: string; priceFactor: number };
export const PARKS: Park[] = [
  { id: "nha-trang", code: "NHATRANG", name: "VinWonders Nha Trang", short: "Nha Trang", city: "Khánh Hòa", image: "/vinclub-assets/events-v1/premium-sunset-v5.webp", priceFactor: 1 },
  { id: "phu-quoc", code: "PHUQUOC", name: "VinWonders Phú Quốc", short: "Phú Quốc", city: "Kiên Giang", image: "/vinclub-assets/shows/sunset.webp", priceFactor: 1.05 },
  { id: "nam-hoi-an", code: "NAMHOIAN", name: "VinWonders Nam Hội An", short: "Nam Hội An", city: "Quảng Nam", image: "/vinclub-assets/events-v1/concert-v2.webp", priceFactor: 0.9 },
  { id: "wave-park", code: "WAVEPARK", name: "VinWonders Wave Park", short: "Wave Park · Hà Nội", city: "Hưng Yên", image: "/vinclub-assets/shows/active.webp", priceFactor: 0.6 },
];
export type PaxType = { id: "adult" | "child" | "senior"; label: string; rule: string; factor: number };
export const PAX_TYPES: PaxType[] = [
  { id: "adult", label: "Người lớn", rule: "Từ 140 cm", factor: 1 },
  { id: "child", label: "Trẻ em", rule: "100 đến 139 cm", factor: 0.75 },
  { id: "senior", label: "Người cao tuổi", rule: "Từ 60 tuổi", factor: 0.75 },
];
export type Pax = Record<PaxType["id"], number>;
export const EMPTY_PAX: Pax = { adult: 0, child: 0, senior: 0 };
export type TicketProduct = { id: string; title: string; sub: string; base: number; phase: 1 | 2; group: "entry" | "combo" | "show"; soldOut?: boolean; noRefund: true };
export const TICKETS: TicketProduct[] = [
  { id: "day", title: "Vé vào cửa cả ngày", sub: "Mở cửa 8:30 đến 21:00 · đo chiều cao tại cổng", base: 880000, phase: 1, group: "entry", noRefund: true },
  { id: "afternoon", title: "Vé buổi chiều · từ 14:00", sub: "Vào cổng sau 14:00, dùng tới giờ đóng cửa", base: 600000, phase: 1, group: "entry", noRefund: true },
  { id: "two-day", title: "Vé 2 ngày liên tiếp", sub: "Ngày chọn và ngày kế tiếp", base: 1400000, phase: 1, group: "entry", noRefund: true },
  { id: "night-show", title: "Vé tối · Tata Show", sub: "Vào cổng sau 17:00, kèm ghế show", base: 300000, phase: 1, group: "entry", soldOut: true, noRefund: true },
  { id: "combo-safari", title: "Combo vé + Vinpearl Safari", sub: "Hai công viên trong một ngày", base: 1290000, phase: 2, group: "combo", noRefund: true },
  { id: "tata-seat", title: "Tata Show · chọn ghế", sub: "Sơ đồ ghế, 19:30", base: 300000, phase: 2, group: "show", noRefund: true },
];
export const ticketPrice = (t: TicketProduct, park: Park, pax: PaxType) => Math.round(t.base * park.priceFactor * pax.factor / 1000) * 1000;
export const paxCount = (p: Pax) => p.adult + p.child + p.senior;
export const ticketSubtotal = (t: TicketProduct, park: Park, pax: Pax) => PAX_TYPES.reduce((sum, type) => sum + ticketPrice(t, park, type) * pax[type.id], 0);

/* ===== Vinpearl ===== */
export type Rate = { id: string; label: string; perNight: number; refundable: boolean; freeCancelDaysBefore?: number; phase: 1 | 2; note?: string };
export type Room = { id: string; name: string; size: string; beds: string; image: string; rates: Rate[] };
export type Hotel = { id: string; name: string; short: string; city: string; image: string; checkIn: string; checkOut: string; rooms: Room[] };
export const HOTELS: Hotel[] = [
  { id: "vp-phu-quoc", name: "Vinpearl Resort & Spa Phú Quốc", short: "Vinpearl Phú Quốc", city: "Phú Quốc", image: "/vinclub-assets/events-v1/premium-escape-v5.webp", checkIn: "14:00", checkOut: "12:00", rooms: [
    { id: "deluxe-garden", name: "Deluxe Garden View", size: "45 m²", beds: "2 giường đơn hoặc 1 giường đôi", image: "/vinclub-assets/events-v1/resort.webp", rates: [
      { id: "bb", label: "Phòng + ăn sáng", perNight: 3000000, refundable: true, freeCancelDaysBefore: 3, phase: 1 },
      { id: "ro", label: "Chỉ phòng · không hoàn", perNight: 2500000, refundable: false, phase: 1 },
      { id: "combo", label: "Phòng + ăn sáng + vé VinWonders", perNight: 3525000, refundable: true, freeCancelDaysBefore: 3, phase: 2, note: "Combo · tiết kiệm 420.000đ" } ] },
    { id: "premium-ocean", name: "Premium Ocean View", size: "52 m²", beds: "1 giường đôi lớn", image: "/vinclub-assets/events-v1/partner-resort-v2.webp", rates: [
      { id: "bb", label: "Phòng + ăn sáng", perNight: 3900000, refundable: true, freeCancelDaysBefore: 3, phase: 1 },
      { id: "ro", label: "Chỉ phòng · không hoàn", perNight: 3300000, refundable: false, phase: 1 } ] },
    { id: "villa-2br", name: "Villa 2 phòng ngủ · hồ bơi riêng", size: "180 m²", beds: "2 phòng ngủ", image: "/vinclub-assets/shows/escape.webp", rates: [
      { id: "bb", label: "Villa + ăn sáng", perNight: 9800000, refundable: true, freeCancelDaysBefore: 7, phase: 1 } ] } ] },
  { id: "vp-nha-trang", name: "Vinpearl Resort Nha Trang", short: "Vinpearl Nha Trang", city: "Nha Trang", image: "/vinclub-assets/events-v1/partner-resort-v2.webp", checkIn: "14:00", checkOut: "12:00", rooms: [
    { id: "deluxe-ocean", name: "Deluxe Ocean View", size: "48 m²", beds: "2 giường đơn hoặc 1 giường đôi", image: "/vinclub-assets/events-v1/resort.webp", rates: [
      { id: "bb", label: "Phòng + ăn sáng", perNight: 2800000, refundable: true, freeCancelDaysBefore: 3, phase: 1 },
      { id: "ro", label: "Chỉ phòng · không hoàn", perNight: 2300000, refundable: false, phase: 1 } ] } ] },
  { id: "vp-ha-long", name: "Vinpearl Resort & Spa Hạ Long", short: "Vinpearl Hạ Long", city: "Quảng Ninh", image: "/vinclub-assets/shows/escape.webp", checkIn: "14:00", checkOut: "12:00", rooms: [
    { id: "deluxe-bay", name: "Deluxe Bay View", size: "42 m²", beds: "1 giường đôi", image: "/vinclub-assets/events-v1/resort.webp", rates: [
      { id: "bb", label: "Phòng + ăn sáng", perNight: 2400000, refundable: true, freeCancelDaysBefore: 3, phase: 1 },
      { id: "ro", label: "Chỉ phòng · không hoàn", perNight: 1900000, refundable: false, phase: 1 } ] } ] },
];
export type Guests = { adults: number; children: number };
export const GUEST_RULES = { infantNote: "Dưới 4 tuổi ở miễn phí", childNote: "Trẻ 4 đến dưới 12 tuổi tính phụ thu", childSurchargePerNight: 500000, maxAdults: 4, maxChildren: 3 };
export const nights = (checkIn: string, checkOut: string) => Math.max(1, Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / 864e5));
export const roomSubtotal = (rate: Rate, n: number, guests: Guests) => rate.perNight * n + GUEST_RULES.childSurchargePerNight * guests.children * n;

/* ===== Banner / landing (JSON do marketing sửa) ===== */
export type Promo = {
  id: string; brand: Brand; kind: "promo" | "flash"; title: string; eyebrow: string; image: string;
  /** Art is dark at the top-left: poster copy switches to the kit dark scope. */
  tone?: "dark";
  expires?: string; opensAt?: string; tiers: string[]; conditions: string[]; noRefundLine: string;
  parkId?: string; hotelId?: string; useDate?: string; checkIn?: string; checkOut?: string; maxPerAccount?: number;
};
export const PROMOS: Promo[] = [
  { id: "vw-member", brand: "vinwonders", kind: "promo", eyebrow: "ƯU ĐÃI HỘI VIÊN", title: "Vé VinWonders Nha Trang giảm thêm cho hội viên", image: "/vinclub-assets/events-v1/premium-sunset-v5.webp", tone: "dark", expires: "2026-11-30T23:59:00+07:00",
    tiers: ["Vàng", "Bạch Kim", "Kim Cương"], parkId: "nha-trang", useDate: "2026-11-21",
    conditions: ["Áp dụng vé vào cửa, mua trước ngày đi ít nhất 1 ngày", "Mỗi tài khoản tối đa 6 vé / ngày", "Cộng dồn với ưu đãi VietQR, không cộng với voucher khác"],
    noRefundLine: "Vé không hoàn, không đổi ngày sau khi thanh toán." },
  { id: "vp-flash", brand: "vinpearl", kind: "flash", eyebrow: "FLASH SALE", title: "Flash sale phòng Vinpearl Phú Quốc", image: "/vinclub-assets/home-banners/offer-vinpearl.webp", opensAt: "2026-11-20T10:00:00+07:00", expires: "2026-11-22T23:59:00+07:00",
    tiers: ["Bạch Kim", "Kim Cương"], hotelId: "vp-phu-quoc", checkIn: "2026-12-12", checkOut: "2026-12-14", maxPerAccount: 2,
    conditions: ["Hạng Kim Cương và Bạch Kim vào trước 10 phút", "Tối đa 2 phòng / tài khoản", "Nhận phòng 12 đến 20/12/2026"],
    noRefundLine: "Giữ phòng 7 phút ở bước thanh toán. Gói không hoàn không đổi ngày." },
];

/* URL điền sẵn cho phương án 1 (VinWonders giữ state trong URL thật: ?code=…&usingDate=dd-mm-yyyy&tab=all). */
export const siteUrl = (brand: Brand, p: { parkCode?: string; useDate?: string; hotelId?: string; checkIn?: string; checkOut?: string; guests?: Guests }) => {
  const b = BRANDS[brand];
  if (brand === "vinwonders") { const q = new URLSearchParams(); if (p.parkCode) q.set("code", p.parkCode); if (p.useDate) q.set("usingDate", toDmy(p.useDate)); q.set("tab", "all"); q.set("utm_source", "vinclub"); return `https://${b.bookingHost}${b.locale}/search?${q}`; }
  const q = new URLSearchParams(); if (p.hotelId) q.set("hotel", p.hotelId); if (p.checkIn) q.set("checkin", p.checkIn); if (p.checkOut) q.set("checkout", p.checkOut); if (p.guests) { q.set("adults", String(p.guests.adults)); q.set("children", String(p.guests.children)); } q.set("promo", tierRule().code); q.set("utm_source", "vinclub"); return `https://${b.bookingHost}${b.locale}/rooms?${q}`;
};
export const toDmy = (iso: string) => { const [y, m, d] = iso.split("-"); return `${d}-${m}-${y}`; };
export const fmtDate = (iso: string) => { const d = new Date(`${iso}T00:00:00`); const dow = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][d.getDay()]; return `${dow}, ${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`; };
/* Tiền theo chuẩn app (R1): "1.000.000đ". */
export { money as fmtVnd } from "@core/lib/money";
export const ACCOUNT = { name: "Khuê Trần", phone: "0903 *** 215", email: "khue***@gmail.com" };
/* 300000 → "300k", 1200000 → "1,2tr" (nhãn ngắn cho cap ưu đãi). */
export const fmtShort = (n: number) => n >= 1e6 ? `${(n / 1e6).toLocaleString("vi-VN", { maximumFractionDigits: 1 })}tr` : `${Math.round(n / 1000)}k`;
