"use client"


import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { driverAsset } from "@core-app/driver-care/optimized-assets"
import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { X, ChevronLeft, ChevronRight, Lock, Sparkles, Gift } from "./_icons"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { cn } from "@core/lib/utils"
import navIcons from "./_nav-icons.module.css"
import { useDC, TIER_PERK } from "./_ui"
import { tierName, nextTierName } from "./_content"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/*
 * Driver Care v2 kit — ngôn ngữ hình ảnh của Option 0 (header brand, icon tile, card)
 * IA = 3 cụm sản phẩm của brief: Driver Index (Hạng) · Ưu đãi · Tài chính. Copy dẫn bằng nhu cầu.
 */

export const NAV_V2 = [
  { value: "home", label: "Trang chủ", icon: <span aria-hidden="true" className={cn(navIcons.icon, navIcons.home)} />, activeIcon: <span aria-hidden="true" className={cn(navIcons.icon, navIcons.homeSolid)} />, path: "/driver-care/opt/h4" },
  { value: "quyen-loi", label: "Quyền lợi", icon: <span aria-hidden="true" className={cn(navIcons.icon, navIcons.diamond)} />, activeIcon: <span aria-hidden="true" className={cn(navIcons.icon, navIcons.diamondSolid)} />, path: "/driver-care/opt/h4/hang" },
  { value: "tai-khoan", label: "Tài khoản", icon: <span aria-hidden="true" className={cn(navIcons.icon, navIcons.user)} />, activeIcon: <span aria-hidden="true" className={cn(navIcons.icon, navIcons.userSolid)} />, path: "/driver-care/tai-khoan" },
]

/* Home 4: Trang chủ · Hạng · Ưu đãi (giữ bằng ?from=h4 — useDC().href tự mang theo) */
export const NAV_H4 = [
  { value: "home", label: "Trang chủ", icon: <span aria-hidden="true" className={cn(navIcons.icon, navIcons.home)} />, activeIcon: <span aria-hidden="true" className={cn(navIcons.icon, navIcons.homeSolid)} />, path: "/driver-care/opt/h4" },
  { value: "quyen-loi", label: "Hạng", icon: <span aria-hidden="true" className={cn(navIcons.icon, navIcons.diamond)} />, activeIcon: <span aria-hidden="true" className={cn(navIcons.icon, navIcons.diamondSolid)} />, path: "/driver-care/opt/h4/hang" }, // "Hạng thành viên" không vừa ô tab 66px của DS
  { value: "uu-dai", label: "Ưu đãi", icon: <Gift size={24} />, path: "/driver-care/opt/h4/voucher" },
]

const INDEX = [42, 58, 71, 84, 93]

