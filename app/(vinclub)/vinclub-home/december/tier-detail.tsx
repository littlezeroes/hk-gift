"use client";
import { Header } from "@vsp/design-system/components/composite/header/header"
/* eslint-disable @next/next/no-img-element -- local brand/check artwork with explicit CSS sizing */
/* Trang chi tiết hạng mở từ thẻ hạng ở Home.
   Thẻ bay lên theo đường vòng cung, xoay 180° rồi đáp xuống đầu trang trắng, lúc này đã lật sang mặt sau (tiến trình).
   Dưới thẻ là đặc quyền của hạng hiện tại (cùng dữ liệu với rank/client.tsx · BENEFITS). Quay lại: thẻ bay ngược về Home. */
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft } from "lucide-react";
import { Button } from "@vinclub/components/ui/button";
import "./tier-detail.css";

export type FlyRect = { x: number; y: number; w: number; h: number };
type RankTier = "silver" | "gold" | "platinum";
const TIERS = ["Thành viên", "Vàng", "Bạch Kim", "Kim Cương"];
const PAD = 22, TOP = 118; /* khớp .td-slot / .td-fly trong tier-detail.css */
const rankOf = (tier: string): RankTier => tier === "Thành viên" || tier === "Bạc" ? "silver" : tier === "Bạch Kim" || tier === "Kim Cương" ? "platinum" : "gold";
const MARK: Record<RankTier, string> = { silver: "silver", gold: "gold", platinum: "black" };
const BENEFITS = (t: RankTier) => [
  { title: "Nghỉ dưỡng xứng tầm", sub: `Ưu đãi đến ${t === "platinum" ? "30" : t === "gold" ? "20" : "10"}% tại Vinpearl`, logo: "vinpearl" },
  { title: "Đặc quyền chăm sóc", sub: t === "silver" ? "Ưu đãi gói khám sức khỏe Vinmec" : "Ưu tiên đặt lịch và ưu đãi gói khám", logo: "vinmec" },
  { title: "Mua sắm mỗi ngày", sub: "Ưu đãi riêng tại hệ thống Vincom", logo: "vincom" },
  { title: "Đi xanh, sống trọn", sub: t === "silver" ? "Ưu đãi theo điều kiện chương trình" : "Tích VPoint theo điều kiện chương trình", logo: "xanh-sm" },
];

/* renderBody (opt-in): replaces the default perk list under the card. It gets the tier being viewed in the rail and a
   select() that scrolls the rail to another tier, so the host can keep its own content in sync with the swipe. */
