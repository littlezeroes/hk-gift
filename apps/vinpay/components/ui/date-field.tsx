"use client"

import * as React from "react"
import { Calendar } from "lucide-react"
import { cn } from "@vinpay/lib/utils"

/*
 * VSP_DateField
 * Date input field using TextField visual pattern.
 *
 * Figma DLS: page "DateField & Calendar" (5153:27889) only ships the wheel
 * picker ("_Use system" 5153:31812, cells 5153:31868) — there is no DateField
 * trigger component, so this follows "[VSP] textField" 3667:2676 tokens.
 *
 * Tokens (same as VSP_TextField):
 *   Container height   → 58px
 *   Container radius   → 12px → rounded-12
 *   Container padding  → px-[14px] py-[10px]
 *   Container border   → Border/Primary → border-border
 *   Focus border       → Border/Brand Secondary → border-brand-secondary [1.5px]
 *   Error border       → Border/Danger → border-danger [1.5px]
 *   Disabled           → bg-secondary + Border/Secondary → border-border-secondary
 *
 *   Label              → Body/XS → typo-body-xs, Foreground/Secondary
 *   Value              → Title/XS-Subtle → typo-title-xs-subtle, Foreground/Primary
 *   Placeholder        → Foreground/Tertiary
 *   Helptext           → Body/XS → typo-body-xs (error: Foreground/Danger)
 *
 *   Trailing icon      → Calendar, 20px in 24px wrapper, foreground-secondary
 *   Display format     → DD/MM/YYYY
 */

export interface DateFieldProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  label?: string
  /** Date value */
  value?: Date
  /** Change handler */
  onChange?: (date: Date | undefined) => void
  /** Minimum date */
  min?: Date
  /** Maximum date */
  max?: Date
  /** Error message */
  error?: string
  /** Help text below field */
  helpText?: string
  disabled?: boolean
  /** Wrapper className */
  wrapperClassName?: string
}

/** Format Date to DD/MM/YYYY */
function formatDateDisplay(date?: Date): string {
  if (!date) return ""
  const dd = String(date.getDate()).padStart(2, "0")
  const mm = String(date.getMonth() + 1).padStart(2, "0")
  const yyyy = date.getFullYear()
  return `${dd}/${mm}/${yyyy}`
}

/** Format Date to YYYY-MM-DD for native input */
function toNativeValue(date?: Date): string {
  if (!date) return ""
  const yyyy = date.getFullYear()
  const mm = String(date.getMonth() + 1).padStart(2, "0")
  const dd = String(date.getDate()).padStart(2, "0")
  return `${yyyy}-${mm}-${dd}`
}

const DateField = React.forwardRef<HTMLInputElement, DateFieldProps>(
  (
    {
      label,
      value,
      onChange,
      min,
      max,
      error,
      helpText,
      disabled,
      className,
      wrapperClassName,
      ...props
    },
    ref
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null)
    const [focused, setFocused] = React.useState(false)

    // Merge refs
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

    const handleNativeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value
      if (!val) {
        onChange?.(undefined)
        return
      }
      const parsed = new Date(val + "T00:00:00")
      if (!isNaN(parsed.getTime())) {
        onChange?.(parsed)
      }
    }

    const handleContainerClick = () => {
      if (!disabled) {
        try {
          inputRef.current?.showPicker()
        } catch {
          inputRef.current?.focus()
        }
      }
    }

    return (
      <div className={cn("w-full", wrapperClassName)} {...props}>
        {/* ── Container ── */}
        <div
          role="button"
          tabIndex={-1}
          onClick={handleContainerClick}
          className={cn(
            "w-full min-h-[58px] rounded-12 border",
            "flex items-center gap-[var(--vp-space-item-gap)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]",
            "transition-colors duration-150",
            error
              ? "border-[1.5px] border-danger"
              : focused
              ? "border-[1.5px] border-foreground"
              : disabled
              ? "border-border-secondary bg-secondary"
              : "border-border",
            disabled ? "cursor-not-allowed" : "cursor-pointer",
            className
          )}
        >
          {/* Label + display value stacked */}
          <div className="flex flex-col flex-1 min-w-0 gap-[var(--vp-space-detail-gap)]">
            {label && (
              <span
                className={cn(
                  "typo-body-xs shrink-0",
                  disabled ? "text-disabled-fg" : "text-foreground-secondary"
                )}
              >
                {label}
              </span>
            )}
            <span
              className={cn(
                "typo-title-xs-subtle",
                disabled
                  ? "text-disabled-fg"
                  : value
                  ? "text-foreground"
                  : "text-foreground-tertiary"
              )}
            >
              {value ? formatDateDisplay(value) : "DD/MM/YYYY"}
            </span>

            {/* Hidden native date input */}
            <input
              ref={inputRef}
              type="date"
              value={toNativeValue(value)}
              min={min ? toNativeValue(min) : undefined}
              max={max ? toNativeValue(max) : undefined}
              onChange={handleNativeChange}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              disabled={disabled}
              className="sr-only"
              tabIndex={-1}
            />
          </div>

          {/* Trailing icon — Calendar 20px in 24px wrapper */}
          <span
            className={cn(
              "shrink-0 w-6 h-6 flex items-center justify-center",
              disabled ? "text-disabled-fg" : "text-foreground-secondary"
            )}
          >
            <Calendar size={20} />
          </span>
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

DateField.displayName = "VSP_DateField"

export { DateField }
