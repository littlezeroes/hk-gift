"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import Link from "next/link"
import { RotateCw, ChevronRight } from "lucide-react"
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { optimizedAsset } from "../../optimized-asset"
import type { Rank } from "../../_persona"
import type { RankVisual } from "../../rank-config"

// Màu tên hạng/điểm theo Figma Driver App (171:39886). Dùng class Tailwind để biến màu luôn được xuất ra khi build.
const TONE: Record<Rank, string> = { "Xuất sắc": "text-teal-600", "Tốt": "text-green-700", "Đạt": "text-yellow-600", "Cần cải thiện": "text-orange-500", "Rủi ro": "text-red-500", "Không đủ điều kiện xếp hạng": "text-grey-500" }
/** Ngọc cho 4 hạng có quyền lợi; Rủi ro và Không đủ điều kiện chỉ hiện điểm. */
const GEM_RANKS: Rank[] = ["Xuất sắc", "Tốt", "Đạt", "Cần cải thiện"]

/** Tiêu đề header Trang chủ: "Hạng hiện tại" + tên hạng (thay cho "Driver Care"). */
export function RankTitle({ rank, href, state = "default", onRetry, hint }: { rank: Rank; href: string; state?: string; onRetry?: () => void; hint?: string }) {
  if (state === "loading") return <span aria-busy="true" className="block pr-[calc(var(--vp-layout-rank-gem-width)_+_var(--vp-space-stack-lg))]"><span className="block typo-body-s text-foreground-secondary">Hạng hiện tại</span><Skeleton height={28} width={120} className="mt-[var(--vp-space-detail-gap)] bg-background/70" /></span>
  if (state === "error") return <span className="block pr-[calc(var(--vp-layout-rank-gem-width)_+_var(--vp-space-stack-lg))]"><span className="block typo-body-s text-foreground-secondary">Hạng hiện tại</span>
    <button type="button" onClick={onRetry} className="flex items-center gap-[var(--vp-space-inline-xs)] typo-title-s text-foreground-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><RotateCw size={16} />Chưa tải được · Thử lại</button></span>
  // Chưa có thứ hạng (brief 19/10): chưa đủ dữ liệu xếp hạng → không có ngọc/điểm
  if (state === "none") return <Link prefetch={false} href={href} className="block min-w-0 pr-[calc(var(--vp-layout-rank-gem-width)_+_var(--vp-space-stack-lg))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
    <span className="block typo-body-s text-foreground-secondary">Hạng hiện tại</span>
    <span data-rank-name className="block typo-title-l text-foreground-secondary">Chưa có thứ hạng</span></Link>
  return <Link prefetch={false} href={href} className={`block min-w-0 pr-[calc(var(--vp-layout-rank-gem-width)_+_var(--vp-space-stack-lg))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}>
    <span className="block typo-body-s text-foreground-secondary">Hạng hiện tại</span>
    <span data-rank-name className={`${TONE[rank]} block truncate ${rank.length > 14 ? "typo-title-s" : "typo-title-l"}`}>{rank}</span>
    {hint && <span className="mt-[var(--vp-space-detail-gap)] flex items-center gap-[var(--vp-space-detail-gap)] typo-body-xs text-foreground-secondary"><span className="truncate">{hint}</span><ChevronRight size={14} className="shrink-0" /></span>}
  </Link>
}

/** Ngọc hạng to ở góc phải hero, căn lề phải 16px (Figma 171:39886). Hạng thấp chỉ hiện điểm. */
export function RankGem({ visual, rank, score, href }: { visual: RankVisual; rank: Rank; score: number; href: string }) {
  const gem = GEM_RANKS.includes(rank) && visual.badge
  return <Link prefetch={false} href={href} aria-label={`${score} điểm hạng ${rank}. Xem chi tiết hạng`}
    data-rank-gem className={`absolute right-[var(--vp-space-card-padding)] top-[calc(var(--vp-space-section-group-gap)_+_var(--vp-space-detail-stack))] flex size-[var(--vp-layout-rank-gem-width)] items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}>
    {gem && <img decoding="async" src={driverAsset(optimizedAsset(visual.badge!))} alt="" className="absolute inset-0 size-full object-contain" />}
    <span className={`${TONE[rank]} relative ${gem ? "typo-heading-m" : "typo-heading-l"} tabular-nums`}>{score}</span>
  </Link>
}
