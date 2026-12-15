"use client"

import * as React from "react"
import { cn } from "@vinpay/lib/utils"

/*
 * VSP_TextField
 * Figma DLS: KzwbNKTQUkX6xnRSJhx411 → page "Text Field" (3667:2522)
 *   Component set "[VSP] textField" 3667:2676
 *   VSP variants:     3667:2677 unfilled/enabled · 3667:2690 unfilled/pressed (focus)
 *                     3667:2703 filled/typing · 3667:2716 filled/enabled
 *                     3667:2727 filled/disabled · 5973:3972 unfilled/disabled
 *                     5965:2663 error/enabled · 3667:2749 error/typing
 *   GreenSM variants: 40019189:1192 … 40019189:1283 (see "Brand" note below)
 * Legacy Core: m8U2GMl2eptDD5gv9iwXDs node 5256-8737
 *
 * Figma props → React props:
 *   status   = unfilled | filled | error   → derived from value / `error`
 *   state    = enabled | pressed | typing | disabled → focus / `disabled`
 *   Show label      → `label`
 *   Required        → native `required` (red asterisk after label)
 *   Show icon       → `leadingIcon` / `trailingIcon`
 *   Show supporting → `helpText` / `error`
 *
 * Floating label (Figma unfilled/enabled): when the field is empty and not
 * focused, the label sits in the value row at Body/M (16/24). On focus or
 * once filled it shrinks to Body/XS (12/20) above the value.
 *
 * Tokens (Figma variable → token class):
 *   Container border default  → Border/Primary            → border-border            [1px]
 *   Container border focus    → Border/Brand Secondary    → border-brand-secondary   [1.5px]
 *   Container border error    → Border/Danger             → border-danger            [1.5px]
 *   Container border disabled → Border/Secondary          → border-border-secondary
 *   Container bg disabled     → Background/Surface/Secondary → bg-secondary
 *   Container height          → 58px
 *   Container radius          → 12px                      → rounded-12
 *   Container padding         → px-[14px] py-[10px], gap 16
 *
 *   Label (floating, small)   → Foreground/Secondary · Body/XS  → typo-body-xs
 *   Label (resting, empty)    → Foreground/Secondary · Body/M   → typo-body-m
 *   Required asterisk         → Foreground/Danger
 *   Input text                → Foreground/Primary · Title/XS-Subtle → typo-title-xs-subtle
 *   Placeholder               → Foreground/Tertiary
 *   Caret indicator           → Foreground/Success (error: Foreground/Info)
 *   Disabled text / icons     → Disabled/Foreground       → text-disabled-fg
 *   Helptext (normal)         → Foreground/Secondary · Body/XS
 *   Helptext (error)          → Foreground/Danger         → text-foreground-danger
 *
 *   Gap (label → input)       → 2px
 *   Gap (container → helptext)→ 4px, helptext px-[14px]
 *   Icon size                 → 24px leading / 24px trailing wrapper
 *
 * Brand: VSP vs GreenSM is token-driven (<html data-brand="gsm">). Known
 * GreenSM structural differences NOT yet expressible via tokens (label
 * above a 48px box, 12px padding, 2px cyan caret, focus = 1.5px #3a4040
 * outer ring instead of a green border) — see sync report.
 */

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Floating label above the input */
  label?: string
  /** Helper text shown below the field */
  helpText?: string
  /** Error message — activates error state (overrides helpText) */
  error?: string
  /** 24px leading icon slot */
  leadingIcon?: React.ReactNode
  /** Trailing icon slot (clear / reveal) — 24px wrapper */
  trailingIcon?: React.ReactNode
  /** Wrapper div className */
  wrapperClassName?: string
}

