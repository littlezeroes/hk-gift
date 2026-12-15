"use client"

import * as React from "react"
import { Gem, Check, X, CalendarClock, ChevronRight } from "./_icons"
import { useDC, TIER_INDEX, TIER_FLOOR, tierProgress, toNext } from "./_ui"
import { V2Title } from "./_v2"
import Link from "next/link"
import { BENEFITS, BENEFIT_SHORT, TIER_NAME, tierName, nextTierName, benefitAt, headAt, seniorityBucket } from "./_content"
import { cn } from "@core/lib/utils"

/* Hạng thành viên (Driver Index · 5 hạng theo Tờ trình 03/10/2026) — gộp vào tab Đặc quyền.
 *   TierHero: glass trên header · TierSections: lộ trình 5 hạng, cách tăng điểm, thâm niên hợp lệ (5 nhóm) */
const METRICS = [
  { label: "Chuyến hoàn thành", value: "312 / tháng", ok: true },
  { label: "Đánh giá trung bình", value: "4,9 ★", ok: true },
  { label: "Tỷ lệ hủy chuyến", value: "6% · cần dưới 5%", ok: false },
  { label: "Ngày hoạt động", value: "22 / 26 ngày", ok: true },
]
const MONTHS = [1, 4, 9, 14, 26]

export function TierHero() {
  const { tier } = useDC()
  const pct = tierProgress(tier)
  return (
    <div className="rounded-3xl bg-background/15 p-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-md)]">
      <div className="flex items-center gap-[var(--vp-space-inline-lg)]">
        <span className="size-[56px] rounded-full bg-background text-foreground-brand flex items-center justify-center"><Gem size={28} /></span>
        <div className="flex-1">
          <p className="typo-title-l">{tierName(tier)}</p>
          <p className="typo-body-s opacity-90">{TIER_INDEX[tier]} điểm Driver Index</p>
        </div>
      </div>
      <div>
        <div className="h-[6px] rounded-full bg-background/30 overflow-hidden"><div className="h-full bg-background" style={{ width: `${Math.max(pct, 4)}%` }} /></div>
        <div className="mt-[var(--vp-space-detail-stack)] flex justify-between typo-caption-m opacity-90">
          <span>{tierName(tier)} · {TIER_FLOOR[tier]}</span>
          <span>{tier < 4 ? `${nextTierName(tier)} · ${TIER_FLOOR[tier + 1]}` : "Hạng cao nhất"}</span>
        </div>
      </div>
      <p className="typo-body-s">
        {tier === 0 ? `Cần thêm ${toNext(0)} điểm để vào hệ thống quyền lợi` : tier < 4 ? `Còn ${toNext(tier)} điểm để lên ${nextTierName(tier)}` : "Bạn đang ở hạng cao nhất"} · kỳ xét đến 31/03
      </p>
    </div>
  )
}

/* Dải hạng gọn 1 dòng (header tab Đặc quyền) → tab Hạng & điểm */
export function TierStripCompact() {
  const { tier, href } = useDC()
  return (
    <Link href={href("/driver-care/home/dac-quyen", { tab: "hang" })} className="block rounded-3xl bg-background/15 px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-card-padding-compact)]">
      <span className="flex items-center gap-[var(--vp-space-item-gap-compact)]">
        <span className="size-[32px] shrink-0 rounded-full bg-background text-foreground-brand flex items-center justify-center"><Gem size={18} /></span>
        <span className="flex-1 typo-title-s">{tierName(tier)} · {TIER_INDEX[tier]} điểm</span>
        <span className="typo-caption-m opacity-90">{tier < 4 ? `còn ${toNext(tier)} → ${nextTierName(tier)}` : "Cao nhất"}</span>
        <ChevronRight size={16} className="opacity-80" />
      </span>
      <span className="mt-[var(--vp-space-item-gap-compact)] block h-[6px] rounded-full bg-background/30 overflow-hidden"><span className="block h-full bg-background" style={{ width: `${Math.max(tierProgress(tier), 4)}%` }} /></span>
    </Link>
  )
}

