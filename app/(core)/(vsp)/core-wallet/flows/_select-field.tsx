"use client"

/* Dropdown input: a read-only DLS TextField that opens a picker. The whole field is the tap target (not only its text),
   the chevron is part of it, and `logo` fills the TextField leading slot (state "có logo": bank, provider).
   One component for Chuyển tiền (Ngân hàng) and Thanh toán hóa đơn (Nhà cung cấp, Tổ chức, Tra cứu theo). */

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"

export function SelectField({ label, value, logo, onOpen, openLabel }: { label: string; value: string; /** 24px mark shown before the value. */ logo?: React.ReactNode; /** Omit when there is nothing else to pick: no chevron, not tappable. */ onOpen?: () => void; /** Accessible name of the action, e.g. "Chọn ngân hàng". */ openLabel?: string }) {
  if (!onOpen) return <TextField label={label} aria-label={label} value={value} readOnly leadingIcon={logo} />
  const key = (event: React.KeyboardEvent) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onOpen() } }
  return (
    <div role="button" tabIndex={0} aria-haspopup="dialog" aria-label={`${openLabel ?? label}, đang chọn ${value}`} className="cursor-pointer rounded-[var(--vp-radius-field)] [&_input]:pointer-events-none" onClick={onOpen} onKeyDown={key}>
      <TextField label={label} value={value} readOnly tabIndex={-1} aria-hidden leadingIcon={logo} trailingIcon={<HugeiconsIcon icon={ArrowDown01Icon} size={24} aria-hidden />} />
    </div>
  )
}