export function TierDetail({ host, from, tier, front, back, renderBack, renderBody, startAt, closing, onBack, onClosed, centerFlight=false, cardAspectRatio=334/210 }: { host: HTMLElement; from: FlyRect; tier: string; front: ReactNode; back: ReactNode; renderBack: (tier: string) => ReactNode; renderBody?: (viewed: string, select: (tier: string) => void) => ReactNode; startAt?: string; closing: boolean; centerFlight?: boolean; cardAspectRatio?: number; onBack: () => void; onClosed: () => void }) {
  const tiers = TIERS.includes(tier) ? TIERS : [tier, ...TIERS.slice(2)];
  const [selected, setSelected] = useState(tier);
  const [ready, setReady] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const pointer = useRef<{x:number;y:number;left:number}|null>(null);
  const selectTier = (index:number) => {
    const node=rail.current;
    if(!node || closing || !ready)return;
    const target=Math.max(0,Math.min(tiers.length-1,index));
    node.scrollTo({left:target*(node.clientWidth-32),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  };
  useLayoutEffect(()=>{if(ready&&rail.current)rail.current.scrollLeft=tiers.indexOf(tier)*(rail.current.clientWidth-32);},[ready,tier]);
  /* Deep link (startAt): once landed on the member's own card, glide the rail to the requested rank as a swipe would. */
  useLayoutEffect(()=>{if(!ready||!startAt||startAt===tier||!tiers.includes(startAt))return;const frame=requestAnimationFrame(()=>selectTier(tiers.indexOf(startAt)));return()=>cancelAnimationFrame(frame);
    /* eslint-disable-next-line react-hooks/exhaustive-deps -- once per landing */
  },[ready]);
  const fly = useRef<HTMLDivElement>(null);
  const fade = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const status = useRef<HTMLDivElement>(null);
  const motion = useRef<Animation | null>(null);
  const progress = useRef(0);
  /* Thanh trạng thái của Home nằm trong vùng cuộn → nhân bản lên trang chi tiết để không bị che. */
  useLayoutEffect(() => { const src = host.querySelector(".vk-status"); if (src && status.current && !status.current.firstChild) status.current.appendChild(src.cloneNode(true)); }, [host]);
  useLayoutEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const W = host.clientWidth - PAD * 2, H = W / cardAspectRatio;
    const dx = (from.x + from.w / 2) - (PAD + W / 2), dy = (from.y + from.h / 2) - (TOP + H / 2), s = from.w / W;
    const previous = motion.current;
    if (previous) {
      // Preserve the visible pose when Back interrupts the opening flight.
      const timing = previous.effect?.getComputedTiming();
      const raw = Number(timing?.progress ?? 1);
      const t = raw * raw * raw * (raw * (raw * 6 - 15) + 10);
      progress.current = progress.current + (1 - progress.current) * t;
    }
    const origin = closing ? progress.current : 0;
    const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
    const frames = Array.from({ length: 61 }, (_, i) => {
      const t = smooth(i / 60);
      const p = closing ? origin * (1 - t) : t;
      const turn = smooth(Math.max(0, Math.min(1, (p - .12) / .76)));
      const lift = Math.sin(Math.PI * p);
      const flightX=centerFlight?dx*Math.pow(1-p,3):dx*(1-p);
      const flightY=dy*(1-p)-Math.min(24,Math.abs(dy)*.12)*lift;
      return {
        offset: i / 60,
        transform: `perspective(1400px) translate3d(${flightX}px,${flightY}px,${32 * lift}px) scale(${s + (1 - s) * p + .035 * lift}) rotateY(${-180 * turn}deg)`,
      };
    });
    const card = fly.current?.animate(frames, { duration: reduce ? 0 : closing ? 680 * Math.max(.3, origin) : 780, easing: "linear", fill: "both" });
    // The new animation owns the same pose before releasing the old one.
    previous?.cancel();
    motion.current = card ?? null;
    const backdrop = fade.current?.animate(closing ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 1 }], { duration: reduce ? 0 : closing ? 480 : 420, easing: "ease", fill: "both" });
    const content = fade.current?.querySelector(".td-body")?.animate(closing ? [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(12px)" }] : [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: reduce ? 0 : 420, delay: reduce || closing ? 0 : 380, easing: "cubic-bezier(.2,.7,.2,1)", fill: "both" });
    // Reproduce the Home sheet above the flying card during the return.
    // Its own stacking context cannot otherwise rise above this portal.
    const sheet = host.querySelector<HTMLElement>(".vk-scroll:not([hidden]) .vl-tab-surface");
    let cover: HTMLDivElement | undefined;
    let landing: Animation | undefined;
    if (closing && sheet && root.current) {
      const bounds = host.getBoundingClientRect();
      const rect = sheet.getBoundingClientRect();
      const scale = bounds.width / host.clientWidth || 1;
      cover = document.createElement("div");
      cover.className = "td-return-sheet";
      cover.setAttribute("aria-hidden", "true");
      cover.inert = true;
      cover.style.top = `${(rect.top - bounds.top) / scale}px`;
      cover.style.left = `${(rect.left - bounds.left) / scale}px`;
      cover.style.width = `${rect.width / scale}px`;
      const copy = sheet.cloneNode(true) as HTMLElement;
      copy.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
      copy.removeAttribute("id");
      cover.appendChild(copy);
      root.current.appendChild(cover);
      landing = cover.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: reduce ? 0 : 180, easing: "ease-out", fill: "both",
      });
    }
    if (card) card.onfinish = () => { if (closing) onClosed(); else { progress.current = 1; setReady(true); } };
    if (closing && !card) onClosed();
    return () => { backdrop?.cancel(); content?.cancel(); landing?.cancel(); cover?.remove(); };
    /* eslint-disable-next-line react-hooks/exhaustive-deps -- chạy một lần mỗi chiều mở/đóng */
  }, [closing]);
  const viewed = closing ? tier : selected;
  const rank = rankOf(viewed);
  const locked = tiers.indexOf(viewed) > tiers.indexOf(tier);
  return createPortal(<div ref={root} className="td-root" role="dialog" aria-modal="true" aria-label={`Hạng ${viewed}`}>
    <div className="td-fade" ref={fade}>
      <div className="td-status" ref={status} aria-hidden />
      {/* user 01/12 "header của hạng thành viên ko dùng DLS": dùng Header DLS (nút lùi + tiêu đề giữa) thay nút + h1 tự dựng */}<div className="td-head" inert={closing||undefined}><Header title={`Hạng ${viewed}`} onBack={onBack} backLabel="Quay lại" /></div>
      <div className="td-slot" aria-hidden />
      {ready&&!closing&&<>
        <div className="td-carousel" ref={rail} role="region" aria-label="Các hạng hội viên" tabIndex={0}
          onKeyDown={e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();selectTier(tiers.indexOf(selected)+(e.key==="ArrowRight"?1:-1));}}}
          onScroll={e=>{const node=e.currentTarget;setSelected(tiers[Math.max(0,Math.min(tiers.length-1,Math.round(node.scrollLeft/(node.clientWidth-32))))]);}}
          onPointerDown={e=>{if(e.pointerType!=="mouse"||e.button!==0)return;pointer.current={x:e.clientX,y:e.clientY,left:e.currentTarget.scrollLeft};e.currentTarget.style.scrollSnapType="none";e.currentTarget.style.scrollBehavior="auto";e.currentTarget.setPointerCapture(e.pointerId);}}
          onPointerMove={e=>{if(!pointer.current)return;e.preventDefault();e.currentTarget.scrollLeft=pointer.current.left+pointer.current.x-e.clientX;}}
          onPointerUp={e=>{if(!pointer.current)return;const start=pointer.current;const dx=e.clientX-start.x,dy=e.clientY-start.y;pointer.current=null;e.currentTarget.style.scrollSnapType="";e.currentTarget.style.scrollBehavior="";const index=Math.round(start.left/(e.currentTarget.clientWidth-32));selectTier(index+(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)?dx<0?1:-1:0));}}
          onPointerCancel={e=>{pointer.current=null;e.currentTarget.style.scrollSnapType="";e.currentTarget.style.scrollBehavior="";selectTier(tiers.indexOf(selected));}}>
          {tiers.map(name=><div className="td-slide" key={name} aria-label={`Hạng ${name}`} aria-roledescription="thẻ">{renderBack(name)}</div>)}
        </div>

      </>}
      {renderBody ? <section className="td-body td-body-custom" aria-label={`Hạng ${viewed}`}>{renderBody(viewed, name => selectTier(tiers.indexOf(name)))}</section> :
      <section className="td-body" aria-labelledby="td-perks">
        <h2 id="td-perks" className="td-title">Đặc quyền hạng {viewed}</h2>
        <div className="td-list">{BENEFITS(rank).map(item => <div className="td-row" key={item.title}>
          <img className="td-logo" src={`/vinclub-rank/dls/brand-${item.logo}.png`} alt="" />
          <span className="td-copy"><strong>{item.title}</strong><small>{item.sub}</small></span>
          <img className="td-mark" src={`/vinclub-rank/membership/${MARK[rank]}-${locked ? "lock" : "check"}.webp`} alt={locked ? "Chưa mở khóa" : "Đang có"} />
        </div>)}</div>
      </section>}
    </div>
    <div className="td-fly" ref={fly} style={{visibility:ready&&!closing?"hidden":undefined}} inert>{front}{back}</div>
  </div>, host);
}