/* So sánh các hạng — đủ ma trận 13 quyền lợi × 4 hạng (headline), cột hạng hiện tại được tô */
function CompareTable({ pick }: { pick: number }) {
  const { tier } = useDC()
  const ref = React.useRef<HTMLDivElement>(null)
  /* Cuộn ngang tới cột hạng đang chọn */
  React.useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>(`[data-col="${pick}"]`)
    if (el && ref.current) ref.current.scrollTo({ left: Math.max(0, el.offsetLeft - 120), behavior: "smooth" })
  }, [pick])
  return (
    <div ref={ref} className="mx-[var(--vp-space-item-gap)] rounded-14 bg-sub-primary overflow-x-auto">
      <table className="w-full min-w-[520px] text-left">
        <thead>
          <tr>
            <th className="px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-surface-block-inset)] typo-caption-m text-foreground-secondary">Quyền lợi</th>
            {[1, 2, 3, 4].map((t) => (
              <th key={t} data-col={t} className={cn("px-[var(--vp-space-inline-md)] py-[var(--vp-space-surface-block-inset)] typo-caption-m", t === pick ? "text-foreground-brand" : "text-foreground-secondary")}>{tierName(t)}{t === tier ? " · Bạn" : ""}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {BENEFITS.map((b) => (
            <tr key={b.id} className="shadow-[inset_0_1px_0_var(--border)]">
              <td className="px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-surface-block-inset)] typo-caption-m">{BENEFIT_SHORT[b.id]?.name ?? b.label}</td>
              {[1, 2, 3, 4].map((t) => (
                <td key={t} className={cn("px-[var(--vp-space-inline-md)] py-[var(--vp-space-surface-block-inset)] typo-caption-s", t === pick ? "bg-brand-subtle text-foreground" : headAt(b, t) ? "text-foreground-secondary" : "text-foreground-tertiary")}>
                  {headAt(b, t) ?? "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function TierSections() {
  const { tier } = useDC()
  const [pick, setPick] = React.useState(Math.min(tier + 1, 4))
  /* Quyền lợi thay đổi khi lên hạng `pick` (so với hạng ngay dưới) — "thấy trước quyền lợi hạng kế tiếp" */
  const gains = pick === 0 ? [] : BENEFITS.filter((b) => benefitAt(b, pick) && benefitAt(b, pick) !== benefitAt(b, pick - 1))

  return (
    <>
      <V2Title title="Lộ trình hạng" sub="Chạm một hạng để tô cột trong bảng so sánh" />
      <div className="px-[var(--vp-space-card-padding)]">
        <div className="relative grid grid-cols-5">
          <span className="absolute left-[10%] right-[10%] top-[var(--vp-space-stack-lg)] h-[2px] bg-tertiary" />
          <span className="absolute left-[10%] top-[var(--vp-space-stack-lg)] h-[2px] bg-brand" style={{ width: `${(tier / 4) * 80}%` }} />
          {TIER_NAME.map((name, d) => (
            <button key={name} type="button" onClick={() => setPick(d)} className="relative flex flex-col items-center gap-[var(--vp-space-detail-stack)]">
              <span className={cn(
                "size-[32px] rounded-full flex items-center justify-center typo-caption-m",
                d <= tier ? "bg-brand text-brand-foreground" : "bg-tertiary text-foreground-secondary",
                d === pick && "ring-2 ring-offset-2 ring-offset-background ring-border-brand",
              )}>{d === tier ? <Check size={16} /> : d}</span>
              <span className={cn("typo-caption-s text-center leading-[14px]", d === tier ? "text-foreground" : "text-foreground-tertiary")}>{name}</span>
            </button>
          ))}
        </div>
        <p className="mt-[var(--vp-space-stack-md)] typo-body-xs text-foreground-secondary">
          {pick === 0 ? "Không đủ điều kiện: chưa có đặc quyền, chưa áp dụng sản phẩm tín dụng." : pick <= tier ? `${tierName(pick)} · đã mở — xem cột tô màu trong bảng.` : `${tierName(pick)} · ${gains.length} quyền lợi tăng so với hạng dưới — xem cột tô màu.`}
        </p>
      </div>

      <V2Title title="So sánh các hạng" sub="Vuốt ngang để xem đủ" />
      <CompareTable pick={Math.max(pick, 1)} />

      <V2Title title="Cách tăng điểm" sub="Chỉ số tạo nên Driver Index tháng này" />
      <div className="mx-[var(--vp-space-item-gap)] rounded-14 bg-sub-primary">
        {METRICS.map((m, i) => (
          <div key={m.label} className={cn("px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-card-padding-compact)] flex items-center gap-[var(--vp-space-inline-lg)]", i > 0 && "shadow-[inset_0_1px_0_var(--border)]")}>
            <span className={cn("size-[24px] rounded-full flex items-center justify-center", m.ok ? "bg-success-subtle text-foreground-success" : "bg-danger-subtle text-foreground-danger")}>
              {m.ok ? <Check size={14} /> : <X size={14} />}
            </span>
            <span className="flex-1 typo-body-s">{m.label}</span>
            <span className={cn("typo-title-xs", !m.ok && "text-foreground-danger")}>{m.value}</span>
          </div>
        ))}
      </div>
      <p className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)] typo-caption-s text-foreground-tertiary">Tiêu chí riêng cho 2W và 4W — bộ chỉ số minh hoạ, chờ GSM chốt.</p>

      <V2Title title="Thâm niên hợp lệ" />
      <div className="mx-[var(--vp-space-item-gap)] rounded-14 bg-sub-primary p-[var(--vp-space-card-padding-compact)] flex items-center gap-[var(--vp-space-inline-lg)]">
        <span className="size-[40px] rounded-12 bg-brand-subtle flex items-center justify-center"><CalendarClock size={20} className="text-foreground-brand" /></span>
        <span className="flex-1">
          <span className="block typo-title-xs">{MONTHS[tier]} tháng · nhóm {seniorityBucket(MONTHS[tier])}</span>
          <span className="block typo-body-xs text-foreground-secondary">Nhóm: 1–6 tháng · 6 tháng–1 năm · trên 1 · 2 · 3 năm</span>
        </span>
      </div>
    </>
  )
}
