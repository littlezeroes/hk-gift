"use client"

/**
 * "Tên gợi nhớ" sheet for a saved bill or a saved phone number.
 * Figma: bill 40018622:28215 (empty) · 28218 (over the limit) · 28216 (filled);
 *        phone 28408 · 28412 · 28416 (title "Tên gợi nhớ" — user 2026-11-26: header is not the phone number; plus the red "Xóa số điện thoại" link).
 * Rules (PRD Lưu hóa đơn / số điện thoại): at most 35 characters, Latin letters, digits and spaces; trimmed on
 * save; clearing an existing nickname is allowed (saves "" = remove). Longer / invalid text → red field + red
 * helper, "Lưu" disabled until fixed.
 *
 * API
 *   <NicknameSheet
 *     variant?: "bill" | "phone" = "bill"
 *     title?: string                 default "Tên gợi nhớ" (bill and phone)
 *     initialValue?: string          nickname currently saved ("" when none)
 *     draftValue?: string            text already typed when the sheet opens (catalog states filled / over the limit)
 *     onSave: (nickname: string) => void     trimmed value; "" means remove the nickname
 *     onDelete?: () => void          phone variant: tap on "Xóa số điện thoại" (open DeletePhoneDialog above the sheet)
 *     onClose: () => void
 *     saveError?: string             the save call failed: the sheet stays, the message shows under the field (PRD)
 *     keyboard?: boolean = true      iOS keyboard under the sheet, as in Figma
 *   />
 *   NICKNAME_DRAFT.{ billFilled, phoneFilled, overLimit }   the Figma sample texts for `draftValue`
 */

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Delete02Icon, Edit02Icon } from "@hugeicons/core-free-icons"
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { HistoryKeyboard } from "../../core-wallet/flows/_history-keyboard"
import { NICKNAME_MAX, validateNickname } from "../_lib/data"
import { VasSheet } from "./vas-sheet"

export const NICKNAME_DRAFT = {
  billFilled: "Tiền nhà Quận 1",
  phoneFilled: "Huy Kiều",
  /** More than NICKNAME_MAX (35) characters → error state. */
  overLimit: "Huy Kiều" + "u".repeat(100),
} as const

export interface NicknameSheetProps {
  variant?: "bill" | "phone"
  title?: string
  initialValue?: string
  draftValue?: string
  onSave: (nickname: string) => void
  /** Saving a new item: the nickname is optional, so "Lưu" works with an empty field. */
  allowEmpty?: boolean
  onDelete?: () => void
  onClose: () => void
  keyboard?: boolean
  /** Save failed (API error): inline error under the field; the sheet stays open and the nickname is unchanged. */
  saveError?: string
}

/** Pen that opens the "Tên gợi nhớ" sheet — next to a bill's name (Chi tiết hóa đơn, Quản lý hóa đơn, VAS Home).
 *  Compact DLS IconButton (24 target) with the glyph at --vp-size-icon-md (20), like the secondary icons in wallet rows
 *  (user 01/12: "icon tên gợi nhớ icon size to quá"). Not WalletIconButton: its glyph lacks data-custom-size, so the DS rule
 *  [data-slot="icon-button-glyph"]:not([data-custom-size]) always draws it at icon-lg (24) whatever iconSize says. */
export function NicknameEditButton({ hasName, onPress, className }: { hasName: boolean; onPress: (event: React.MouseEvent<HTMLButtonElement>) => void; className?: string }) {
  return <IconButton icon={Edit02Icon} size="24" iconSize={20} label={hasName ? "Sửa tên gợi nhớ" : "Thêm tên gợi nhớ"} className={className} onClick={onPress} />
}

export function NicknameSheet({ variant = "bill", title, initialValue = "", draftValue, onSave, onDelete, onClose, keyboard = true, allowEmpty = false, saveError }: NicknameSheetProps) {
  const [value, setValue] = React.useState(draftValue ?? initialValue)
  const field = React.useRef<HTMLInputElement>(null)
  /* The browser may already have focused the field from the server HTML (autofocus) before React attached its
     handlers; re-focus so the DLS TextField enters its focused state (floating label, brand border). */
  React.useEffect(() => { const input = field.current; if (!input) return; input.blur(); input.focus({ preventScroll: true }) }, [])

  const check = validateNickname(value)
  const trimmed = value.trim()
  /* Empty is a valid save only when there is a nickname to remove. */
  const canSave = check.ok && (allowEmpty || (trimmed !== initialValue.trim() && (trimmed !== "" || initialValue.trim() !== "")))
  const helper = `Tối đa ${NICKNAME_MAX} ký tự`
  const save = () => { if (canSave) onSave(trimmed) }
  const onKey = (key: string) => setValue(current => (key === "delete" ? current.slice(0, -1) : current + key))

  return (
    /* The keyboard carries its own home indicator: hide the sheet's. */
    <VasSheet title={title ?? "Tên gợi nhớ"} onClose={onClose} className={keyboard ? "[&>div:last-child]:hidden" : undefined}>
      <div data-nickname-sheet={variant} className="flex flex-col pt-[var(--vp-space-stack-lg)]">
        <TextField
          ref={field}
          label="Tên gợi nhớ"
          placeholder="Nhập tên gợi nhớ"
          value={value}
          onChange={event => setValue(event.target.value)}
          onKeyDown={event => { if (event.key === "Enter") save() }}
          helpText={helper}
          error={check.ok ? saveError : check.error ?? helper}
          autoComplete="off"
          autoFocus
          enterKeyHint="done"
          /* Clear = the DS TextField's own solid clear (ClearIcon), never an outline X drawn here (user 2026-11-26). */
          onClear={() => { setValue(""); field.current?.focus({ preventScroll: true }) }}
        />
        {variant === "phone" && onDelete && (
          <TextButton size="24" className="mt-[var(--vp-space-section-gap)] self-start text-foreground-danger active:text-foreground-danger" leftIcon={<HugeiconsIcon icon={Delete02Icon} size={20} strokeWidth={1.5} aria-hidden />} onClick={onDelete}>
            Xóa số điện thoại
          </TextButton>
        )}
        <Button variant="primary" motion="none" className="mt-[var(--vp-space-section-gap)] w-full" disabled={!canSave} onClick={save}>Lưu</Button>
        {keyboard && (
          <div className="relative -mx-[var(--vp-space-screen-inset)] mt-[var(--vp-space-stack-lg)] h-[var(--vp-layout-text-keyboard)] shrink-0" onMouseDown={event => event.preventDefault()}>
            <HistoryKeyboard onKey={onKey} onSubmit={save} onAccessory={() => undefined} />
          </div>
        )}
      </div>
    </VasSheet>
  )
}
