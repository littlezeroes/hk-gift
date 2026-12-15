"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Gem, Lock, ChevronRight } from "../_icons"
import { useDC, TIER_INDEX, TIER_FLOOR, tierProgress, toNext } from "../_ui"
import { Icon3D, SUB_ICON_3D } from "../_dc"
import { PERKS, DEALS, SUBS, PHASE_LABEL, tierName, perkAt, perkLive, perkGroup, bacTaiXanh, reached, type Perk, type Phase } from "../_content"
import { cn } from "@core/lib/utils"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* Khối dùng chung cho 3 phương án cấu trúc (A: một trang · B: 3 tab theo nhu cầu · C: thẻ thành viên).
 * Cùng dữ liệu PERKS (ma trận Tờ trình mục 4 × lộ trình mục 5), chỉ khác cách sắp xếp. */
export const TIER_BG = ["bg-tertiary", "bg-tier-1", "bg-tier-2", "bg-tier-3", "bg-tier-4"]
const CTA: Record<string, string> = { "ung-luong": "Ứng ngay", "vay-nhanh": "Xem hạn mức", "tra-sau": "Mua trả sau", "vi-lai": "Bật sinh lãi" }
const LEFT: Record<string, string> = { "phieu-an": "Còn 2", vincom: "Còn 1", phim: "Còn 1" }

export const isFin = (p: Perk) => perkGroup(p) === "Tài chính"
/** Quyền lợi của hạng t đã ra mắt ở mốc phase */
export const liveAt = (t: number, phase: Phase) => PERKS.filter((p) => perkAt(p, t) && perkLive(p, phase))
export const soonAt = (t: number, phase: Phase) => PERKS.filter((p) => perkAt(p, t) && !perkLive(p, phase))
/** Quyền lợi MỚI khi lên hạng t+1 */
export const freshAt = (t: number) => (t >= 4 ? [] : PERKS.filter((p) => perkAt(p, t + 1) && !perkAt(p, t)))

/* Dải hạng — luôn thấy hạng · điểm · còn bao nhiêu. size: band (to) | strip (1 dòng) */
export function TierBand({ size = "band", to }: { size?: "band" | "strip"; to?: string }) {
  const { tier, href } = useDC()
  const link = to ?? href("/driver-care/hang")
  if (size === "strip") {
    return (
      <Link href={link} className={cn("mx-[var(--vp-space-item-gap)] rounded-full pl-[var(--vp-space-inline-sm)] pr-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-detail-stack)] flex items-center gap-[var(--vp-space-inline-md)]", TIER_BG[tier])}>
        <span className="size-[28px] rounded-full bg-background/25 flex items-center justify-center"><Gem size={16} /></span>
        <span className="flex-1 typo-caption-m">{tierName(tier)} · {TIER_INDEX[tier]} điểm</span>
        <span className="typo-caption-m opacity-90">{tier < 4 ? `còn ${toNext(tier)} điểm lên hạng` : "hạng cao nhất"}</span>
        <ChevronRight size={14} />
      </Link>
    )
  }
  return (
    <Link href={link} className={cn("block rounded-28 px-[var(--vp-space-card-padding)] py-[var(--vp-space-surface-inline-inset)] shadow-soft", TIER_BG[tier])}>
      <span className="flex items-center gap-[var(--vp-space-item-gap-compact)]">
        <span className="size-[40px] rounded-full bg-background/25 flex items-center justify-center"><Gem size={22} /></span>
        <span className="flex-1">
          <span className="block typo-title-m">{tierName(tier)}</span>
          <span className="block typo-caption-m opacity-90">{TIER_INDEX[tier]} điểm · xét đến 31/03</span>
        </span>
        <ChevronRight size={18} />
      </span>
      <span className="mt-[var(--vp-space-item-gap-compact)] block h-[6px] rounded-full bg-background/30 overflow-hidden"><span className="block h-full bg-background" style={{ width: `${Math.max(tierProgress(tier), 4)}%` }} /></span>
      <span className="pt-[var(--vp-space-detail-stack)] block typo-caption-m opacity-90">{tier < 4 ? `Còn ${toNext(tier)} điểm lên ${tierName(tier + 1)}` : "Bạn đang ở hạng cao nhất"}</span>
    </Link>
  )
}

