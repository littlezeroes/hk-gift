"use client";

import { useState } from "react";
import { ArrowUpRight, Check, ChevronLeft, Moon, Sun } from "lucide-react";
import { ClubButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import "./styles.css";

const options = [
  ["Editorial", "Ảnh rộng, chữ gọn, nhiều khoảng thở."],
  ["Split", "Hai nửa rõ ràng: nội dung và hình ảnh."],
  ["Typography", "Con số ưu đãi làm điểm nhìn chính."],
  ["Ticket", "Vé ưu đãi, phần quyền lợi tách riêng."],
  ["Postcard", "Một tấm bưu thiếp cho kỳ nghỉ sắp tới."],
  ["Panorama", "Khung cảnh tràn nền, chữ trên dải xanh."],
  ["Member", "Quyền lợi hội viên, bạc và xanh đậm."],
  ["Mint", "Nhẹ và sáng, ảnh trong ô bo mềm."],
  ["Magazine", "Bố cục bất đối xứng như trang tạp chí."],
  ["Minimal", "Ưu đãi rõ trước, ảnh làm điểm nhấn nhỏ."],
];
const photo = "/vinclub-duo/foryou/resort-editorial-v2.webp";

function Banner({ index }: { index: number }) {
  return <div className={`bo-banner bo-style-${index + 1} rounded-28`}>
    <div className="bo-photo"><img src={photo} alt="Khu nghỉ dưỡng Vinpearl bên biển" /></div>
    <div className="bo-copy"><span className="bo-brand">VINPEARL <i>×</i> VINCLUB</span>
      <span className="bo-eyebrow">KỲ NGHỈ CỦA HỘI VIÊN</span>
      <h2>Chạm biển xanh.<br />Thêm đặc quyền.</h2>
      <p>Ưu đãi nghỉ dưỡng dành riêng cho bạn</p>
      <span className="bo-cta">Khám phá ngay <ArrowUpRight size={15} /></span>
    </div>
    <div className="bo-discount"><small>Tiết kiệm đến</small><strong>25<span>%</span></strong><em>khi đặt phòng</em></div>
  </div>;
}

export default function BannerOptions() {
  const [selected, setSelected] = useState<number | null>(null);
  const [dark, setDark] = useState(false);
  return <main className={`bo-page${dark ? " dark" : ""}`}>
    <header className="bo-header"><a href="/vinclub-home" aria-label="Về Home"><ChevronLeft size={22} /></a><span>VINCLUB <i>/</i> DESIGN STUDIO</span><Button variant="secondary" size="32" onClick={() => setDark(!dark)} aria-label={dark ? "Chế độ sáng" : "Chế độ tối"}>{dark ? <Sun size={16} /> : <Moon size={16} />}</Button></header>
    <section className="bo-intro"><span className="bo-kicker">ƯU ĐÃI DÀNH CHO BẠN</span><h1>Một ưu đãi.<br /><span>Mười cách kể.</span></h1><p>10 hướng banner cho VinClub. Cùng nội dung, khác cách thể hiện — chọn mẫu để xem riêng.</p><span className="bo-meta">01—10 <i>•</i> Vinpearl <i>•</i> Nội dung minh họa</span></section>
    <section className="bo-grid" aria-label="10 style banner ưu đãi">{options.map(([title, desc], index) => <article key={title} className="bo-option">
      <div className="bo-option-head"><span className="bo-number">{String(index + 1).padStart(2, "0")}</span><div><h2>{title}</h2><p>{desc}</p></div><Button variant="secondary" size="32" onClick={() => setSelected(index)} aria-label={`Xem mẫu ${index + 1}: ${title}`}><ArrowUpRight size={18} /></Button></div>
      <Banner index={index} />
    </article>)}</section>
    <footer className="bo-footer"><span>VINCLUB / BANNER EXPLORATIONS</span><span>Chọn mẫu để xem ở kích thước điện thoại</span><div className="bo-indicator" /></footer>
    {selected !== null && <div className="bo-modal" role="dialog" aria-modal="true" aria-label={`Mẫu ${selected + 1}: ${options[selected][0]}`} onClick={() => setSelected(null)}><div className="bo-modal-card rounded-28" onClick={e => e.stopPropagation()}><div className="bo-modal-head"><span>{String(selected + 1).padStart(2, "0")} / {options[selected][0]}</span><Button variant="secondary" size="32" onClick={() => setSelected(null)}>Đóng</Button></div><Banner index={selected} /><p>{options[selected][1]}</p><Button variant="primary" onClick={() => { navigator.clipboard?.writeText(`Mẫu ${selected + 1} — ${options[selected][0]}`); }}><Check size={16} /> Sao chép tên mẫu</Button></div></div>}
  </main>;
}
