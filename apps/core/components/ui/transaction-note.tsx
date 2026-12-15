"use client"

import { CancelCircleSolidIcon } from "./dls-icons"
import * as React from "react"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { cn } from "@core/lib/utils"

/*
 * TransactionNote — VSP DLS molecule (vsp-design-os src/ui/molecules/TransactionNote, Figma KzwbNKTQUkX6xnRSJhx411 · 6621:1460).
 *   container  h 56 · radius 14 · padding 12 × 4 · row padding-y 12 · gap 12: message-02 24 · input (flex) · clear (typing only)
 *   stroke     outfocus Border.Primary 1 · focus / typing Decor.Green 1.5 · error Border.Danger 1.5 (also unfocused) · disabled none
 *   fill       none · outfocus error + disabled Background.Surface.SubPrimary
 *   note       Body/M Foreground.Primary · placeholder Foreground.Tertiary · disabled Foreground.Tertiary
 *   helptext   Body/XS · padding-x 14 · 4 below · Foreground.Secondary | Foreground.Danger
 */

/** message-02 (Figma export): bubble stroke 1.5 + dots stroke 2, two layers because one icon takes one stroke width. */
const MessageBubbleIcon = [["path", { key: "0", stroke: "currentColor", strokeLinejoin: "round", d: "M14.1706 20.3905C18.3536 20.1125 21.6856 16.7332 21.9598 12.4909C22.0134 11.6607 22.0134 10.8009 21.9598 9.9707C21.6856 5.72838 18.3536 2.34913 14.1706 2.07107C12.7435 1.97621 11.2536 1.97641 9.8294 2.07107C5.64639 2.34913 2.31441 5.72838 2.04024 9.9707C1.98659 10.8009 1.98659 11.6607 2.04024 12.4909C2.1401 14.036 2.82343 15.4666 3.62791 16.6746C4.09501 17.5203 3.78674 18.5758 3.30021 19.4978C2.94941 20.1626 2.77401 20.495 2.91484 20.7351C3.05568 20.9752 3.37026 20.9829 3.99943 20.9982C5.24367 21.0285 6.08268 20.6757 6.74868 20.1846C7.1264 19.9061 7.31527 19.7668 7.44544 19.7508C7.5756 19.7348 7.83177 19.8403 8.34401 20.0513C8.8044 20.2409 9.33896 20.3579 9.8294 20.3905C11.2536 20.4852 12.7435 20.4854 14.1706 20.3905Z" }]] as unknown as IconSvgElement
const MessageDotsIcon = [["path", { key: "0", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", d: "M11.9955 11.5H12.0044M15.991 11.5H16M8 11.5H8.00897" }]] as unknown as IconSvgElement

export interface TransactionNoteProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  value: string
  onValueChange: (value: string) => void
  helpText?: string
  /** true or a message (shown as the danger helptext). */
  error?: string | boolean
  /** Clear action while typing. Default true. */
  clearable?: boolean
  wrapperClassName?: string
}

export const TransactionNote = React.forwardRef<HTMLInputElement, TransactionNoteProps>(function TransactionNote(
  { value, onValueChange, helpText, error, disabled = false, clearable = true, wrapperClassName, className, onFocus, onBlur, ...props }, ref,
) {
  const input = React.useRef<HTMLInputElement>(null)
  React.useImperativeHandle(ref, () => input.current as HTMLInputElement)
  const [focused, setFocused] = React.useState(false)
  const isError = !disabled && !!error
  const errorText = typeof error === "string" && !disabled ? error : undefined
  const help = errorText ?? helpText
  const active = focused && !disabled
  const typing = active && value.length > 0
  const helpId = React.useId()
  return <div className={cn("w-full", wrapperClassName)}>
    <div
      onClick={() => input.current?.focus()}
      data-state={disabled ? "disabled" : active ? (typing ? "typing" : "focus") : "outfocus"}
      className={cn(
        "flex h-[56px] items-center gap-[var(--vp-space-inline-lg)] rounded-[var(--radius-14)] px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-xs)] cursor-text transition-[box-shadow] duration-150",
        disabled ? "bg-[var(--sub-primary)] text-foreground-tertiary"
          : isError ? cn("shadow-[inset_0_0_0_1.5px_var(--border-danger)]", !active && "bg-[var(--sub-primary)]")
          : active ? "shadow-[inset_0_0_0_1.5px_var(--decor-green)]"
          : "shadow-[inset_0_0_0_1px_var(--border)]",
      )}
    >
      <span className="relative size-[24px] shrink-0" aria-hidden="true">
        <HugeiconsIcon icon={MessageBubbleIcon} size={24} strokeWidth={1.5} className="absolute inset-0" />
        <HugeiconsIcon icon={MessageDotsIcon} size={24} strokeWidth={2} className="absolute inset-0" />
      </span>
      <input
        ref={input}
        {...props}
        value={value}
        disabled={disabled}
        aria-invalid={isError || undefined}
        aria-describedby={help ? helpId : undefined}
        onChange={e => onValueChange(e.target.value)}
        onFocus={e => { setFocused(true); onFocus?.(e) }}
        onBlur={e => { setFocused(false); onBlur?.(e) }}
        className={cn("min-w-0 flex-1 bg-transparent typo-body-m text-foreground outline-none placeholder:text-foreground-tertiary caret-[var(--field-caret,var(--foreground-success))] disabled:text-foreground-tertiary", className)}
      />
      {clearable && typing && <button type="button" aria-label="Xóa nội dung" onMouseDown={e => e.preventDefault()} onClick={() => { onValueChange(""); input.current?.focus() }} className="flex size-[24px] shrink-0 items-center justify-center text-foreground-tertiary">
        {/* user 2026-11-17: field clear = small solid cancel-circle (DLS), never the outline glyph */}
        <HugeiconsIcon icon={CancelCircleSolidIcon} size={16} strokeWidth={0} />
      </button>}
    </div>
    {help && <p id={helpId} className={cn("mt-[var(--vp-space-stack-xs)] px-[var(--vp-space-surface-inline-inset)] typo-body-xs", disabled ? "text-foreground-tertiary" : errorText ? "text-foreground-danger" : "text-foreground-secondary")}>{help}</p>}
  </div>
})