const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      helpText,
      error,
      leadingIcon,
      trailingIcon,
      disabled,
      required,
      className,
      wrapperClassName,
      value,
      defaultValue,
      onChange,
      onFocus,
      onBlur,
      id,
      ...props
    },
    ref
  ) => {
    const inputRef = React.useRef<HTMLInputElement | null>(null)
    const generatedId = React.useId()
    const inputId = id ?? generatedId
    const setRefs = React.useCallback(
      (el: HTMLInputElement | null) => {
        inputRef.current = el
        if (typeof ref === "function") ref(el)
        else if (ref) ref.current = el
      },
      [ref]
    )

    const [focused, setFocused] = React.useState(false)
    // Track emptiness for uncontrolled usage so the label can float
    const [innerFilled, setInnerFilled] = React.useState(
      () => defaultValue != null && String(defaultValue) !== ""
    )
    const filled =
      value !== undefined ? value !== null && String(value) !== "" : innerFilled

    // Figma unfilled/enabled — label rests in the value row (Body/M)
    const labelResting = !!label && !focused && !filled

    return (
      <div className={cn("w-full", wrapperClassName)}>
        {/* ── Container ── */}
        <div
          onClick={(event) => {
            const target = event.target as HTMLElement
            if (!disabled && target !== inputRef.current && !target.closest("button, a")) {
              inputRef.current?.focus({ preventScroll: true })
            }
          }}
          className={cn(
            "w-full h-[58px] rounded-12 border",
            "flex items-center gap-[var(--vp-space-item-gap)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-detail-stack)]",
            "transition-colors duration-150",
            // Border states (priority: error > focus > disabled > default)
            error
              ? "border-[1.5px] border-danger"
              : focused
              ? "border-[1.5px] border-foreground"
              : disabled
              ? "border-border-secondary bg-secondary"
              : "border-border",
            disabled ? "cursor-not-allowed" : "cursor-text"
          )}
        >
          {/* Leading icon — 24px */}
          {leadingIcon && (
            <span
              className={cn(
                "shrink-0 w-6 h-6 flex items-center justify-center",
                disabled ? "text-disabled-fg" : "text-foreground-secondary"
              )}
            >
              {leadingIcon}
            </span>
          )}

          {/* Label + input stacked — gap-[2px] */}
          <div className="relative flex-1 min-w-0 h-[42px]">
            {label && (
              <label
                htmlFor={inputId}
                className={cn(
                  "absolute inset-x-0 flex gap-[var(--vp-space-detail-gap)] cursor-inherit",
                  labelResting ? "top-1/2 -translate-y-1/2 typo-body-m" : "top-0 typo-body-xs",
                  disabled ? "text-disabled-fg" : "text-foreground-secondary"
                )}
              >
                {label}
                {required && <span className="text-foreground-danger">*</span>}
              </label>
            )}
            <input
              ref={setRefs}
              id={inputId}
              disabled={disabled}
              required={required}
              value={value}
              defaultValue={defaultValue}
              onChange={(e) => {
                setInnerFilled(e.target.value !== "")
                onChange?.(e)
              }}
              onFocus={(e) => { setFocused(true); onFocus?.(e) }}
              onBlur={(e) => { setFocused(false); onBlur?.(e) }}
              className={cn(
                // Figma: Title/XS-Subtle (14/20 medium)
                "absolute inset-x-0 bottom-0 w-full h-[20px] bg-transparent typo-title-xs-subtle text-foreground outline-none",
                !label && "top-1/2 -translate-y-1/2",
                "placeholder:text-foreground-tertiary",
                // Caret indicator: Foreground/Success, Foreground/Info on error
                error ? "caret-foreground-info" : "caret-foreground",
                disabled && "cursor-not-allowed text-disabled-fg",
                // Keep the real focus target inside the field, even before the label floats.
                labelResting && "opacity-0",
                className
              )}
              {...props}
            />
          </div>

          {/* Trailing icon — 24px wrapper */}
          {trailingIcon && (
            <span
              className={cn(
                "shrink-0 w-6 h-6 flex items-center justify-center",
                disabled ? "text-disabled-fg" : "text-foreground-secondary"
              )}
            >
              {trailingIcon}
            </span>
          )}
        </div>

        {/* ── Help / error text — gap-[4px] from container ── */}
        {(helpText || error) && (
          <p
            className={cn(
              // Figma: Body/XS (12/20) / px-[14px]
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

TextField.displayName = "VSP_TextField"

export { TextField }
