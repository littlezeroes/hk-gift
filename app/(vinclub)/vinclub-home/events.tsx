"use client";
import { serviceVisualUrl } from "@vsp/design-system/components/ui/service-visual";
import { useSpringTheme, SPRING_EVENT } from "./december/seasonal-theme";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CalendarDays, Check, ChevronRight, Heart, MapPin, Ticket } from "./experience/icons";
import { Card } from "@vinclub/components/ui/card";
import { Button } from "@vinclub/components/ui/button";
import { IconButton } from "@core/components/ui/icon-button";
import { VoucherImageCard } from "./december/flash-sale";
import { BottomSheet } from "@vinclub/components/ui/bottom-sheet";
import { HOT_EVENT, zoneStatus } from "./experience/venue";
import { pushNotice, unreadNotices } from "./experience/tickets";
import { Flame, Info } from "./experience/icons";
import { ToastBar } from "@vinclub/components/ui/toast-bar";
import "./events.css";
import { ShopHub } from "./experience/hub";
import { ShowList, type ListFilter } from "./experience/list";
import { ShowDetail, DETAIL_DEMOS, type DetailDemo } from "./experience/detail";
import { StoresScreen } from "./experience/stores";
import { RegisterForm, type RegisterKind, type RegisterPreset } from "./experience/register";
import { Chip } from "@vinclub/components/ui/chip";
import { HERO_SHOW_ID, SHOWS, isDateRef, type Show } from "./experience/shows";
import { VoucherScreen } from "./experience/vouchers";
import { readOwnedVouchers, type OfferBrand, type OfferCategory, type OwnedVoucher } from "./experience/offers";
import { readBenefitsSummary } from "./december/benefits";
import { readPartnerOption, readPartnerOrders, upsertPartnerOrder, usePartnerOption, type PartnerEntry } from "./experience/partner/store";
import { PARKS, PROMOS, TICKETS, fmtDate, ticketSubtotal } from "./experience/partner/data";
import { PartnerNativeFlow } from "./experience/partner/native";
import { PartnerWebFlow } from "./experience/partner/web";

const ROOT = "/vinclub-assets/events-v1";
/* Editorial prototype inventory, not live events or ticket availability. */
const EVENTS = [
  { id: "sunset", title: "Đêm nhạc giữa đảo ngọc", category: "Âm nhạc", city: "Phú Quốc", venue: "Grand World · VinWonders", date: "2026-11-15", day: "15", month: "TH11", time: "17:30 – 21:00", price: 300000, image: `${ROOT}/concert-v2.webp`, tag: "Nổi bật", intro: "Chạm vào nhịp sống đảo ngọc cùng âm nhạc, ánh sáng và những khoảnh khắc bên bạn bè. Một đêm ngoài trời tại Grand World, từ hoàng hôn đến khi sân khấu lên đèn." },
  { id: "escape", title: "Một ngày thảnh thơi bên biển", category: "Nghỉ dưỡng", city: "Phú Quốc", venue: "Vinpearl Resort", date: "2026-11-07", day: "07", month: "TH11", time: "09:00 – 17:00", price: 650000, image: `${ROOT}/resort.webp`, tag: "Dành cho hội viên", intro: "Rời nhịp sống thường ngày, dành một ngày cho biển xanh và không gian nghỉ dưỡng. Thư giãn bên hồ bơi, dạo biển và dùng bữa trong khu nghỉ dưỡng." },
  { id: "taste", title: "Hẹn nhau một bữa thật ngon", category: "Ẩm thực", city: "TP. Hồ Chí Minh", venue: "Vincom Center", date: "2026-11-08", day: "08", month: "TH11", time: "18:00 – 20:30", price: 250000, image: `${ROOT}/food.jpg`, tag: "Cuối tuần này", intro: "Khám phá hương vị mới cùng những người có chung niềm yêu thích ẩm thực. Một buổi hẹn thân mật để thưởng thức và chia sẻ câu chuyện quanh bàn ăn." },
  { id: "active", title: "Cuối tuần, ra ngoài vận động", category: "Thể thao", city: "Hà Nội", venue: "Vinhomes Ocean Park", date: "2026-11-14", day: "14", month: "TH11", time: "06:30 – 09:00", price: 0, image: `${ROOT}/active.jpg`, tag: "Miễn phí", intro: "Bắt đầu ngày mới với hoạt động thể thao ngoài trời dành cho cộng đồng. Mang theo nước uống, trang phục thoải mái và sẵn sàng cho một buổi sáng nhiều năng lượng." },
];
export type Event = typeof EVENTS[number];
/* Thương mại hub, B3 pillar 2 (Không gian thương mại số). Only items with a 2026 deadline are shown:
   2.1.2.1 vé sự kiện (31/12), 2.2.1.1–3 sa bàn + đặt lịch (31/12), 2.1.4.4 ưu đãi tại gian hàng Vincom (24/12).
   AI shopping, đối tác ngoài HST, cư dân số are Phase 1+ and stay out of the UI. All stores and slots are sample data. */
