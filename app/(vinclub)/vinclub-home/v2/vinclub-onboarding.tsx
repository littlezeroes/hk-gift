"use client";

import { useEffect, useRef, useState } from "react";
import { OnboardingArt } from "./onboarding-art";
import { Button } from "@vinclub/components/ui/button";
import { StatusBar } from "@vinclub/components/ui/header";
import "./vinclub-onboarding.css";

const STORIES = [
  { id: "privileges", label: "VPOINT & ƯU ĐÃI TOÀN TẬP ĐOÀN", title: ["Tích VPoint.", "Đổi ngàn ưu đãi."], bullets: ["Tích VPoint khi chi tiêu theo chương trình.", "Đổi điểm lấy voucher trong hệ sinh thái Vingroup.", "Xem và dùng voucher trong Voucher của tôi."], alt: "Voucher và điểm thưởng VinClub" },
  { id: "vpoint", label: "THANH TOÁN HẰNG NGÀY", title: ["Từ ly cà phê", "đến hóa đơn mỗi tháng."], bullets: ["Nạp tiền vào VinPay, quét QR thanh toán.", "Trả hóa đơn điện, nước, internet.", "Mở Sinh lời cho tiền nhàn rỗi."], alt: "Ví VinPay và tiện ích thanh toán hằng ngày" },
  { id: "ecosystem", label: "TRẢI NGHIỆM ĐẲNG CẤP", title: ["Một đêm nhạc.", "Một chuyến đi đáng nhớ."], bullets: ["Chọn vé đêm nhạc giữa đảo ngọc.", "Khám phá vé vui chơi tại VinWonders.", "Mua vé ngay trên VinClub."], alt: "Vé đêm nhạc, vui chơi và trải nghiệm" },
];

export function VinClubOnboarding({ onActivate, onClose }: { onActivate: () => void; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const continueButton = useRef<HTMLButtonElement>(null);
  const story = STORIES[index];
  const touchStart=useRef<number|null>(null);
  useEffect(() => { continueButton.current?.focus(); }, []);
  return <section className="vc-onboarding" data-story={story.id} role="dialog" aria-modal="true" aria-label="Giới thiệu VinClub" onTouchStart={e=>{touchStart.current=e.touches[0].clientX}} onTouchEnd={e=>{if(touchStart.current===null)return;const delta=e.changedTouches[0].clientX-touchStart.current;if(Math.abs(delta)>50)setIndex(v=>Math.max(0,Math.min(STORIES.length-1,v+(delta<0?1:-1))));touchStart.current=null}} onKeyDown={event => {
    if (event.key === "Escape") onClose();
    if (event.key === "ArrowRight") setIndex(value => Math.min(STORIES.length - 1, value + 1));
    if (event.key === "ArrowLeft") setIndex(value => Math.max(0, value - 1));
    if (event.key === "Tab") {
      const nodes = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled)'));
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  }}>

    <header className="vc-onboarding-header">
      <StatusBar />
      <div className="vc-onboarding-bars" role="group" aria-label="Các trang giới thiệu">{STORIES.map((item, at) => <button type="button" key={item.id} aria-label={`Trang ${at + 1}: ${item.label}`} aria-current={index === at ? "step" : undefined} data-complete={at <= index || undefined} onClick={() => setIndex(at)}><span /></button>)}</div>
    </header>
    <section className="vc-onboarding-content px-[22px] pt-[24px] pb-[12px]" key={`copy-${story.id}`} aria-live="polite">
      <p className="vc-onboarding-kicker">{story.label}</p>
      <h1>{story.title[0]}<br />{story.title[1]}</h1>
      <ul className="vc-onboarding-description">{story.bullets.map(line=><li key={line}>{line}</li>)}</ul>

      
    </section>
    <OnboardingArt key={`art-${story.id}`} src={`/vinclub-onboarding/${story.id}-anodized-v2.png`} alt={story.alt}/>
    <footer className="vc-onboarding-footer px-[22px]">
      <Button ref={continueButton} variant="primary" size="48" className="w-full" onClick={()=>index<STORIES.length-1?setIndex(index+1):onActivate()}>{index<STORIES.length-1?"Tiếp tục":"Kích hoạt hội viên"}</Button>
      <div className="w-[139px] h-[5px] bg-foreground" aria-hidden="true" />
    </footer>
  </section>;
}
