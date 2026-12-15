"use client"

import * as React from "react"
import { ChevronLeft, X } from "lucide-react"
import { cn } from "@vinpay/lib/utils"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/*
 * bottomSheet
 * Figma DLS: KzwbNKTQUkX6xnRSJhx411
 *   [VSP] bottomSheet   → node 5966:3791 (height = Hug content | Max height, Slot layout = Vertical | Horizontal)
 *   _bottomSheet        → node 5122:13929
 *   _[VSP] sheetHeader  → node 3667:3703 (type = onlyGrabber | full)
 *   [VSP] overlay       → node 40019209:35 (Brand variants identical — Overlay var + blur 10)
 * Brand: no Brand variant on the sheet — VSP / GreenSM switched purely via Global Themes variables.
 *
 * Figma props → React props:
 *   height      = Hug content | Max height → height = "hug" | "max"
 *   Slot layout = Vertical | Horizontal    → slotLayout = "vertical" | "horizontal"
 *   sheetHeader type = onlyGrabber | full  → title absent | present
 *   icon left [default] / icon right       → onBack (ChevronLeft) / headerRight
 *
 * Structure (top → bottom):
 *   [sheetHeader onlyGrabber: py-[8px], grabber 36×6 rounded-full Background/Surface/Tertiary]
 *   [sheetHeader full: 8px spacer + navigation h-56 py-[10px] px-[16px], Title/M centred, 24px icons]
 *   [content slot — px-[16px] pb-[16px]]
 *   [fixedBottom Indicator Only: h-[21px] py-[8px], 139×5 rounded-full Foreground/Primary]
 *
 * Tokens:
 *   Sheet bg       → Background/Surface/Primary-muted → bg-background (no primary-muted token)
 *   Top radius     → 28px (rounded-t-28)
 *   Max height     → screen − 44px (Figma 800 in 844 frame)
 *   Grabber        → Background/Surface/Tertiary      → bg-tertiary
 *   Title          → Title/M, Foreground/Primary      → typo-title-m text-foreground
 *   Home indicator → Foreground/Primary               → bg-foreground
 *   Overlay        → Background/Contextual/Overlay    → bg-overlay + backdrop-blur-[10px]
 *
 * Note: Figma slot padding is 16/22/16/22. Top padding is left to the consumer (existing
 * usages already add their own pt) — only px-[16px] pb-[16px] are applied here.
 */

export interface BottomSheetProps {
  open?: boolean
  onClose?: () => void
  children?: React.ReactNode
  className?: string
  /**
   * Sheet nằm trong luồng màn, không phải overlay — Core Wallet "Sheet"
   * 40026555:63841 (wROJ8NRespcEjyB2wSytGj): nền Primary-muted, bo trên 28,
   * slot tự lo padding, dưới cùng là [VSP] fixedBottom chỉ còn Home Indicator.
   * Không overlay, không grabber, không khoá cuộn trang.
   */
  inline?: boolean
  /** inline: hiện Home Indicator Bar cuối sheet (mặc định có, như comp) */
  showHomeIndicator?: boolean
  /** Figma "height" — hug content (default) or max height (screen − 44px) */
  height?: "hug" | "max"
  /** Figma "Slot layout" — vertical stacks content (default), horizontal lays it in a row */
  slotLayout?: "vertical" | "horizontal"
  /** sheetHeader type=full — centred Title/M. Omit for grabber-only header. */
  title?: React.ReactNode
  /** sheetHeader "icon left" — renders ChevronLeft back button (type=full only) */
  onBack?: () => void
  /** Icon of the left button: ChevronLeft (default) or X close (sheetIcon xmark) */
  closeIcon?: "chevron" | "x"
  /** sheetHeader "icon right" slot (type=full only) */
  headerRight?: React.ReactNode
}

