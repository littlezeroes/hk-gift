import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@vinpay/lib/utils"

/*
 * VSP Device Elements — StatusBar + HomeIndicator (iOS / Android mocks)
 * Figma (VSP-DLS): page "Device Element" 5155:13648
 *   _Status bar          5155:14645 → <StatusBar>
 *     props: os (IOS - dynamic island | IOS - notch | IOS | Android)
 *            theme (Default | Reverse) · transparent (False | True)
 *   IOS Home indicator   5155:13758 → <HomeIndicator>
 *     props: Theme (Default | Reverse) · Transparent (False | True)
 * No Brand variant — colours come from Global Themes vars only.
 *
 * StatusBar tokens (Figma match):
 *   Height            → dynamic-island 62 · notch 44 · ios 20 · android 24
 *   dynamic-island    → px 24 · pt 14 · pb 12 · gap 14 · time/levels 100.5px · island 125px
 *   theme=default     → bg Background/Surface/Primary → bg-background · glyphs Foreground/Primary → text-foreground
 *   theme=reverse     → bg Foreground/Primary → bg-foreground · glyphs Background/Surface/Primary → text-background
 *   transparent       → no fill (bg-transparent), glyph colour unchanged
 *   Time              → "9:41" SF Pro 17/22 semibold (device font, not a DS text style)
 *
 * HomeIndicator tokens (Figma match):
 *   Container         → full width · h 34 · bar bottom 8px
 *   Bar               → 5px high · rounded-full · Figma width 134px
 *                        (code uses 139px per CLAUDE.md Golden Rule #8)
 *   theme=default     → bar ≈Foreground/Primary → bg-foreground · container bg-background
 *   theme=reverse     → bar Foreground/Inverse → bg-background · container Component/Background/toast → bg-toast
 *   transparent       → container bg-transparent
 */

/* ── Glyphs (currentColor) ───────────────────────────────────────────── */
function SignalIcon() {
  return (
    <svg width="19" height="12" viewBox="0 0 19 12" fill="currentColor" aria-hidden="true">
      <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
      <rect x="5.2" y="5.2" width="3.2" height="6.8" rx="1" />
      <rect x="10.4" y="2.6" width="3.2" height="9.4" rx="1" />
      <rect x="15.6" y="0" width="3.2" height="12" rx="1" />
    </svg>
  )
}

function WifiIcon() {
  return (
    <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor" aria-hidden="true">
      <path d="M8.5 2.4c2.4 0 4.6.9 6.3 2.5.1.1.3.1.4 0l1.2-1.2c.1-.1.1-.3 0-.4A11.4 11.4 0 0 0 8.5 0C5.6 0 2.8 1.1.6 3.3c-.1.1-.1.3 0 .4l1.2 1.2c.1.1.3.1.4 0A9.1 9.1 0 0 1 8.5 2.4Z" />
      <path d="M8.5 6.3c1.3 0 2.5.5 3.5 1.4.1.1.3.1.4 0l1.2-1.2c.1-.1.1-.3 0-.4a7.4 7.4 0 0 0-10.2 0c-.1.1-.1.3 0 .4l1.2 1.2c.1.1.3.1.4 0 1-.9 2.2-1.4 3.5-1.4Z" />
      <path d="M10.9 9.2c.1-.1.1-.3 0-.4a3.5 3.5 0 0 0-4.8 0c-.1.1-.1.3 0 .4l2.2 2.2c.1.1.3.1.4 0l2.2-2.2Z" />
    </svg>
  )
}

function BatteryIcon() {
  return (
    <svg width="28" height="13" viewBox="0 0 28 13" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="24" height="12" rx="3.8" stroke="currentColor" strokeOpacity="0.35" />
      <rect x="2" y="2" width="21" height="9" rx="2.5" fill="currentColor" />
      <path d="M26 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fill="currentColor" fillOpacity="0.4" />
    </svg>
  )
}

/* ── StatusBar ───────────────────────────────────────────────────────── */
const statusBarVariants = cva("w-full shrink-0 flex items-center", {
  variants: {
    os: {
      "dynamic-island": "h-[62px] gap-[var(--vp-space-item-content-gap)] px-[var(--vp-space-section-gap)] pt-[var(--vp-space-surface-inline-inset)] pb-[var(--vp-space-card-padding-compact)] justify-center",
      notch: "h-[44px] px-[var(--vp-space-section-gap)] justify-between",
      ios: "h-[20px] px-[var(--vp-space-inline-sm)] justify-between",
      android: "h-[24px] px-[var(--vp-space-card-padding)] justify-between",
    },
    theme: {
      default: "bg-background text-foreground",
      reverse: "bg-foreground text-background",
    },
    transparent: {
      true: "bg-transparent",
      false: "",
    },
  },
  defaultVariants: {
    os: "dynamic-island",
    theme: "default",
    transparent: false,
  },
})

export interface StatusBarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statusBarVariants> {
  /** Clock text — default "9:41" */
  time?: string
}

function StatusBar({
  os = "dynamic-island",
  theme,
  transparent,
  time = "9:41",
  className,
  ...props
}: StatusBarProps) {
  const timeSize =
    os === "ios" || os === "android"
      ? "text-[12px] leading-[16px]"
      : "text-[17px] leading-[22px]"

  return (
    <div
      aria-hidden="true"
      className={cn(statusBarVariants({ os, theme, transparent }), className)}
      {...props}
    >
      {os === "dynamic-island" ? (
        <>
          {/* Time — 100.5px, centered */}
          <div className="flex-1 flex items-center justify-center pt-[var(--vp-space-detail-gap)]">
            <span className={cn("font-semibold", timeSize)}>{time}</span>
          </div>
          {/* Dynamic Island spacer — 125×37 */}
          <div className="shrink-0 w-[125px] h-[37px]" />
          {/* Levels — gap 6 */}
          <div className="flex-1 flex items-center justify-center gap-[var(--vp-space-inline-sm)]">
            <SignalIcon />
            <WifiIcon />
            <BatteryIcon />
          </div>
        </>
      ) : (
        <>
          <span className={cn("font-semibold", timeSize)}>{time}</span>
          <div className={cn("flex items-center", os === "notch" ? "gap-[var(--vp-space-inline-sm)]" : "gap-[var(--vp-space-inline-xs)] scale-75 origin-right")}>
            <SignalIcon />
            <WifiIcon />
            <BatteryIcon />
          </div>
        </>
      )}
    </div>
  )
}

StatusBar.displayName = "VSP_StatusBar"

/* ── HomeIndicator ───────────────────────────────────────────────────── */
const homeIndicatorVariants = cva(
  "w-full h-[34px] shrink-0 flex items-end justify-center pb-[var(--vp-space-stack-sm)]",
  {
    variants: {
      theme: {
        default: "bg-background",
        reverse: "bg-toast",
      },
      transparent: {
        true: "bg-transparent",
        false: "",
      },
    },
    defaultVariants: {
      theme: "default",
      transparent: false,
    },
  }
)

export interface HomeIndicatorProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof homeIndicatorVariants> {}

function HomeIndicator({ theme, transparent, className, ...props }: HomeIndicatorProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(homeIndicatorVariants({ theme, transparent }), className)}
      {...props}
    >
      <div
        className={cn(
          "w-[139px] h-[5px] rounded-full",
          theme === "reverse" ? "bg-background" : "bg-foreground"
        )}
      />
    </div>
  )
}

HomeIndicator.displayName = "VSP_HomeIndicator"

export { StatusBar, HomeIndicator, statusBarVariants, homeIndicatorVariants }
