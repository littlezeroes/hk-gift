"use client"

import type { ReactNode } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, InformationCircleIcon, Invoice03Icon } from "@hugeicons/core-free-icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { cn } from "@core/lib/utils"
import { ART } from "./_shared"

/*
 * [Component] Thanh toán dư nợ — Figma 217:46761 (11 states, used in "Danh sách khoản vay" 156:48523).
 * Header strip (decor subtle bg + 80px artwork) → white card: amount row · detail link | inform message · CTA.
 */
export type CardState =
  | "cho-hoan-tat" | "cho-ket-qua" | "chua-den-han" | "den-han" | "da-thanh-toan" | "thanh-toan-mot-phan"
  | "tre-1-ky" | "tre-nhieu-ky" | "da-tat-toan" | "that-bai" | "bi-tu-choi"

type Spec = {
  figma: string
  name: string
  tone: "cyan" | "green" | "rose"
  art: string
  headline: ReactNode
  left: [string, string]
  right?: [string, string, boolean?] // label, value, danger
  detail?: boolean
  inform?: [string, "cyan" | "rose"]
  cta?: [string, "primary" | "secondary"]
}

export const CARD_STATES: Record<CardState, Spec> = {
  "cho-hoan-tat": { figma: "217:46129", name: "Đang phê duyệt - Chờ hoàn tất", tone: "cyan", art: "card-0.webp", headline: "Hồ sơ chờ hoàn tất",
    left: ["Số tiền vay", "12.000.000đ"], right: ["Trả mỗi kỳ · 6 kỳ", "2.440.352đ"], cta: ["Thanh toán ngay", "primary"] },
  "cho-ket-qua": { figma: "217:46209", name: "Đang phê duyệt - Chờ kết quả", tone: "cyan", art: "card-1.webp", headline: "Đang phê duyệt hồ sơ",
    left: ["Số tiền vay", "12.000.000đ"], right: ["Trả mỗi kỳ · 6 kỳ", "2.440.352đ"], inform: ["Khoản vay của bạn đang chờ phê duyệt, vui lòng chờ trong {thời gian}", "cyan"] },
  "chua-den-han": { figma: "217:46273", name: "Chưa đến hạn", tone: "cyan", art: "card-2.webp", headline: "Chưa đến hạn thanh toán",
    left: ["Dư nợ đến hạn", "2.355.300đ"], right: ["Hạn thanh toán", "12/11/2026"], detail: true, cta: ["Thanh toán ngay", "primary"] },
  "den-han": { figma: "217:46342", name: "Đến hạn", tone: "cyan", art: "card-3.webp", headline: "Đến hạn thanh toán hôm nay",
    left: ["Dư nợ đến hạn", "2.355.300đ"], right: ["Hạn thanh toán", "12/11/2026"], detail: true, cta: ["Thanh toán ngay", "primary"] },
  "da-thanh-toan": { figma: "217:46411", name: "Đã thanh toán - Kỳ tiếp theo", tone: "green", art: "card-4.webp", headline: "Đã thanh toán dư nợ",
    left: ["Dư nợ đến hạn", "0đ"], right: ["Hạn thanh toán", "12/12/2026"], detail: true, cta: ["Tất toán khoản vay", "secondary"] },
  "thanh-toan-mot-phan": { figma: "217:46490", name: "Đã thanh toán một phần", tone: "green", art: "card-5.webp",
    headline: <>Đã thanh toán <span className="text-foreground-success">1.000.000đ</span></>,
    left: ["Dư nợ đến hạn", "2.000.000đ"], right: ["Hạn thanh toán", "12/10/2025"], detail: true, cta: ["Thanh toán ngay", "primary"] },
  "tre-1-ky": { figma: "217:46559", name: "Trễ 1 kỳ", tone: "rose", art: "card-6.webp",
    headline: <><span className="text-foreground-danger">Trễ hạn 5 ngày</span> · đã gồm nợ quá hạn</>,
    left: ["Dư nợ quá hạn", "500.000đ"], right: ["Ngày đến hạn", "12/11/2026", true], detail: true, cta: ["Thanh toán ngay", "primary"] },
  "tre-nhieu-ky": { figma: "217:46628", name: "Trễ nhiều kỳ", tone: "rose", art: "card-7.webp",
    headline: <><span className="text-foreground-danger">Trễ hạn 120 ngày</span> · đã gồm nợ quá hạn</>,
    left: ["Dư nợ quá hạn", "2.355.000đ"], right: ["Ngày đến hạn", "12/07/2026", true], detail: true, cta: ["Thanh toán ngay", "primary"] },
  "da-tat-toan": { figma: "217:46697", name: "Đã thanh toán hết", tone: "green", art: "card-8.webp",
    headline: <>Đã thanh toán <span className="text-foreground-success">toàn bộ khoản vay</span></>,
    left: ["Dư nợ còn lại", "0đ"], detail: true },
  "that-bai": { figma: "239:67936", name: "Đăng ký thất bại", tone: "rose", art: "card-9.webp",
    headline: <span className="text-foreground-danger">Đăng ký không thành công</span>,
    left: ["Số tiền vay", "12.000.000đ"], inform: ["Chưa thể hoàn tất đăng ký khoản vay vì {lý do}. Bạn vui lòng thử lại.", "rose"], cta: ["Thanh toán ngay", "primary"] },
  "bi-tu-choi": { figma: "239:68034", name: "Bị từ chối", tone: "rose", art: "card-10.webp",
    headline: <span className="text-foreground-danger">Hồ sơ bị từ chối</span>,
    left: ["Số tiền vay", "12.000.000đ"], inform: ["Hồ sơ vay của bạn không được phê duyệt vì {lý do}", "rose"] },
}