const STORES = [
  { id: "lumi", name: "Lumi Beauty", floor: "Vincom Đồng Khởi · Tầng 1", title: "Giảm 10% serum", cost: 1500, image: "/vinclub-assets/city/v2/serum.webp" },
  { id: "echo", name: "Echo Audio", floor: "Vincom Bà Triệu · Tầng 2", title: "Giảm 300.000đ tai nghe", cost: 2000, image: "/vinclub-assets/city/v2/headphones.webp" },
  { id: "pulse", name: "Pulse Sport", floor: "Vincom Mega Mall · Tầng 3", title: "Giảm 15% giày", cost: 2500, image: "/vinclub-assets/city/v2/sneakers.webp" },
];
const VILLA = "/vinclub-assets/living/dao-ngoc-villa.jpg";
/* Categories reuse the approved ivory-gold 3D icon set (public/vinclub-assets/icons). */
/* Icon danh mục theo visual-system mode "vinclub" (cùng bộ với VinCare) */
const CAT_ICON: Record<string, string> = { assistant: "events", hotel: "stay", food: "food", shopping: "shop", home: "home", car: "move" };
const CATS = [
  { id: "events", label: "Sự kiện", icon: "assistant" },
  { id: "Nghỉ dưỡng", label: "Nghỉ dưỡng", icon: "hotel" },
  { id: "Ẩm thực", label: "Ẩm thực", icon: "food" },
  { id: "shop", label: "Mua sắm", icon: "shopping" },
  { id: "home", label: "Nhà ở", icon: "home" },
  { id: "car", label: "Lái thử", icon: "car" },
] as const;
const BOOKING = { home: { title: "Xem nhà mẫu Đảo Ngọc", who: "Vinhomes" }, car: { title: "Lái thử VinFast", who: "VinFast" } };
const SLOTS = ["Thứ Bảy 09:00", "Thứ Bảy 14:00", "Chủ nhật 10:00"];
/* Tab Trải nghiệm: khung giờ kèm ngày cụ thể (cuối tuần gần nhất, rồi cuối tuần kế tiếp). */
function hubSlots() {
  const now = new Date(); const dd = (d: Date) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
  const next = (dow: number, weeks = 0) => { const d = new Date(now); d.setDate(now.getDate() + ((dow - now.getDay() + 7) % 7 || 7) + weeks * 7); return d; };
  const sat = next(6), sun = next(0), sat2 = next(6, 1);
  return [`Thứ Bảy ${dd(sat)} · 09:00`, `Thứ Bảy ${dd(sat)} · 14:00`, `Chủ nhật ${dd(sun)} · 10:00`, `Thứ Bảy ${dd(sat2)} · 09:00`];
}
/* Sự kiện "hot" có sơ đồ chỗ + phòng chờ — chỉ trong tab Trải nghiệm. */
const HOT: Event & { hot: true } = { id: HOT_EVENT.id, title: HOT_EVENT.title, category: HOT_EVENT.category, city: HOT_EVENT.city, venue: HOT_EVENT.venue, date: HOT_EVENT.date, day: "20", month: "TH12", time: HOT_EVENT.time, price: Math.min(...HOT_EVENT.zones.map(z => z.price)), image: HOT_EVENT.image, tag: "Hot", intro: HOT_EVENT.description, hot: true };
const isHot = (e: Event) => (e as Event & { hot?: boolean }).hot === true;
/* Hub "Mua sắm" — chợ tuyển chọn (B2 2.1) + trải nghiệm trước khi mua (B2 2.2). Dữ liệu minh họa. */
export const PICKS = [
  { id: "gd", kind: "hot", brand: "8Wonder", logo: "/vinclub-vouchers/logos-cut/vinwonders.png", title: "8Wonder · World Tour 2026", why: "Presale hạng Vàng", price: "Từ 1.500.000đ · minh họa", image: "/vinclub-assets/shows/show-8wonder.webp" },
  { id: "gda", kind: "event", brand: "GDA", title: "GDA – Golden Disc Awards", why: "Nhắc mở bán Đợt 1 · giữa T11", price: "Giá chưa cập nhật", image: "/vinclub-assets/shows/show-awards.webp" },
  { id: "vinpearl-voucher", kind: "voucher", brand: "Vinpearl", logo: "/vinclub/dls/brand-vinpearl.png", title: "Giảm 20% ẩm thực", why: "Ưu đãi hội viên", price: "8.000 VPoint", image: "/vinclub-visual/silver-gold/illus-voucher/vinpearl.webp", tone: "illus" },
  { id: "villa", kind: "map", brand: "Vinhomes", logo: "/vinclub/dls/brand-vinhomes.png", title: "Biệt thự Đảo Ngọc", why: "Bạn đã xem 2 lần", price: "Xem sa bàn", image: "/vinclub-assets/shows/dao-ngoc.webp" },
  { id: "drive", kind: "car", brand: "VinFast", logo: "/vinclub/dls/brand-vinfast.png", title: "Lái thử VinFast", why: "VinClub sẽ liên hệ", price: "Đăng ký lái thử", image: "/vinclub-assets/shows/vinfast-vf.webp" },
] satisfies { id: string; kind: "hot" | "event" | "voucher" | "map" | "car"; brand: string; logo?: string; title: string; why: string; price: string; image: string; tone?: "illus" }[];
export const STORE_GROUPS: { id: string; name: string; soon?: boolean; items: { id: string; label: string; icon: string; soon?: boolean }[] }[] = [
  { id: "vin", name: "Sản phẩm & Dịch vụ Vingroup", items: [
    { id: "events", label: "Sự kiện", icon: "events" }, { id: "deals", label: "Ưu đãi", icon: "deals" }, { id: "stay", label: "Khách sạn", icon: "stay" }, { id: "parks", label: "Vui chơi", icon: "experience" /* placeholder tới khi gen icon-service/park-ticket */ },
    { id: "sa-ban", label: "Sa bàn ảo", icon: "sa-ban" }, { id: "home", label: "Dự án BĐS", icon: "home" }, { id: "car", label: "Xe điện", icon: "car" }, { id: "health", label: "Đặt lịch khám", icon: "health", soon: true }] },
  { id: "essential", name: "Dịch vụ thiết yếu", soon: true, items: [
    { id: "fashion", label: "Thời trang", icon: "fashion", soon: true }, { id: "consumer", label: "Tiêu dùng", icon: "consumer", soon: true }, { id: "electronics", label: "Điện tử", icon: "electronics", soon: true }, { id: "flight", label: "Vé máy bay", icon: "flight", soon: true }] },
];
const openSeatmap = (entry: "zones" | "orders" | "notifications", eventId?: string) => window.dispatchEvent(new CustomEvent("vinclub:release-open", { detail: { view: "seatmap", host: "experience", entry, eventId } }));
const REMINDERS_KEY = "vinclub:experience:reminders:v1";
type ReleaseDetail = string | { view: string; catalog?: string; brand?: string };
const openRelease = (detail: ReleaseDetail) => window.dispatchEvent(new CustomEvent("vinclub:release-open", { detail }));
/* Draft deep link helpers — chỉ chạy khi URL có ?shop=. */
const scrollToHeading = (text: string) => { const head = Array.from(document.querySelectorAll<HTMLElement>(".vk-scroll h2")).find(h => h.textContent?.trim() === text); head?.scrollIntoView({ block: "start" }); };
/* Toast tự ẩn sau ~2,2 giây: phát lúc ~2,6 giây sau DOMContentLoaded để còn hiện khi chụp ở mốc 3,5 giây. */
/* Deep link ?shop= mở overlay của Home (LegacyEnhancements) chỉ khi Home đã tải xong và listener đã gắn: bắn lại tới khi overlay có mặt
   (trước đây bắn 1 lần sau 300 ms → lúc trúng lúc trượt, ảnh draft ra màn Hub/đen). Tối đa ~8 giây. */
