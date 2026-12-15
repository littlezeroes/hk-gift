"use client"

/**
 * Kế hoạch trả hằng tháng — Figma Body › [VSP] Section v2 › Tenor (I206:75804;206:64240), spec 64:215946.
 * - Card = DLS SelectBox (150px, viền brand-secondary + check góc khi chọn), sort theo số kỳ tăng dần, cuộn ngang.
 * - Lớp phủ mờ ở mép còn nội dung để user biết còn cuộn được; bấm mũi tên » / « để cuộn nhanh về cuối / đầu.
 */

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { CircleArrowLeftDoubleIcon, CircleArrowRightDoubleIcon } from "@hugeicons/core-free-icons"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { SelectBox } from "@vsp/design-system/components/composite/select-box/select-box"
import { cn } from "@core/lib/utils"
import { type Plan, vnd } from "./data"
import styles from "./offering.module.css"

export function TenorPicker({
  plans,
  selected,
  onSelect,
}: {
  plans: Plan[]
  selected: number
  onSelect: (months: number) => void
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const measure = () => {
    const el = scroller.current
    if (!el) return
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 })
  }
  useEffect(measure, [plans.length])

  const scrollTo = (where: "start" | "end") => {
    const el = scroller.current
    if (!el) return
    el.scrollTo({ left: where === "start" ? 0 : el.scrollWidth, behavior: "smooth" })
  }

  return (
    <div className="relative w-full">
      <div
        ref={scroller}
        onScroll={measure}
        className={cn("flex snap-x scroll-px-[var(--vp-space-screen-inset)] gap-[var(--vp-space-item-gap-compact)] overflow-x-auto px-[var(--vp-space-screen-inset)] py-[var(--vp-space-detail-gap)]", styles.noScrollbar)}
      >
        {plans.map((p) => {
          const active = p.months === selected
          return (
            <SelectBox
              key={p.months}
              selected={active}
              onSelectedChange={() => onSelect(p.months)}
              className="w-auto min-w-[150px] snap-start gap-[var(--vp-space-inline-xs)]"
            >
              <span className="flex flex-col items-center gap-[var(--vp-space-stack-xs)] text-center text-foreground">
                <span className="flex flex-col items-center">
                  <span className="typo-title-m whitespace-nowrap">{vnd(p.monthly)}</span>
                  <span className="typo-caption-m">x{p.months} kỳ</span>
                </span>
                {p.rate === 0 ? (
                  <span className="relative flex h-[20px] items-center overflow-hidden rounded-full px-[var(--vp-space-inline-md)]">
                    <Image src="/cash-loan/external/offering/badge-gold.jpg" alt="" fill sizes="60px" className="object-cover" />
                    <span className="relative typo-caption-2xs text-foreground-white">Lãi 0%</span>
                  </span>
                ) : (
                  <span className="typo-caption-m text-foreground-tertiary">Lãi {p.rate}%/tháng</span>
                )}
              </span>
            </SelectBox>
          )
        })}
      </div>

      {/* Lớp phủ mờ + mũi tên cuộn nhanh */}
      {!edge.start && (
        <div className="absolute inset-y-0 left-0 flex w-[40px] items-center bg-gradient-to-r from-background to-transparent pl-[var(--vp-space-inline-xs)]">
          <IconButton size="24" icon={CircleArrowLeftDoubleIcon} iconSize={20} strokeWidth={1.5} label="Về đầu danh sách kỳ hạn" onClick={() => scrollTo("start")} className="bg-background text-foreground-brand" />
        </div>
      )}
      {!edge.end && (
        <div className="absolute inset-y-0 right-0 flex w-[40px] items-center justify-end bg-gradient-to-l from-background to-transparent pr-[var(--vp-space-inline-xs)]">
          <IconButton size="24" icon={CircleArrowRightDoubleIcon} iconSize={20} strokeWidth={1.5} label="Xem thêm kỳ hạn" onClick={() => scrollTo("end")} className="bg-background text-foreground-brand" />
        </div>
      )}
    </div>
  )
}
