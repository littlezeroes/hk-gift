"use client"

/* eslint-disable @next/next/no-img-element */
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Camera01Icon, Cancel01Icon, HelpCircleIcon, ArrowReloadHorizontalIcon, SmartPhone01Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Icon } from "../_ui"
import { cn } from "@core/lib/utils"
import { ANGLES, type Photo } from "./model"

/* Màn camera là screen riêng của Figma (không phải instance DLS): chrome glass/rail giữ toạ độ thiết kế — figma: 17:6242, 17:4055.
   Camera ngang 844×390 — Figma C1 Xoay ngang · C2 Hướng dẫn góc · C3 Chụp · C4 Xem lại · C5 Góc 2 + rail · C6 Ảnh không hợp lệ.
   Khung luôn vẽ ở toạ độ thiết kế rồi scale/xoay cho vừa màn hình (portrait thì xoay 90° để mô phỏng máy cầm ngang). */

const W = 844, H = 390
const GLASS = "backdrop-blur-[12px] bg-glass border border-border-glass shadow-card"

type Props = {
  photos: (Photo | null)[]
  startAngle: number
  showIntro: boolean
  /** Demo C6: lần chụp đầu tiên trả về ảnh không hợp lệ */
  demoInvalid?: boolean
  /** ?state=camera-invalid: mở thẳng C6 (Figma 51:10034) — banner "Ảnh bị nghiêng", không cần bấm chụp */
  startInvalid?: boolean
  /** ?state=camera-shoot / camera-next: bỏ overlay hướng dẫn góc (C3 51:9722 · C5 51:9799) */
  skipGuide?: boolean
  /** ?state=camera-review: mở thẳng C4 (51:9756) — ảnh mẫu của góc hiện tại đang chờ "Dùng ảnh" */
  startReview?: boolean
  guidePaused: boolean
  onOpenGuide: () => void
  onAccept: (angle: number, photo: Photo) => void
  onClose: () => void
}

