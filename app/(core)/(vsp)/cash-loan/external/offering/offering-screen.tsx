"use client"

/**
 * Màn Offering "Vay nhanh" dùng chung cho 3 biến thể Figma (section 64:215409):
 *   206:75804 không có gói 0% · 206:76452 có gói 0% (đang ở vùng 0%) · 206:76852 có gói 0% (kéo sang offer thường).
 * Spec tương tác: UI spec 64:215418 (Offering/Option3, Slider Specs 64:215511, Tổng dự kiến phải trả 64:215434,
 * kế hoạch trả hàng tháng 64:215946).
 */

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Calendar03Icon, HelpCircleIcon, MoneyBag01Icon } from "@hugeicons/core-free-icons"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { cn } from "@core/lib/utils"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader } from "../_kit/ui"
import { AmountSlider } from "./amount-slider"
import { TenorPicker } from "./tenor-picker"
import { ScheduleSheet } from "./schedule-sheet"
import { REGULAR_RATE, STEPS, makePlan, nearestStepIndex, plansFor, vnd } from "./data"
import styles from "./offering.module.css"

export interface OfferingScreenProps {
  /** số tiền khởi tạo */
  initialAmount: number
  /** hạn mức gói vay 0% — bỏ trống nếu user không có gói 0% */
  zeroMax?: number
  /** kỳ hạn chọn sẵn (mặc định kỳ ngắn nhất) */
  initialMonths?: number
  /** mở sẵn sheet "Lịch thanh toán dự kiến" (state 1058:49416 / 1058:49535) */
  scheduleOpen?: boolean
}

