"use client"

import * as React from "react"
import { cn } from "@vinpay/lib/utils"

/*
 * VSP_Radio
 * Selection control — radio button (single-select)
 * Figma DLS: https://www.figma.com/design/KzwbNKTQUkX6xnRSJhx411/VSP-DLS?node-id=4608-7052
 * (page 5122:8123 — no Brand variant; brand-switched via Global Themes vars)
 *
 * Figma props → React props:
 *   selected     = On | Off             → checked
 *   state        = enabled | disabled   → disabled
 *   size         = 24 (only)
 *
 * Tokens (Figma DLS — visible layer is nested "Neutral radio button"):
 *   Size                    → 24×24px, padding 6px
 *   Radius                  → rounded-full (circle)
 *   Border                  → 1px
 *   Inner dot size          → 12px
 *
 *   Bg (all states)         → Background/Surface/Primary   → bg-background
 *
 *   Selected border         → Border/Brand                 → border-border-brand
 *                             (VSP #121212 · GSM #2dccd3 cyan)
 *   Selected dot            → Background/Contextual/Inverse → bg-inverse
 *
 *   Unselected border       → Border/Bold Primary          → border-border-bold
 *
 *   Disabled border         → Border/Bold Primary          → border-border-bold
 *   Disabled dot            → Border/Bold Primary          → bg-border-bold
 */

export interface RadioProps {
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  onChange?: (checked: boolean) => void
  className?: string
  id?: string
  "aria-label"?: string
}

const Radio = React.forwardRef<HTMLButtonElement, RadioProps>(
  (
    {
      checked: controlledChecked,
      defaultChecked = false,
      disabled = false,
      onChange,
      className,
      id,
      "aria-label": ariaLabel,
    },
    ref
  ) => {
    const [internalChecked, setInternalChecked] = React.useState(defaultChecked)
    const checked =
      controlledChecked !== undefined ? controlledChecked : internalChecked

    const handleClick = () => {
      if (disabled) return
      const next = !checked
      setInternalChecked(next)
      onChange?.(next)
    }

    return (
      <button
        ref={ref}
        id={id}
        type="button"
        role="radio"
        aria-checked={checked}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={handleClick}
        className={cn(
          // Figma: 24×24px, circle, border 1px
          "w-6 h-6 rounded-full border shrink-0 bg-background",
          "inline-flex items-center justify-center",
          "transition-colors duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
          "disabled:pointer-events-none",
          // Color states
          disabled || !checked ? "border-border-bold" : "border-border-brand",
          className
        )}
      >
        {/* Inner dot — 12px circle */}
        {checked && (
          <span
            className={cn(
              "w-[12px] h-[12px] rounded-full",
              disabled ? "bg-border-bold" : "bg-inverse"
            )}
          />
        )}
      </button>
    )
  }
)

Radio.displayName = "VSP_Radio"

export { Radio }
