"use client"

import * as React from "react"
import { Search, X } from "lucide-react"
import { cn } from "@vinpay/lib/utils"

/*
 * VSP_SearchBar
 * Figma DLS: KzwbNKTQUkX6xnRSJhx411 → page "Search Bar" (3667:3752)
 *   Component set "[VSP] searchBar" 5153:27720 (no Brand variant → brand via tokens)
 *   5153:27721 default (with "Đóng" text action) · 5153:27730 focus
 *   5153:27738 outfocus · 5153:27746 typing · 5153:27754 filled
 *
 * Tokens (Figma variable → token class):
 *   Bar bg                    → Background/Surface/Secondary → bg-secondary
 *   Bar height                → 40px
 *   Bar radius                → 100 → rounded-full
 *   Bar padding               → pl-[14px] pr-[12px] py-[8px], gap 12
 *   Focus                     → no border change (caret indicator only)
 *
 *   Leading icon              → search-01, 24px → text-foreground-secondary
 *   Input text                → Foreground/Primary · Title/XS-Subtle → typo-title-xs-subtle
 *   Placeholder               → Foreground/Secondary · Title/XS-Subtle
 *   Caret indicator           → Foreground/Info           → caret-foreground-info
 *   Clear icon                → cancel-circle 16px in 24px wrapper, only when value
 *   Trailing action           → [VSP]button/Text ("Đóng") — `trailing` slot, outside the bar, gap 12
 */

export interface SearchBarProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  /** Controlled value */
  value?: string
  /** Change handler */
  onChange?: (value: string) => void
  /** Placeholder text */
  placeholder?: string
  /** Clear handler (also clears via trailing X) */
  onClear?: () => void
  /** Bar className */
  className?: string
  /** Optional trailing action outside the bar (Figma default: "Đóng" text button) */
  trailing?: React.ReactNode
}

const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  (
    {
      value,
      onChange,
      placeholder = "Search",
      onClear,
      className,
      trailing,
      ...props
    },
    ref
  ) => {
    const hasValue = value !== undefined && value !== ""

    const handleClear = () => {
      onChange?.("")
      onClear?.()
    }

    const bar = (
      <div
        className={cn(
          "w-full h-[40px] rounded-full bg-secondary",
          "flex items-center gap-[var(--vp-space-inline-lg)] pl-[var(--vp-space-surface-inline-inset)] pr-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)]",
          "transition-colors duration-150",
          className
        )}
      >
        {/* Leading icon — Search 24px */}
        <span className="shrink-0 w-6 h-6 flex items-center justify-center text-foreground-secondary">
          <Search size={20} />
        </span>

        {/* Input */}
        <input
          ref={ref}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "w-full min-w-0 bg-transparent typo-title-xs-subtle text-foreground outline-none",
            "placeholder:text-foreground-secondary caret-foreground-info"
          )}
          {...props}
        />

        {/* Trailing clear — 16px icon in 24px wrapper, only when has value */}
        {hasValue && (
          <button
            type="button"
            onClick={handleClear}
            className="shrink-0 w-6 h-6 flex items-center justify-center text-foreground-secondary cursor-pointer"
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>
    )

    if (!trailing) return bar

    return (
      <div className="w-full flex items-center gap-[var(--vp-space-inline-lg)]">
        {bar}
        <span className="shrink-0">{trailing}</span>
      </div>
    )
  }
)

SearchBar.displayName = "VSP_SearchBar"

export { SearchBar }
