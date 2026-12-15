"use client";
/* Blocks for the 20 free-form Home options. Each one is one spatial idea; data is sample data; assets are the repo's own. */
import { ChevronRight, MapPin, Search } from "lucide-react";
import { Button } from "@vinclub/components/ui/button";
import "./option-blocks.css";

const EV = "/vinclub-assets/events-v1/";
const LOGO = "/vinclub-vouchers/logos-cut/";
const ART = "/vinclub-duo/voucher/";
const open = (view: string) => window.dispatchEvent(new CustomEvent("vinclub:release-open", { detail: view }));
const EVENTS = [
  { id: "sunset", t: "Đêm nhạc giữa đảo ngọc", k: "Âm nhạc", where: "Grand World · Phú Quốc", when: "Thứ Bảy 15/11 · 17:30", price: "Từ 300.000 ₫", img: EV + "premium-sunset-v5.webp", logo: LOGO + "vinwonders.png", brand: "VinWonders" },
  { id: "escape", t: "Một ngày thảnh thơi bên biển", k: "Nghỉ dưỡng", where: "Vinpearl Resort · Phú Quốc", when: "07/11 · cả ngày", price: "Từ 650.000 ₫", img: EV + "premium-escape-v5.webp", logo: LOGO + "vinpearl.png", brand: "Vinpearl" },
  { id: "taste", t: "Hẹn nhau một bữa thật ngon", k: "Ẩm thực", where: "Vincom Center · TP.HCM", when: "08/11 · 18:00", price: "Từ 250.000 ₫", img: EV + "premium-taste-v5.webp", logo: LOGO + "vincom.png", brand: "Vincom" },
  { id: "active", t: "Cuối tuần, ra ngoài vận động", k: "Thể thao", where: "Vinhomes Ocean Park · Hà Nội", when: "14/11 · 06:30", price: "Miễn phí", img: EV + "premium-active-v5.webp", logo: LOGO + "vinbus.png", brand: "Vinhomes" },
  { id: "drive", t: "Lái thử xe điện cuối tuần", k: "Lái thử", where: "Showroom gần bạn", when: "Cuối tuần", price: "Đặt lịch", img: EV + "premium-drive-v5.webp", logo: LOGO + "xanh-sm.png", brand: "VinFast" },
];
const BRANDS = [["vinpearl", "Vinpearl"], ["vinwonders", "VinWonders"], ["vinmec", "Vinmec"], ["winmart", "WinMart"], ["vincom", "Vincom"], ["xanh-sm", "Xanh SM"], ["vinbus", "VinBus"]];
const NEXT = "Còn 1.160 VPoint lên Bạc";

export const OPTION_TYPES = ["greeting", "ticket", "cover", "bento", "ring", "dayfeed", "searchhero", "needs", "journal", "vouchers", "nearby", "weekend", "invite", "brands", "stories", "split", "posters", "assetline"];

