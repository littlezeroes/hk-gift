"use client"

/* The chosen destination / service inside a large title: "Chuyển tiền [◉ Techcombank ✕]", "Thanh toán [◉ Điện ✕]".
   Drawn as a pill so it reads as a selected value. With `onClear` it ends with an X: tapping it drops the choice and goes
   back to the previous screen (the destination / service picker) — user 2026-11-26 "nút X click vào ra màn trước",
   for Chuyển tiền. VAS passes no `onClear` — user 01/12: bỏ luôn X (PO cắt đổi dịch vụ) — so there it is a static label. The mark sits straight on the pill, no white disc (user 2026-11-26 "bỏ cái màu trắng").
   One component for Chuyển tiền and Thanh toán hóa đơn. */

import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { InlineTextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Cancel01Icon } from "@hugeicons/core-free-icons"
import css from "./quick-transfer.module.css"

export function TitleChoice({ mark, label, onClear, clearLabel }: { /** Image URL of the 32px round mark. */ mark: string; label: string; /** X: back to the previous screen. */ onClear?: () => void; /** Accessible name of the X, e.g. "Bỏ chọn ngân hàng". */ clearLabel?: string }) {
  const content = <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={mark} width={32} height={32} alt="" />
    <span>{label}</span>
    {onClear && <Icon icon={Cancel01Icon} size={20} aria-hidden />}
  </>
  if (!onClear) return <span className={css.titleChoice}>{content}</span>
  return <InlineTextButton type="button" className={css.titleChoice} aria-label={clearLabel ? `${clearLabel}, đang chọn ${label}` : label} onClick={onClear}>{content}</InlineTextButton>
}
