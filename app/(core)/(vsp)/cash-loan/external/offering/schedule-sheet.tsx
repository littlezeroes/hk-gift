"use client"

/**
 * Bottom sheet "Lịch thanh toán dự kiến" — Figma 1058:49416 (ít kỳ, hug) / 1058:49535 (nhiều kỳ, max height).
 * Mở từ itemList "Lịch thanh toán dự kiến" trên màn Offering.
 */

import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Button } from "@vsp/design-system/components/base/button/button"
import { type Plan, scheduleFor, vnd } from "./data"

export function ScheduleSheet({ open, onClose, plan }: { open: boolean; onClose: () => void; plan: Plan }) {
  const rows = scheduleFor(plan)
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Lịch thanh toán dự kiến"
      onBack={onClose}
      closeIcon="x"
      height={rows.length > 6 ? "max" : "hug"}
    >
      <div className="flex min-h-full flex-col">
        {/* Lịch trả nợ */}
        <div className="mt-[var(--vp-space-stack-lg)] overflow-hidden rounded-16 border border-border bg-background">
          <div className="flex h-[40px] items-center bg-secondary px-[var(--vp-space-card-padding-compact)] typo-caption-m text-foreground">
            <span className="w-[77px]">Kỳ</span>
            <span className="w-[116px]">Ngày đến hạn</span>
            <span className="flex-1 text-right">Dư nợ</span>
          </div>
          {rows.map((r) => (
            <div key={r.no} className="flex items-center px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-md)] typo-body-s text-foreground">
              <span className="w-[77px]">{r.no}</span>
              <span className="w-[116px]">{r.due}</span>
              <span className="flex-1 text-right">{vnd(r.amount)}</span>
            </div>
          ))}
        </div>

        {/* fixedBottom trong sheet: T&C + nút Đóng */}
        <div className="sticky bottom-0 mt-auto flex flex-col bg-background-muted pt-[var(--vp-space-stack-lg)]">
          <p className="py-[var(--vp-space-stack-sm)] typo-body-xs text-foreground-secondary">
            Ngày đến hạn và dư nợ cần thanh toán hằng tháng có thể thay đổi tuỳ theo ngày giải ngân thực tế của khoản vay.
          </p>
          <div className="pt-[var(--vp-space-stack-md)]">
            <Button className="w-full" onClick={onClose}>
              Đóng
            </Button>
          </div>
        </div>
      </div>
    </BottomSheet>
  )
}