const openWhenReady = (fire: () => void) => { let n = 0, t = 0; const tick = () => { if (document.querySelector("[data-release-overlay]")) return; fire(); if (++n < 20) t = window.setTimeout(tick, 400); }; t = window.setTimeout(tick, 300); return () => window.clearTimeout(t); };
const afterLoad = (ms: number) => { const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined; return Math.max(0, (nav?.domContentLoadedEventEnd ?? 0) + ms - performance.now()); };
const SAMPLE_PARTNER_ORDER = "VW-DRAFT-0001";
function seedPartnerOrder() {
  if (readPartnerOrders().some(o => o.id === SAMPLE_PARTNER_ORDER)) return;
  const park = PARKS[0], ticket = TICKETS[0], pax = { adult: 2, child: 1, senior: 0 }; const useDate = "2026-11-21"; const listAmount = ticketSubtotal(ticket, park, pax);
  upsertPartnerOrder({ id: SAMPLE_PARTNER_ORDER, code: SAMPLE_PARTNER_ORDER, brand: "vinwonders", kind: "ticket", option: readPartnerOption(), title: park.name, subtitle: `${ticket.title} · ${fmtDate(useDate)} · 2 người lớn, 1 trẻ em`, created: "2026-11-10T02:00:00.000Z", useDate,
    listAmount, tierDiscount: 0, railDiscount: 0, pointsUsed: 0, amount: listAmount, rail: "site", status: "paid", pax, parkId: park.id, ticketId: ticket.id });
}
const CATEGORIES = ["Tất cả", "Âm nhạc", "Ẩm thực", "Nghỉ dưỡng", "Thể thao"];
/* B3 2.1.2.1 — Đợt 1 triển khai theo zone: mặc định Phú Quốc, người dùng đổi zone để xem nơi khác. */
const ZONES = ["Phú Quốc", "TP. Hồ Chí Minh", "Hà Nội", "Tất cả"];
const price = (value: number) => value ? `${value.toLocaleString("vi-VN")}đ` : "Miễn phí";