export function OptionBlock({ type, tier }: { type: string; tier: string }) {
  switch (type) {
    case "greeting": return <div className="ob ob-greeting"><small>Thứ Tư, 5 tháng 11</small><h2>Chào Minh.</h2><p>Hạng {tier} · {NEXT}</p></div>;
    case "assetline": return <button type="button" className="ob ob-assetline" onClick={() => open("topup")} aria-label="Số dư VinPay 28.650.000 đồng, 12.450 VPoint"><span>Ví VinPay <b>28.650.000 ₫</b></span><i aria-hidden /><span>VPoint <b>12.450</b></span><ChevronRight size={16} aria-hidden /></button>;
    case "ticket": return <button type="button" className="ob ob-ticket" onClick={() => open("tier")} aria-label={`Thẻ hội viên ${tier}. ${NEXT}`}>
      <span className="ob-ticket-main"><small>VINCLUB · HỘI VIÊN</small><strong>{tier}</strong><em>NGUYỄN VĂN MINH</em><span className="ob-ticket-next">{NEXT}</span></span>
      <span className="ob-ticket-stub" aria-hidden><span className="ob-barcode" /><small>No. 0421 8871</small></span>
    </button>;
    case "cover": { const e = EVENTS[0]; return <section className="ob ob-cover" aria-label="Lời mời tuần này"><img src={e.img} alt="" /><div className="ob-cover-copy"><small>{e.k.toUpperCase()} · {e.when}</small><h2>{e.t}</h2><p>{e.where}</p><Button variant="primary" size="48" onClick={() => open("events")}>Xem vé {e.price}<ChevronRight size={18} /></Button></div><span className="ob-cover-tier">{tier} · {NEXT}</span></section>; }
    case "bento": return <section className="ob ob-bento" aria-label="Tổng quan">
      <button type="button" className="ob-cell ob-cell-tier" onClick={() => open("tier")}><img src="/vinclub-duo/tier/bac@2x.png" alt="" /><small>Hạng hội viên</small><strong>{tier}</strong><em>{NEXT}</em></button>
      <button type="button" className="ob-cell" onClick={() => open("points")}><small>VPoint</small><strong>12.450</strong><em>Nhận qua chuyển tặng</em></button>
      <button type="button" className="ob-cell ob-cell-alert" onClick={() => open("bills")}><small>Hóa đơn</small><strong>Còn 3 ngày</strong><em>Tiền điện T11 · 1.250.000 ₫</em></button>
      <button type="button" className="ob-cell ob-cell-wide" onClick={() => open("events")}><small>Điểm danh</small><strong>Chuỗi 3 ngày</strong><em>Hôm nay nhận voucher 20K</em></button>
    </section>;
    case "ring": return <button type="button" className="ob ob-ring" onClick={() => open("tier")} aria-label={`Tiến trình lên hạng Bạc 42 phần trăm. ${NEXT}`}>
      <span className="ob-ring-dial" style={{ "--pct": 42 } as React.CSSProperties}><span><strong>42%</strong><small>lên Bạc</small></span></span>
      <span className="ob-ring-copy"><small>Hạng hội viên</small><strong>{tier}</strong><em>{NEXT}</em><span className="ob-ring-stats"><b>12.450</b> VPoint<i /><b>2</b> voucher</span></span>
    </button>;
    case "dayfeed": return <section className="ob ob-dayfeed" aria-label="Hôm nay"><header><small>HÔM NAY</small><h2>Thứ Tư, 5/11</h2></header>
      <ol>
        <li data-tone="alert"><time>Còn 3 ngày</time><span><strong>Tiền điện T11 · 1.250.000 ₫</strong><em>Trả bằng VinPay, không mất phí</em></span><Button variant="secondary" size="32" onClick={() => open("bills")}>Trả</Button></li>
        <li><time>Hôm nay</time><span><strong>Điểm danh ngày 4</strong><em>Nhận voucher 20K, chuỗi 3 ngày</em></span><Button variant="secondary" size="32">Nhận</Button></li>
        <li><time>Tối nay</time><span><strong>Đêm nhạc giữa đảo ngọc</strong><em>VinWonders · 17:30 · còn vé</em></span><Button variant="secondary" size="32" onClick={() => open("events")}>Vé</Button></li>
      </ol></section>;
    case "searchhero": return <section className="ob ob-searchhero" aria-label="Tìm kiếm"><button type="button" className="ob-searchbox" onClick={() => open("events")}><Search size={22} /><span>Ăn, đi chơi, nghỉ, mua gì hôm nay?</span></button>
      <div className="ob-chips" role="group" aria-label="Gợi ý">{["Ăn ngon", "Đi chơi", "Nghỉ dưỡng", "Mua sắm", "Sức khỏe"].map(c => <button type="button" key={c}>{c}</button>)}</div>
      <ul className="ob-asks"><li>Tối nay ở Phú Quốc có gì?</li><li>Voucher nào sắp hết hạn?</li><li>Lên Bạc cần gì?</li></ul></section>;
    case "needs": return <section className="ob ob-needs" aria-label="Theo nhu cầu"><div className="ob-grid2">{[["Ăn", EV + "premium-taste-v5.webp"], ["Đi chơi", EV + "premium-sunset-v5.webp"], ["Nghỉ", EV + "premium-escape-v5.webp"], ["Vận động", EV + "premium-active-v5.webp"]].map(([n, img]) => <button type="button" key={n} className="ob-need" onClick={() => open("events")}><img src={img} alt="" /><strong>{n}</strong></button>)}</div></section>;
    case "journal": { const e = EVENTS[1]; return <section className="ob ob-journal" aria-label="VinClub Journal"><small className="ob-journal-k">VINCLUB JOURNAL · SỐ 11</small><h2>Biển tháng Mười Một, một ngày không vội.</h2><p>Phú Quốc vào mùa đẹp nhất. Một buổi sáng ở Vinpearl, chiều ở Grand World, tối nghe nhạc bên biển.</p><img src={e.img} alt="" /><ol className="ob-journal-index"><li><span>01</span>Một ngày thảnh thơi bên biển<em>Vinpearl</em></li><li><span>02</span>Đêm nhạc giữa đảo ngọc<em>VinWonders</em></li><li><span>03</span>Hẹn nhau một bữa thật ngon<em>Vincom</em></li></ol></section>; }
    case "vouchers": return <section className="ob ob-vouchers" aria-label="Voucher của tôi"><header><h2>Của tôi</h2><Button variant="secondary" size="32" onClick={() => open("benefits")}>Tất cả<ChevronRight size={14} /></Button></header>
      <ul>{[["winmart", "WinMart", "Giảm 100.000 ₫", "Còn 2 ngày", true], ["xanhsm", "Xanh SM", "Hoàn 15%", "Còn 12 ngày", false], ["vinpearl", "Vinpearl", "Giảm 15% phòng", "Còn 30 ngày", false]].map(([a, b, v, l, soon]) => <li key={a as string} data-soon={soon || undefined}><img src={`${ART}${a}@2x.png`} alt="" /><span><strong>{v as string}</strong><em>{b as string} · {l as string}</em></span><Button variant="secondary" size="32">Dùng</Button></li>)}</ul></section>;
    case "nearby": return <section className="ob ob-nearby" aria-label="Gần bạn"><header><h2>Gần bạn</h2><button type="button" className="ob-loc"><MapPin size={14} />Landmark 81</button></header>
      <ul>{[["vincom", "Vincom Center Landmark 81", "350 m", "Giảm 10% đồ uống"], ["winmart", "WinMart+ Vinhomes Central Park", "600 m", "Voucher 100.000 ₫ đang có"], ["vinmec", "Vinmec Central Park", "1,2 km", "Ưu đãi gói khám hội viên"]].map(([l, n, d, o]) => <li key={n}><img src={`${LOGO}${l}.png`} alt="" /><span><strong>{n}</strong><em>{d} · {o}</em></span><ChevronRight size={16} /></li>)}</ul></section>;
    case "weekend": return <section className="ob ob-weekend" aria-label="Cuối tuần của bạn"><header><small>KẾ HOẠCH GỢI Ý</small><h2>Cuối tuần này ở Phú Quốc</h2></header>
      <ol>{[["Sáng", EVENTS[1]], ["Chiều", EVENTS[2]], ["Tối", EVENTS[0]]].map(([s, e]) => { const ev = e as typeof EVENTS[number]; return <li key={s as string}><span className="ob-wk-time">{s as string}</span><button type="button" className="ob-wk-card" onClick={() => open("events")}><img src={ev.img} alt="" /><span><strong>{ev.t}</strong><em>{ev.where}</em></span></button></li>; })}</ol><p className="ob-note">Gợi ý để hình dung, chưa đặt chỗ.</p></section>;
    case "invite": { const e = EVENTS[0]; return <section className="ob ob-invite" aria-label="Lời mời"><div className="ob-invite-card"><small>LỜI MỜI CHO HỘI VIÊN</small><h2>{e.t}</h2><dl><div><dt>Khi</dt><dd>{e.when}</dd></div><div><dt>Ở đâu</dt><dd>{e.where}</dd></div><div><dt>Giá</dt><dd>{e.price}</dd></div></dl><Button variant="primary" size="48" onClick={() => open("events")}>Giữ chỗ</Button></div><img className="ob-invite-art" src={e.img} alt="" /></section>; }
    case "brands": return <section className="ob ob-brands" aria-label="Thương hiệu"><div className="ob-brand-rail">{BRANDS.map(([f, n]) => <button type="button" key={f} onClick={() => open("benefits")}><span><img src={`${LOGO}${f}${f === "green-sm" ? ".svg" : ".png"}`} alt="" /></span><small>{n}</small></button>)}</div></section>;
    case "stories": return <section className="ob ob-stories" aria-label="Vingroup hôm nay"><div className="ob-story-rail">{[["VinFast", "/vinclub-assets/group-news/vinfast-vinclub-v3.jpg"], ["Vinhomes", "/vinclub-assets/group-news/vinhomes-vinclub-v3.jpg"], ["Vinpearl", "/vinclub-assets/group-news/vinpearl-vinclub-v3.jpg"], ["VinWonders", EV + "premium-sunset-v5.webp"], ["Vinmec", EV + "premium-active-v5.webp"]].map(([n, img]) => <button type="button" key={n}><span className="ob-story-ring"><img src={img} alt="" /></span><small>{n}</small></button>)}</div></section>;
    case "split": return <section className="ob ob-split" aria-label="Tổng quan"><button type="button" className="ob-split-tier" onClick={() => open("tier")}><img src="/vinclub-duo/tier/bac@2x.png" alt="" /><small>Hạng hội viên</small><strong>{tier}</strong><em>{NEXT}</em></button>
      <div className="ob-split-actions">{[["Trả hóa đơn", "Còn 3 ngày", "bills"], ["Điểm danh", "Chuỗi 3 ngày", "events"], ["Voucher", "2 sắp hết hạn", "benefits"]].map(([t, s, v]) => <button type="button" key={t} onClick={() => open(v)}><strong>{t}</strong><em>{s}</em><ChevronRight size={14} /></button>)}</div></section>;
    case "posters": return <section className="ob ob-posters" aria-label="Poster"><div className="ob-masonry">{EVENTS.slice(0, 4).map((e, i) => <button type="button" key={e.id} className="ob-poster" data-tall={i % 3 === 0 || undefined} onClick={() => open("events")}><img src={e.img} alt="" /><span><small>{e.k}</small><strong>{e.t}</strong></span></button>)}</div></section>;
    default: return null;
  }
}
