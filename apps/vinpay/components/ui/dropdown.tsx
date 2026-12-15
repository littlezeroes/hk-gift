"use client"

import * as React from "react"
import { ChevronDown, Check } from "lucide-react"
import { cn } from "@vinpay/lib/utils"

/*
 * VSP_Dropdown
 * Figma DLS: KzwbNKTQUkX6xnRSJhx411 → page "Dropdown" (5153:26128)
 *   Component set "[VSP] Dropdown" 5153:25870 (no Brand variant → brand via tokens)
 *   5153:25871 outfocus · 5153:25897 focus · 5153:25885 filled · 5153:25910 filled disabled
 *
 * Floating label (Figma outfocus): with no value and closed, the label rests in
 * the value row at Body/M (16/24); when open or filled it shrinks to Body/XS.
 *
 * Tokens (Figma variable → token class):
 *   Container border default  → Border/Primary             → border-border           [1px]
 *   Container border focus    → Border/Primary             → border-border           [1.5px]
 *   Container border error    → Border/Danger              → border-danger           [1.5px] (code-only, Figma has error=off only)
 *   Container border disabled → Border/Secondary           → border-border-secondary
 *   Container bg filled       → Background/Surface/Primary → bg-background
 *   Container bg disabled     → Background/Surface/Secondary → bg-secondary
 *   Container height          → 58px
 *   Container radius          → 12px                       → rounded-12
 *   Container padding         → px-[14px] py-[10px], gap 16
 *
 *   Label (small)             → Foreground/Secondary · Body/XS → typo-body-xs
 *   Label (resting)           → Foreground/Secondary · Body/M  → typo-body-m
 *   Value text                → Foreground/Primary · Title/XS-Subtle → typo-title-xs-subtle
 *   Placeholder (open, empty) → Foreground/Tertiary
 *   Chevron                   → Foreground/Secondary, 24px wrapper
 *   Disabled text / chevron   → Disabled/Foreground       → text-disabled-fg
 *   Helptext (normal)         → Foreground/Secondary · Body/XS
 *   Helptext (error)          → Foreground/Danger         → text-foreground-danger
 *
 *   Menu (code-only, not in DLS page):
 *   Menu bg                   → background, radius 14px, shadow-card
 *   Menu item min-height      → 44px, hover bg-secondary
 *   Selected checkmark        → Foreground/Brand          → text-foreground-brand
 */

export interface DropdownOption {
  label: string
  value: string
}

export interface DropdownProps {
  /** Floating label above the value */
  label?: string
  /** List of selectable options */
  options: DropdownOption[]
  /** Currently selected value */
  value?: string
  /** Change handler */
  onChange?: (value: string) => void
  /** Placeholder when no value selected */
  placeholder?: string
  /** Error message — activates error state */
  error?: string
  /** Helper text shown below the field */
  helpText?: string
  /** Disabled state */
  disabled?: boolean
  /** Wrapper className */
  className?: string
}

const Dropdown = React.forwardRef<HTMLDivElement, DropdownProps>(
  (
    {
      label,
      options,
      value,
      onChange,
      placeholder,
      error,
      helpText,
      disabled,
      className,
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false)
    const containerRef = React.useRef<HTMLDivElement>(null)

    const selectedOption = options.find((o) => o.value === value)
    // Figma outfocus — no value, closed → label rests in the value row (Body/M)
    const labelResting = !!label && !open && !selectedOption

    // Close on outside click
    React.useEffect(() => {
      if (!open) return
      const handler = (e: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(e.target as Node)
        ) {
          setOpen(false)
        }
      }
      document.addEventListener("mousedown", handler)
      return () => document.removeEventListener("mousedown", handler)
    }, [open])

    // Close on Escape
    React.useEffect(() => {
      if (!open) return
      const handler = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false)
      }
      document.addEventListener("keydown", handler)
      return () => document.removeEventListener("keydown", handler)
    }, [open])

    return (
      <div ref={ref} className={cn("w-full relative", className)}>
        <div ref={containerRef}>
          {/* ── Trigger Container ── */}
          <button
            type="button"
            disabled={disabled}
            onClick={() => !disabled && setOpen((prev) => !prev)}
            className={cn(
              "w-full min-h-[58px] rounded-12 border",
              "flex items-center gap-[var(--vp-space-item-gap)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]",
              "transition-colors duration-150 text-left",
              "cursor-pointer",
              // Border states (priority: error > open > disabled > default)
              error
                ? "border-[1.5px] border-danger"
                : open
                ? "border-[1.5px] border-border"
                : disabled
                ? "border-border-secondary bg-secondary cursor-not-allowed"
                : selectedOption
                ? "border-border bg-background"
                : "border-border"
            )}
          >
            {/* Label + value stacked */}
            <div className="flex flex-col flex-1 min-w-0 gap-[var(--vp-space-detail-gap)]">
              {label && (
                <span
                  className={cn(
                    "shrink-0",
                    labelResting ? "typo-body-m" : "typo-body-xs",
                    disabled ? "text-disabled-fg" : "text-foreground-secondary"
                  )}
                >
                  {label}
                </span>
              )}
              {!labelResting && (
                <span
                  className={cn(
                    "typo-title-xs-subtle truncate",
                    selectedOption
                      ? disabled
                        ? "text-disabled-fg"
                        : "text-foreground"
                      : "text-foreground-tertiary"
                  )}
                >
                  {selectedOption ? selectedOption.label : placeholder}
                </span>
              )}
            </div>

            {/* Trailing chevron — 24px wrapper (Figma iconSystem) */}
            <span
              className={cn(
                "shrink-0 w-6 h-6 flex items-center justify-center",
                disabled ? "text-disabled-fg" : "text-foreground-secondary",
                "transition-transform duration-200",
                open && "rotate-180"
              )}
            >
              <ChevronDown size={20} />
            </span>
          </button>

          {/* ── Dropdown Menu ── */}
          {open && (
            <div
              className={cn(
                "absolute z-50 left-0 right-0 mt-[var(--vp-space-stack-xs)]",
                "bg-background rounded-14 border border-border shadow-card",
                "overflow-auto max-h-[220px]",
                "animate-in fade-in-0 slide-in-from-top-1 duration-150"
              )}
            >
              {options.map((option) => {
                const isSelected = option.value === value
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange?.(option.value)
                      setOpen(false)
                    }}
                    className={cn(
                      "w-full min-h-[44px] px-[var(--vp-space-surface-inline-inset)] flex items-center justify-between",
                      "text-sm text-foreground",
                      "transition-colors duration-100",
                      "hover:bg-secondary cursor-pointer",
                      isSelected && "font-medium"
                    )}
                  >
                    <span className="truncate">{option.label}</span>
                    {isSelected && (
                      <Check
                        size={16}
                        className="shrink-0 ml-[var(--vp-space-inline-md)] text-foreground-brand"
                      />
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* ── Help / error text ── */}
        {(helpText || error) && (
          <p
            className={cn(
              "mt-[var(--vp-space-stack-xs)] px-[var(--vp-space-surface-inline-inset)] typo-body-xs",
              error
                ? "text-foreground-danger"
                : disabled
                ? "text-disabled-fg"
                : "text-foreground-secondary"
            )}
          >
            {error ?? helpText}
          </p>
        )}
      </div>
    )
  }
)

Dropdown.displayName = "VSP_Dropdown"

export { Dropdown }
