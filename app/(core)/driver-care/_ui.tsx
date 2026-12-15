"use client"

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import * as React from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import {
  X, ChevronLeft, ChevronRight, Lock, Home, Compass, Wallet, Crown, Gift, Heart,
  UtensilsCrossed, HeartPulse, ShoppingBag, Car, Wrench, Banknote, ShoppingCart, Bike, Users,
} from "./_icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletGlassBar as GlassBar, type GlassBarItem } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { Button } from "@vsp/design-system/components/base/button/button"
import { cn } from "@core/lib/utils"
import { toPhase, tierName, nextTierName } from "./_content"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/*
 * Driver Care wireframe kit — shared blocks for the 4 IA options.
 * Params (all optional, passed through every link):
 *   lv    l0 (chưa có TK VinPay) | l1 (chưa eKYC) | l2 (default)
 *   tier  D0..D4 (default D2)
 *   phase t11 | t12 | t1 | t3 (default) — mốc lộ trình, xem _content.ts (mvp = t11)
 *   seg   2w-co | 2w-pf (default) | 4w-co | 4w-pf
 */

export type Lv = "l0" | "l1" | "l2"
export type Seg = "2w-co" | "2w-pf" | "4w-co" | "4w-pf"

export const SEG_LABEL: Record<Seg, string> = {
  "2w-co": "2W cơ hữu", "2w-pf": "2W Platform", "4w-co": "4W cơ hữu", "4w-pf": "4W Platform",
}

export function useDC() {
  const sp = useSearchParams()
  const lv = (sp.get("lv") ?? "l2") as Lv
  const tier = Number((sp.get("tier") ?? "D2").replace("D", ""))
  const phase = toPhase(sp.get("phase"))
  const seg = (sp.get("seg") ?? "2w-pf") as Seg
  const state = sp.get("state") ?? "default"
  /** Bộ icon 3D đang xem thử (?fin=01..10 &deal=01..10) — xem public/driver-care/icon-options */
  const fin = sp.get("fin")
  const deal = sp.get("deal")
  /** Build an href that keeps the current params */
  const href = (path: string, extra: Record<string, string> = {}) => {
    const p = new URLSearchParams(sp.toString())
    if (!p.has("brand")) p.set("brand", "gsm")
    p.delete("state")
    Object.entries(extra).forEach(([k, v]) => p.set(k, v))
    const q = p.toString()
    return q ? `${path}?${q}` : path
  }
  return { lv, tier, phase, seg, state, fin, deal, href }
}

/* ── Screen shell: Header (close) → content → GlassBar nav → home indicator ── */
export function DCScreen({
  title, nav, active, children, back,
}: {
  title?: string
  nav?: (GlassBarItem & { path: string })[]
  active?: string
  back?: boolean
  children: React.ReactNode
}) {
  const router = useRouter()
  const { href } = useDC()
  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      <Header hostTypography
        title={title ?? "Driver Care"}
        leading={
          <SurfaceIconButton type="button" aria-label={back ? "Quay lại" : "Đóng"} onClick={() => router.back()} glyphSize="large">
            {back ? <ChevronLeft /> : <X />}
          </SurfaceIconButton>
        }
      />
      <div className={cn("flex-1 overflow-y-auto", nav ? "pb-[var(--vp-layout-clearance-tabbar)]" : "pb-[var(--vp-space-card-padding-spacious)]")}>{children}</div>
      {nav && (
        <GlassBar items={nav} activeItem={active} onItemChange={(v) => router.push(href(nav.find((n) => n.value === v)!.path))} />
      )}
      <div className="fixed bottom-0 left-0 right-0 flex justify-center pb-[var(--vp-space-stack-sm)]">
        <HomeIndicatorBar />
      </div>
    </div>
  )
}

