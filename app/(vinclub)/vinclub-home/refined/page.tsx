"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, Bookmark, CalendarDays, ChevronRight, Crown, Eye, EyeOff, Gift, House, MapPin, Moon, QrCode, Search, Sun, Wallet, X } from "lucide-react";
import { Button } from "@vinclub/components/ui/button";
import { Card } from "@vinclub/components/ui/card";
import { Input } from "@vinclub/components/ui/input";
import { StatusBar } from "@vinclub/components/ui/header";
import { FixedBottom } from "@vinclub/components/ui/fixed-bottom";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetDescription } from "@vinclub/components/ui/sheet";
import "./refined.css";

const original = "/vinclub-home?tier=Th%C3%A0nh+vi%C3%AAn&tierBg=0&user=member";
const experiences = [
  { id: "music", category: "Âm nhạc", title: "Đêm nhạc giữa đảo ngọc", brand: "VinWonders", place: "Phú Quốc", date: "15/11", price: "Từ 300.000đ", image: "partner-concert-premium-v3.webp", description: "Một buổi tối bên âm nhạc và biển đảo. Khám phá chương trình tại Grand World, Phú Quốc." },
  { id: "resort", category: "Nghỉ dưỡng", title: "Một ngày thảnh thơi bên biển", brand: "Vinpearl", place: "Phú Quốc", date: "07/11", price: "Từ 650.000đ", image: "partner-resort-v2.webp", description: "Dành một ngày cho biển xanh và không gian nghỉ dưỡng tại Vinpearl Resort." },
  { id: "drive", category: "Lái thử", title: "Lái thử xe điện cuối tuần", brand: "VinFast", place: "Showroom gần bạn", date: "Cuối tuần", price: "Đặt lịch", image: "partner-drive-v2.webp", description: "Tìm hiểu xe điện VinFast và lựa chọn showroom phù hợp trước khi đặt lịch lái thử." },
  { id: "dining", category: "Ẩm thực", title: "Hẹn nhau một bữa thật ngon", brand: "Vincom", place: "TP. Hồ Chí Minh", date: "08/11", price: "Từ 250.000đ", image: "partner-dining-v2.webp", description: "Khám phá một điểm hẹn ẩm thực cho bạn và người thân tại Vincom." },
  { id: "active", category: "Thể thao", title: "Cuối tuần, ra ngoài vận động", brand: "Vinhomes", place: "Hà Nội", date: "14/11", price: "Miễn phí", image: "premium-active-v5.webp", description: "Cùng tận hưởng một cuối tuần năng động trong không gian xanh tại Vinhomes." },
];
type Experience = typeof experiences[number];
type Panel = "membership" | "wallet" | "points" | "notifications" | "qr" | Experience | null;
const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase();

