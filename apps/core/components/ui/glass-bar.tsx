"use client"

import * as React from "react"
import { cn } from "@core/lib/utils"
import styles from "./glass-bar.module.css"

/*
 * VSP_GlassBar
 * Figma DLS: [VSP] Bottom navigation bar (node 6070:1961, VSP-DLS KzwbNKTQUkX6xnRSJhx411)
 *   Nav item   → _Nav item (6070:1948, active ON/OFF)
 *   Main item  → _Main nav item (6070:1959)
 *
 * Figma props → React props:
 *   Nav item 1..5      → items[]
 *   active             → activeItem / onItemChange
 *   Has main item      → mainItem (optional, rendered in the middle of items)
 *   Home bar           → not rendered (pages own the home indicator)
 *
 * Tokens (brand-aware):
 *   Bar bg             → Background/Contextual/Overlay-evaluated (rgba(255,255,255,.6))
 *                        → bg-overlay-evaluated + backdrop-blur-[10px] (Figma GLASS r=10)
 *   Bar radius         → rounded-full
 *   Bar shadow         → Effect "VSP glass" 0 0 40 rgba(0,0,0,.15) → shadow-sheet
 *   Bar padding        → px-[8px] py-[10px], min-w-[180px]
 *
 *   Item               → w-[66px] h-[46px], gap 4px, rounded-full
 *   Icon size          → 24px
 *   Label font         → Caption/S → typo-caption-s (10px / 16px / 600)
 *   Active colour      → Foreground/Primary   → text-foreground
 *   Inactive colour    → Foreground/Secondary → text-foreground-secondary + opacity-50 (icon & label)
 *   (no active dot in Figma — removed)
 *
 *   Main item          → 46×46, rounded-12, Background/Contextual/Brand → bg-brand
 *                        (VSP black / GSM cyan), icon 32px · text-brand-foreground
 */

/** VSP glass material (Overlay-evaluated fill + blur 10 + Effect "VSP glass") — single source for every
 *  liquid-glass surface: GlassBar and SearchBar `glass` (Figma [Component] glassSearch k8O7 1756:47108). */
export const glassMaterial = "bg-overlay-evaluated backdrop-blur-[10px] shadow-sheet"

export interface GlassBarItem {
  icon: React.ReactNode
  /** Selected tabs use the solid icon; keep the outline icon for inactive tabs. */
  activeIcon?: React.ReactNode
  label: string
  value: string
  href?: string
}

export interface GlassBarMainItem {
  icon: React.ReactNode
  /** Accessible label (main item has no visible label in Figma) */
  label: string
  onClick?: () => void
}

export interface GlassBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Opaque at the bottom, transparent above the bar. */
  bottomFade?: boolean
  items: GlassBarItem[]
  activeItem?: string
  onItemChange?: (value: string) => void
  /** Figma "Has main item" — brand-filled centre action */
  mainItem?: GlassBarMainItem
}

function GlassBar({
  items,
  activeItem,
  onItemChange,
  mainItem,
  bottomFade = false,
  className,
  ...props
}: GlassBarProps) {
  const mainIndex = Math.ceil(items.length / 2)

  const renderItem = (item: GlassBarItem) => {
    const isActive = item.value === activeItem
    return (
      <button
        key={item.value}
        type="button"
        aria-current={isActive ? "page" : undefined}
        onClick={() => onItemChange?.(item.value)}
        className={cn(
          "w-[66px] h-[46px] shrink-0 flex flex-col items-center justify-center gap-[4px] rounded-full",
          "transition-colors duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isActive ? "text-foreground" : "text-foreground-secondary opacity-50"
        )}
      >
        {/* Icon — 24px */}
        <span className="size-6 flex items-center justify-center">
          {isActive ? (item.activeIcon ?? item.icon) : item.icon}
        </span>

        {/* Label — Caption/S */}
        <span className="w-full flex justify-center">
          <span className="max-w-full truncate typo-caption-s">
            {item.label}
          </span>
        </span>
      </button>
    )
  }

  return (
    <>
    {bottomFade && <div aria-hidden="true" className={styles.bottomFade} data-glass-bar-fade />}
    <div
      className={cn(
        "fixed bottom-[24px] left-1/2 -translate-x-1/2 z-50",
        "min-w-[180px] px-[8px] py-[10px]",
        glassMaterial, "rounded-full",
        "flex items-center justify-center",
        className
      )}
      {...props}
    >
      {items.slice(0, mainItem ? mainIndex : items.length).map(renderItem)}

      {mainItem && (
        // Figma 6070:1967 — Main nav item wrapper (w-66) + _Main nav item (46×46)
        <span className="w-[66px] shrink-0 flex items-center justify-center self-stretch">
          <button
            type="button"
            aria-label={mainItem.label}
            onClick={mainItem.onClick}
            className={cn(
              "size-[46px] rounded-12 flex items-center justify-center",
              "bg-brand text-brand-foreground active:bg-brand-pressed transition-colors duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            )}
          >
            <span className="size-8 flex items-center justify-center">{mainItem.icon}</span>
          </button>
        </span>
      )}

      {mainItem && items.slice(mainIndex).map(renderItem)}
    </div>
    </>
  )
}

GlassBar.displayName = "VSP_GlassBar"

export { GlassBar }
