"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import * as React from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { useDC } from "../../_ui"
import { DEALS, BENEFIT_DESC, perkAt } from "../../_content"
import { perkImage, liveAt, isFin } from "../_shared"
import { cn } from "@core/lib/utils"
import { SafeImg } from "./home-states"

const VOUCHER_DEFAULT = "/driver-care/visuals/voucher-default.webp"

/* Voucher dùng chung cho Home 4 và màn "Xem tất cả":
 *   = quyền lợi theo hạng đang dùng được + voucher đối tác (DEALS, ảnh riêng từng deal). Chỉ voucher active.
 *   Thẻ: viền, ảnh lớn, tên + mức. Chạm → sheet chi tiết → "Dùng ngay". Không HSD. */
export type Voucher = { id: string; name: string; value: string; image: string; desc: string }
/* Lượt mỗi tháng — minh hoạ, chờ PO xác nhận */
const LEFT: Record<string, string> = { "phieu-an": "2 lượt mỗi tháng", vincom: "1 lượt mỗi quý", phim: "1 vé mỗi quý" }

export function useVouchers(): Voucher[] {
  const { tier, phase } = useDC()
  const fresh = useSearchParams().get("visual") === "fresh"
  const items: Voucher[] = [
    ...liveAt(tier, phase).filter((p) => !isFin(p)).map((p) => ({ id: p.id, name: p.name, value: perkAt(p, tier) ?? "", image: perkImage(p), desc: BENEFIT_DESC[p.of] })),
    ...DEALS.map((d) => ({ id: `deal-${d.subcat}-${d.label}`, name: d.label, value: d.sub, image: d.image, desc: d.sub })),
  ]
  return fresh ? items.map(v => ({ ...v, image: v.image.replace("/visuals/gsm-v6/voucher/", "/visuals/fresh-home/voucher/") })) : items
}

export function VoucherCard({ v, onOpen, full, airy = false }: { v: Voucher; onOpen: (v: Voucher) => void; full?: boolean; airy?: boolean }) {
  return (
    <button type="button" onClick={() => onOpen(v)} className={cn("bg-background overflow-hidden flex flex-col text-left", airy ? "rounded-28" : "rounded-14 border border-border", full ? "w-full" : "w-[200px]")}>
      <SafeImg decoding="async" src={driverAsset(v.image)} fallbackSrc={VOUCHER_DEFAULT} alt="" className={cn("h-[112px] w-full object-cover", airy ? "bg-background rounded-14" : "bg-brand-subtle")} />
      <span className="px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-surface-block-inset)] pb-[var(--vp-space-stack-md)] flex flex-col gap-[var(--vp-space-stack-xs)]">
        <span className={cn("typo-title-xs", (full || airy) ? "line-clamp-2 min-h-[36px]" : "line-clamp-1")}>{v.name}</span>
        <span className={cn("typo-caption-m line-clamp-1", airy ? "text-foreground-secondary" : "text-foreground-brand")}>{v.value}</span>
      </span>
    </button>
  )
}

export function VoucherSheet({ open, onClose }: { open: Voucher | null; onClose: () => void }) {
  return (
    <BottomSheet open={!!open} onClose={onClose} title={open?.name}>
      {open && (
        <div className="flex flex-col gap-[var(--vp-space-stack-md)] pb-[calc(var(--vp-layout-tab-bar)_+_var(--vp-space-section-group-gap))]">{/* chừa chỗ cho thanh tab nổi */}
          <SafeImg decoding="async" src={driverAsset(open.image)} fallbackSrc={VOUCHER_DEFAULT} alt="" className="h-[140px] w-full rounded-14 object-cover bg-brand-subtle" />
          <p className="typo-title-s text-foreground-brand">{open.value}</p>
          <p className="typo-body-s text-foreground-secondary">{open.desc}</p>
          <div className="rounded-14 bg-sub-primary px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-surface-block-inset)] flex flex-col gap-[var(--vp-space-stack-xs)] typo-caption-m">
            <span>Lượt: {LEFT[open.id] ?? "không giới hạn trong tháng"}</span>
            <span>Cách dùng: bấm "Dùng ngay", đưa mã cho nhân viên hoặc áp dụng khi thanh toán</span>
          </div>
          <Button variant="primary" size="48" className="w-full">Dùng ngay</Button>
        </div>
      )}
    </BottomSheet>
  )
}