export function OfferingScreen({ initialAmount, zeroMax, initialMonths, scheduleOpen: initialSchedule = false }: OfferingScreenProps) {
  const { go, back } = useFlow()
  const [index, setIndex] = useState(() => nearestStepIndex(initialAmount))
  const [showTip, setShowTip] = useState(true)
  const [totalOpen, setTotalOpen] = useState(false)
  const [scheduleOpen, setScheduleOpen] = useState(initialSchedule)

  const amount = STEPS[index]
  const inZero = zeroMax !== undefined && amount <= zeroMax
  const plans = useMemo(() => plansFor(amount, inZero), [amount, inZero])
  const [months, setMonths] = useState(initialMonths ?? plans[0].months)
  // đổi vùng 0% ↔ thường thì bộ kỳ hạn đổi; giữ lựa chọn nếu còn, không thì chọn kỳ ngắn nhất
  const plan = plans.find((p) => p.months === months) ?? plans[0]

  return (
    // FixedBottom đặt trong children (trước sheet) để overlay của BottomSheet phủ lên CTA
    <Screen bodyClassName="pb-[var(--vp-layout-clearance-action-spacious)]">
      {/* Tooltip "Kéo để chọn số tiền": hiện lần đầu vào màn, chạm bất kỳ đâu để tắt */}
      <div onPointerDownCapture={() => showTip && setShowTip(false)}>
        {/* _[Component] Hero offering */}
        <section className="relative h-[388px] overflow-hidden bg-background shadow-subtle">
          <div aria-hidden className="absolute inset-x-0 top-0 h-[300px]">
            <Image src="/cash-loan/external/offering/hero-bg.png" alt="" fill priority sizes="390px" className="object-cover" />
            <Image
              src="/cash-loan/external/offering/hero-bg-gold.png"
              alt=""
              fill
              sizes="390px"
              className={cn("object-cover transition-opacity duration-300", inZero ? "opacity-100" : "opacity-0")}
            />
          </div>

          <FlowHeader
            background={false}
            title="Vay nhanh"
            className="relative"
            onNav={back}
            trailing={<IconButton icon={HelpCircleIcon} label="Trợ giúp" className="opacity-80" />}
          />

          {/* Amount */}
          <div className="absolute inset-x-0 top-[116px] flex flex-col items-center px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)] text-center">
            {inZero ? (
              <>
                <p className="typo-title-m-subtle text-foreground-warning">Gói vay ưu đãi 0% lãi suất</p>
                <FlipAmount value={amount} className="h-[54px] leading-[54px]" />
                <p className="typo-title-s text-foreground-warning">Dành riêng cho bạn</p>
              </>
            ) : (
              <>
                <p className="typo-title-m text-foreground">Bạn muốn vay</p>
                <FlipAmount value={amount} className="mt-[var(--vp-space-stack-xs)]" />
              </>
            )}
          </div>

          {showTip && !inZero && (
            <div role="tooltip" className="absolute left-1/2 top-[220px] -translate-x-1/2 rounded-6 bg-foreground-secondary px-[var(--vp-space-inline-md)] py-[var(--vp-space-stack-xs)] shadow-tooltip">
              <p className="whitespace-nowrap typo-body-xs text-foreground-white">Kéo để chọn số tiền</p>
              <span aria-hidden className="absolute -bottom-[4px] left-1/2 h-[4px] w-[8px] -translate-x-1/2 bg-foreground-secondary [clip-path:polygon(0_0,100%_0,50%_100%)]" />
            </div>
          )}

          <div className="absolute inset-x-0 top-[248px]">
            <AmountSlider index={index} onChange={setIndex} zeroMax={zeroMax} />
          </div>
        </section>

        {/* Body */}
        <section className="flex flex-col gap-[var(--vp-space-stack-lg)] py-[var(--vp-space-stack-lg)]">
          <h2 className="px-[var(--vp-space-screen-inset)] typo-title-s text-foreground">Kế hoạch trả hằng tháng</h2>
          <TenorPicker plans={plans} selected={plan.months} onSelect={setMonths} />
        </section>

        <ItemList className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-card-padding)]">
          {/* Tổng dự kiến phải trả — bấm để xổ chi tiết (spec 64:215434) */}
          <div className="overflow-hidden rounded-12 bg-background shadow-subtle">
            <ItemListItem
              label="Tổng dự kiến phải trả"
              metadata={vnd(plan.total)}
              prefix={<HugeiconsIcon icon={MoneyBag01Icon} size={24} strokeWidth={1.5} />}
              prefixType="icon"
              onPress={() => setTotalOpen((v) => !v)}
              suffix={
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={20}
                  strokeWidth={1.5}
                  className={cn("text-foreground-tertiary transition-transform duration-200", totalOpen && "-rotate-90")}
                />
              }
              className="px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-card-padding)]"
            />
            {totalOpen && (
              <div className="flex flex-col gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-card-padding-compact)] pb-[var(--vp-space-stack-lg)] typo-body-s text-foreground-secondary">
                <Row label="Số tiền vay" value={vnd(amount)} />
                <Row
                  label={`Tổng lãi dự kiến (${plan.rate}%/tháng)`}
                  value={
                    plan.rate === 0 ? (
                      <span className="flex items-center gap-[var(--vp-space-inline-xs)]">
                        <s className="text-foreground-tertiary">{vnd(makePlan(amount, plan.months, REGULAR_RATE).interest)}</s>
                        {vnd(0)}
                      </span>
                    ) : (
                      vnd(plan.interest)
                    )
                  }
                />
              </div>
            )}
          </div>

          <div className="rounded-12 bg-background shadow-subtle">
            <ItemListItem
              label="Lịch thanh toán dự kiến"
              prefix={<HugeiconsIcon icon={Calendar03Icon} size={24} strokeWidth={1.5} />}
              prefixType="icon"
              showChevron
              onPress={() => setScheduleOpen(true)}
              className="px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-card-padding)]"
            />
          </div>
        </ItemList>
      </div>

      <FixedBottom showHomeIndicator>
        <Button className="w-full" onClick={() => go("ekyc-start")}>
          Mở khoản vay
        </Button>
      </FixedBottom>
      <ScheduleSheet open={scheduleOpen} onClose={() => setScheduleOpen(false)} plan={plan} />
    </Screen>
  )
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)]">
      <span>{label}</span>
      <span className="text-foreground">{value}</span>
    </div>
  )
}

/** Số tiền với animation flip từng chữ số khi đổi giá trị. */
function FlipAmount({ value, className }: { value: number; className?: string }) {
  const prev = useRef(value)
  const up = value >= prev.current
  useEffect(() => {
    prev.current = value
  }, [value])
  const text = vnd(value)
  return (
    <p aria-live="polite" className={cn("typo-heading-l whitespace-nowrap text-foreground", className)}>
      {text.split("").map((ch, i) => (
        <span key={`${text.length - i}-${ch}`} className={/\d/.test(ch) ? (up ? styles.digit : styles.digitDown) : undefined}>
          {ch}
        </span>
      ))}
    </p>
  )
}