const TONE = { cyan: "bg-brand-subtle", green: "bg-success-subtle", rose: "bg-danger-subtle" } as const

function Figure({ label, value, align = "left", danger }: { label: string; value: string; align?: "left" | "right"; danger?: boolean }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-[var(--vp-space-stack-xs)]", align === "right" && "items-end text-right")}>
      <span className="typo-title-xs-subtle text-foreground-tertiary">{label}</span>
      <span className={cn("typo-title-l truncate", danger ? "text-foreground-danger" : "text-foreground-secondary")}>{value}</span>
    </div>
  )
}

/* Figma geometry: card 370w · rounded 16 · strip h44 px12 py4 (text py8) · body pt16 px12 pb14 gap16 · CTA full width h40 */
export function LoanCard({ state, onDetail, onCta }: { state: CardState; onDetail?: () => void; onCta?: () => void }) {
  const s = CARD_STATES[state]
  return (
    <article className={cn("relative rounded-[var(--vp-radius-card-compact)]", TONE[s.tone])} data-figma={s.figma} aria-label={s.name}>
      <div className="relative h-[44px] px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-xs)]">
        <img src={ART + s.art} alt="" aria-hidden="true" width={80} height={80} decoding="async" fetchPriority="high" className="absolute left-[278px] top-[-16px] size-[80px] object-contain" />
        <p className="relative py-[var(--vp-space-stack-sm)] pr-[calc(var(--vp-space-section-display-gap)_+_var(--vp-space-section-gap))] typo-title-xs-subtle text-foreground truncate">{s.headline}</p>
      </div>
      <div className="relative flex flex-col gap-[var(--vp-space-stack-lg)] rounded-[var(--vp-radius-card-compact)] bg-background px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-surface-inline-inset)] shadow-[0_8px_20px_0_color-mix(in_srgb,var(--color-foreground)_8%,transparent)]">
        <div className="flex w-full items-center justify-between gap-[var(--vp-space-inline-lg)]">
          <Figure label={s.left[0]} value={s.left[1]} />
          {s.right && <Figure label={s.right[0]} value={s.right[1]} align="right" danger={s.right[2]} />}
        </div>
        {s.detail && (
          <button type="button" onClick={onDetail} className="flex w-full items-center gap-[var(--vp-space-inline-lg)] rounded-12 border border-border bg-background px-[var(--vp-space-inline-md)] py-[var(--vp-space-stack-md)] text-left">
            <HugeiconsIcon icon={Invoice03Icon} size={24} strokeWidth={1.5} className="shrink-0 text-foreground" />
            <span className="flex-1 typo-title-s text-foreground truncate">Xem chi tiết khoản vay</span>
            <HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={1.5} className="shrink-0 text-foreground-tertiary" />
          </button>
        )}
        {s.inform && (
          <InformMessage hierarchy="secondary" icon={<HugeiconsIcon icon={InformationCircleIcon} size={20} strokeWidth={1.5} />} body={s.inform[0]} className={s.inform[1] === "rose" ? "bg-danger-subtle" : "bg-brand-subtle"} />
        )}
        {s.cta && (
          <Button variant={s.cta[1]} className="h-[40px] w-full px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]" onClick={onCta}>{s.cta[0]}</Button>
        )}
      </div>
    </article>
  )
}
