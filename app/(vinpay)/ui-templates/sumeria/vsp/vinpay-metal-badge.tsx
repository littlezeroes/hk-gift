"use client";
/* Huy 15/12 "https://21st.dev/@chowlol202/components/liquid-metal-hero cái này cho circle vinclub", "circle và logo đen bên trong":
   huy hiệu VinPay trên thẻ đen — đĩa tròn kim loại lỏng (LiquidMetal, @paper-design/shaders-react, cùng thư viện liquid-metal-hero) sắc vàng VinClub,
   dấu V đen (bộ logo đã chốt, mark-black.svg) căn giữa. Màu lấy từ token lúc chạy (shader cần chuỗi màu). */
import { LiquidMetal } from "@paper-design/shaders-react";
import { useEffect, useState } from "react";
import type * as React from "react";
import "./vinpay-metal-badge.css";

function token(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

/* Huy 15/12 "logo phải theo màu hạng": Cơ bản xanh lá · Đồng hành bạc · Ưu tiên vàng · Đặc quyền tím (như bộ V hạng cũ). Không truyền tier = vàng. */
const TIER_TONE: Record<string, string> = { base: "green", companion: "grey", priority: "gold", privilege: "purple" };
export function VinpayMetalBadge({ className, tier, style }: { className?: string; tier?: string; style?: React.CSSProperties }) {
  const tone = (tier && TIER_TONE[tier]) || "gold";
  const [colors, setColors] = useState<{ back: string; tint: string } | null>(null);
  /* Huy 15/12 "màu gold chứ nhầm": cả VinClub và GSM dùng vàng gold. */
  useEffect(() => { setColors({ back: token(`--vp-palette-${tone}-300`, "currentColor"), tint: token(tone === "grey" ? "--vp-palette-grey-0" : `--vp-palette-${tone}-50`, "currentColor") }); }, [tone]);
  return (
    <span className={`vp-metal-badge${className ? ` ${className}` : ""}`} data-tone={tone} style={style} aria-hidden>
      {colors && <LiquidMetal className="vp-metal-badge-shader" colorBack={colors.back} colorTint={colors.tint} shape="circle" repetition={1.6} softness={0.7} shiftRed={0.05} shiftBlue={0.05} distortion={0.05} contour={0.25} angle={70} speed={0.5} scale={1} fit="contain" />}
      <i className="vp-metal-badge-tint" /><i className="vp-metal-badge-mark" />
    </span>
  );
}

/* Huy 15/12 "thẻ sinh lời … GSM … phải như cái circle", "ko cần animation gen cái hình theo kiểu v là dc và ko noise": mặt thẻ V-Smart Earn GSM
   = ảnh tĩnh vàng kim loại lỏng mượt (Codex), không shader, không nhiễu. */
export function VinpayMetalSurface({ className }: { className?: string }) {
  return <span className={`vp-metal-surface${className ? ` ${className}` : ""}`} aria-hidden />;
}

/* Huy 15/12 "logo này phải shader gold như cái circle cũ": dấu VinPay (không đĩa) đổ kim loại lỏng vàng — cùng LiquidMetal + sắc vàng của VinpayMetalBadge, shader lấy chính hình dấu làm khuôn. */
const MARK_SHAPE = "/brand/vinpay-2026/mark-black.svg";
export function VinpayMetalMark({ className }: { className?: string }) {
  const [colors, setColors] = useState<{ tint: string } | null>(null);
  useEffect(() => { setColors({ tint: token("--vp-palette-gold-50", "currentColor") }); }, []);
  return (
    <span className={`vp-metal-mark${className ? ` ${className}` : ""}`} style={{ "--vp-metal-mark-mask": `url(${MARK_SHAPE})` } as React.CSSProperties} aria-hidden>
      {colors && <LiquidMetal className="vp-metal-mark-shader" image={MARK_SHAPE} colorBack="rgba(0,0,0,0)" /* dls-allow: hex-color — artwork: shader cần chuỗi màu, nền trong suốt */ colorTint={colors.tint} repetition={1.6} softness={0.7} shiftRed={0.05} shiftBlue={0.05} distortion={0.05} contour={0.25} angle={70} speed={0.5} scale={0.9} fit="contain" />}
      <i className="vp-metal-mark-tint" />
    </span>
  );
}

/* Huy 15/12 "hologram effect đâu": dấu V kim loại (như thẻ hạng ở Home) + dải hologram trôi chậm và vệt sáng trắng, cắt đúng hình dấu.
   Dải màu dùng token wallet-hologram (cùng viền thanh ví Home). */
export function VinpayHoloMark({ src, className, kind }: { src: string; className?: string; kind?: string }) {
  return (
    <span className={`vp-holo-mark${className ? ` ${className}` : ""}`} data-kind={kind} style={{ "--vp-holo-mask": `url(${src})` } as React.CSSProperties} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" decoding="async" />
    </span>
  );
}

/* Huy 15/12 "thẻ phải có effect flash qua khi click vào": bấm thẻ ví → một vệt sáng chéo quét qua mặt thẻ một lần. */
export function useCardFlash(selector: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onDown = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.(selector) as HTMLElement | null;
      if (!card) return;
      card.querySelector(":scope > .vp-card-flash")?.remove();
      const flash = document.createElement("i");
      flash.className = "vp-card-flash";
      flash.setAttribute("aria-hidden", "true");
      flash.addEventListener("animationend", () => flash.remove(), { once: true });
      card.appendChild(flash);
    };
    document.addEventListener("pointerdown", onDown, true);
    return () => document.removeEventListener("pointerdown", onDown, true);
  }, [selector]);
}