export function CameraCapture({ photos, startAngle, showIntro, demoInvalid = false, startInvalid = false, skipGuide = false, startReview = false, guidePaused, onOpenGuide, onAccept, onClose }: Props) {
  const [angle, setAngle] = useState(startAngle)
  const [intro, setIntro] = useState(showIntro)
  const [guide, setGuide] = useState(!showIntro && !startInvalid && !skipGuide && !startReview)
  const [preview, setPreview] = useState<Photo | null>(startReview ? { src: ANGLES[startAngle].sample, sample: true } : null)
  const [invalid, setInvalid] = useState(startInvalid)
  const [fit, setFit] = useState({ scale: 1, rotate: false })
  const invalidUsed = useRef(!demoInvalid || startInvalid)
  const done = photos.filter(Boolean).length
  const a = ANGLES[angle]

  useLayoutEffect(() => {
    const measure = () => {
      const vw = window.innerWidth, vh = window.innerHeight
      const rotate = vh > vw
      const [bw, bh] = rotate ? [vh, vw] : [vw, vh]
      setFit({ rotate, scale: Math.min(bw / W, bh / H, 1.4) })
    }
    measure(); window.addEventListener("resize", measure); return () => window.removeEventListener("resize", measure)
  }, [])

  useEffect(() => { const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !guidePaused) onClose() }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey) }, [onClose, guidePaused])

  function shoot() {
    if (!invalidUsed.current) { invalidUsed.current = true; setInvalid(true); return }
    setInvalid(false)
    setPreview({ src: a.sample, sample: true })
  }
  function accept() {
    if (!preview) return
    onAccept(angle, preview)
    const next = photos.map((p, i) => (i === angle ? preview : p))
    const remaining = next.findIndex((p, i) => i > angle && !p) >= 0 ? next.findIndex((p, i) => i > angle && !p) : next.findIndex(p => !p)
    setPreview(null)
    if (remaining >= 0) { setAngle(remaining); setGuide(true) }
  }
  const feed = preview?.src ?? "/insurance/misc/camera-feed.png"

  return <div className="fixed inset-0 z-50 bg-surface-black flex items-center justify-center overflow-hidden" data-align-exempt="Camera xoay ngang toàn màn, HUD theo Figma 51:9622" role="dialog" aria-modal="true" aria-label={`Camera · Góc ${angle + 1}/5 · ${a.title}`}>
    <div className="relative shrink-0 overflow-hidden rounded-12 bg-surface-black text-foreground-white" style={{ width: W, height: H, transform: `${fit.rotate ? "rotate(90deg) " : ""}scale(${fit.scale})` }}>
      {/* Feed: nền mờ + vùng nét trong khung ngắm 16:9 */}
      <img src={feed} alt="" className="absolute -inset-[40px] w-[924px] h-[470px] max-w-none object-cover blur-[16px]" />
      <div className="absolute inset-0 bg-overlay" />
      <div className="absolute left-[110px] top-[calc(var(--vp-space-section-break-spacious)_+_var(--vp-space-stack-xs))] w-[512px] h-[288px] overflow-hidden">
        <img src={feed} alt={preview ? `Ảnh đã chụp · ${a.title}` : `Khung camera · ${a.title}`} className={cn("w-full h-full object-cover", invalid && "rotate-[-6deg] scale-110")} />
      </div>
      <Viewfinder className="left-[110px] top-[calc(var(--vp-space-section-break-spacious)_+_var(--vp-space-stack-xs))] w-[512px] h-[288px]" color="border-surface-white" />

      {/* Top bar */}
      {/* dls-allow: raw-button — HUD camera xoay ngang (Figma 51:9622) trên nền ảnh: nút đóng tròn glass; DLS không có control camera */}
      <button type="button" aria-label="Đóng camera" onClick={onClose} className={cn("absolute z-40 left-[var(--vp-space-card-padding)] top-[var(--vp-space-detail-stack)] size-[40px] rounded-full flex items-center justify-center", GLASS)}><Icon icon={Cancel01Icon} size={20} /></button>
      <div className={cn("absolute left-[366px] -translate-x-1/2 top-[6px] flex items-center gap-[var(--vp-space-inline-md)] pl-[var(--vp-space-inline-sm)] pr-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-detail-stack)] rounded-full whitespace-nowrap", GLASS)}>
        <span className="rounded-full bg-progress-active px-[var(--vp-space-surface-block-inset)] py-[var(--vp-space-stack-xs)] typo-title-xs">Góc {angle + 1}/5</span>
        <span className="typo-title-s">{a.title}</span>
      </div>
      {/* dls-allow: raw-button — HUD camera xoay ngang (Figma 51:9622) trên nền ảnh: pill Hướng dẫn glass; DLS không có control camera */}
      <button type="button" onClick={onOpenGuide} className={cn("absolute right-[127px] top-[var(--vp-space-detail-stack)] h-[40px] pl-[var(--vp-space-card-padding-compact)] pr-[var(--vp-space-surface-inline-inset)] rounded-full flex items-center gap-[var(--vp-space-inline-sm)] typo-title-xs", GLASS)}><Icon icon={HelpCircleIcon} size={20} />Hướng dẫn</button>

      {/* Tip / lỗi */}
      <div className="absolute left-[110px] w-[512px] top-[347px] flex justify-center">
        {invalid ? <p role="alert" className="rounded-full bg-danger px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-detail-stack)] typo-title-xs">Ảnh bị nghiêng. Xoay ngang điện thoại và chụp lại.</p>
          : <p className="typo-body-s py-[var(--vp-space-stack-sm)]">{preview ? "Kiểm tra ảnh rõ nét, đủ xe và biển số" : a.tip}</p>}
      </div>

      {/* Capture rail */}
      <div className="absolute right-0 top-0 w-[112px] h-full bg-overlay-strong backdrop-blur-[8px] flex flex-col items-center justify-between pt-[var(--vp-space-surface-inline-inset)] pb-[var(--vp-space-stack-xl)]">
        <div className="flex flex-col items-center gap-[var(--vp-space-stack-sm)]">
          <p className="typo-title-s">{done}/5</p>
          {ANGLES.map((x, i) => {
            const p = photos[i]
            const current = i === angle
            // dls-allow: raw-button — HUD camera xoay ngang (Figma 51:9622) trên nền ảnh: ô thumbnail góc chụp trên rail; DLS không có control camera
            return <button key={x.title} type="button" aria-label={`Góc ${i + 1} · ${x.title}${p ? " · đã chụp" : ""}`} aria-current={current ? "step" : undefined} onClick={() => { setAngle(i); setPreview(p); setInvalid(false); setGuide(!p) }}
              className={cn("w-[64px] h-[36px] rounded-8 overflow-hidden flex items-center justify-center bg-glass typo-title-xs", current ? "border-[1.5px] border-border-success" : p ? "border border-border-glass" : "border border-dashed border-border-glass")}>
              {p ? <img src={p.src} alt="" className="w-full h-full object-cover" /> : current ? <Icon icon={Camera01Icon} size={20} /> : i + 1}
            </button>
          })}
        </div>
        {preview ? <div className="flex flex-col items-center gap-[var(--vp-space-stack-sm)] w-[80px]">
          {/* dls-allow: raw-button — HUD camera xoay ngang (Figma 51:9622) trên nền ảnh: nút Chụp lại dạng icon+nhãn trên rail 80px; DLS không có control camera */}
          <button type="button" onClick={() => { setPreview(null); setGuide(false) }} className={cn("w-full rounded-10 py-[var(--vp-space-detail-stack)] flex flex-col items-center typo-caption-m", GLASS)}><Icon icon={ArrowReloadHorizontalIcon} size={16} />Chụp lại</button>
          {/* dls-allow: raw-button — HUD camera xoay ngang (Figma 51:9622) trên nền ảnh: nút Dùng ảnh dạng icon+nhãn trên rail 80px; DLS không có control camera */}
          <button type="button" onClick={accept} className="w-full rounded-10 py-[var(--vp-space-detail-stack)] flex flex-col items-center typo-caption-m bg-success text-foreground-white"><Icon icon={Tick02Icon} size={16} />Dùng ảnh</button>
        </div> : <div className="flex flex-col items-center">
          {/* dls-allow: raw-button — HUD camera xoay ngang (Figma 51:9622) trên nền ảnh: nút chụp (shutter) 68px; DLS không có control camera */}
          <button type="button" aria-label="Chụp ảnh" onClick={shoot} className="size-[68px] rounded-full border-[4px] border-surface-white flex items-center justify-center active:scale-95 transition-transform"><span className="size-[52px] rounded-full bg-surface-white" /></button>
        </div>}
      </div>

      {/* C2 — overlay hướng dẫn góc: hiện mỗi góc mới, chạm để ẩn */}
      {/* dls-allow: raw-button — HUD camera xoay ngang (Figma 51:9622) trên nền ảnh: overlay hướng dẫn góc, chạm để ẩn; DLS không có control camera */}
      {guide && !intro && !preview && <button type="button" aria-label="Ẩn hướng dẫn góc" onClick={() => setGuide(false)} className="absolute inset-0 z-20 bg-overlay backdrop-blur-[10px] flex items-center justify-center">
        <span className="w-[360px] flex flex-col items-center gap-[var(--vp-space-stack-md)]">
          <span className="typo-title-s text-center">Góc {angle + 1}/5 · {a.title}</span>
          <span className="relative w-full h-[203px] block">
            <Viewfinder className="inset-0" color="border-foreground-success" />
            <img src={a.outline} alt="" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[325px] h-[164px] object-contain" />
          </span>
          <span className="typo-body-s text-center">{a.guide}</span>
        </span>
      </button>}

      {/* C1 — xoay ngang điện thoại */}
      {intro && <div className="absolute inset-0 z-30 bg-overlay backdrop-blur-[10px] flex items-center justify-center">
        <div className="flex items-center gap-[var(--vp-space-section-gap)] max-w-[460px]">
          <span className="phone-rotate shrink-0"><Icon icon={SmartPhone01Icon} size={56} /></span>
          <div>
            <p className="typo-title-s">Xoay ngang điện thoại</p>
            <p className="typo-body-xs mt-[var(--vp-space-stack-xs)] opacity-90">Chụp đủ xe và biển số ở nơi đủ sáng. Chụp lần lượt 4 góc xe và 1 ảnh tem kiểm định.</p>
            <Button variant="secondary" size="32" onClick={() => { setIntro(false); setGuide(true) }} className="mt-[var(--vp-space-stack-md)] bg-surface-white text-foreground-black">Bắt đầu chụp</Button>
          </div>
        </div>
      </div>}
    </div>
    <style>{`@keyframes phoneRotate{0%,15%{transform:rotate(0)}45%,85%{transform:rotate(-90deg)}100%{transform:rotate(0)}}.phone-rotate{animation:phoneRotate 3.2s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.phone-rotate{animation:none;transform:rotate(-90deg)}}`}</style>
  </div>
}

function Viewfinder({ className, color }: { className: string; color: string }) {
  const c = cn("absolute size-[32px] border-solid", color)
  return <div aria-hidden className={cn("absolute pointer-events-none", className)}>
    <span className={cn(c, "left-0 top-0 border-l-4 border-t-4 rounded-tl-[var(--vp-radius-input)]")} />
    <span className={cn(c, "right-0 top-0 border-r-4 border-t-4 rounded-tr-[var(--vp-radius-input)]")} />
    <span className={cn(c, "left-0 bottom-0 border-l-4 border-b-4 rounded-bl-[var(--vp-radius-input)]")} />
    <span className={cn(c, "right-0 bottom-0 border-r-4 border-b-4 rounded-br-[var(--vp-radius-input)]")} />
  </div>
}