/* ── Tier ── */
/* Driver Index — điểm giả định theo hạng + ngưỡng hạng (FLOOR[d] = điểm tối thiểu của Dd). Dùng chung mọi màn. */
export const TIER_INDEX = [42, 58, 71, 84, 93]
export const TIER_FLOOR = [0, 60, 70, 80, 90]
/** Tiến độ TRONG hạng hiện tại → hạng kế (0–100) */
export const tierProgress = (t: number) => (t >= 4 ? 100 : ((TIER_INDEX[t] - TIER_FLOOR[t]) / (TIER_FLOOR[t + 1] - TIER_FLOOR[t])) * 100)
export const toNext = (t: number) => (t >= 4 ? 0 : TIER_FLOOR[t + 1] - TIER_INDEX[t])

/* ⚠ Brief chưa định nghĩa quyền lợi từng hạng — wording trung tính, chờ PO chốt */
export const TIER_PERK: Record<number, string> = {
  0: "Chưa có đặc quyền",
  1: "Quyền lợi thiết yếu",
  2: "Sạc/đổi pin 5% · voucher bữa ăn",
  3: "Sạc 10% · bảo dưỡng 10% · Vincom 200K/quý",
  4: "Khám Vinmec · Vinpearl · ưu tiên NOXH",
}

export function TierCard({ size = "compact" }: { size?: "compact" | "hero" }) {
  const { tier, href } = useDC()
  const index = [42, 58, 71, 84, 93][tier]
  const next = Math.min(tier + 1, 4)
  return (
    <Link href={href("/driver-care/home/dac-quyen", { tab: "hang" })} className={cn("block rounded-28 bg-brand-subtle", size === "hero" ? "p-[var(--vp-space-card-padding-spacious)]" : "p-[var(--vp-space-card-padding)]")}>
      <div className="flex items-center gap-[var(--vp-space-inline-lg)]">
        <div className={cn("rounded-full bg-brand text-brand-foreground flex items-center justify-center typo-title-s", size === "hero" ? "size-[56px]" : "size-[40px]")}>D{tier}</div>
        <div className="flex-1 min-w-0">
          <p className="typo-title-s">{tierName(tier)} · Driver Index {index}</p>
          <p className="typo-body-xs text-foreground-secondary">
            {tier < 4 ? `Còn ${toNext(tier)} điểm lên ${nextTierName(tier)}: ${TIER_PERK[next]}` : "Hạng cao nhất — giữ hạng đến 31/03"}
          </p>
        </div>
        <ChevronRight size={20} className="text-foreground-tertiary" />
      </div>
      <div className="mt-[var(--vp-space-stack-md)] h-[6px] rounded-full bg-background overflow-hidden">
        <div className="h-full bg-brand" style={{ width: `${index}%` }} />
      </div>
    </Link>
  )
}

/* ── Verification todo — the only place L0/L1 differ (same IA) ── */
export function VerifyTodo() {
  const { lv, href } = useDC()
  if (lv === "l2") return null
  return (
    <div className="rounded-28 bg-warning-subtle p-[var(--vp-space-card-padding)] flex items-center gap-[var(--vp-space-inline-lg)]">
      <Lock size={20} className="text-foreground-warning shrink-0" />
      <div className="flex-1">
        <p className="typo-title-xs">{lv === "l0" ? "Kích hoạt VinPay" : "Xác thực tài khoản (2 phút)"}</p>
        <p className="typo-body-xs text-foreground-secondary">
          {lv === "l0" ? "Chỉ cần đồng ý điều khoản để dùng Driver Care" : "Mở ứng lương, vay, sinh lời. Ưu đãi vẫn dùng được ngay."}
        </p>
      </div>
      <Link href={href(lv === "l0" ? "/driver-care/ob" : "/driver-care/ekyc", { from: "home" })}><Button size="32">{lv === "l0" ? "Kích hoạt" : "Xác thực"}</Button></Link>
    </div>
  )
}