/* ── Shell: brand header → sheet body (rounded top) → GlassBar ── */
export function BrandShell({
  title, subtitle, back, active, children, headerExtra, headerBody, headerClassName, overlap, light, nav = NAV_V2, bg = "", dark,
}: {
  /** Header ĐEN phẳng (màn huy hiệu) thay cho gradient brand */
  dark?: boolean
  /** Ảnh nền header sáng (public/driver-care/backgrounds) */
  bg?: string
  /** Bộ tab khác NAV_V2 (vd. Home 4: Trang chủ · Hạng · Ưu đãi) */
  nav?: typeof NAV_V2
  /** Nền sáng (ảnh thành phố) như Trang chủ, kể cả khi không có thanh tab */
  light?: boolean
  title: string
  subtitle?: React.ReactNode
  back?: boolean
  active?: string
  headerExtra?: React.ReactNode
  /** Content inside the brand area, under the title (e.g. balance/tier card) */
  headerBody?: React.ReactNode
  headerClassName?: string
  /** First body child overlaps the brand edge — adds header bottom room */
  overlap?: boolean
  children: React.ReactNode
}) {
  const router = useRouter()
  const { href } = useDC()
  const lightHero = light ?? active === "home"
  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background flex flex-col">
      {lightHero ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[300px] overflow-hidden">
          {bg ? <img decoding="async" src={driverAsset(bg)} alt="" className="h-full w-full object-cover object-top" /> : (
            <div className="relative h-full bg-background">
              <div className="absolute -right-[100px] -top-[130px] size-[260px] rounded-full bg-foreground-brand" />
              <div className="absolute right-[32px] top-[50px] size-[32px] rounded-8 bg-brand-subtle rotate-12" />
            </div>
          )}
        </div>
      ) : dark ? (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-foreground" />
      ) : <>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-hero" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-grain" />
      </>}
      <div className={cn("relative px-[var(--vp-space-card-padding)] pt-[var(--vp-layout-status-bar)]", lightHero ? "text-foreground" : "text-inverse-foreground", overlap ? "pb-[var(--vp-space-section-display-gap)]" : "pb-[var(--vp-space-section-break)]", headerClassName)}>
        <div className="flex items-center gap-[var(--vp-space-inline-lg)]">
          <button type="button" aria-label={back ? "Quay lại" : "Đóng"} onClick={() => router.back()} className={cn("size-[40px] shrink-0 rounded-full flex items-center justify-center", lightHero ? "bg-background/70" : "bg-background/20")}>
            {back ? <ChevronLeft size={22} /> : <X size={22} />}
          </button>
          <div className="flex-1 min-w-0">
            <p className="typo-title-m">{title}</p>
            {subtitle && <div className="typo-body-s opacity-90">{subtitle}</div>}
          </div>
          {headerExtra}
        </div>
        {headerBody && <div className="pt-[var(--vp-space-stack-lg)]">{headerBody}</div>}
      </div>
      <div className={cn("relative flex-1 text-foreground pt-[var(--vp-space-card-padding)]", overlap ? "bg-transparent" : "-mt-[var(--vp-space-section-gap)] rounded-t-28 bg-background", active ? "pb-[var(--vp-layout-clearance-tabbar)]" : "pb-[var(--vp-space-section-break)]")}>{children}</div>
      {active && (
        <GlassBar items={nav} activeItem={active} onItemChange={(v) => router.push(href(nav.find((n) => n.value === v)!.path))} />
      )}
      <div className="fixed bottom-0 left-0 right-0 flex justify-center pb-[var(--vp-space-stack-sm)]"><HomeIndicatorBar /></div>
    </div>
  )
}

/* ── White shell: DS Header (large title) → content → GlassBar. Dùng cho màn kiểu profile ── */
export function WhiteShell({ title, active, children }: { title: string; active?: string; children: React.ReactNode }) {
  const router = useRouter()
  const { href } = useDC()
  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      {active ? (
        <Header hostTypography variant="large-title" largeTitle={title} />
      ) : (
        <Header hostTypography title={title} leading={<SurfaceIconButton type="button" aria-label="Quay lại" onClick={() => router.back()} glyphSize="large"><ChevronLeft /></SurfaceIconButton>} />
      )}
      <div className={cn("flex-1", active ? "pb-[var(--vp-layout-clearance-tabbar)]" : "pb-[var(--vp-space-section-break)]")}>{children}</div>
      {active && <GlassBar items={NAV_V2} activeItem={active} onItemChange={(v) => router.push(href(NAV_V2.find((n) => n.value === v)!.path))} />}
      <div className="fixed bottom-0 left-0 right-0 flex justify-center pb-[var(--vp-space-stack-sm)]"><HomeIndicatorBar /></div>
    </div>
  )
}

/* Tier chip in header → shared tier page */
export function TierChip() {
  const { tier, href } = useDC()
  return (
    <Link href={href("/driver-care/hang")} className="shrink-0 rounded-full bg-background text-foreground pl-[var(--vp-space-inline-xs)] pr-[var(--vp-space-surface-block-inset)] py-[var(--vp-space-stack-xs)] flex items-center gap-[var(--vp-space-inline-sm)]">
      <span className="size-[24px] rounded-full bg-brand text-brand-foreground flex items-center justify-center typo-caption-m">{tier}</span>
      <span className="typo-caption-m">Hạng</span>
      <ChevronRight size={14} />
    </Link>
  )
}

/* Short tier progress strip — "biết mình đang ở đâu" */
export function TierStrip() {
  const { tier, href } = useDC()
  return (
    <Link href={href("/driver-care/hang")} className="mx-[var(--vp-space-item-gap)] block rounded-14 bg-sub-primary p-[var(--vp-space-card-padding-compact)]">
      <div className="flex items-center gap-[var(--vp-space-inline-md)]">
        <p className="flex-1 typo-title-xs">Driver Index {INDEX[tier]}</p>
        <p className="typo-caption-m-subtle text-foreground-secondary">{tier < 4 ? `Lên ${nextTierName(tier)}: ${TIER_PERK[tier + 1].split(" · ")[0]}` : "Hạng cao nhất"}</p>
      </div>
      <div className="mt-[var(--vp-space-stack-sm)] h-[4px] rounded-full bg-tertiary overflow-hidden"><div className="h-full bg-brand" style={{ width: `${INDEX[tier]}%` }} /></div>
    </Link>
  )
}

