"use client";
import { useSpringTheme, SPRING_EVENT } from "./december/seasonal-theme";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CalendarDays, Check, ChevronLeft, ChevronRight, Heart, MapPin, ReceiptText, Ticket } from "lucide-react";
import { Card } from "@vinclub/components/ui/card";
import { Button } from "@vinclub/components/ui/button";
import { SearchBar } from "@core/components/ui/search-bar";
import { VoucherImageCard } from "./december/flash-sale";
import { VinPayHeaderBackdrop } from "./vinpay-header-backdrop";
import { BottomSheet } from "@vinclub/components/ui/bottom-sheet";
import "./events.css";

const ROOT = "/vinclub-assets/events-v1";
/* Editorial prototype inventory, not live events or ticket availability. */
const EVENTS = [
  { id: "sunset", title: "Đêm nhạc giữa đảo ngọc", category: "Âm nhạc", city: "Phú Quốc", venue: "Grand World · VinWonders", date: "2026-11-15", day: "15", month: "TH11", time: "17:30 – 21:00", price: 300000, image: `${ROOT}/concert-v2.webp`, tag: "Nổi bật", intro: "Chạm vào nhịp sống đảo ngọc cùng âm nhạc, ánh sáng và những khoảnh khắc bên bạn bè. Một đêm ngoài trời tại Grand World, từ hoàng hôn đến khi sân khấu lên đèn." },
  { id: "escape", title: "Một ngày thảnh thơi bên biển", category: "Nghỉ dưỡng", city: "Phú Quốc", venue: "Vinpearl Resort", date: "2026-11-07", day: "07", month: "TH11", time: "09:00 – 17:00", price: 650000, image: `${ROOT}/resort.webp`, tag: "Dành cho hội viên", intro: "Rời nhịp sống thường ngày, dành một ngày cho biển xanh và không gian nghỉ dưỡng. Thư giãn bên hồ bơi, dạo biển và dùng bữa trong khu nghỉ dưỡng." },
  { id: "taste", title: "Hẹn nhau một bữa thật ngon", category: "Ẩm thực", city: "TP. Hồ Chí Minh", venue: "Vincom Center", date: "2026-11-08", day: "08", month: "TH11", time: "18:00 – 20:30", price: 250000, image: `${ROOT}/food.jpg`, tag: "Cuối tuần này", intro: "Khám phá hương vị mới cùng những người có chung niềm yêu thích ẩm thực. Một buổi hẹn thân mật để thưởng thức và chia sẻ câu chuyện quanh bàn ăn." },
  { id: "active", title: "Cuối tuần, ra ngoài vận động", category: "Thể thao", city: "Hà Nội", venue: "Vinhomes Ocean Park", date: "2026-11-14", day: "14", month: "TH11", time: "06:30 – 09:00", price: 0, image: `${ROOT}/active.jpg`, tag: "Miễn phí", intro: "Bắt đầu ngày mới với hoạt động thể thao ngoài trời dành cho cộng đồng. Mang theo nước uống, trang phục thoải mái và sẵn sàng cho một buổi sáng nhiều năng lượng." },
];
type Event = typeof EVENTS[number];
/* Thương mại hub, B3 pillar 2 (Không gian thương mại số). Only items with a 2026 deadline are shown:
   2.1.2.1 vé sự kiện (31/12), 2.2.1.1–3 sa bàn + đặt lịch (31/12), 2.1.4.4 ưu đãi tại gian hàng Vincom (24/12).
   AI shopping, đối tác ngoài HST, cư dân số are Phase 1+ and stay out of the UI. All stores and slots are sample data. */
