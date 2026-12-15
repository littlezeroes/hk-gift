"use client"

/**
 * Slider chọn số tiền — Figma "_[Component] Hero offering" › Slider (I206:75804;206:65136;206:65027),
 * Slider Specs 64:215511.
 * - Kéo ngang thanh vạch (mỗi vạch = 1 bước), chạm vào vạch / nhãn để nhảy tới giá trị đó.
 * - Nhãn: opacity 30/60/100/60/30, cỡ chữ nhỏ dần ra hai bên; luôn thấy giá trị kế tiếp.
 * - Có gói 0%: vạch ≤ hạn mức 0% tô vàng; kéo vượt ra ngoài thì chip min = "3tr lãi suất 0%".
 * - Haptic (navigator.vibrate) mỗi lần đổi bước.
 */

import { useRef } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { CircleArrowLeftDoubleIcon, CircleArrowRightDoubleIcon } from "@hugeicons/core-free-icons"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { cn } from "@core/lib/utils"
import { STEPS, shortAmount } from "./data"

const BAR_PITCH = 18.5 // khoảng cách tâm-tâm giữa 2 vạch (Figma: 6px + gap 12.5px)
const BAR_SIDE = 9 // số vạch mỗi bên vạch giữa
const BAR_HEIGHT = ["h-[36px]", "h-[32px]", "h-[28px]", "h-[24px]", "h-[20px]"]
const BAR_OPACITY = ["opacity-100", "opacity-100", "opacity-80", "opacity-70", "opacity-60", "opacity-50", "opacity-40", "opacity-30", "opacity-20", "opacity-10"]
// tâm 5 ô nhãn trong khung 346px (Figma Label: 40 · 40 · chip 64 · 40 · 40, justify-between)
const LABEL_CENTERS = [20, 90.5, 173, 255.5, 326]

export function AmountSlider({
  index,
  onChange,
  zeroMax,
}: {
  index: number
  onChange: (i: number) => void
  /** hạn mức gói 0% (vd 3.000.000) — undefined nếu không có gói 0% */
  zeroMax?: number
}) {
  const last = STEPS.length - 1
  const value = STEPS[index]
  const inZero = zeroMax !== undefined && value <= zeroMax
  const zeroIndex = zeroMax !== undefined ? STEPS.indexOf(zeroMax) : -1

  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x0: number; i0: number; moved: boolean } | null>(null)

  const set = (i: number) => {
    const next = Math.max(0, Math.min(last, i))
    if (next === index) return
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.(8)
    onChange(next)
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x0: e.clientX, i0: index, moved: false }
  }
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x0
    if (Math.abs(dx) > 4) d.moved = true
    if (d.moved) set(d.i0 - Math.round(dx / BAR_PITCH))
  }
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    drag.current = null
    if (!d || d.moved || !track.current) return
    // Chạm: nhảy tới vạch / nhãn tương ứng
    const rect = track.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    if (y > 40) {
      let k = 0
      LABEL_CENTERS.forEach((c, n) => {
        if (Math.abs(x - c) < Math.abs(x - LABEL_CENTERS[k])) k = n
      })
      set(index + k - 2)
    } else {
      set(index + Math.round((x - rect.width / 2) / BAR_PITCH))
    }
  }

  const offsets = Array.from({ length: BAR_SIDE * 2 + 1 }, (_, n) => n - BAR_SIDE)

  return (
    <div className="flex w-full flex-col items-center gap-[var(--vp-space-stack-md)] pb-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-md)]">
      {/* Chart: vạch + nhãn */}
      <div
        ref={track}
        role="slider"
        tabIndex={0}
        aria-label="Số tiền muốn vay"
        aria-valuemin={STEPS[0]}
        aria-valuemax={STEPS[last]}
        aria-valuenow={value}
        aria-valuetext={shortAmount(value)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowUp") set(index + 1)
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") set(index - 1)
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
        className="relative flex w-[346px] cursor-grab touch-none select-none flex-col gap-[var(--vp-space-stack-xs)] outline-none active:cursor-grabbing"
      >
        {/* Mũi chỉ (Polygon 3) */}
        <span
          aria-hidden
          className={cn(
            "absolute left-1/2 top-[-14px] h-[12px] w-[22px] -translate-x-1/2 rounded-[var(--vp-radius-progress-mark)] [clip-path:polygon(0_0,100%_0,50%_100%)] transition-colors duration-200",
            inZero ? "bg-warning" : "bg-brand",
          )}
        />
        {/* Divider — 19 vạch */}
        <div className="flex h-[36px] items-center justify-between">
          {offsets.map((k) => {
            const i = index + k
            const a = Math.abs(k)
            const visible = i >= 0 && i <= last
            const gold = visible && zeroMax !== undefined && STEPS[i] <= zeroMax
            return (
              <span
                key={k}
                className={cn(
                  "w-[6px] shrink-0 rounded-full transition-[height,background-color] duration-150",
                  BAR_HEIGHT[Math.min(a, 4)],
                  BAR_OPACITY[a],
                  gold ? "bg-warning" : "bg-brand",
                  !visible && "invisible",
                )}
              />
            )
          })}
        </div>
        {/* Label */}
        <div className="flex h-[32px] items-center justify-between">
          {[-2, -1, 0, 1, 2].map((k) => {
            const i = index + k
            const visible = i >= 0 && i <= last
            const text = visible ? shortAmount(STEPS[i]) : ""
            if (k === 0) {
              return (
                <span
                  key={k}
                  className="flex h-[32px] min-w-[64px] items-center justify-center rounded-full border border-border-bold bg-overlay-evaluated px-[var(--vp-space-inline-md)] py-[var(--vp-space-stack-xs)] shadow-subtle typo-title-m text-foreground"
                >
                  {text}
                </span>
              )
            }
            return (
              <span
                key={k}
                className={cn(
                  "w-[40px] text-center text-foreground",
                  Math.abs(k) === 1 ? "typo-title-s opacity-60" : "typo-title-xs opacity-30",
                  !visible && "invisible",
                )}
              >
                {text || "·"}
              </span>
            )
          })}
        </div>
      </div>

      {/* Min / Max */}
      <div className="flex w-full items-center justify-between px-[var(--vp-space-screen-inset)]">
        {zeroMax !== undefined && !inZero ? (
          <MinMaxChip onClick={() => set(zeroIndex)} side="left">
            {shortAmount(zeroMax)}
            <span className="typo-caption-m text-foreground-warning">lãi suất 0%</span>
          </MinMaxChip>
        ) : (
          <MinMaxChip onClick={() => set(0)} side="left">
            {shortAmount(STEPS[0])}
          </MinMaxChip>
        )}
        <MinMaxChip onClick={() => set(last)} side="right">
          {shortAmount(STEPS[last])}
        </MinMaxChip>
      </div>
    </div>
  )
}

function MinMaxChip({ children, onClick, side }: { children: React.ReactNode; onClick: () => void; side: "left" | "right" }) {
  return (
    <Chip
      variant="outline"
      onPress={onClick}
      icon={side === "left" ? <HugeiconsIcon icon={CircleArrowLeftDoubleIcon} size={16} strokeWidth={1.5} /> : undefined}
      className="h-[32px] gap-[var(--vp-space-inline-xs)] py-[var(--vp-space-stack-xs)] typo-title-s active:bg-secondary [&>span:last-child]:flex [&>span:last-child]:items-center [&>span:last-child]:gap-[var(--vp-space-inline-xs)]"
    >
      {children}
      {side === "right" && <HugeiconsIcon icon={CircleArrowRightDoubleIcon} size={16} strokeWidth={1.5} />}
    </Chip>
  )
}