/** suffix: nút nhỏ ở góc phải tiêu đề (vd. mắt + "Ẩn/Hiện" số dư)
 * size: "m" (mặc định, Title/M 18) · "s" = Figma Section v2 trên Home (Title/S 16/600/24, action Title/XS brand) */
export function V2Title({ title, sub, action, to, suffix, size = "m" }: { title: string; sub?: string; action?: string; to?: string; suffix?: React.ReactNode; size?: "m" | "s" }) {
  return (
    // Không có dòng phụ → căn giữa theo chiều dọc để suffix/action thẳng hàng với tiêu đề
    <div className={cn("px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-card-padding-compact)] flex gap-[var(--vp-space-inline-md)]", sub ? "items-end" : "items-center")}>
      <div className="flex-1">
        <h2 className={size === "s" ? "typo-title-s" : "typo-title-m"}>{title}</h2>
        {sub && <p className="mt-[var(--vp-space-detail-gap)] typo-body-s text-foreground-secondary">{sub}</p>}
      </div>
      {suffix}
      {action && to && <Link href={to} className={cn(size === "s" ? "typo-title-xs gap-[var(--vp-space-inline-xs)]" : "typo-body-s", "text-foreground-brand flex items-center")}>{action}<ChevronRight size={16} /></Link>}
    </div>
  )
}

/* Need-led card: câu hỏi nhu cầu → giá trị → sản phẩm */
export function NeedCard({
  need, value, product, icon: Icon, locked, to,
}: {
  need: string
  value: string
  product: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  locked?: boolean
  to?: string
}) {
  const inner = (
    <div className="h-full rounded-14 bg-brand-subtle p-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-stack-sm)]">
      <div className="flex items-center justify-between">
        <span className="size-[36px] rounded-12 bg-background flex items-center justify-center"><Icon size={20} className="text-foreground-brand" /></span>
        {locked && <Lock size={16} className="text-foreground-tertiary" />}
      </div>
      <p className="typo-body-xs text-foreground-secondary">{need}</p>
      <p className="typo-title-s">{value}</p>
      <p className="typo-caption-m text-foreground-brand flex items-center">{locked ? "Xác thực để mở" : product}<ChevronRight size={14} /></p>
    </div>
  )
  return to ? <Link href={to} className="block">{inner}</Link> : inner
}

/* Benefit card (horizontal scroller) — luôn có nhóm + điều kiện hạng */
export function BenefitCard({ group, title, meta, progress }: { group: string; title: string; meta: string; progress?: number }) {
  return (
    <div className="w-[220px] shrink-0 rounded-14 bg-sub-primary p-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-detail-stack)]">
      <span className="w-fit rounded-full bg-background px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-gap)] typo-caption-s text-foreground-secondary">{group}</span>
      <p className="typo-title-xs">{title}</p>
      {progress !== undefined && (
        <div className="h-[4px] rounded-full bg-tertiary overflow-hidden"><div className="h-full bg-foreground-success" style={{ width: `${progress}%` }} /></div>
      )}
      <p className="typo-body-xs text-foreground-secondary">{meta}</p>
    </div>
  )
}

/* Việc cần làm row */
export function TodoRow({ title, sub, cta, to, tone = "warning" }: { title: string; sub: string; cta: string; to: string; tone?: "warning" | "info" }) {
  return (
    <div className={cn("rounded-14 p-[var(--vp-space-card-padding-compact)] flex items-center gap-[var(--vp-space-inline-lg)]", tone === "warning" ? "bg-warning-subtle" : "bg-info-subtle")}>
      <div className="flex-1 min-w-0">
        <p className="typo-title-xs">{title}</p>
        <p className="typo-body-xs text-foreground-secondary">{sub}</p>
      </div>
      <Link href={to} className="shrink-0 rounded-full bg-background px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-detail-stack)] typo-caption-m">{cta}</Link>
    </div>
  )
}
