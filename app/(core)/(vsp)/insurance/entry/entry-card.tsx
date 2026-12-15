"use client"

import Image from "next/image"
import { useState } from "react"
import { InformationCircleIcon } from "@hugeicons/core-free-icons"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { Icon } from "../_ui"
import { Button } from "@vsp/design-system/components/base/button/button"
import { cn } from "@core/lib/utils"

/* Entry point Bảo hiểm trên Trang chủ ví — Figma handoff 2082:35904 "[Screen] Home/2", card I2082:35905;393:56357.
   Card trắng viền Decor/Green (ring trong, không chiếm chỗ), radius 20, đệm 12 theo luật card (chữ ở trục 34); nội dung 225px (Title/S 16 + Body/S), Button 32 "Khám phá ngay";
   ảnh khiên 80 trên nền tròn mờ. Trang chủ ví thuộc team khác nên export component để họ gắn vào; bấm card/nút → /insurance. */
export function InsuranceEntryCard({ onExplore, className }: { onExplore: () => void; className?: string }) {
  return <section aria-label="Bảo hiểm TNDS" className={cn("rounded-[var(--vp-radius-card-medium)] ring-1 ring-inset ring-decor-green bg-background p-[var(--vp-space-card-padding-compact)] flex items-center justify-between gap-[var(--vp-space-inline-md)]", className)}>
    <div className="w-[225px] flex flex-col gap-[var(--vp-space-stack-sm)]">
      <div className="flex flex-col gap-[var(--vp-space-stack-xs)]">
        <p className="[font-family:var(--vp-type-title-s-family)] [font-size:var(--vp-type-title-s-size)] [line-height:var(--vp-type-title-s-line-height)] [font-weight:var(--vp-type-title-s-weight)] [letter-spacing:var(--vp-type-title-s-letter-spacing)]">An tâm cùng bảo hiểm TNDS</p>
        <p className="[font-family:var(--vp-type-body-s-family)] [font-size:var(--vp-type-body-s-size)] [line-height:var(--vp-type-body-s-line-height)] [font-weight:var(--vp-type-body-s-weight)] [letter-spacing:var(--vp-type-body-s-letter-spacing)]">Mua đơn giản chỉ vài bước, hiệu lực như mua trực tiếp</p>
      </div>
      <Button variant="primary" size="32" className="self-start" onClick={onExplore}>Khám phá ngay</Button>
    </div>
    <div className="relative size-[80px] shrink-0 mb-[var(--vp-space-stack-sm)]" aria-hidden>
      <Image src="/insurance/misc/entry-shield-glow.svg" alt="" width={80} height={80} className="absolute inset-0 size-[80px]" />
      <Image src="/insurance/misc/entry-shield.png" alt="" width={146} height={146} className="absolute left-[3px] top-[8px] w-[73px] h-[64px] object-cover object-top" />
    </div>
  </section>
}

/* Ô gắn vào Home ví thật (/ui-templates/sumeria/vsp?homeSlot=…, slide đầu của dải gợi ý ngay dưới thẻ ví — Figma 2082:35904).
   "insurance" = card · "insurance-error" = PRD 8.3 đọc ví lỗi → báo tại khu vực + Thử lại (Thử lại hiện lại card).
   Bấm Khám phá ngay: Home đang nhúng trong /insurance/entry → báo trang cha kiểm level ví; mở riêng → vào thẳng /insurance. */
export const INSURANCE_ENTRY_MESSAGE = "vsp:insurance-entry"
export function InsuranceHomeSlot({ slot, className }: { slot: "insurance" | "insurance-error"; className?: string }) {
  const [error, setError] = useState(slot === "insurance-error")
  const explore = () => {
    if (window.parent !== window) window.parent.postMessage({ type: INSURANCE_ENTRY_MESSAGE }, window.location.origin)
    else window.location.assign("/insurance")
  }
  return error
    ? <InformMessage className={className} hierarchy="error" icon={<Icon icon={InformationCircleIcon} size={20} />} body="Chưa tải được thông tin ví" actionLabel="Thử lại" onAction={() => setError(false)} />
    : <InsuranceEntryCard className={className} onExplore={explore} />
}
