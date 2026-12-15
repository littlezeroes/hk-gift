"use client"

import * as React from "react"
import {
  Gem, Lock, Check, ChevronRight, Banknote, Zap, CreditCard, ShieldCheck, PiggyBank, BadgePercent,
  Fuel, HeartPulse, UtensilsCrossed, ShoppingBag, Palmtree, CalendarHeart,
} from "./_icons"
import { useDC, TIER_INDEX, TIER_FLOOR, tierProgress, toNext } from "./_ui"
import { BrandShell, V2Title } from "./_v2"
import { BENEFITS, BENEFIT_SHORT, tierName, nextTierName, headAt } from "./_content"
import { cn } from "@core/lib/utils"

/* Quyền lợi — layout "Lộ trình hạng" (thang dọc):
 *   Header: tóm tắt 1 dòng (hạng · điểm · còn X điểm) + thanh tiến độ
 *   Thang 4 hạng, cao nhất ở trên, mỗi nút 1 màu hạng (token --tier-N):
 *     · đã qua: ✓ · hạng của bạn: MỞ SẴN, đủ đặc quyền · hạng cao hơn: 🔒 còn X điểm
 *     · mỗi hạng: ngưỡng điểm + 3 điểm nổi bật (cái MỚI/TĂNG so với hạng dưới); chạm để mở đủ danh sách (accordion)
 *   Cuối: Cách xét hạng (tiêu chí có trong tài liệu) */
const ICON: Record<string, typeof Zap> = {
  vay: Banknote, "ung-luong": Zap, "tra-sau": CreditCard, "bao-hiem": ShieldCheck, sltd: PiggyBank, "tc-dac-biet": BadgePercent,
  "van-hanh": Fuel, "suc-khoe": HeartPulse, "an-uong": UtensilsCrossed, "mua-sam": ShoppingBag, "giai-tri": Palmtree, "gan-bo": CalendarHeart,
}
const TIER_BG = ["", "bg-tier-1", "bg-tier-2", "bg-tier-3", "bg-tier-4"]
const IDS = ["ung-luong", "vay", "tra-sau", "sltd", "bao-hiem", "tc-dac-biet", "van-hanh", "an-uong", "mua-sam", "giai-tri", "suc-khoe", "gan-bo"]
const MONTHS = [1, 4, 9, 14, 26]
const get = (id: string) => BENEFITS.find((b) => b.id === id)!
/** 3 quyền lợi nổi bật của hạng t = mới xuất hiện / tăng so với hạng t-1 (ưu tiên phi tài chính — dễ cảm nhận) */
const highlights = (t: number) =>
  IDS.map(get)
    .filter((b) => headAt(b, t) && headAt(b, t) !== headAt(b, t - 1))
    .sort((a, b) => Number(a.group === "Tài chính") - Number(b.group === "Tài chính"))
    .slice(0, 3)