const STORES = [
  { id: "lumi", name: "Lumi Beauty", floor: "Vincom Đồng Khởi · Tầng 1", title: "Giảm 10% serum", cost: 1500, image: "/vinclub-assets/city/v2/serum.webp" },
  { id: "echo", name: "Echo Audio", floor: "Vincom Bà Triệu · Tầng 2", title: "Giảm 300.000 ₫ tai nghe", cost: 2000, image: "/vinclub-assets/city/v2/headphones.webp" },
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
const openRelease = (view: string) => window.dispatchEvent(new CustomEvent("vinclub:release-open", { detail: view }));
const CATEGORIES = ["Tất cả", "Âm nhạc", "Ẩm thực", "Nghỉ dưỡng", "Thể thao"];
const price = (value: number) => value ? `${value.toLocaleString("vi-VN")} ₫` : "Miễn phí";

export function EventsPage({enhanced=false}:{enhanced?:boolean}) {
  const spring=useSpringTheme();
  const themedEvents=EVENTS.map(e=>spring&&e.id==="sunset"?{...e,title:SPRING_EVENT.title,image:SPRING_EVENT.image,intro:SPRING_EVENT.copy}:e);
  const featured=themedEvents[0];
  const [category, setCategory] = useState("Tất cả");
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [selected, setSelected] = useState<Event | null>(null);
  const [view, setView] = useState<"hub" | "events">("hub");
  const [query, setQuery] = useState("");
  const [booking, setBooking] = useState<"home" | "car" | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState<{ home?: string; car?: string }>({});
  const [tickets, setTickets] = useState(0);
  useEffect(() => { try { const store = JSON.parse(localStorage.getItem("vinclub:dec2026:commerce:v1") || "{}"); setTickets(Array.isArray(store.orders) ? store.orders.length : 0); } catch { /* No saved orders. */ } }, []);
  const [map, setMap] = useState(false);
  const [calendarAdded, setCalendarAdded] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const stored: unknown = JSON.parse(localStorage.getItem("vinclub-saved-events") || "[]");
        if (Array.isArray(stored)) setSaved(stored.filter((id): id is string => typeof id === "string"));
      } catch { /* Keep the empty saved list when browser storage is unavailable. */ }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const save = (id: string) => setSaved(current => { const next = current.includes(id) ? current.filter(value => value !== id) : [...current, id]; localStorage.setItem("vinclub-saved-events", JSON.stringify(next)); return next; });
  const select = (event: Event | null) => { setSelected(event); setCalendarAdded(false); document.querySelector(".vk-scroll")?.scrollTo({ top: 0 }); requestAnimationFrame(() => heading.current?.focus()); };
  const calendar = (event: Event) => {
    const escape = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
    const next = new Date(`${event.date}T00:00:00Z`); next.setUTCDate(next.getUTCDate() + 1);
    const stamp = (s: string) => s.replaceAll("-", "");
    const content = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VinClub//Events Preview//VI", "BEGIN:VEVENT", `UID:${event.id}-2026-preview@vinclub.local`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`, `DTSTART;VALUE=DATE:${stamp(event.date)}`, `DTEND;VALUE=DATE:${stamp(next.toISOString().slice(0, 10))}`, `SUMMARY:${escape(event.title)}`, `LOCATION:${escape(`${event.venue}, ${event.city}`)}`, "DESCRIPTION:Lịch trải nghiệm mẫu VinClub. Không phải vé tham dự.", "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/calendar;charset=utf-8" })); const link = document.createElement("a"); link.href = url; link.download = `vinclub-${event.id}.ics`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); setCalendarAdded(true);
  };
  const filtered = themedEvents.filter(event => (category === "Tất cả" || category === event.category) && (!savedOnly || saved.includes(event.id)));
  const heart = (event: Event, className = "ve-heart") => <Button variant="secondary" size="32" className={className} aria-label={`${saved.includes(event.id) ? "Bỏ lưu" : "Lưu"} ${event.title}`} aria-pressed={saved.includes(event.id)} onClick={() => save(event.id)}><Heart size={19} fill={saved.includes(event.id) ? "currentColor" : "none"} aria-hidden /></Button>;

  if (selected) return <article className="ve ve-detail">
    <header className="ve-detail-nav px-[22px]"><Button variant="secondary" size="32" className="ve-icon" aria-label="Quay lại sự kiện" onClick={() => select(null)}><ChevronLeft size={24}/></Button>{heart(selected, "ve-icon")}</header>
    <div className="ve-detail-art px-[22px]">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={selected.image} alt={selected.title} className="rounded-14" /></div>
    <section className="px-[22px] pt-[24px] pb-[12px]"><p className="ve-eyebrow">{selected.category} · {selected.venue}</p><h1 ref={heading} tabIndex={-1}>{selected.title}</h1><p className="ve-detail-city"><MapPin size={16}/>{selected.city}</p><div className="ve-facts rounded-14"><CalendarDays size={22}/><span><strong>{selected.day}/11/2026</strong><small>{selected.time}</small></span></div></section>
    <section className="px-[22px] pt-[24px] pb-[12px]"><h2>Trải nghiệm đang chờ bạn</h2><p className="ve-description">{selected.intro}</p><p className="ve-prototype">Lịch trải nghiệm mẫu · Thông tin và giá minh họa</p></section>
    <footer className="ve-detail-bottom px-[22px]"><span><strong>{price(selected.price)}</strong><small>{selected.price ? "Giá tham khảo / người" : "Hoạt động cộng đồng"}</small></span><Button variant="primary" size="48" onClick={() => enhanced && ["sunset","escape"].includes(selected.id) ? window.dispatchEvent(new CustomEvent("vinclub:release-open",{detail:{view:"events",eventId:selected.id}})) : calendar(selected)}>{enhanced && ["sunset","escape"].includes(selected.id) ? "Chọn vé" : calendarAdded ? <><Check size={16}/>Đã tải lịch</> : "Thêm vào lịch"}</Button></footer>
    <p className="ve-sr" role="status">{calendarAdded ? "Đã tải lịch sự kiện về thiết bị" : ""}</p>
  </article>;

  const q = query.trim().toLowerCase();
  const results = q ? [
    ...themedEvents.filter(e => `${e.title} ${e.category} ${e.city} ${e.venue}`.toLowerCase().includes(q)).map(e => ({ key: e.id, title: e.title, meta: `Vé · ${e.city}`, image: e.image, go: () => select(e) })),
    ...STORES.filter(st => `${st.name} ${st.floor} vincom`.toLowerCase().includes(q)).map(st => ({ key: st.id, title: st.name, meta: st.floor, image: st.image, go: () => openRelease("benefits") })),
    ...("sa bàn đảo ngọc ocean park nhà mẫu vinhomes".includes(q) ? [{ key: "map", title: "Sa Bàn Đảo Ngọc", meta: "Vinhomes Ocean Park 3", image: VILLA, go: () => setMap(true) }] : []),
  ] : [];
  const phone = typeof document !== "undefined" ? document.querySelector(".vk-phone") : null;
  const pickCat = (id: string) => {
    if (id === "events" || id === "Nghỉ dưỡng" || id === "Ẩm thực") { setCategory(id === "events" ? "Tất cả" : id); setView("events"); document.querySelector(".vk-scroll")?.scrollTo({ top: 0 }); return; }
    if (id === "car") { setSlot(null); setBooking("car"); return; }
    document.getElementById(id === "shop" ? "vt-stores" : "vt-map")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  if (view === "hub") return <div className="vr-stack vo-page ve vt" data-commerce-hub>
    <VinPayHeaderBackdrop />
    <header className="vo-head"><div className="vo-heading"><h1 ref={heading} tabIndex={-1}>Trải nghiệm</h1></div>
      <div className="vt-search"><SearchBar aria-label="Tìm trong Trải nghiệm" placeholder="Tìm vé, gian hàng, dự án" value={query} onChange={setQuery}/></div>
      <div className="vo-wallet vo-wallet-split"><Button variant="secondary" className="vo-balance-link" aria-label="Vé của tôi" onClick={() => openRelease("orders")}><span className="vo-balance-copy"><small>Vé của tôi</small><strong>{tickets} <span className="vo-wallet-unit">vé</span></strong></span><ChevronRight size={16} aria-hidden="true" /></Button><span className="vo-wallet-divider" aria-hidden="true" /><Button variant="secondary" className="vo-balance-link" aria-label="Yêu thích" onClick={() => { setSavedOnly(true); setView("events"); }}><span className="vo-balance-copy"><small>Yêu thích</small><strong>{saved.length} <span className="vo-wallet-unit">đã lưu</span></strong></span><ChevronRight size={16} aria-hidden="true" /></Button></div>
    </header>
    <div className="vo-sheet">
    {q ? <section className="vt-results px-[22px]" aria-label="Kết quả tìm kiếm"><div className="vo-title vt-flush"><h2>Kết quả</h2></div>{results.length ? results.map(r => <Button key={r.key} variant="secondary" className="vt-row" onClick={r.go}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={r.image} alt="" className="rounded-8"/><span><strong>{r.title}</strong><small>{r.meta}</small></span><ChevronRight size={18}/></Button>) : <p className="vt-empty">Chưa có kết quả cho “{query}”. Thử tên sự kiện, gian hàng hoặc dự án.</p>}</section> : <>
    <section className="vo-brands" aria-label="Danh mục"><div className="vo-title"><h2>Danh mục</h2></div><div className="vo-brand-rail vt-cats" role="group" aria-label="Danh mục">{CATS.map(c => <Button variant="secondary" key={c.id} className="vo-brand-filter vt-cat" onClick={() => pickCat(c.id)}><span className="vo-brand-art vt-cat-art">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={`/vinclub-visual/vinclub/icon-category/${CAT_ICON[c.icon] ?? c.icon}.webp`} alt="" width={48} height={48}/></span><span>{c.label}</span></Button>)}</div>{booked.car && <p className="vt-booked px-[22px]" role="status"><Check size={14}/>Hẹn lái thử {booked.car}. VinFast sẽ gọi xác nhận.</p>}</section>
    <section aria-labelledby="vt-tickets"><div className="vo-title vt-head"><h2 id="vt-tickets">Vé sự kiện</h2><Button variant="secondary" size="32" className="vt-all" onClick={() => { setCategory("Tất cả"); setView("events"); }}>Xem tất cả<ChevronRight size={16}/></Button></div>
      <div className="px-[22px]"><Button variant="secondary" className="vt-feature rounded-28" onClick={() => select(featured)}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={featured.image} alt=""/><span className="vt-feature-copy"><small>{featured.category} · {featured.city}</small><strong>{featured.title}</strong><em><CalendarDays size={14}/>{featured.day}/{featured.month.replace("TH","")} · {featured.time.split(" ")[0]}<b>Từ {price(featured.price)}</b></em></span></Button></div>
      <div className="vt-rail">{themedEvents.slice(1).map(e => <Button key={e.id} variant="secondary" className="vt-mini" onClick={() => select(e)}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={e.image} alt="" className="rounded-14"/><span><small>{e.day}/{e.month.replace("TH","")} · {e.city}</small><strong>{e.title}</strong><b>{price(e.price)}</b></span></Button>)}</div>
    </section>
    <section id="vt-map" aria-labelledby="vt-map-title"><div className="vo-title"><h2 id="vt-map-title">Xem nhà trước khi đến</h2></div>
      <div className="px-[22px]"><div className="vt-map rounded-28"><Button variant="secondary" className="vt-map-art" aria-label="Khám phá Sa Bàn Đảo Ngọc" onClick={() => setMap(true)}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={VILLA} alt="Dãy biệt thự Đảo Ngọc"/><span className="vt-map-tag">Biệt thự · Sa Bàn 3D</span></Button>
        <div className="vt-map-copy"><small>Vinhomes Ocean Park 3</small><strong>Đảo Ngọc</strong><p>Xem tiện ích, mẫu căn rồi hẹn ngày xem nhà mẫu.</p>
          <div className="vt-map-actions"><Button variant="secondary" size="32" onClick={() => setMap(true)}>Khám phá Sa Bàn</Button><Button variant="secondary" size="32" onClick={() => { setSlot(null); setBooking("home"); }}>{booked.home ? "Đã hẹn" : "Đặt lịch xem"}</Button></div>
          {booked.home && <p className="vt-booked" role="status"><Check size={14}/>Hẹn {booked.home}. Vinhomes sẽ gọi xác nhận.</p>}</div></div></div>
    </section>
    <section id="vt-stores" aria-labelledby="vt-stores-title"><div className="vo-title"><h2 id="vt-stores-title">Ưu đãi tại Vincom</h2></div>
      <div className="vl-flash-rail vt-offers">{STORES.map(st => <VoucherImageCard key={st.id} brand={st.name} title={st.title} value={st.cost.toLocaleString("vi-VN")} unit="VPoint" image={st.image} onRedeem={() => openRelease("benefits")}/>)}</div>
    </section>
    </>}
    </div>
    {map && phone && createPortal(<div className="vt-overlay" role="dialog" aria-modal="true" aria-label="Sa Bàn Đảo Ngọc"><iframe src="/vinclub/world-3d?embedded=1" title="Sa Bàn Đảo Ngọc"/><Button variant="secondary" size="32" className="vt-overlay-close" aria-label="Đóng Sa Bàn" onClick={() => setMap(false)}><ChevronLeft size={24}/></Button></div>, phone)}
    {booking && phone && createPortal(<div className="vr-experience-overlay"><BottomSheet open onClose={() => setBooking(null)}><div role="dialog" aria-modal="true" aria-label={BOOKING[booking].title} className="vt-sheet"><h2>{BOOKING[booking].title}</h2><p>Chọn giờ, {BOOKING[booking].who} sẽ gọi để xác nhận.</p><div className="vt-slots" role="radiogroup" aria-label="Khung giờ">{SLOTS.map(x => <Button key={x} variant="secondary" size="32" role="radio" aria-checked={slot === x} className="vt-slot" onClick={() => setSlot(x)}>{x}</Button>)}</div><Button variant="primary" size="48" className="w-full" disabled={!slot} onClick={() => { setBooked(b => ({ ...b, [booking]: slot! })); setBooking(null); }}>Gửi lịch hẹn</Button></div></BottomSheet></div>, phone)}
  </div>;

  return <div className="ve" data-events-page>
    <div className="ve-top dark">
    <img className="ve-backdrop" src={featured.image} alt="" aria-hidden width={1000} height={1250}/>
    <header className="ve-heading px-[22px]"><div className="ve-heading-title"><Button variant="secondary" size="32" className="ve-icon ve-back" aria-label="Về Trải nghiệm" onClick={() => setView("hub")}><ChevronLeft size={24}/></Button><h1 ref={heading} tabIndex={-1}>Vé sự kiện</h1></div><Button variant="secondary" size="32" className="ve-icon" aria-label="Sự kiện đã lưu" aria-pressed={savedOnly} onClick={() => setSavedOnly(value => !value)}><Heart size={21} fill={savedOnly ? "currentColor" : "none"}/></Button></header>
    <div className="ve-categories" role="group" aria-label="Loại sự kiện">{CATEGORIES.map(value => <Button key={value} variant="secondary" size="32" aria-pressed={category === value} onClick={() => setCategory(value)}>{value}</Button>)}</div>
    {!savedOnly && category === "Tất cả" && <section className="ve-featured-section px-[22px] pt-[24px]" aria-label="VinClub chọn cho bạn">
      <div className="ve-featured rounded-14">
        <div className="ve-featured-photo"><Button variant="secondary" className="ve-featured-link" aria-label={`Khám phá ${featured.title}`} onClick={() => select(featured)}><img src={featured.image} alt="Sân khấu concert trên đảo ngọc với ánh sáng và pháo hoa" width={1024} height={1280}/></Button><span className="ve-featured-label"><span className="ve-live-dot"/>LIVE THE MOMENT</span>{heart(featured)}</div>
        <div className="ve-featured-copy"><p>GRAND WORLD · PHÚ QUỐC</p><Button variant="secondary" className="ve-featured-title" onClick={() => select(featured)}>{featured.title}<ChevronRight size={22} aria-hidden /></Button><span className="ve-concert-time"><CalendarDays size={14}/>15.11.2026 · 17:30</span></div>
      </div>
      <div className="ve-ticket-strip"><div><small>MỘT ĐÊM HẾT MÌNH</small><strong><span>Từ</span> 300.000 ₫</strong></div><Button variant="primary" size="48" className="ve-ticket-cta rounded-8" onClick={() => select(featured)}><Ticket size={17}/>Khám phá vé<ChevronRight size={16}/></Button></div>
    </section>}

    </div>

    <section className="ve-results px-[22px] pt-[24px] pb-[12px]" aria-label="Danh sách sự kiện"><div className="ve-section-head"><h2>{savedOnly ? "Những cuộc hẹn đã lưu" : "Đi đâu, chơi gì?"}</h2><span>{filtered.length}</span></div><p className="ve-prototype">Từ sân khấu rực sáng đến một ngày bên biển.</p>
      <div className="ve-list" key={`${category}-${savedOnly}`}>{filtered.map(event => <article className="ve-card" key={event.id}><div className="ve-card-image rounded-14"><Button variant="secondary" className="ve-image-link" onClick={() => select(event)} aria-label={`Xem ${event.title}`}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={event.image} alt="" width={360} height={420}/></Button>{heart(event)}<span className="ve-date rounded-8"><strong>{event.day}</strong><small>{event.month}</small></span></div><div className="ve-card-info"><p>{event.category} · {event.city}</p><Button variant="secondary" className="ve-title" onClick={() => select(event)}>{event.title}</Button><small>{event.venue}</small><span className="ve-time">{event.day}/11 · {event.time.split(" – ")[0]}</span><strong className="ve-price">{event.price > 0 && <small>Từ </small>}{price(event.price)}{event.price > 0 && <small> / người</small>}</strong>{event.tag === "Dành cho hội viên" && <span className="ve-member-tag">Quyền lợi hội viên</span>}</div></article>)}</div>
      {filtered.length === 0 && <div className="ve-empty"><CalendarDays size={32}/><h3>{savedOnly ? "Chưa có cuộc hẹn nào được lưu" : "Chưa tìm thấy trải nghiệm phù hợp"}</h3><p>{savedOnly ? "Chạm trái tim trên sự kiện bạn thích để lưu tại đây." : "Thử một địa điểm hoặc loại sự kiện khác nhé."}</p><Button variant="secondary" size="32" onClick={() => { setCategory("Tất cả"); setSavedOnly(false); }}>Xem tất cả sự kiện</Button></div>}
    </section>
    <p className="ve-prototype ve-disclaimer px-[22px]">Lịch trải nghiệm mẫu · Thông tin và giá minh họa</p>
  </div>;
}

/* Thương mại sub-tab on Home: same sections as the Khám phá hub, without its header and search. Ticket taps open the real ticket flow. */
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
    <section aria-label="Danh mục"><h2 className="px-[22px] pt-[24px] pb-[12px]">Danh mục</h2><div className="vo-brand-rail vt-cats" role="group" aria-label="Danh mục">{CATS.map(c => <Button variant="secondary" key={c.id} className="vo-brand-filter vt-cat" onClick={() => pick(c.id)}><span className="vo-brand-art vt-cat-art">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={`/vinclub-visual/vinclub/icon-category/${CAT_ICON[c.icon] ?? c.icon}.webp`} alt="" width={48} height={48}/></span><span>{c.label}</span></Button>)}</div>{booked.car && <p className="vt-booked px-[22px]" role="status"><Check size={14}/>Hẹn lái thử {booked.car}. VinFast sẽ gọi xác nhận.</p>}</section>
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
    {map && phone && createPortal(<div className="vt-overlay" role="dialog" aria-modal="true" aria-label="Sa Bàn Đảo Ngọc"><iframe src="/vinclub/world-3d?embedded=1" title="Sa Bàn Đảo Ngọc"/><Button variant="secondary" size="32" className="vt-overlay-close" aria-label="Đóng Sa Bàn" onClick={() => setMap(false)}><ChevronLeft size={24}/></Button></div>, phone)}
    {booking && phone && createPortal(<div className="vr-experience-overlay"><BottomSheet open onClose={() => setBooking(null)}><div role="dialog" aria-modal="true" aria-label={BOOKING[booking].title} className="vt-sheet"><h2>{BOOKING[booking].title}</h2><p>Chọn giờ, {BOOKING[booking].who} sẽ gọi để xác nhận.</p><div className="vt-slots" role="radiogroup" aria-label="Khung giờ">{SLOTS.map(x => <Button key={x} variant="secondary" size="32" role="radio" aria-checked={slot === x} className="vt-slot" onClick={() => setSlot(x)}>{x}</Button>)}</div><Button variant="primary" size="48" className="w-full" disabled={!slot} onClick={() => { setBooked(b => ({ ...b, [booking]: slot! })); setBooking(null); }}>Gửi lịch hẹn</Button></div></BottomSheet></div>, phone)}
  </div>;
}

