"use client"

/* Large title of a service step: "Thanh toán [◉ Điện]" — the same sentence and the same pill as
   "Chuyển tiền [◉ Techcombank ⌄]" (core-wallet/flows TitleChoice). */

import { getService, type ServiceId } from "../_lib/data"
import { TitleChoice } from "../../core-wallet/flows/_title-choice"
import { serviceArtUrl } from "@vinpay/lib/service-art"

/* Same icon as Lịch sử and Tiện ích (@vinpay/lib/service-art). */
/* Trả sau (VAS3_21) has no art of its own yet: the shared bill art ("bill") until design adds one. */
export const serviceArt = (id: ServiceId) => serviceArtUrl(id === "postpaid" ? "bill" : id)

/** Verb + pill label per service: "Thanh toán [Điện]", "Nạp tiền [Điện thoại]", "Mua [Data]", "Mua [Mã thẻ]". */
const HEADING: Partial<Record<ServiceId, { verb: string; label: string }>> = { topup: { verb: "Nạp tiền", label: "Điện thoại" }, data: { verb: "Mua", label: "Data" }, card: { verb: "Mua", label: "Mã thẻ" } }

/* user 01/12: bỏ luôn X (PO cắt đổi dịch vụ). The pill is a static service label — not tappable, no X, no picker.
   Going back is the header back button only. */
export function ServiceHeading({ service }: { service: ServiceId }) {
  const item = { ...getService(service), ...HEADING[service] }
  return (
    <span className="flex min-h-[40px] items-center gap-[var(--vp-space-inline-md)]">
      <span className="shrink-0 whitespace-nowrap">{item.verb}</span>
      <TitleChoice mark={serviceArt(service)} label={item.label} />
    </span>
  )
}