export function JourneyLayout() {
  const { tier, seg } = useDC()
  const base = Math.max(tier, 1)
  const [openTier, setOpenTier] = React.useState<number>(base)

  const summary = (
    <div className="rounded-3xl bg-background/15 px-[var(--vp-space-card-padding)] py-[var(--vp-space-surface-inline-inset)] flex items-center gap-[var(--vp-space-inline-lg)]">
      <span className={cn("size-[44px] shrink-0 rounded-full flex items-center justify-center", TIER_BG[base])}><Gem size={22} /></span>
      <span className="flex-1">
        <span className="block typo-title-m">{tierName(tier)}</span>
        <span className="mt-[var(--vp-space-detail-stack)] block h-[6px] rounded-full bg-background/30 overflow-hidden"><span className="block h-full bg-background" style={{ width: `${Math.max(tierProgress(tier), 4)}%` }} /></span>
        <span className="pt-[var(--vp-space-stack-xs)] block typo-caption-m opacity-90">{TIER_INDEX[tier]} điểm · {tier < 4 ? `còn ${toNext(tier)} lên ${nextTierName(tier)}` : "hạng cao nhất"}</span>
      </span>
    </div>
  )

  return (
    <BrandShell title="Quyền lợi" active="quyen-loi" headerBody={summary}>
      <V2Title title="Lộ trình hạng" sub="Chạm một hạng để xem đủ đặc quyền" />
      <div className="px-[var(--vp-space-card-padding)]">
        {[4, 3, 2, 1].map((t, idx) => {
          const state = t < tier ? "passed" : t === tier ? "current" : "locked"
          const open = openTier === t
          return (
            <div key={t} className="flex gap-[var(--vp-space-inline-lg)]">
              {/* trục thang */}
              <div className="flex flex-col items-center">
                <span className={cn("size-[36px] shrink-0 rounded-full flex items-center justify-center", TIER_BG[t], state === "locked" && "opacity-50")}>
                  {state === "passed" ? <Check size={18} /> : state === "locked" ? <Lock size={16} /> : <Gem size={18} />}
                </span>
                {idx < 3 && <span className={cn("w-[2px] flex-1 my-[var(--vp-space-stack-xs)]", t <= tier + 1 && t - 1 <= tier ? "bg-brand" : "bg-tertiary")} />}
              </div>
              {/* nội dung hạng */}
              <div className={cn("flex-1 mb-[var(--vp-space-stack-md)] rounded-14 border", state === "current" ? "border-border-brand bg-brand-subtle" : "border-border bg-background")}>
                <button type="button" onClick={() => setOpenTier(open ? 0 : t)} className="w-full px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-surface-block-inset)] pb-[var(--vp-space-stack-sm)] flex items-center gap-[var(--vp-space-inline-md)] text-left">
                  <span className="flex-1">
                    <span className="flex items-center gap-[var(--vp-space-inline-sm)]">
                      <span className="typo-title-s">{tierName(t)}</span>
                      {state === "current" && <span className="rounded-full bg-brand text-brand-foreground px-[var(--vp-space-inline-md)] typo-caption-s">Hạng của bạn</span>}
                    </span>
                    <span className="block typo-caption-m text-foreground-secondary">
                      Từ {TIER_FLOOR[t]} điểm{state === "locked" ? ` · còn ${TIER_FLOOR[t] - TIER_INDEX[tier]} điểm` : state === "passed" ? " · đã đạt" : ""}
                    </span>
                  </span>
                  <ChevronRight size={16} className={cn("text-foreground-tertiary transition-transform", open && "rotate-90")} />
                </button>
                {/* 3 điểm nổi bật */}
                {!open && (
                  <div className="px-[var(--vp-space-card-padding-compact)] pb-[var(--vp-space-surface-block-inset)] flex flex-wrap gap-[var(--vp-space-inline-sm)]">
                    {highlights(t).map((b) => (
                      <span key={b.id} className="rounded-full bg-background border border-border px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-gap)] typo-caption-m">
                        {BENEFIT_SHORT[b.id]?.name} <span className="text-foreground-brand">{headAt(b, t)}</span>
                      </span>
                    ))}
                  </div>
                )}
                {/* đủ đặc quyền */}
                {open && (
                  <div className="px-[var(--vp-space-card-padding-compact)] pb-[var(--vp-space-surface-block-inset)]">
                    {IDS.map((id, i) => {
                      const b = get(id)
                      const I = ICON[id] ?? Gem
                      const v = headAt(b, t)
                      const isNew = v && v !== headAt(b, t - 1)
                      return (
                        <div key={id} className={cn("py-[var(--vp-space-stack-sm)] flex items-center gap-[var(--vp-space-item-gap-compact)]", i > 0 && "shadow-[inset_0_1px_0_var(--border)]")}>
                          <I size={16} className={v ? "text-foreground-brand" : "text-foreground-tertiary"} />
                          <span className={cn("flex-1 typo-body-s", !v && "text-foreground-tertiary")}>{BENEFIT_SHORT[id]?.name}</span>
                          <span className={cn("typo-title-xs", !v ? "text-foreground-tertiary" : isNew && t > 1 ? "text-foreground-success" : "")}>{v ?? "—"}</span>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <V2Title title="Cách xét hạng" sub={`Tiêu chí riêng cho ${seg.startsWith("4w") ? "4W" : "2W"} · kỳ xét 3 tháng`} />
      <div className="mx-[var(--vp-space-item-gap)] rounded-14 bg-sub-primary">
        {[
          { label: "Driver Index", value: `${TIER_INDEX[tier]} điểm` },
          { label: "Thâm niên hợp lệ", value: `${MONTHS[tier]} tháng` },
          { label: "Mức hoạt động", value: "22/26 ngày" },
        ].map((m, i) => (
          <div key={m.label} className={cn("px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-card-padding-compact)] flex items-center", i > 0 && "shadow-[inset_0_1px_0_var(--border)]")}>
            <span className="flex-1 typo-body-s">{m.label}</span>
            <span className="typo-title-xs">{m.value}</span>
          </div>
        ))}
      </div>
    </BrandShell>
  )
}
