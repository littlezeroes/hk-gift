"use client"

import * as React from "react"
import Link from "next/link"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { ChevronRight } from "../../_icons"
import { cn } from "@core/lib/utils"
import styles from "./home.module.css"

/* Bộ khuôn chung của Home (20/10, research Mobbin: Grab Finance · Forest · Uber One · GoHenry):
 *  A. Khối tài chính — xem home-wallet.tsx (2 số dư chia đôi + dịch vụ ở đáy, kiểu GoPay)
 *  C. RowGroup   — 1 khối nền sub-primary, các dòng ItemListItem: icon 3D · tên · mô tả 1 dòng · nhãn · ›
 *  D. MediaCard  — ảnh trên, tên + 1 dòng mô tả dưới, cùng kích thước trong 1 dải cuộn
 * Giá trị thường là chữ đậm; BrandTag (Badge brand) chỉ dành cho khuyến mãi thật (vd. lãi 0%) để không rối. */

/** Nhãn giá trị/khuyến mãi — Badge DS, màu brand */
export function BrandTag({ children, className }: { children: React.ReactNode; className?: string }) {
  return <Badge className={cn("bg-brand-subtle text-foreground-brand typo-caption-m", className)}>{children}</Badge>
}

/** Khuôn C: khối danh sách (nhịp ItemList DS: py 12 · gap 12 · chevron 20 tertiary).
 * Dòng 1: tên (đủ chiều ngang) · Dòng 2: giá trị (chữ đậm) · mô tả, 1 dòng. Không dùng nhãn màu. */
export type Row = { id: string; icon: React.ReactNode; title: string; sub?: string; value?: string; href?: string | null; todo?: string }
export function RowGroup({ rows, className }: { rows: Row[]; className?: string }) {
  return <div className={cn("mx-[var(--vp-space-item-gap)] rounded-28 bg-background px-[var(--vp-space-card-padding)]", className)}>
    {rows.map((r, i) => {
      const item = <span className={cn("flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-card-padding-compact)]", i < rows.length - 1 && "border-b border-border")}>
        <span className="flex size-[44px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-sub-primary">{r.icon}</span>
        <span className="min-w-0 flex-1 flex flex-col gap-[var(--vp-space-stack-xs)]">
          <span className="typo-title-xs truncate">{r.title}</span>
          {(r.value || r.sub) && <span className="min-w-0 truncate typo-body-s text-foreground-secondary">
            {r.value && <span className="font-semibold text-foreground">{r.value}</span>}{r.value && r.sub && " · "}{r.sub}
          </span>}
        </span>
        <ChevronRight size={20} className="shrink-0 text-foreground-tertiary" />
      </span>
      return r.href
        ? <Link prefetch={false} key={r.id} href={r.href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-14">{item}</Link>
        : <div key={r.id} data-todo={r.todo}>{item}</div>
    })}
  </div>
}

/** Khuôn D: thẻ ảnh — kích thước chuẩn (20/10):
 *  s = rộng 160 · ảnh 4:3 (160×120, xuất 480×360 @3x) — voucher
 *  l = rộng 240 · ảnh 16:9 (240×135, xuất 720×405 @3x) — hệ sinh thái, thưởng & phúc lợi
 * Chữ cố định nhịp: tên tối đa 2 dòng (luôn giữ chỗ 2 dòng) · mô tả 1 dòng · dòng meta luôn giữ chỗ → mọi thẻ cùng chiều cao. */
export function MediaCard({ href, art, title, sub, meta, badge, full, disabled, tear, size = "l", className, tier }: {
  href?: string | null; art: React.ReactNode; title: string; sub?: React.ReactNode; meta?: React.ReactNode; badge?: React.ReactNode; full?: boolean; disabled?: boolean; tear?: boolean; size?: "s" | "l"; className?: string
  /** Hạng 0–4 → data-tier, dùng cho viền gradient theo hạng (styles.rankBorder) */ tier?: number
}) {
  const cls = cn("shrink-0 snap-start overflow-hidden rounded-14 bg-background border border-border flex flex-col aria-disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", full ? "w-full" : size === "s" ? "w-[160px]" : "w-[240px]", tear && size === "s" && !full && styles.tearCut, className)
  const body = <>
    {/* Thẻ s (voucher): ảnh nằm TRONG thẻ — lùi 8px, bo góc riêng (20/10) · thẻ l: ảnh tràn mép trên
     * Figma: ảnh 142×107 (≈4:3, làm tròn để thẻ cao đúng 233) */}
    <span className={cn("block", size === "s" && "p-[var(--vp-space-inline-md)] pb-0")}>
      <span className={cn("relative block w-full overflow-hidden bg-brand-subtle", size === "s" ? "aspect-[142/107] rounded-8" : "aspect-[16/9]")}>
        {art}
        {badge && <span className="absolute right-[var(--vp-space-inline-md)] top-[var(--vp-space-stack-sm)] flex">{badge}</span>}
      </span>
    </span>
    {tear && <span aria-hidden="true" className={styles.ticketTearH} />}
    <span className={cn("min-w-0 flex flex-1 flex-col p-[var(--vp-space-card-padding-compact)]", tear && "pt-[var(--vp-layout-empty-inset)]")}>
      {/* VỊ TRÍ CỐ ĐỊNH (20/10, không bỏ): tên cao cố định (thẻ s hẹp: 2 dòng 40px · thẻ l rộng: 1 dòng 20px, mô tả sát tên)
       * · mô tả 1 dòng (20px) · meta ghim đáy → mọi thẻ trong 1 dải thẳng hàng */}
      <span className={cn("block", size === "s" ? "typo-title-xs h-[40px] line-clamp-2" : "typo-title-s h-[24px] truncate")}>{title}</span>
      <span className="mt-[var(--vp-space-stack-xs)] block h-[20px] typo-body-s text-foreground-secondary truncate">{sub}</span>
      {meta !== undefined && <span className="mt-auto pt-[var(--vp-space-stack-sm)] h-[24px] shrink-0 typo-caption-m text-foreground-secondary flex items-center justify-between gap-[var(--vp-space-inline-md)]">{meta}</span>}
    </span>
  </>
  return href ? <Link prefetch={false} href={href} aria-disabled={disabled || undefined} data-tier={tier} className={cls}>{body}</Link> : <div data-tier={tier} className={cls}>{body}</div>
}

/** Dải cuộn ngang dùng chung cho khuôn A và D */
export function Rail({ children, label, className }: { children: React.ReactNode; label: string; className?: string }) {
  return <div role="group" aria-label={label} tabIndex={0} className={cn("px-[var(--vp-space-card-padding)] scroll-pl-[var(--vp-space-card-padding)] flex gap-[var(--vp-space-inline-md)] overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] focus-visible:outline-none", className)}>{children}</div>
}
