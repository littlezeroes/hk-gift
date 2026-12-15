"use client"
/* Thẻ "Nạp vào Sinh lời" trên màn số tiền mới. Huy 09/12 "nút Bật ngay dùng button primary": FundingSummary DS khoá nút
   secondary trắng (DS-LOCK) → ghép lại từ gốc Card + Button + TextButton, giữ nguyên bố cục/kiểu chữ của FundingSummary
   (cùng data-slot + CSS gốc), chỉ khác: Bật ngay = Button primary màu đen (Huy 09/12, biến màu ở khung bọc earn-offer.module.css); Tắt giữ secondary trắng. */
import type * as React from "react"
import { Card } from "@vsp/design-system/components/composite/card/card"
import { Button } from "@vsp/design-system/components/base/button/button"
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { InformationCircleIcon } from "@hugeicons/core-free-icons"
import "@vsp/design-system/components/composite/funding-summary/funding-summary.css"
import css from "./earn-offer.module.css"

export function EarnOfferCard({ yieldLabel, yieldText, enabled, onEnabledChange, onDetails, head }: {
  yieldLabel: string; yieldText: string; enabled: boolean; onEnabledChange: (next: boolean) => void; onDetails: () => void
  /** Huy 09/12 "combine": số dư (Tài khoản chính ↔ Sinh lời) là dòng chính của thẻ, nằm trên dòng Nạp vào Sinh lời. */
  head?: React.ReactNode
}) {
  /* Huy 09/12 "tách ra 2 cái, như cũ card Nạp vào Sinh lời border xám bg trắng" + "Bật và Tắt cũng không ok": thẻ trắng viền Border,
     Huy 10/12: nút chữ Bật / Tắt nền đen cuối dòng (không Toggle); thẻ xanh khi đã bật; "Xem chi tiết" là icon (i) sau lãi suất (Huy chốt 10/12). */
  return <Card data-funding-summary layout="funding" tone="primary" bordered>
    <div data-earn-toggle>
      <div data-slot="funding-summary-yield" role="group" aria-label="Tùy chọn nạp vào Sinh lời">
        <div className={css.copy}>
          {head}
          {/* Huy 10/12 chốt "Xem chi tiết -> (i)": icon thông tin ngay sau lãi suất, mở sheet Chi tiết; lãi suất + (i) liền một cụm, không rơi xuống dòng riêng. */}
          <p className={css.label}>{yieldLabel} <span className={css.rate}><strong>{yieldText}</strong><IconButton icon={InformationCircleIcon} label="Xem chi tiết Sinh lời" size="24" iconSize={16 /* = --vp-size-icon-sm */} className={css.info} onClick={onDetails} /></span></p>
        </div>
        {/* Huy 10/12 "toggle thành Bật và Tắt button đen": nút chữ nền đen chữ trắng cả hai trạng thái (biến màu nút primary gán ở khung .black). */}
        <span className={css.black}><Button data-slot="funding-summary-action" size="32" variant="primary" motion="none" aria-pressed={enabled} onClick={() => onEnabledChange(!enabled)}>{enabled ? "Tắt" : "Bật"}</Button></span>
      </div>
    </div>
  </Card>
}
