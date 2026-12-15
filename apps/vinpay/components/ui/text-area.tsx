"use client"

import * as React from "react"
import { cn } from "@vinpay/lib/utils"

/*
 * VSP_TextArea
 * Figma DLS: KzwbNKTQUkX6xnRSJhx411 → page "Text Area" (5153:27418)
 *   Component set "[VSP] TextArea" 5153:27892 (no Brand variant → brand via tokens)
 *   5153:27893 outfocus · 5153:27906 focus · 5153:27919 typing · 5153:27932 filled
 *   5153:27943 filled disabled · 5153:27954 focus+error · 5153:27965 typing+error
 *
 * Floating label (Figma outfocus): empty + unfocused → label rests at Body/M.
 *
 * Tokens (Figma variable → token class):
 *   Container border default  → Border/Primary             → border-border           [1px]
 *   Container border focus    → Border/Primary             → border-border           [1.5px]
 *   Container border error    → Border/Danger              → border-danger           [1.5px]
 *   Container border disabled → Border/Secondary           → border-border-secondary
 *   Container bg disabled     → Background/Surface/Secondary → bg-secondary
 *   Container min-height      → 120px
 *   Container radius          → 12px                       → rounded-12
 *   Container padding         → px-[14px] py-[10px]
 *
 *   Label (small)             → Foreground/Secondary · Body/XS → typo-body-xs
 *   Label (resting)           → Foreground/Secondary · Body/M  → typo-body-m
 *   Textarea text             → Foreground/Primary · Title/XS-Subtle → typo-title-xs-subtle
 *   Placeholder               → Foreground/Tertiary
 *   Caret indicator           → Foreground/Success (error: Foreground/Info)
 *   Disabled text             → Disabled/Foreground       → text-disabled-fg
 *   Helptext (normal)         → Foreground/Secondary · Body/XS
 *   Helptext (error)          → Foreground/Danger         → text-foreground-danger
 *   Character count           → Body/XS / text-foreground-secondary / right-aligned
 */

export interface TextAreaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  /** Floating label above the textarea */
  label?: string
  /** Helper text shown below the field */
  helpText?: string
  /** Error message — activates error state (overrides helpText) */
  error?: string
  /** Controlled value */
  value?: string
  /** Change handler */
  onChange?: (value: string) => void
  /** Maximum character count (enables counter display) */
  maxLength?: number
  /** Number of visible rows */
  rows?: number
  /** Wrapper div className */
  wrapperClassName?: string
}

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label,
      helpText,
      error,
      value,
      onChange,
      disabled,
      placeholder,
      maxLength,
      rows = 4,
      className,
      wrapperClassName,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const textareaRef = React.useRef<HTMLTextAreaElement | null>(null)
    const setRefs = React.useCallback(
      (el: HTMLTextAreaElement | null) => {
        textareaRef.current = el
        if (typeof ref === "function") ref(el)
        else if (ref) ref.current = el
      },
      [ref]
    )
    const [focused, setFocused] = React.useState(false)
    const [innerFilled, setInnerFilled] = React.useState(
      () => props.defaultValue != null && String(props.defaultValue) !== ""
    )
    const charCount = value?.length ?? 0
    const filled = value !== undefined ? value !== "" : innerFilled
    // Figma outfocus — empty + unfocused → label rests at Body/M
    const labelResting = !!label && !focused && !filled

    return (
      <div className={cn("w-full", wrapperClassName)}>
        {/* ── Container ── */}
        <div
          onClick={() => !disabled && textareaRef.current?.focus()}
          className={cn(
            "w-full min-h-[120px] rounded-12 border",
            "flex flex-col px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]",
            "transition-colors duration-150",
            // Border states (priority: error > focus > disabled > default)
            error
              ? "border-[1.5px] border-danger"
              : focused
              ? "border-[1.5px] border-border"
              : disabled
              ? "border-border-secondary bg-secondary"
              : "border-border",
            disabled ? "cursor-not-allowed" : "cursor-text"
          )}
        >
          {/* Label */}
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

          {/* Textarea — gap-[2px] from label */}
          <textarea
            ref={setRefs}
            value={value}
            onChange={(e) => {
              setInnerFilled(e.target.value !== "")
              onChange?.(e.target.value)
            }}
            onFocus={(e) => { setFocused(true); onFocus?.(e) }}
            onBlur={(e) => { setFocused(false); onBlur?.(e) }}
            disabled={disabled}
            placeholder={placeholder}
            maxLength={maxLength}
            rows={rows}
            className={cn(
              "w-full bg-transparent typo-title-xs-subtle text-foreground outline-none",
              "placeholder:text-foreground-tertiary",
              error ? "caret-foreground-info" : "caret-foreground",
              "resize-y mt-[var(--vp-space-detail-gap)]",
              disabled && "cursor-not-allowed text-disabled-fg resize-none",
              // Label resting → keep textarea focusable but hidden
              labelResting && "sr-only",
              className
            )}
            {...props}
          />
        </div>

        {/* ── Footer: help/error text + character count ── */}
        <div className="flex items-start justify-between mt-[var(--vp-space-stack-xs)] px-[var(--vp-space-surface-inline-inset)]">
          {(helpText || error) ? (
            <p
              className={cn(
                "typo-body-xs flex-1",
                error
                  ? "text-foreground-danger"
                  : disabled
                  ? "text-disabled-fg"
                  : "text-foreground-secondary"
              )}
            >
              {error ?? helpText}
            </p>
          ) : (
            <span />
          )}

          {maxLength !== undefined && (
            <span className="typo-body-xs text-foreground-secondary shrink-0 ml-[var(--vp-space-inline-md)]">
              {charCount}/{maxLength}
            </span>
          )}
        </div>
      </div>
    )
  }
)

TextArea.displayName = "VSP_TextArea"

export { TextArea }