/* Dòng quyền lợi có nút hành động — "thấy là dùng được" */
export function PerkRow({ p, first }: { p: Perk; first?: boolean }) {
  const { tier } = useDC()
  return (
    <div className={cn("px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-surface-block-inset)] flex items-center gap-[var(--vp-space-inline-lg)]", !first && "shadow-[inset_0_1px_0_var(--border)]")}>
      <Icon3D src={p.icon} size={36} />
      <span className="flex-1 min-w-0">
        <span className="block typo-title-xs">{p.name}</span>
        <span className="block typo-caption-m text-foreground-secondary">{perkAt(p, tier)}{LEFT[p.id] ? ` · ${LEFT[p.id]}` : ""}</span>
      </span>
      <Button variant="secondary" size="32">{CTA[p.id] ?? "Dùng"}</Button>
    </div>
  )
}

/* Ô tài chính 2 cột — tên · mức ở hạng của bạn */
export function MoneyTile({ p }: { p: Perk }) {
  const { tier } = useDC()
  return (
    <button type="button" className="rounded-14 bg-sub-primary p-[var(--vp-space-card-padding-compact)] flex flex-col items-start gap-[var(--vp-space-detail-stack)] text-left">
      <Icon3D src={p.icon} size={36} />
      <span className="typo-title-xs">{p.name}</span>
      <span className="-mt-[var(--vp-space-stack-xs)] typo-caption-m text-foreground-secondary">{perkAt(p, tier)}</span>
    </button>
  )
}

/* "Sắp có" — gộp 1 dòng thay vì rải thẻ mờ khắp màn */
export function SoonLine({ items }: { items: Perk[] }) {
  if (!items.length) return null
  const dates = [...new Set(items.map((p) => (p.from ? PHASE_LABEL[p.from].replace("+", "") : null)).filter(Boolean))]
  return (
    <p className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-md)] typo-caption-m text-foreground-tertiary">
      Sắp có thêm {items.length} quyền lợi{dates.length ? ` · từ ${dates[0]}` : ""}: {items.slice(0, 3).map((p) => p.name).join(", ")}{items.length > 3 ? "…" : ""}
    </p>
  )
}

/* Lên hạng kế mở thêm */
export function NextTier({ to }: { to?: string }) {
  const { tier, href } = useDC()
  const fresh = freshAt(tier)
  if (tier >= 4 || !fresh.length) return null
  return (
    <Link href={to ?? href("/driver-care/hang")} className="mx-[var(--vp-space-item-gap)] block rounded-28 overflow-hidden bg-sub-primary">
      <span className={cn("px-[var(--vp-space-card-padding)] py-[var(--vp-space-card-padding-compact)] flex items-center gap-[var(--vp-space-item-gap-compact)]", TIER_BG[tier + 1])}>
        <span className="size-[32px] rounded-full bg-background/25 flex items-center justify-center"><Lock size={16} /></span>
        <span className="flex-1">
          <span className="block typo-title-xs">Lên {tierName(tier + 1)} mở thêm {fresh.length} quyền lợi</span>
          <span className="block typo-caption-m opacity-90">Còn {TIER_FLOOR[tier + 1] - TIER_INDEX[tier]} điểm</span>
        </span>
        <ChevronRight size={16} />
      </span>
      <span className="px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)] flex items-center gap-[var(--vp-space-inline-md)]">
        {fresh.slice(0, 5).map((p) => <Icon3D key={p.id} src={p.icon} size={32} />)}
        <span className="flex-1 pl-[var(--vp-space-inline-xs)] typo-caption-m text-foreground-secondary">{fresh.slice(0, 2).map((p) => p.name).join(", ")}…</span>
      </span>
    </Link>
  )
}

/* Khoản đang trả — tài xế cần biết mình đang nợ gì */
export function Owing() {
  return (
    <div className="mx-[var(--vp-space-item-gap)] rounded-14 bg-sub-primary px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-md)] flex items-center gap-[var(--vp-space-inline-lg)]">
      <span className="flex-1">
        <span className="block typo-title-xs">Ứng lương 1.500.000đ</span>
        <span className="block typo-caption-m text-foreground-secondary">Tự trừ vào thu nhập ngày 15/11</span>
      </span>
      <span className="rounded-full bg-warning-subtle text-foreground-warning px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-gap)] typo-caption-s">Đang trả</span>
    </div>
  )
}