/* ── 5 voucher categories (BRD) ── */
export const CATEGORIES = [
  { key: "an-uong", label: "Ăn uống & thiết yếu", icon: UtensilsCrossed },
  { key: "suc-khoe", label: "Sức khỏe", icon: HeartPulse },
  { key: "mua-sam", label: "Mua sắm & giải trí", icon: ShoppingBag },
  { key: "di-chuyen", label: "Di chuyển", icon: Car },
  { key: "cham-soc-xe", label: "Chăm sóc xe", icon: Wrench },
]

export function CategoryGrid({ hide = [] as string[] }) {
  const { href } = useDC()
  return (
    <div className="grid grid-cols-5 gap-[var(--vp-space-inline-md)]">
      {CATEGORIES.filter((c) => !hide.includes(c.key)).map(({ key, label, icon: Icon }) => (
        <Link key={key} href={href("/driver-care/home/uu-dai", { cat: key })} className="flex flex-col items-center gap-[var(--vp-space-detail-stack)]">
          <span className="size-[52px] rounded-14 bg-secondary flex items-center justify-center"><Icon size={24} /></span>
          <span className="typo-caption-m-subtle text-center leading-4">{label}</span>
        </Link>
      ))}
    </div>
  )
}

/* ── 4 nhóm nhu cầu (Option 2, reused by Option 4 Home) ── */
export const NEEDS = [
  { key: "thu-nhap", label: "Thu nhập & tài chính", sub: "Thưởng, ứng lương, vay, sinh lời", icon: Banknote },
  { key: "chi-phi", label: "Chi phí mỗi ngày", sub: "Ăn uống, nhu yếu phẩm, di chuyển", icon: ShoppingCart },
  { key: "xe", label: "Chăm sóc xe", sub: "Sạc/đổi pin, bảo dưỡng, bảo hiểm xe", icon: Bike },
  { key: "gia-dinh", label: "Sức khỏe & gia đình", sub: "Khám, nghỉ dưỡng, học tập, an cư", icon: Users },
]

/* ── Generic placeholder tile (image/banner/voucher) ── */
export function Tile({ label, sub, className }: { label: string; sub?: string; className?: string }) {
  return (
    <div className={cn("rounded-14 bg-secondary p-[var(--vp-space-card-padding-compact)] flex flex-col justify-end min-h-[88px]", className)}>
      <p className="typo-title-xs">{label}</p>
      {sub && <p className="typo-body-xs text-foreground-secondary">{sub}</p>}
    </div>
  )
}

/* ── Status chip for products with own eligibility ── */
export function Status({ kind }: { kind: "ok" | "check" | "locked" | "soon" | "using" | "pending" }) {
  const map = {
    ok: ["Đủ điều kiện", "bg-success-subtle text-foreground-success"],
    check: ["Kiểm tra điều kiện", "bg-secondary text-foreground"],
    locked: ["Cần eKYC", "bg-warning-subtle text-foreground-warning"],
    soon: ["Sắp ra mắt", "bg-secondary text-foreground-tertiary"],
    using: ["Đang dùng", "bg-brand-subtle text-foreground-brand"],
    pending: ["Chờ duyệt", "bg-info-subtle text-foreground-info"],
  } as const
  const [text, cls] = map[kind]
  return <span className={cn("rounded-full px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-gap)] typo-caption-m-subtle whitespace-nowrap", cls)}>{text}</span>
}

/* ── Simple section title (page sections) ── */
export function SectionTitle({ title, action, href: to }: { title: string; action?: string; href?: string }) {
  return (
    <div className="flex items-center px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">
      <h2 className="flex-1 typo-title-s">{title}</h2>
      {action && to && <Link href={to} className="typo-body-s text-foreground-secondary">{action}</Link>}
    </div>
  )
}

/* ── Option banner — tells PO which option they are looking at ── */
export function OptionTag(_props: { n: number; name: string }) {
  return null // sidebar của states browser đã ghi tên option — không lặp trên màn hình
}