export default function RefinedHome() {
  const returnFocus = useRef<HTMLButtonElement | null>(null);
  const [dark, setDark] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [tab, setTab] = useState("home");
  const [category, setCategory] = useState("Tất cả");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setDark(q.get("mode") === "dark");
    try { const data: unknown = JSON.parse(localStorage.getItem("vinclub-refined-saved") || "[]"); if (Array.isArray(data)) setSaved(data.filter((id): id is string => typeof id === "string" && experiences.some(item => item.id === id))); } catch {}
    setStorageReady(true);
  }, []);
  useEffect(() => { if (storageReady) try { localStorage.setItem("vinclub-refined-saved", JSON.stringify(saved)); } catch {} }, [saved, storageReady]);
  const toggleSave = (id: string) => setSaved(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
  const filtered = experiences.filter(item => (tab !== "saved" || saved.includes(item.id)) && (category === "Tất cả" || category === item.category) && normalize(`${item.title} ${item.brand} ${item.place} ${item.category}`).includes(normalize(query)));
  const event = typeof panel === "object" ? panel : null;
  const panelTitle = event?.title || ({ membership: "Quyền lợi Thành viên", wallet: "Ví VinPay", points: "VPoint của bạn", notifications: "Thông báo", qr: "Mã thanh toán" }[panel as string] || "");
  const changeTab = (value: string) => { setTab(value); setQuery(""); setCategory("Tất cả"); document.querySelector(".vrf-scroll")?.scrollTo({ top: 0, behavior: "instant" }); };

  return <div lang="vi" onClickCapture={e => { const button = (e.target as HTMLElement).closest("button"); if (button?.closest(".vrf-phone")) returnFocus.current = button; }} className={`vrf-workspace ${dark ? "dark" : ""}`}>
    <aside className="vrf-review" aria-label="Thông tin phiên bản">
      <a className="vrf-wordmark" href={original}>VinClub<span>DESIGN STUDY · 01</span></a>
      <h1>Ít tìm kiếm hơn.<br />Nhiều trải nghiệm hơn.</h1>
      <p>Một trang chủ rõ ràng hơn cho hội viên: tài sản dễ đọc, quyền lợi dễ hiểu, trải nghiệm dễ chọn.</p>
      <div className="vrf-review-links"><a href={original}>Mở bản hiện tại <ChevronRight size={16} /></a><Button variant="secondary" onClick={() => setDark(!dark)} leftIcon={dark ? <Sun size={18} /> : <Moon size={18} />}>{dark ? "Giao diện sáng" : "Giao diện tối"}</Button></div>
      <ol><li><b>01</b><span>Tài sản trước<span>Số dư và điểm trên cùng trục đọc.</span></span></li><li><b>02</b><span>Quyền lợi rõ ràng<span>Giải thích đúng hạng Thành viên.</span></span></li><li><b>03</b><span>Khám phá có chủ đích<span>Tìm kiếm, lọc và lưu trải nghiệm.</span></span></li></ol>
      <small>Bản thử nghiệm · Dữ liệu minh họa</small>
    </aside>
    <main className="vrf-phone bg-background text-foreground rounded-28" aria-label="VinClub bản cải tiến">
      <a href="#vrf-content" className="vrf-skip">Bỏ qua điều hướng</a>
      <div className="vrf-scroll">
        <header className="vrf-header">
          <StatusBar />
          <div className="vrf-nav px-[22px]">
            <div><p className="vrf-eyebrow">VINCLUB</p><p className="vrf-greeting">Chào Minh<span className="vrf-greeting-dot" aria-hidden="true">.</span></p></div>
            <Button variant="secondary" className="vrf-icon" aria-label="Thông báo" onClick={() => setPanel("notifications")}><Bell size={21} /></Button>
          </div>
        </header>
        <div id="vrf-content" tabIndex={-1}>
          {tab === "home" && <>
            <div className="vrf-account px-[22px]">
              <div className="vrf-account-heading"><span>Ví VinPay</span><Button variant="secondary" className="vrf-icon vrf-subtle" aria-label={hidden ? "Hiện số dư" : "Ẩn số dư"} aria-pressed={hidden} onClick={() => setHidden(!hidden)}>{hidden ? <EyeOff size={18} /> : <Eye size={18} />}</Button></div>
              <Button variant="secondary" className="vrf-balance vrf-subtle" onClick={() => setPanel("wallet")} aria-label={hidden ? "Mở ví VinPay, số dư đang ẩn" : "Mở ví VinPay, số dư 28.650.000 đồng"}><span>{hidden ? "••••••••" : "28.650.000"}<span className="vrf-currency">₫</span></span><ChevronRight size={20} /></Button>
              <Button variant="secondary" className="vrf-points vrf-subtle" onClick={() => setPanel("points")}><span className="vrf-point-mark" aria-hidden="true">V</span><span>{hidden ? "••••" : "12.450"} <span>VPoint</span></span><ChevronRight size={16} /></Button>
            </div>
            <div className="vrf-shortcuts px-[22px]">
              {[{ label: "Ví của tôi", icon: Wallet, panel: "wallet" }, { label: "Thanh toán", icon: QrCode, panel: "qr" }].map(item => <Button key={item.label} variant="secondary" className="vrf-shortcut vrf-subtle" onClick={() => item.panel === "saved" ? changeTab("saved") : setPanel(item.panel as Panel)}><span className="vrf-shortcut-icon rounded-14"><item.icon size={22} strokeWidth={1.65} /></span><span>{item.label}</span></Button>)}
            </div>
            <section className="px-[22px]" aria-labelledby="member-heading">
              <div className="pt-[24px] pb-[12px] vrf-section-heading"><h2 id="member-heading">Hội viên của bạn</h2><span className="vrf-small-label">THÀNH VIÊN</span></div>
              <Card className="vrf-membership rounded-28">
                <div className="vrf-membership-top"><div><p className="vrf-eyebrow">VINCLUB · THÀNH VIÊN</p><h3>Quyền lợi dành cho bạn</h3></div><img src="/vinclub-duo/tier/bac@2x.png" alt="" width={64} height={64} /></div>
                <p>Bạn có thể nhận VPoint qua chuyển tặng sau khi hoàn tất xác thực. Tích điểm khi chi tiêu từ hạng Vàng.</p>
                <Button variant="primary" onClick={() => setPanel("membership")}>Khám phá quyền lợi <ChevronRight size={17} /></Button>
              </Card>
            </section>
          </>}
          <section className="px-[22px] vrf-discovery" aria-labelledby="experience-heading">
            <div className="pt-[24px] pb-[12px] vrf-section-heading"><h2 id="experience-heading">{tab === "saved" ? "Trải nghiệm đã lưu" : tab === "explore" ? "Khám phá VinClub" : "Dành cho cuối tuần"}</h2><span className="vrf-small-label">{tab === "saved" ? `${saved.length} ĐÃ LƯU` : "GỢI Ý CHO BẠN"}</span></div>
            <label className="vrf-search rounded-14"><Search size={19} aria-hidden="true" /><Input type="search" aria-label="Tìm trải nghiệm" placeholder="Tìm trải nghiệm, địa điểm…" value={query} onChange={e => setQuery(e.target.value)} /></label>
            <div className="vrf-filters" role="group" aria-label="Loại trải nghiệm">{["Tất cả", "Âm nhạc", "Nghỉ dưỡng", "Ẩm thực", "Lái thử", "Thể thao"].map(value => <Button variant="secondary" key={value} className="vrf-filter" aria-pressed={category === value} onClick={() => setCategory(value)}>{value}</Button>)}</div>
            <p className="sr-only" role="status">{filtered.length} trải nghiệm{tab === "saved" ? " đã lưu" : ""}</p>
            <div className="vrf-results">
              {filtered.map((item, index) => <Card key={item.id} className={`vrf-experience rounded-28 ${index === 0 && tab !== "saved" ? "vrf-featured" : ""}`}>
                <div className="vrf-image-wrap"><img src={`/vinclub-assets/events-v1/${item.image}`} alt="" loading="lazy" /><span className="vrf-image-category">{item.category}</span><Button variant="secondary" className="vrf-save vrf-icon" aria-label={`${saved.includes(item.id) ? "Bỏ lưu" : "Lưu"} ${item.title}`} aria-pressed={saved.includes(item.id)} onClick={() => toggleSave(item.id)}><Bookmark size={20} fill={saved.includes(item.id) ? "currentColor" : "none"} /></Button></div>
                <div className="vrf-experience-copy"><p className="vrf-eyebrow">{item.brand}</p><h3><Button variant="secondary" className="vrf-title-button vrf-subtle" onClick={() => setPanel(item)}>{item.title}</Button></h3><p className="vrf-meta"><MapPin size={13} />{item.place}<span aria-hidden="true">·</span>{item.date}</p><div className="vrf-price"><strong>{item.price}</strong><Button variant="secondary" className="vrf-detail vrf-subtle" onClick={() => setPanel(item)} aria-label={`Chi tiết ${item.title}`}>Chi tiết <ChevronRight size={16} /></Button></div></div>
              </Card>)}
              {!filtered.length && <div className="vrf-empty rounded-28"><Bookmark size={28} /><h3>{tab === "saved" && !saved.length ? "Một nơi cho những điều bạn thích" : "Chưa có trải nghiệm phù hợp"}</h3><p>{tab === "saved" && !saved.length ? "Chạm biểu tượng lưu trên trải nghiệm để tìm lại tại đây." : "Thử từ khóa khác hoặc chọn tất cả danh mục."}</p><Button variant="secondary" onClick={() => { if (tab === "saved" && !saved.length) changeTab("explore"); else { setQuery(""); setCategory("Tất cả"); } }}>{tab === "saved" && !saved.length ? "Khám phá trải nghiệm" : "Xóa bộ lọc"}</Button></div>}
            </div>
            <p className="vrf-disclaimer">Nội dung và giá minh họa. Xem điều kiện với đối tác trước khi đặt.</p>
          </section>
        </div>
      </div>
      <FixedBottom className="vrf-bottom">
        <nav aria-label="Điều hướng chính">{[{ id: "home", name: "Trang chủ", icon: House }, { id: "explore", name: "Khám phá", icon: CalendarDays }, { id: "saved", name: "Đã lưu", icon: Bookmark }].map(item => <Button variant="secondary" key={item.id} className="vrf-bottom-item vrf-subtle" aria-current={tab === item.id ? "page" : undefined} onClick={() => changeTab(item.id)}><item.icon size={21} strokeWidth={tab === item.id ? 2.2 : 1.7} /><span>{item.name}</span></Button>)}<Button variant="secondary" className="vrf-bottom-item vrf-subtle" onClick={() => setPanel("membership")}><Crown size={21} strokeWidth={1.7} /><span>Hội viên</span></Button></nav>
        <div className="vrf-indicator w-[139px] h-[5px] bg-foreground rounded-full" aria-hidden="true" />
      </FixedBottom>
    </main>
    <Sheet open={panel !== null} onOpenChange={open => { if (!open) setPanel(null); }}>
      <SheetContent onCloseAutoFocus={e => { e.preventDefault(); if (returnFocus.current?.isConnected) returnFocus.current.focus(); else document.querySelector<HTMLButtonElement>('.vrf-bottom [aria-current="page"]')?.focus(); }} side="bottom" showCloseButton={false} className={`vrf-sheet rounded-28 ${dark ? "dark" : ""}`}>
        <div className="vrf-sheet-head"><SheetTitle>{panelTitle}</SheetTitle><SheetClose asChild><Button variant="secondary" className="vrf-icon" aria-label="Đóng"><X size={20} /></Button></SheetClose></div>
        <SheetDescription className="text-foreground-secondary">{event ? `${event.brand} · ${event.category}` : "Thông tin tài khoản minh họa"}</SheetDescription>
        {event ? <><img className="vrf-sheet-image rounded-14" src={`/vinclub-assets/events-v1/${event.image}`} alt="" /><p>{event.description}</p><p className="vrf-sheet-info"><MapPin size={17} />{event.place}<span>·</span>{event.date}</p><strong>{event.price}</strong><p className="vrf-note">Giá và lịch minh họa; chưa xác nhận tình trạng chỗ. Bản thử nghiệm chưa hỗ trợ đặt chỗ hoặc thanh toán.</p><Button variant="secondary" onClick={() => toggleSave(event.id)} leftIcon={<Bookmark size={18} fill={saved.includes(event.id) ? "currentColor" : "none"} />}>{saved.includes(event.id) ? "Bỏ lưu trải nghiệm" : "Lưu trải nghiệm"}</Button></> : panel === "membership" ? <><div className="vrf-sheet-benefit rounded-14"><Crown size={28} /><h3>Thành viên VinClub</h3><p>Khám phá các trải nghiệm và ưu đãi từ hệ sinh thái Vingroup.</p></div><h3>Hiểu đúng về VPoint</h3><p>Hạng Thành viên nhận VPoint qua chuyển tặng sau khi hoàn tất eKYC. Từ hạng Vàng, bạn mới có thể tích VPoint khi chi tiêu tại các đơn vị áp dụng.</p><p className="vrf-note">Điều kiện xét hạng và quyền lợi theo chính sách VinClub. Bản thử nghiệm chưa hỗ trợ thay đổi hạng.</p></> : panel === "wallet" ? <><div className="vrf-sheet-benefit rounded-14"><Wallet size={28} /><p>Số dư minh họa</p><strong>{hidden ? "••••••••" : "28.650.000 ₫"}</strong></div><p>Bản thử nghiệm chưa kết nối ví. Bạn có thể mở bản hiện tại để tiếp tục sử dụng luồng VinPay.</p><a className="vrf-original-link" href={original}>Mở bản hiện tại <ChevronRight size={17} /></a></> : panel === "points" ? <><div className="vrf-sheet-benefit rounded-14"><Gift size={28} /><strong>{hidden ? "••••" : "12.450"} VPoint</strong></div><p>Đây là số điểm minh họa. Với hạng Thành viên, bạn nhận điểm qua chuyển tặng sau khi hoàn tất xác thực eKYC.</p><p className="vrf-note">Chưa kết nối lịch sử điểm thực tế.</p></> : panel === "notifications" ? <div className="vrf-sheet-benefit rounded-14"><Bell size={28} /><h3>Bạn đã xem hết thông báo</h3><p>Bản thử nghiệm chưa kết nối thông báo tài khoản.</p></div> : <><QrCode size={48} /><h3>Thanh toán qua VinPay</h3><p>Bản thử nghiệm chưa kết nối máy ảnh hoặc tạo mã thanh toán. Tiếp tục trên bản hiện tại để mở luồng VinPay.</p><a className="vrf-original-link" href={original}>Mở bản hiện tại <ChevronRight size={17} /></a></>}
        <div className="vrf-indicator w-[139px] h-[5px] bg-foreground rounded-full" aria-hidden="true" />
      </SheetContent>
    </Sheet>
  </div>;
}