export const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s">{children}</p>
)
export const HomeBar = () => (
  <div className="fixed bottom-0 left-0 right-0 flex justify-center pb-[var(--vp-space-stack-sm)]"><HomeIndicatorBar /></div>
)

/* Voucher: object-led coral ticket family. Program scenes and offline icons have separate assets. */
const BANNER = "/driver-care/visuals/gsm-v6/voucher/"
const IMG_OF: Record<string, string> = { "van-hanh": "sac-pin", "an-uong": "bua-an", "mua-sam": "mua-sam", "suc-khoe": "suc-khoe", "giai-tri": "nghi-duong", "gan-bo": "ra-mat" }
const IMG_ID: Record<string, string> = {
  "sac-pin": "sac-pin", "bao-duong": "bao-duong", "dung-nghi": "dung-nghi",
  com: "bua-an", "phieu-an": "bua-an", "do-uong": "do-uong", data: "data",
  "cua-hang": "mua-sam", vincom: "mua-sam", "phu-kien": "phu-kien", "sinh-nhat": "ra-mat",
  "kham-benh": "suc-khoe", "kham-tq": "suc-khoe", phim: "phim",
  vinpearl: "nghi-duong", kidzania: "kidzania", "tham-nien": "ra-mat",
  "vinh-danh": "vinh-danh", noxh: "noxh",
}
export const perkImage = (p: Perk) => `${BANNER}${IMG_ID[p.id] ?? IMG_OF[p.of] ?? "ra-mat"}.png`

/* Thẻ ưu đãi có ảnh: ảnh · tên quyền lợi · mức ở hạng · nút Dùng. t > hạng của bạn → khóa; chưa ra mắt → nhãn "Từ …" */
export function PromoCard({ p, t, wide }: { p: Perk; t?: number; wide?: boolean }) {
  const { tier, phase } = useDC()
  const at = t ?? tier
  const live = perkLive(p, phase)
  const locked = at > tier
  return (
    <div className={cn("rounded-14 border border-border bg-background overflow-hidden flex flex-col", wide && "shrink-0 w-[220px]")}>
      <span className="relative block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img decoding="async" src={driverAsset(perkImage(p))} alt="" className={cn("w-full object-cover bg-brand-subtle", wide ? "h-[110px]" : "h-[88px]", locked && "grayscale opacity-70")} />
        {(locked || !live) && (
          <span className="absolute top-[var(--vp-space-stack-sm)] left-[var(--vp-space-inline-md)] rounded-full bg-background/90 px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-gap)] typo-caption-s flex items-center gap-[var(--vp-space-inline-xs)]">
            {locked ? <><Lock size={10} />{tierName(at)}</> : p.from ? `Từ ${PHASE_LABEL[p.from].replace("+", "")}` : "Sắp có"}
          </span>
        )}
      </span>
      <span className="px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-surface-block-inset)] flex items-center gap-[var(--vp-space-inline-md)]">
        <span className="flex-1 min-w-0">
          <span className="block typo-title-xs line-clamp-2">{p.name}</span>
          <span className="block typo-caption-m text-foreground-brand">{perkAt(p, at)}{live && !locked && LEFT[p.id] ? ` · ${LEFT[p.id]}` : ""}</span>
        </span>
        {wide && live && !locked && <Button variant="secondary" size="32">Dùng</Button>}
      </span>
    </div>
  )
}

/* Hàng thẻ ưu đãi vuốt ngang */
export const PromoRail = ({ items, t }: { items: Perk[]; t?: number }) => (
  <div className="px-[var(--vp-space-card-padding)] flex gap-[var(--vp-space-inline-md)] overflow-x-auto [scrollbar-width:none]">{items.map((p) => <PromoCard key={p.id} p={p} t={t} wide />)}</div>
)
export const PromoGrid = ({ items, t }: { items: Perk[]; t?: number }) => (
  <div className="px-[var(--vp-space-card-padding)] grid grid-cols-2 gap-[var(--vp-space-inline-md)]">{items.map((p) => <PromoCard key={p.id} p={p} t={t} />)}</div>
)

