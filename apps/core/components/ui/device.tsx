import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@core/lib/utils"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { SignalFull01Icon, Wifi01Icon, BatteryFullIcon } from "@hugeicons/core-free-icons"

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
 *   Time              → "9:41" · header status-time text style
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
function SignalIcon() { return <Icon icon={SignalFull01Icon} size={19} aria-hidden="true" /> }
function WifiIcon() { return <Icon icon={Wifi01Icon} size={17} aria-hidden="true" /> }
function BatteryIcon() { return <Icon icon={BatteryFullIcon} size={28} aria-hidden="true" /> }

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
  return (
    <div
      aria-hidden="true"
      data-status-bar
      className={cn(statusBarVariants({ os, theme, transparent }), className)}
      {...props}
    >
      {os === "dynamic-island" ? (
        <>
          {/* Time — 100.5px, centered */}
          <div className="flex-1 flex items-center justify-center pt-[var(--vp-space-detail-gap)]">
            <span className="vp-type-header-status-time">{time}</span>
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
          <span className="vp-type-header-status-time">{time}</span>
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
          "w-[139px] h-[5px] rounded-[var(--vp-radius-indicator-round)]",
          theme === "reverse" ? "bg-background" : "bg-foreground"
        )}
      />
    </div>
  )
}

HomeIndicator.displayName = "VSP_HomeIndicator"

export { StatusBar, HomeIndicator, statusBarVariants, homeIndicatorVariants }
