"use client"

import * as React from "react"
import { Check, Minus } from "lucide-react"
import { cn } from "@vinpay/lib/utils"

/*
 * VSP_Checkbox
 * Figma DLS: https://www.figma.com/design/KzwbNKTQUkX6xnRSJhx411/VSP-DLS?node-id=4608-7076
 * (page 5122:8123 "Checkbox / Radio / Toggle" — no Brand variant; brand-switched via Global Themes vars)
 *
 * Figma props → React props:
 *   ◐ Checked    = True | False         → checked
 *   ↳ type       = Checkmark | Indeterminate → indeterminate
 *   ◐ Disabled   = True | False         → disabled
 *
 * Tokens (Figma DLS):
 *   Size                    → 24×24px, padding 4px
 *   Radius                  → 8px → rounded-8
 *   Inner icon              → 16px, stroke 1.5px (tick-02 / minus-sign)
 *
 *   Checked bg              → Background/Contextual/Brand → bg-brand
 *                             (VSP light/dark and GSM follow the active brand tokens)
 *   Checked icon            → Brand foreground              → text-brand-foreground
 *
 *   Unchecked bg            → Background/Surface/Primary    → bg-background
 *   Unchecked border (1px)  → Foreground/Tertiary           → border-foreground-tertiary
 *
 *   Disabled bg (all)       → Background/Surface/Tertiary   → bg-tertiary
 *   Disabled border         → Border/Bold Primary           → border-border-bold
 *   Disabled icon           → Disabled/Foreground           → text-disabled-fg
 */

export interface CheckboxProps {
  checked?: boolean
  defaultChecked?: boolean
  /** Renders minus icon instead of checkmark */
  indeterminate?: boolean
  disabled?: boolean
  onChange?: (checked: boolean) => void
  className?: string
  id?: string
  "aria-label"?: string
}

const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  (
    {
      checked: controlledChecked,
      defaultChecked = false,
      indeterminate = false,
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
    const isActive = checked || indeterminate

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
        role="checkbox"
        aria-checked={indeterminate ? "mixed" : checked}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={handleClick}
        className={cn(
          // Figma: 24×24px, radius 8px, 1px border
          "w-6 h-6 rounded-8 border shrink-0",
          "inline-flex items-center justify-center", // icon centred (Figma p-4 + 1px inside stroke)
          "transition-colors duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
          "disabled:pointer-events-none",
          // Color states
          disabled
            ? "bg-tertiary border-border-bold"
            : isActive
            ? "bg-brand border-brand"
            : "bg-background border-foreground-tertiary",
          className
        )}
      >
        {/* Inner icon — 16px, 1.5px stroke (Figma tick-02 / minus-sign) */}
        {indeterminate ? (
          <Minus
            size={16}
            className={disabled ? "text-disabled-fg" : "text-brand-foreground"}
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        ) : checked ? (
          <Check
            size={16}
            className={disabled ? "text-disabled-fg" : "text-brand-foreground"}
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        ) : null}
      </button>
    )
  }
)

Checkbox.displayName = "VSP_Checkbox"

export { Checkbox }