/* Đặc quyền Bác tài xanh — minh hoạ + 3 ô (như Trang chủ cũ) */
const ROAD_ICON = { parking: "/driver-care/visuals/gsm-v6/offline/parking.png", charge: "/driver-care/visuals/gsm-v6/offline/charge.png", food: "/driver-care/visuals/gsm-v6/offline/food.png", store: "/driver-care/visuals/gsm-v6/offline/store.png" } as const
export function RoadBanner() {
  const { seg } = useDC()
  return (
    <section aria-label="Đặc quyền Bác tài xanh" className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
      <div className="relative overflow-hidden rounded-28 bg-background">
        <Image src="/driver-care/visuals/gsm-v6/hero.png" alt="Bác tài cùng phương tiện trên hành trình chung" width={1200} height={600} sizes="346px" className="w-full h-auto" />
        <h2 className="absolute left-[var(--vp-space-card-padding)] top-1/2 -translate-y-1/2 w-[42%] typo-title-m">Đặc quyền<br />Bác tài xanh</h2>
      </div>
      <div className="mt-[var(--vp-space-stack-lg)] grid grid-cols-3 gap-[var(--vp-space-inline-md)]">
        {bacTaiXanh(seg).map((r) => (
          <div key={r.id} className="rounded-14 bg-background p-[var(--vp-space-surface-block-inset)] flex flex-col items-start gap-[var(--vp-space-detail-stack)] shadow-subtle text-left">
            <Icon3D src={ROAD_ICON[r.icon]} size={40} />
            <span className="typo-caption-m leading-[16px] min-h-[48px]">{r.title}</span>
            <span className="typo-caption-s text-foreground-secondary mt-auto">{r.meta}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/* 4 dịch vụ tiền — card trắng icon 3D (như Trang chủ cũ); chưa ra mắt → mờ + mốc */
const CORE = ["ung-luong", "vay-nhanh", "tra-sau", "vi-lai"]
const SHORT: Record<string, string> = { "ung-luong": "Ứng lương", "vay-nhanh": "Vay nhanh", "tra-sau": "Trả sau", "vi-lai": "Sinh lãi" }
export function MoneyIcons() {
  const { tier, phase } = useDC()
  const items = CORE.map((id) => PERKS.find((p) => p.id === id)!).filter((p) => perkAt(p, tier))
  return (
    <div className="grid grid-cols-4 gap-y-[var(--vp-space-stack-lg)]">
      {items.map((p) => {
        const live = perkLive(p, phase)
        return (
          <button key={p.id} type="button" className="flex flex-col items-center gap-[var(--vp-space-detail-stack)]">
            <span className={cn("size-[52px] rounded-14 flex items-center justify-center bg-brand-subtle", !live && "opacity-50 grayscale")}><Icon3D src={p.icon} size={40} /></span>
            <span className="typo-caption-s text-center">{SHORT[p.id]}</span>
            {!live && p.from && <span className="-mt-[var(--vp-space-detail-stack)] typo-caption-s text-foreground-tertiary">Từ {PHASE_LABEL[p.from].replace("+", "")}</span>}
          </button>
        )
      })}
    </div>
  )
}

/* Chưa có ưu đãi theo hạng (T11 ra mắt): quà chào bạn mới — thẻ ảnh lớn (DEALS mốc t11). Chưa đủ điều kiện → hướng dẫn */
export function EmptyUse() {
  const { tier, href } = useDC()
  const d = DEALS[0]
  if (tier < 1) return <Link href={href("/driver-care/hang")} className="mx-[var(--vp-space-item-gap)] block rounded-14 bg-warning-subtle px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-card-padding)] typo-body-s">Đủ điều kiện xếp hạng để bắt đầu nhận ưu đãi. Xem cách lên hạng ›</Link>
  return (
    <div className="mx-[var(--vp-space-item-gap)] rounded-14 border border-border bg-background overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img decoding="async" src={driverAsset(d.image)} alt="" className="h-[140px] w-full object-cover bg-brand-subtle" />
      <div className="px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-md)] flex items-center gap-[var(--vp-space-inline-md)]">
        <span className="flex-1"><span className="block typo-title-xs">{d.label}</span><span className="block typo-caption-m text-foreground-secondary">{d.sub}</span></span>
        <Button variant="secondary" size="32">Nhận quà</Button>
      </div>
    </div>
  )
}

/* ── KHỐI CHO 3 LAYOUT TRANG CHỦ (theo mẫu OneU · MoMo/Grab · VinClub) ── */

/* Lưới danh mục ưu đãi — tối đa 8 ô, ô cuối "Tất cả" (OneU / Grab / MoMo) */
export function CategoryGrid({ limit = 7 }: { limit?: number }) {
  const { href } = useDC()
  const items = [...SUBS.slice(0, limit).map((c) => ({ key: c.key as keyof typeof SUB_ICON_3D, label: c.label, sub: c.key as string })), { key: "khac" as const, label: "Tất cả", sub: "" }]
  return (
    <div className="grid grid-cols-4 gap-y-[var(--vp-space-item-content-gap)]">
      {items.map((c) => (
        <Link key={c.key} href={href("/driver-care/home/uu-dai", c.sub ? { sub: c.sub } : {})} className="flex flex-col items-center gap-[var(--vp-space-detail-stack)]">
          <span className="size-[52px] rounded-14 bg-brand-subtle flex items-center justify-center"><Icon3D src={SUB_ICON_3D[c.key]} size={40} /></span>
          <span className="typo-caption-s text-center">{c.label}</span>
        </Link>
      ))}
    </div>
  )
}

/* Banner ảnh trượt có chấm — đặt DƯỚI lưới, không bao giờ trên số dư (OneU / MoMo / Green SM) */
export function BannerCarousel() {
  const { phase, href } = useDC()
  const items = DEALS.filter((d) => reached(phase, d.from)).reverse().slice(0, 4) // mới ra mắt đứng trước
  const [i, setI] = React.useState(0)
  const ref = React.useRef<HTMLDivElement>(null)
  const onScroll = () => { const el = ref.current; if (el) setI(Math.round(el.scrollLeft / el.clientWidth)) }
  return (
    <div className="pt-[var(--vp-space-stack-lg)]">
      <div ref={ref} onScroll={onScroll} className="mx-[var(--vp-space-item-gap)] flex overflow-x-auto snap-x snap-mandatory rounded-28 [scrollbar-width:none]">
        {items.map((d) => (
          <Link key={d.label} href={href("/driver-care/home/uu-dai", { sub: d.subcat })} className="relative shrink-0 w-full snap-center h-[150px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img decoding="async" src={driverAsset(d.image)} alt="" className="absolute inset-0 h-full w-full object-cover bg-brand-subtle" />
            <span className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-transparent" />
            <span className="absolute left-[16px] top-1/2 -translate-y-1/2 w-[58%] flex flex-col gap-[var(--vp-space-stack-xs)]">
              <span className="typo-title-s">{d.label}</span>
              <span className="typo-caption-m text-foreground-secondary">{d.sub}</span>
            </span>
          </Link>
        ))}
      </div>
      {items.length > 1 && <div className="pt-[var(--vp-space-stack-sm)] flex justify-center gap-[var(--vp-space-inline-sm)]">{items.map((d, k) => <span key={d.label} className={cn("h-[6px] rounded-full", k === i ? "w-[18px] bg-foreground" : "w-[6px] bg-foreground/25")} />)}</div>}
    </div>
  )
}

/* Hạng thu thành 1 dòng tên + thanh tiến độ (app giao dịch không đặt thẻ hạng lớn ở Trang chủ) */
export function TierLine() {
  const { tier, href } = useDC()
  return (
    <div className="flex items-start gap-[var(--vp-space-inline-lg)]">
      <Link href={href("/driver-care/hang")} className="flex-1 min-w-0">
        <span className="flex items-center gap-[var(--vp-space-inline-md)] typo-title-m">
          <span className={cn("size-[28px] rounded-full flex items-center justify-center", TIER_BG[tier])}><Gem size={16} /></span>
          {tierName(tier)}<ChevronRight size={16} />
        </span>
        <span className="mt-[var(--vp-space-item-gap-compact)] block h-[4px] rounded-full bg-foreground/15 overflow-hidden"><span className="block h-full bg-brand" style={{ width: `${Math.max(tierProgress(tier), 4)}%` }} /></span>
        <span className="pt-[var(--vp-space-stack-xs)] block typo-caption-m text-foreground-secondary">{tier < 4 ? `${TIER_INDEX[tier]} điểm · còn ${toNext(tier)} lên ${tierName(tier + 1)}` : "Hạng cao nhất"}</span>
      </Link>
    </div>
  )
}