export function EventsPage({ enhanced = false }: { enhanced?: boolean }) {
  void enhanced; // Luồng vé thường (CommerceFlow) không còn lối vào trong tab; prop giữ để tương thích với page.tsx.
  const featured = SHOWS.find(s => s.id === HERO_SHOW_ID)!;
  const [unread, setUnread] = useState(0);
  useEffect(() => { const sync = () => { try { setUnread(unreadNotices()); } catch { setUnread(0); } }; sync(); window.addEventListener("vinclub:experience-notices", sync); window.addEventListener("vinclub:home-resume", sync); return () => { window.removeEventListener("vinclub:experience-notices", sync); window.removeEventListener("vinclub:home-resume", sync); }; }, []);
  const [filter, setFilter] = useState<ListFilter>("all");
  const [saved, setSaved] = useState<string[]>([]);
  const [reminders, setReminders] = useState<string[]>([]);
  const reminderIds = useRef<string[]>([]);
  const [selected, setSelected] = useState<Show | null>(null);
  /* State demo của Chi tiết sự kiện (?shop=show:<id>:<state>, xem DETAIL_DEMOS). */
  const [detailDemo, setDetailDemo] = useState<DetailDemo | undefined>(undefined);
  const [detailNotice, setDetailNotice] = useState<"reminded" | "saved" | undefined>(undefined);
  /* "Sắp có": kit ToastBar ở đáy (rà chéo 2026-11-12 §10) thay cho ghi chú nổi của Home; câu giữ nguyên "Tính năng đang được phát triển". */
  const [soonAt, setSoonAt] = useState(0);
  useEffect(() => { if (!soonAt) return; const t = window.setTimeout(() => setSoonAt(0), 2200); return () => window.clearTimeout(t); }, [soonAt]);
  const soon = () => setSoonAt(Date.now());
  const [view, setView] = useState<"hub" | "events" | "vouchers" | "stores">("hub");
  const [offerCategory, setOfferCategory] = useState<OfferCategory | undefined>(undefined);
  const [benefits, setBenefits] = useState<{ points: number; ownedCount: number; owned: OwnedVoucher[] }>({ points: 0, ownedCount: 0, owned: [] });
  useEffect(() => { const sync = () => { try { const summary = readBenefitsSummary(); setBenefits({ points: summary.points, ownedCount: summary.voucherCount, owned: readOwnedVouchers() }); } catch { setBenefits({ points: 0, ownedCount: 0, owned: [] }); } }; sync(); window.addEventListener("vinclub:benefits-updated", sync); window.addEventListener("vinclub:home-resume", sync); return () => { window.removeEventListener("vinclub:benefits-updated", sync); window.removeEventListener("vinclub:home-resume", sync); }; }, [view]);
  /* Giai đoạn 1: dòng hub, ô Gian hàng và thẻ gợi ý mở thẳng form đăng ký; không còn sheet chọn khung giờ. */
  const [register, setRegister] = useState<RegisterKind | null>(null);
  /* Trạng thái mở sẵn từ Draft deep link (?shop=); mặc định rỗng nên không đổi hành vi thường. */
  const [registerPreset, setRegisterPreset] = useState<RegisterPreset | "unavailable" | undefined>(undefined);
  const [hubOfferCat, setHubOfferCat] = useState<OfferCategory | undefined>(undefined);
  const [emptyFilter, setEmptyFilter] = useState<ListFilter | undefined>(undefined);
  const [offerBrand, setOfferBrand] = useState<OfferBrand | undefined>(undefined);
  const [zeroOwned, setZeroOwned] = useState(false);
  const [tickets, setTickets] = useState(0);
  useEffect(() => { const sync = () => { try { const store = JSON.parse(localStorage.getItem("vinclub:dec2026:commerce:v1") || "{}"); setTickets(Array.isArray(store.orders) ? store.orders.filter((order: { kind?: string } | null) => order?.kind === "ticket").length : 0); } catch { setTickets(0); } }; sync(); window.addEventListener("vinclub:orders-updated", sync); window.addEventListener("vinclub:home-resume", sync); return () => { window.removeEventListener("vinclub:orders-updated", sync); window.removeEventListener("vinclub:home-resume", sync); }; }, []);
  const [map, setMap] = useState(false);
  const [calendarAdded, setCalendarAdded] = useState(false);
  const [partner, setPartner] = useState<PartnerEntry | null>(null);
  const option = usePartnerOption();
  const heading = useRef<HTMLHeadingElement>(null);
  /* Bottom bar of the host Home (visual-10 gold-home) hides only on {type:"vinpay:flow", open:true} — Tiện ích sends it, Mua sắm never did,
     so every inner screen (detail, list, partner, form, tickets, sa bàn, sheets) kept the tab bar. One observer covers them all:
     "inner" = the hub is not on screen, or a modal/overlay is open over it. */
  useEffect(() => {
    if (window.parent === window) return;
    let last: boolean | null = null;
    const post = () => {
      const hub = document.querySelector("[data-commerce-hub]");
      const overlay = document.querySelector(".vr-experience-overlay, .vt-overlay, [role='dialog'][aria-modal='true'], .vk-release-open");
      const open = !hub || !!overlay;
      if (open === last) return;
      last = open;
      window.parent.postMessage({ type: "vinpay:flow", open }, location.origin);
    };
    post();
    const mo = new MutationObserver(post);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { mo.disconnect(); window.parent.postMessage({ type: "vinpay:flow", open: false }, location.origin); };
  }, []);
  /* Draft deep link (Design Engine "Draft Mua sắm"): ?shop=<view>[:<arg>[:<arg2>]] opens one state directly.
     hub · events[:filter] · show:<id> · vouchers[:category] · register:home|car (alias booking:) · map · partner:<brand>[:shop|wallet] · seatmap:zones|orders|notifications[:<eventId>] · release:<view>
     Absent → the tab behaves as before. */
  useEffect(() => {
    const raw = new URLSearchParams(location.search).get("shop");
    if (!raw) return;
    /* The last arg keeps its own colons (slot "Thứ Bảy 14/11 · 09:00"). */
    const [kind, a, ...rest] = raw.split(":"); const b = rest.length ? rest.join(":") : undefined;
    /* eslint-disable react-hooks/set-state-in-effect -- URL is only readable after mount */
    /* Luồng vé (tickets.tsx) tự đọc phần còn lại của ?shop= để đặt bước, khu, ghế, voucher, đơn mẫu. */
    if (["queue", "zones", "seats", "cart", "ticket-voucher", "pay", "result"].includes(kind)) return openWhenReady(() => openSeatmap("zones", a || undefined));
    if (kind === "orders" || kind === "order") return openWhenReady(() => openSeatmap("orders", kind === "order" ? a : undefined));
    if (kind === "hub") {
      if (a === "soon") { const t = setTimeout(() => { scrollToHeading("Gian hàng"); setSoonAt(Date.now()); }, afterLoad(2600)); return () => clearTimeout(t); }
      if (a?.startsWith("offers=")) { setHubOfferCat(a.slice(7) as OfferCategory); const t = setTimeout(() => scrollToHeading("Tất cả ưu đãi"), 600); return () => clearTimeout(t); }
      if (a === "partner-orders") { seedPartnerOrder(); const t = setTimeout(() => scrollToHeading("Trải nghiệm trước khi mua"), 600); return () => clearTimeout(t); }
      return;
    }
    if (kind === "events" && a === "empty") { setFilter("on-sale"); setEmptyFilter("on-sale"); setView("events"); return; }
    if (kind === "show" && b) {
      const show = SHOWS.find(s => s.id === a); if (!show) return;
      setSelected(show);
      if (b === "reminded") { reminderIds.current = [...new Set([...reminderIds.current, show.id])]; setReminders(reminderIds.current); setDetailNotice("reminded"); }
      if (b === "saved") setDetailNotice("saved");
      if (b === "calendar") setCalendarAdded(true);
      if (DETAIL_DEMOS.includes(b as DetailDemo)) setDetailDemo(b as DetailDemo);
      /* Sau bước đọc danh sách đã lưu (requestAnimationFrame) để không bị ghi đè. */
      if (b === "saved") { const t = setTimeout(() => setSaved(current => current.includes(show.id) ? current : [...current, show.id]), 200); return () => clearTimeout(t); }
      return;
    }
    if (kind === "vouchers" && (b || a === "owned=0" || a === "scrolled")) {
      if (a && a !== "owned=0" && a !== "scrolled") setOfferCategory(a as OfferCategory);
      if (b?.startsWith("brand=")) { setOfferBrand(b.slice(6) as OfferBrand); const t = setTimeout(() => document.querySelector('.xv-brands [aria-pressed="true"]')?.scrollIntoView({ block: "nearest", inline: "center" }), 600); setView("vouchers"); return () => clearTimeout(t); }
      if (a === "owned=0") setZeroOwned(true);
      setView("vouchers");
      if (a === "scrolled") { const t = setTimeout(() => document.querySelector(".vk-scroll")?.scrollTo({ top: 720 }), 800); return () => clearTimeout(t); }
      return;
    }
    if ((kind === "register" || kind === "booking") && (a === "home" || a === "car") && (b === "invalid" || b === "sending" || b === "sent" || b === "unavailable")) { setRegisterPreset(b); setRegister(a); return; }
    if (kind === "promo" && a) {
      const promo = PROMOS.find(p => p.id === a); if (!promo) return;
      setPartner({ brand: promo.brand, promoId: promo.id, parkId: promo.parkId, hotelId: promo.hotelId, ...(b === "copied" || b === "reminded" ? { promoPreset: b } : {}) });
      return;
    }
    if (kind === "release" && a === "explore" && b) { const t = setTimeout(() => openRelease({ view: "explore", catalog: b }), 300); return () => clearTimeout(t); }
    if (kind === "release" && a === "benefits" && b === "owned") { const t = setTimeout(() => openRelease({ view: "benefits", brand: "Vinpearl" }), 300); return () => clearTimeout(t); }
    /* Màn "Đổi ưu đãi thành công" chỉ tới được bằng thao tác đổi: mở ưu đãi rẻ nhất rồi chạm "Xác nhận đổi" (điểm mẫu trong localStorage). */
    if (kind === "release" && a === "redeemed") {
      const open = setTimeout(() => openRelease({ view: "explore", catalog: "cbday" }), 300);
      const confirm = setTimeout(() => Array.from(document.querySelectorAll<HTMLElement>("[data-release-overlay] button")).find(el => el.textContent?.trim() === "Xác nhận đổi")?.click(), 1100);
      return () => { clearTimeout(open); clearTimeout(confirm); };
    }
    if (kind === "stores") { setView("stores"); return; }
    if (kind === "events") { setFilter((a as ListFilter) || "all"); setView("events"); }
    else if (kind === "show") { const show = SHOWS.find(s => s.id === a); if (show) setSelected(show); }
    else if (kind === "vouchers") { setOfferCategory((a as OfferCategory) || undefined); setView("vouchers"); }
    else if ((kind === "register" || kind === "booking") && (a === "home" || a === "car")) setRegister(a);
    else if (kind === "map") setMap(true);
    else if (kind === "partner" && a) setPartner({ brand: a as PartnerEntry["brand"], ...(b === "wallet" || b === "shop" ? { view: b } : {}) });
    else if (kind === "seatmap" && (a === "zones" || a === "orders" || a === "notifications")) return openWhenReady(() => openSeatmap(a, b));
    else if (kind === "release" && a) return openWhenReady(() => openRelease(a));
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const stored: unknown = JSON.parse(localStorage.getItem("vinclub-saved-events") || "[]");
        if (Array.isArray(stored)) setSaved(stored.filter((id): id is string => typeof id === "string"));
      } catch { /* Saved events must not block reminder hydration. */ }
      try {
        const rem: unknown = JSON.parse(localStorage.getItem(REMINDERS_KEY) || "[]");
        if (Array.isArray(rem)) {
          reminderIds.current = [...new Set([...reminderIds.current, ...rem.filter((id): id is string => typeof id === "string")])];
          setReminders(reminderIds.current);
        }
      } catch { /* Keep empty lists when browser storage is unavailable. */ }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const scrollTop = () => document.querySelector(".vk-scroll")?.scrollTo({ top: 0 });
  const openRegister = (kind: RegisterKind) => { setRegister(kind); scrollTop(); };
  const save = (id: string) => setSaved(current => { const next = current.includes(id) ? current.filter(value => value !== id) : [...current, id]; try { localStorage.setItem("vinclub-saved-events", JSON.stringify(next)); } catch { /* ok */ } return next; });
  const remind = (show: Show) => {
    let ids = reminderIds.current;
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(REMINDERS_KEY) || "[]");
      if (Array.isArray(stored)) ids = [...new Set([...ids, ...stored.filter((id): id is string => typeof id === "string")])];
    } catch { /* Use this session's reminders when storage is unavailable. */ }
    const duplicate = ids.includes(show.id);
    const next = duplicate ? ids : [...ids, show.id];
    reminderIds.current = next;
    setReminders(next);
    if (duplicate) return;
    try { localStorage.setItem(REMINDERS_KEY, JSON.stringify(next)); } catch { /* preview only */ }
    pushNotice({ kind: "reminder", title: "Sẽ nhắc khi mở bán", sub: `${show.title} · ${show.saleOpen.label}` });
  };
  useEffect(() => {
    if (!selected) return;
    const frame = requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [selected]);
  const select = (show: Show | null) => { setSelected(show); setCalendarAdded(false); scrollTop(); };
  const calendar = (show: Show) => {
    if (!isDateRef(show.happens)) return;
    const date = show.happens.date;
    const escape = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
    const next = new Date(`${date}T00:00:00Z`); next.setUTCDate(next.getUTCDate() + 1);
    const stamp = (s: string) => s.replaceAll("-", "");
    const content = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VinClub//Events Preview//VI", "BEGIN:VEVENT", `UID:${show.id}-2026-preview@vinclub.local`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`, `DTSTART;VALUE=DATE:${stamp(date)}`, `DTEND;VALUE=DATE:${stamp(next.toISOString().slice(0, 10))}`, `SUMMARY:${escape(show.title)}`, `LOCATION:${escape(show.venue ?? "")}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/calendar;charset=utf-8" })); const link = document.createElement("a"); link.href = url; link.download = `vinclub-${show.id}.ics`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); setCalendarAdded(true);
  };
  const phone = typeof document !== "undefined" ? document.querySelector(".vk-phone") : null;
  const soonToast = soonAt > 0 && phone ? createPortal(<div className="xs-toast-float" key={soonAt}><ToastBar type="default" role="status" icon={<Info size={24} />} body="Tính năng đang được phát triển" onClose={() => setSoonAt(0)} /></div>, phone) : null;
  const goPick = (p: typeof PICKS[number]) => { if (p.kind === "hot") select(featured); else if (p.kind === "event") { setView("events"); scrollTop(); } else if (p.kind === "voucher") openRelease("benefits"); else if (p.kind === "map") setMap(true); else openRegister("car"); };
  const goStore = (id: string) => {
    if (id === "events") { setFilter("all"); setView("events"); scrollTop(); return; }
    if (id === "deals") { setOfferCategory(undefined); setView("vouchers"); scrollTop(); return; }
    if (id === "car") { openRegister("car"); return; }
    if (id === "sa-ban") { setMap(true); return; }
    if (id === "home") { openRegister("home"); return; }
    if (id === "stay") { setPartner({ brand: "vinpearl" }); scrollTop(); return; }
    if (id === "parks") { setPartner({ brand: "vinwonders" }); scrollTop(); return; }
    soon();
  };

  const closePartner = () => { setPartner(null); scrollTop(); };
  if (partner) return option === "native" ? <PartnerNativeFlow key={option + JSON.stringify(partner)} entry={partner} onClose={closePartner} /> : <PartnerWebFlow key={option + JSON.stringify(partner)} entry={partner} onClose={closePartner} />;
  if (register) return <RegisterForm key={register} kind={register} onBack={() => { setRegister(null); setRegisterPreset(undefined); scrollTop(); }}
    unavailable={registerPreset === "unavailable"} preset={registerPreset === "unavailable" ? undefined : registerPreset} />;
  if (selected) return <ShowDetail key={selected.id} demo={detailDemo} notice={detailNotice} show={selected} onBack={() => { setDetailDemo(undefined); setDetailNotice(undefined); select(null); }} headingRef={heading}
    onChooseZone={() => openSeatmap("zones", selected.id)} onRemind={() => remind(selected)} reminded={reminders.includes(selected.id)}
    saved={saved.includes(selected.id)} onToggleSave={() => save(selected.id)} onAddCalendar={() => calendar(selected)} calendarAdded={calendarAdded} />;
  if (view === "stores") return <><StoresScreen onBack={() => { setView("hub"); scrollTop(); }} onStore={id => { setView("hub"); goStore(id); }} onSoon={soon} />{soonToast}</>;
  if (view === "vouchers") return <VoucherScreen onBack={() => { setView("hub"); scrollTop(); }}
    onOpenMine={() => openRelease({ view: "benefits" })} onOpenPoints={() => openRelease("points")}
    onRedeem={id => openRelease({ view: "explore", catalog: id })} onUseOwned={(brand?: OfferBrand) => openRelease({ view: "benefits", brand: brand === "Xanh SM" ? "GreenSM" : brand })}
    points={benefits.points} ownedCount={zeroOwned ? 0 : benefits.ownedCount} owned={zeroOwned ? [] : benefits.owned} initialCategory={offerCategory} initialBrand={offerBrand} />;
  if (view === "events") return <ShowList onBack={() => { setView("hub"); scrollTop(); }} onSelect={select} onOpenOrders={() => openSeatmap("orders")} tickets={tickets} filter={filter} onFilter={setFilter} emptyFilter={emptyFilter} />;
  return <>
    <ShopHub key={hubOfferCat ?? "all"} initialOfferCat={hubOfferCat} featured={featured} unread={unread}
      onOpenNotifications={() => openSeatmap("notifications")}
      onOpenMap={() => setMap(true)}
      onBook={openRegister}
      onSelectFeatured={() => select(featured)}
      onSelectShow={select}
      onAllEvents={() => { setFilter("all"); setView("events"); scrollTop(); }}
      onAllStores={() => { setView("stores"); scrollTop(); }}
      onStore={goStore}
      onPromo={p => { setPartner({ brand: p.brand, promoId: p.id, parkId: p.parkId, hotelId: p.hotelId }); scrollTop(); }}
      onPartner={brand => { setPartner({ brand }); scrollTop(); }}
      onPartnerWallet={() => { const latest = readPartnerOrders().find(o => o.option === option); setPartner({ brand: latest?.brand ?? "vinwonders", view: "wallet" }); scrollTop(); }}
      onSoon={soon}
      onBenefits={() => openRelease("benefits")}
      onAllOffers={category => { setOfferCategory(category); setView("vouchers"); scrollTop(); }}
      onRedeem={id => openRelease({ view: "explore", catalog: id })} />
    {soonToast}
    {map && phone && createPortal(<div className="vt-overlay" role="dialog" aria-modal="true" aria-label="Sa Bàn Đảo Ngọc"><iframe src="/vinclub/world-3d?embedded=1" title="Sa Bàn Đảo Ngọc"/><IconButton icon="back" shape="circle" label="Đóng Sa Bàn" className="vt-overlay-close" onClick={() => setMap(false)} /></div>, phone)}
  </>;
}