function BottomSheet({
  open,
  onClose,
  children,
  className,
  height = "hug",
  slotLayout = "vertical",
  title,
  onBack,
  closeIcon = "chevron",
  headerRight,
  inline = false,
  showHomeIndicator = true,
}: BottomSheetProps) {
  React.useEffect(() => {
    if (inline) return
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [open, inline])

  // Vuốt xuống để đóng (kéo từ header/grabber, hoặc từ nội dung khi đã cuộn lên đầu)
  const panel = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<{ y0: number; dy: number; on: boolean } | null>(null)
  const onTouchStart = (e: React.TouchEvent) => {
    const scroller = (e.target as HTMLElement).closest("[data-sheet-scroll]")
    if (scroller && scroller.scrollTop > 0) return
    drag.current = { y0: e.touches[0].clientY, dy: 0, on: false }
  }
  const onTouchMove = (e: React.TouchEvent) => {
    const d = drag.current, el = panel.current; if (!d || !el) return
    d.dy = Math.max(0, e.touches[0].clientY - d.y0)
    if (d.dy > 6) d.on = true
    if (d.on) { el.style.transition = "none"; el.style.transform = `translateY(${d.dy}px)` }
  }
  const onTouchEnd = () => {
    const d = drag.current, el = panel.current; drag.current = null
    if (!d?.on || !el) return
    const close = d.dy > Math.min(140, el.offsetHeight * 0.25)
    el.style.transition = "transform 220ms cubic-bezier(.2,.8,.2,1)"
    el.style.transform = close ? "translateY(100%)" : ""
    window.setTimeout(() => { el.style.transition = ""; el.style.transform = ""; if (close) onClose?.() }, 210)
  }

  /* Sheet trong luồng — vỏ màn, không overlay. Slot tự lo padding vì mỗi màn
     có lề riêng (Core Wallet dùng 22px). */
  if (inline) {
    return (
      <div
        className={cn(
          "w-full bg-background-muted rounded-t-28 flex flex-col items-center overflow-hidden",
          className
        )}
      >
        <div className={cn("w-full flex-1 min-h-0 flex", slotLayout === "horizontal" ? "flex-row items-center" : "flex-col")}>
          {children}
        </div>
        {showHomeIndicator && (
          <div className="w-full shrink-0 h-[21px] flex items-center justify-center" aria-hidden="true">
            <HomeIndicatorBar />
          </div>
        )}
      </div>
    )
  }

  if (!open) return null

  const isFull = title !== undefined

  return (
    /* [VSP] overlay */
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-overlay backdrop-blur-[10px]"
      onClick={onClose}
    >
      {/* Sheet panel */}
      <div
        ref={panel}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
        role="dialog"
        aria-modal="true"
        className={cn(
          "w-full bg-background rounded-t-28",
          "flex flex-col items-center overflow-hidden",
          height === "max" ? "h-[calc(100dvh-44px)]" : "max-h-[calc(100dvh-44px)]",
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {isFull ? (
          /* sheetHeader type=full — 8px spacer + 56px navigation */
          <div className="w-full shrink-0 pt-[var(--vp-space-stack-sm)]">
            <div className="relative w-full h-[56px] py-[var(--vp-space-surface-block-inset)] px-[var(--vp-space-card-padding)] flex items-center justify-center">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  aria-label={closeIcon === "x" ? "Đóng" : "Back"}
                  className="absolute left-[var(--vp-space-card-padding)] w-6 h-6 flex items-center justify-center text-foreground"
                >
                  {closeIcon === "x" ? <X className="size-6" /> : <ChevronLeft className="size-6" />}
                </button>
              )}
              <h2 className="typo-title-m text-foreground">{title}</h2>
              {headerRight && (
                <div className="absolute right-[var(--vp-space-card-padding)] h-6 flex items-center text-foreground">
                  {headerRight}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* sheetHeader type=onlyGrabber — py-[8px], 36×6px, rounded-full, bg-tertiary */
          <div className="w-full shrink-0 flex justify-center py-[var(--vp-space-stack-sm)]">
            <div className="w-9 h-[6px] rounded-full bg-tertiary" />
          </div>
        )}

        {/* Content slot — px-[16px] */}
        <div
          data-sheet-scroll
          className={cn(
            "w-full flex-1 overflow-y-auto px-[var(--vp-space-card-padding)] pb-[var(--vp-space-card-padding)]",
            slotLayout === "horizontal" && "flex flex-row items-center"
          )}
        >
          {children}
        </div>

        {/* fixedBottom Indicator Only — h-[21px], 139×5px bar centred, bg-foreground */}
        <div className="w-full shrink-0 h-[21px] flex items-center justify-center">
          <HomeIndicatorBar />
        </div>
      </div>
    </div>
  )
}

BottomSheet.displayName = "bottomSheet"

export { BottomSheet }
