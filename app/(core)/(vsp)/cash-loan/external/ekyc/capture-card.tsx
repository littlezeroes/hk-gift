"use client"

/*
 * Chụp CCCD (camera mô phỏng) — Figma "Take Photo CardID"
 *   mặt trước: 64:214540 (Full) · 64:214611 (OCR riêng)
 *   mặt sau  : 64:214541 (Full) · 64:214612 (OCR riêng)
 * Không mở camera thật: nền là ảnh mẫu Figma + lớp tối 65%, khung chụp hiển thị ảnh CCCD mẫu.
 * Nút chụp chuyển sang màn "Xem lại ảnh".
 */

import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { useFlow } from "../_kit/nav"
import { FlowHeader } from "../_kit/ui"
import { ASSET, useEkycMode, type EkycMode } from "./shared"
import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


type Side = "front" | "back"

const COPY: Record<Side, { title: string; next: string; image: string }> = {
  front: { title: "Chụp mặt trước CCCD/CC gắn chip", next: "ekyc-review-front", image: `${ASSET}/cccd-front.png` },
  back: { title: "Chụp mặt sau CCCD/CC gắn chip", next: "ekyc-review-back", image: `${ASSET}/cccd-back.png` },
}

function CaptureCard({ side, entry }: { side: Side; entry?: EkycMode }) {
  useEkycMode(entry)
  const { go } = useFlow()
  const copy = COPY[side]

  return (
    <main className="absolute inset-0 flex flex-col overflow-hidden bg-surface-black text-foreground-white">
      {/* Nền camera (ảnh mẫu) + lớp tối 65% */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img src={`${ASSET}/camera-bg.jpg`} alt="" className="size-full object-cover" />
        <div className="absolute inset-0 bg-surface-black/65" />
      </div>

      <FlowHeader className="relative z-10" background={false} textTheme="white" nav="close" />

      {/* Tiêu đề + hướng dẫn căn giữa = DLS FeedbackState (chữ trắng trên nền camera) */}
      <FeedbackState
        className="relative px-[var(--vp-space-screen-inset)] py-0 pt-[calc(var(--vp-space-section-break-spacious)_+_var(--vp-space-detail-gap))] [&_h3]:text-foreground-white [&_p]:text-foreground-white"
        title={copy.title}
        description="Đưa CCCD/CC vào trước camera. Canh vừa vào 4 góc hình và giữ yên khi bấm nút chụp"
      />

      {/* Khung chụp 346×244, viền trắng 3px, bo 24 */}
      <div className="relative px-[var(--vp-space-screen-inset)] pt-[var(--vp-layout-nav-bar)]">
        <div className="relative h-[244px] w-full overflow-hidden rounded-[var(--vp-radius-card-feature)] border-[3px] border-surface-white">
          <div className="absolute bottom-[var(--vp-space-stack-xl)] left-[var(--vp-space-inline-md)] right-[var(--vp-space-inline-sm)] top-[var(--vp-space-screen-inset)] overflow-hidden rounded-12">
            <img src={copy.image} alt={side === "front" ? "Ảnh mặt trước CCCD" : "Ảnh mặt sau CCCD"} className="size-full object-cover" />
          </div>
        </div>
      </div>

      {/* Nút chụp 81px + home indicator trắng */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-[calc(2_*_var(--vp-space-section-heading-inset))]">
        <SurfaceIconButton type="button" aria-label="Chụp ảnh" onClick={() => go(copy.next)} className="size-[81px] rounded-full active:scale-95 transition-transform">
          <img src={`${ASSET}/btn-camera.svg`} alt="" width={81} height={81} />
        </SurfaceIconButton>
        <div className="flex h-[21px] w-full items-center justify-center" aria-hidden>
          <HomeIndicatorBar ink="white" />
        </div>
      </div>
    </main>
  )
}

export function CaptureFrontFull() {
  return <CaptureCard side="front" entry="full" />
}
export function CaptureFrontOcr() {
  return <CaptureCard side="front" entry="ocr" />
}
export function CaptureBack() {
  return <CaptureCard side="back" />
}