export function CommerceFeed({ hideTickets = false }: { hideTickets?: boolean }) {
  const spring = useSpringTheme();
  const events = EVENTS.map(e => spring && e.id === "sunset" ? { ...e, title: SPRING_EVENT.title, image: SPRING_EVENT.image } : e);
  const featured = events[0];
  const [booking, setBooking] = useState<"home" | "car" | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState<{ home?: string; car?: string }>({});
  const [map, setMap] = useState(false);
  const phone = typeof document !== "undefined" ? document.querySelector(".vk-phone") : null;
  const openEvent = (id: string) => window.dispatchEvent(new CustomEvent("vinclub:release-open", { detail: ["sunset", "escape"].includes(id) ? { view: "events", eventId: id } : "events" }));
  const pick = (id: string) => {
    if (id === "car") { setSlot(null); setBooking("car"); return; }
    if (id === "events" || id === "Nghỉ dưỡng" || id === "Ẩm thực") { openRelease("events"); return; }
    document.getElementById(id === "shop" ? "vf-stores" : "vf-map")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return <div className="ve vt vt-feed">
    <section aria-label="Danh mục"><h2 className="px-[22px] pt-[24px] pb-[12px]">Danh mục</h2><div className="vo-brand-rail vt-cats" role="group" aria-label="Danh mục">{CATS.map(c => <Button variant="secondary" key={c.id} className="vo-brand-filter vt-cat" onClick={() => pick(c.id)}><span className="vo-brand-art vt-cat-art">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={serviceVisualUrl(CAT_ICON[c.icon] ?? c.icon)} alt="" width={48} height={48}/></span><span>{c.label}</span></Button>)}</div>{booked.car && <p className="vt-booked px-[22px]" role="status"><Check size={14}/>Hẹn lái thử {booked.car}. VinFast sẽ gọi xác nhận.</p>}</section>
    {!hideTickets && <section aria-labelledby="vf-tickets"><div className="vt-head px-[22px] pt-[24px] pb-[12px]"><h2 id="vf-tickets">Vé sự kiện</h2><Button variant="secondary" size="32" className="vt-all" onClick={() => openRelease("events")}>Xem tất cả<ChevronRight size={16}/></Button></div>
      <div className="px-[22px]"><Button variant="secondary" className="vt-feature rounded-28" onClick={() => openEvent(featured.id)}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={featured.image} alt=""/><span className="vt-feature-copy"><small>{featured.category} · {featured.city}</small><strong>{featured.title}</strong><em><CalendarDays size={14}/>{featured.day}/{featured.month.replace("TH","")} · {featured.time.split(" ")[0]}<b>Từ {price(featured.price)}</b></em></span></Button></div>
      <div className="vt-rail">{events.slice(1).map(e => <Button key={e.id} variant="secondary" className="vt-mini" onClick={() => openEvent(e.id)}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={e.image} alt="" className="rounded-14"/><span><small>{e.day}/{e.month.replace("TH","")} · {e.city}</small><strong>{e.title}</strong><b>{price(e.price)}</b></span></Button>)}</div>
    </section>}
    <section id="vf-map" aria-labelledby="vf-map-title"><h2 id="vf-map-title" className="px-[22px] pt-[24px] pb-[12px]">Xem nhà trước khi đến</h2>
      <div className="px-[22px]"><div className="vt-map rounded-28"><Button variant="secondary" className="vt-map-art" aria-label="Khám phá Sa Bàn Đảo Ngọc" onClick={() => setMap(true)}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={VILLA} alt="Dãy biệt thự Đảo Ngọc"/><span className="vt-map-tag">Biệt thự · Sa Bàn 3D</span></Button>
        <div className="vt-map-copy"><small>Vinhomes Ocean Park 3</small><strong>Đảo Ngọc</strong><p>Xem tiện ích, mẫu căn rồi hẹn ngày xem nhà mẫu.</p>
          <div className="vt-map-actions"><Button variant="secondary" size="32" onClick={() => setMap(true)}>Khám phá Sa Bàn</Button><Button variant="secondary" size="32" onClick={() => { setSlot(null); setBooking("home"); }}>{booked.home ? "Đã hẹn" : "Đặt lịch xem"}</Button></div>
          {booked.home && <p className="vt-booked" role="status"><Check size={14}/>Hẹn {booked.home}. Vinhomes sẽ gọi xác nhận.</p>}</div></div></div>
    </section>
    <section id="vf-stores" aria-labelledby="vf-stores-title"><h2 id="vf-stores-title" className="px-[22px] pt-[24px] pb-[12px]">Ưu đãi tại Vincom</h2>
      <div className="vl-flash-rail vt-offers">{STORES.map(st => <VoucherImageCard key={st.id} brand={st.name} title={st.title} value={st.cost.toLocaleString("vi-VN")} unit="VPoint" image={st.image} onRedeem={() => openRelease("benefits")}/>)}</div>
    </section>
    {map && phone && createPortal(<div className="vt-overlay" role="dialog" aria-modal="true" aria-label="Sa Bàn Đảo Ngọc"><iframe src="/vinclub/world-3d?embedded=1" title="Sa Bàn Đảo Ngọc"/><IconButton icon="back" shape="circle" label="Đóng Sa Bàn" className="vt-overlay-close" onClick={() => setMap(false)} /></div>, phone)}
    {booking && phone && createPortal(<div className="vr-experience-overlay"><BottomSheet open onClose={() => setBooking(null)}><div role="dialog" aria-modal="true" aria-label={BOOKING[booking].title} className="vt-sheet"><h2>{BOOKING[booking].title}</h2><p>Chọn giờ, {BOOKING[booking].who} sẽ gọi để xác nhận.</p><div className="vt-slots" role="radiogroup" aria-label="Khung giờ">{SLOTS.map(x => <Button key={x} variant="secondary" size="32" role="radio" aria-checked={slot === x} className="vt-slot" onClick={() => setSlot(x)}>{x}</Button>)}</div><Button variant="primary" size="48" className="w-full" disabled={!slot} onClick={() => { setBooked(b => ({ ...b, [booking]: slot! })); setBooking(null); }}>Gửi lịch hẹn</Button></div></BottomSheet></div>, phone)}
  </div>;
}

/* Home "Trải nghiệm dành cho bạn": vé sự kiện + lái thử VinFast in one swipe rail. Ticket cards open the ticket flow; lái thử opens the booking sheet. */
export function ExperienceRail({ afterFeatured, showSearchAnchor = true }: { afterFeatured?: ReactNode; showSearchAnchor?: boolean } = {}) {
  const spring = useSpringTheme();
  const events = EVENTS.map(e => spring && e.id === "sunset" ? { ...e, title: SPRING_EVENT.title, image: SPRING_EVENT.image } : e);
  const [booking, setBooking] = useState(false);
  useEffect(() => {
    if (!booking) return;
    const dismiss = (event: KeyboardEvent) => { if (event.key === "Escape") { event.stopPropagation(); setBooking(false); } };
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [booking]);
  const [slot, setSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState<string | null>(null);
  const phone = typeof document !== "undefined" ? document.querySelector(".vk-phone") : null;
  const openEvent = (id: string) => window.dispatchEvent(new CustomEvent("vinclub:release-open", { detail: ["sunset", "escape"].includes(id) ? { view: "events", eventId: id } : "events" }));
  const cards = [
    ...events.slice(0, 2).map(e => ({ key: e.id, tag: e.id === "sunset" ? "Đêm nhạc" : "Nghỉ dưỡng", title: e.title, meta: `${e.day}/${e.month.replace("TH", "")} · ${e.city}`, cta: e.price ? `Từ ${price(e.price)}` : "Miễn phí", image: e.image, go: () => openEvent(e.id) })),
    { key: "drive", tag: "VinFast", title: "Lái thử xe điện cuối tuần", meta: booked ? `Đã hẹn ${booked}` : "Showroom gần bạn", cta: booked ? "Đã hẹn" : "Đặt lịch", image: "/vinclub-duo/foryou/vinfast-day-v1.png", go: () => { setSlot(null); setBooking(true); } },
    ...events.slice(2).map(e => ({ key: e.id, tag: e.category, title: e.title, meta: `${e.day}/${e.month.replace("TH", "")} · ${e.city}`, cta: e.price ? `Từ ${price(e.price)}` : "Miễn phí", image: e.image, go: () => openEvent(e.id) })),
  ];
  const partnerArt: Record<string, string> = {
    sunset: "/vinclub-assets/events-v1/premium-sunset-v5.webp",
    escape: "/vinclub-assets/events-v1/premium-escape-v5.webp",
    drive: "/vinclub-assets/events-v1/premium-drive-v5.webp",
    taste: "/vinclub-assets/events-v1/premium-taste-v5.webp",
    active: "/vinclub-assets/events-v1/premium-active-v5.webp",
  };
  const partners: Record<string, { name: string; logo: string }> = {
    sunset: { name: "VinWonders", logo: "/vinclub-vouchers/logos-cut/vinwonders.png" },
    escape: { name: "Vinpearl", logo: "/vinclub-vouchers/logos-cut/vinpearl.png" },
    drive: { name: "VinFast", logo: "/vinclub/dls/brand-vinfast.png" },
    taste: { name: "Vincom", logo: "/vinclub-vouchers/logos-cut/vincom.png" },
    active: { name: "Vinhomes", logo: "/vinclub/dls/brand-vinhomes.png" },
  };
  return <>
    {showSearchAnchor && <div className="ss-event-anchor mx-[22px] h-[48px] mb-[12px]" data-home-search-anchor/>}
    <div className="vt-exp-rail">
    {cards.map((c, index) => <Fragment key={c.key}><Card className="vt-apple-card rounded-28 border-0" data-event={c.key}>
      <Button variant="secondary" className="vt-apple-story" aria-label={`${c.title}, ${c.meta}`} onClick={c.go}>
        {/* eslint-disable-next-line @next/next/no-img-element */}<img src={partnerArt[c.key] ?? c.image} alt=""/>
        <span className="vt-apple-copy"><small>{c.tag}</small><strong>{c.title}</strong></span>
      </Button>
      <div className="vt-apple-footer"><span className="vt-apple-mark rounded-8">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={partners[c.key].logo} alt={partners[c.key].name}/></span><span className="vt-apple-brand"><strong>{partners[c.key].name}</strong><small>{c.meta}</small></span><Button variant="secondary" size="32" className="vt-apple-open" onClick={c.go}>{c.cta}</Button></div>
    </Card>{index === 0 ? afterFeatured : null}</Fragment>)}
    {booking && phone && createPortal(<div className="vr-experience-overlay"><BottomSheet open onClose={() => setBooking(false)}><div role="dialog" aria-modal="true" aria-label="Lái thử VinFast" className="vt-sheet"><h2>Lái thử VinFast</h2><p>Chọn giờ, VinFast sẽ gọi để xác nhận.</p><div className="vt-slots" role="radiogroup" aria-label="Khung giờ">{SLOTS.map(x => <Button key={x} variant="secondary" size="32" role="radio" aria-checked={slot === x} className="vt-slot" onClick={() => setSlot(x)}>{x}</Button>)}</div><Button variant="primary" size="48" className="w-full" disabled={!slot} onClick={() => { setBooked(slot); setBooking(false); }}>Gửi lịch hẹn</Button></div></BottomSheet></div>, phone)}
  </div></>;
}