/* Home "Trải nghiệm dành cho bạn": vé sự kiện + lái thử VinFast in one swipe rail. Ticket cards open the ticket flow; lái thử opens the booking sheet. */
export function ExperienceRail() {
  const spring = useSpringTheme();
  const events = EVENTS.map(e => spring && e.id === "sunset" ? { ...e, title: SPRING_EVENT.title, image: SPRING_EVENT.image } : e);
  const [booking, setBooking] = useState(false);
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
    <div className="ss-event-anchor mx-[22px] h-[48px] mb-[12px]" data-home-search-anchor/>
    <div className="vt-exp-rail">
    {cards.map(c => <Card key={c.key} className="vt-apple-card rounded-28 border-0" data-event={c.key}>
      <Button variant="secondary" className="vt-apple-story" aria-label={`${c.title}, ${c.meta}`} onClick={c.go}>
        {/* eslint-disable-next-line @next/next/no-img-element */}<img src={partnerArt[c.key] ?? c.image} alt=""/>
        <span className="vt-apple-copy"><small>{c.tag}</small><strong>{c.title}</strong></span>
      </Button>
      <div className="vt-apple-footer"><span className="vt-apple-mark rounded-8">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={partners[c.key].logo} alt={partners[c.key].name}/></span><span className="vt-apple-brand"><strong>{partners[c.key].name}</strong><small>{c.meta}</small></span><Button variant="secondary" size="32" className="vt-apple-open" onClick={c.go}>{c.cta}</Button></div>
    </Card>)}
    {booking && phone && createPortal(<div className="vr-experience-overlay"><BottomSheet open onClose={() => setBooking(false)}><div role="dialog" aria-modal="true" aria-label="Lái thử VinFast" className="vt-sheet"><h2>Lái thử VinFast</h2><p>Chọn giờ, VinFast sẽ gọi để xác nhận.</p><div className="vt-slots" role="radiogroup" aria-label="Khung giờ">{SLOTS.map(x => <Button key={x} variant="secondary" size="32" role="radio" aria-checked={slot === x} className="vt-slot" onClick={() => setSlot(x)}>{x}</Button>)}</div><Button variant="primary" size="48" className="w-full" disabled={!slot} onClick={() => { setBooked(slot); setBooking(false); }}>Gửi lịch hẹn</Button></div></BottomSheet></div>, phone)}
  </div></>;
}
