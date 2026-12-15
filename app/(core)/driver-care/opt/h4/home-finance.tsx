"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { optimizedAsset } from "../../optimized-asset"
import { ChevronRight } from "../../_icons"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { cn } from "@core/lib/utils"
import styles from "./home.module.css"
import type { RankVisual } from "../../rank-config"
import type { Lv } from "../../_ui"
import { FINANCE_CATEGORIES, type FinanceItem } from "../../home-release"
import type { Phase } from "../../_content"

type Href = (path: string, extra?: Record<string, string>) => string
type Icons = RankVisual["financeIcons"]

// Số dư minh hoạ — thay bằng số dư thật từ Ví VinPay / Smart Earn.
const BALANCE: Record<string, number> = { vinpay: 2_450_000, earn: 15_320_000 }

/** Entry Ví VinPay theo trạng thái ví (brief 19/10, mục 4). Smart Earn mở sau khi kích hoạt ví. */
/* 22/10: chưa kích hoạt / đăng ký dở → 1 card kích hoạt ngang thay 2 card ví (không hiện trạng thái như số dư) */
const WALLET_ENTRY: Record<Lv, { status: string; title: string; sub: string; cta: string; path: string } | null> = {
  l0: { status: "Chưa kích hoạt", title: "Ví VinPay", sub: "Kích hoạt để mở số dư và Sinh lời", cta: "Kích hoạt", path: "/driver-care/activate" },
  l1: { status: "Đang đăng ký dở", title: "Ví VinPay", sub: "Đăng ký đang dở, làm tiếp nhé", cta: "Tiếp tục", path: "/driver-care/activate/verification" },
  l2: null,
}

function ActivateCard({ entry, wallets, icons, href }: { entry: NonNullable<(typeof WALLET_ENTRY)[Lv]>; wallets: FinanceItem[]; icons: Icons; href: Href }) {
  const router = useRouter()
  const vinpay = wallets.find(w => w.key === "vinpay")
  // Ẩn Sinh lời (?earn=off): bỏ "và Sinh lời" khỏi lời mời kích hoạt
  const sub = wallets.some(w => w.key === "earn") ? entry.sub : entry.sub.replace(/ và Sinh lời$/, "")
  return <div className="flex items-center gap-[var(--vp-space-inline-lg)] rounded-14 bg-background p-[var(--vp-space-card-padding-compact)]">
    {vinpay && <img decoding="async" src={driverAsset(optimizedAsset(icons[vinpay.icon]))} alt="" className="size-[56px] shrink-0 object-contain" />}
    <span className="min-w-0 flex-1 flex flex-col gap-[var(--vp-space-detail-gap)]">
      <span className="typo-title-s">{entry.title}</span>
      <span className="typo-body-s text-foreground-secondary">{sub}</span>
    </span>
    <Button variant="primary" size="40" className="shrink-0" onClick={() => router.push(href(entry.path, { from: "h4" }))}>{entry.cta}</Button>
  </div>
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

/** Badge trên ô dịch vụ. 23/10 (Figma): bỏ badge khuyến mãi / "Mới" — chỉ còn badge xám "Bảo trì" khi dịch vụ bảo trì (?z=finance:maintenance) */
function Badge({ maintenance, className }: { maintenance?: boolean; className?: string }) {
  return maintenance ? <span className={cn("inline-flex h-[20px] shrink-0 items-center whitespace-nowrap rounded-full bg-secondary px-[var(--vp-space-inline-sm)] typo-caption-s text-foreground-secondary", className)}>Bảo trì</span> : null
}
/** Icon dịch vụ; ô {chờ data} → khung nét đứt */
const PLACEHOLDER_ICONS = ["piggy", "card", "gift", "phone", "bill", "plug", "calculator", "umbrella"]
function ServiceIcon({ item, icons, size }: { item: FinanceItem; icons: Icons; size: number }) {
  const n = Number(item.key.replace("service-", ""))
  return item.placeholder
    // Icon gen cùng bộ flat theo màu hạng (finance-ranks/flat-<màu>/svc-*.webp), cạnh vay.webp
    ? <img width={size} height={size} decoding="async" src={`${icons.vay.replace(/[^/]+$/, "")}svc-${PLACEHOLDER_ICONS[(n - 5) % PLACEHOLDER_ICONS.length]}.webp`} alt="" style={{ width: size, height: size }} className="shrink-0 object-contain" />
    : <img width={size} height={size} decoding="async" src={driverAsset(optimizedAsset(icons[item.icon]))} alt="" style={{ width: size, height: size }} className="shrink-0 object-contain" />
}

/** Đặc quyền tài chính: 2 card ví + mỗi dịch vụ 1 card ngang. Nội dung lấy từ HOME_FINANCE (home-release.ts). */
export function HomeFinance({ items, icons, href, lv = "l2", shown = true, maintenance = false }: { items: FinanceItem[]; icons: Icons; href: Href; lv?: Lv; shown?: boolean; phase?: Phase; maintenance?: boolean }) {
  const wallets = items.filter(item => item.group === "wallet")
  let services = items.filter(item => item.group === "service")
  const entry = WALLET_ENTRY[lv]
  // Chưa kích hoạt / đăng ký dở (23/10): ô "Sinh lời" đứng đầu (dẫn về bước kích hoạt như CTA ActivateCard), ẩn "Trả góp".
  // Không có mục earn (?earn=off) → không thêm ô Sinh lời.
  if (entry) {
    const earn = wallets.find(item => item.key === "earn")
    services = [...(earn ? [{ ...earn, group: "service" as const, name: "Sinh lời", icon: "saving" as const, path: entry.path }] : []), ...services.filter(item => item.key !== "installment")]
  }
  // Bảo trì: mọi ô dịch vụ không bấm được (path null), badge "Bảo trì"
  if (maintenance) services = services.map(item => ({ ...item, path: null }))
  // Ví (đã kích hoạt) cũng không bấm được khi bảo trì; ActivateCard giữ nguyên
  const walletCards = maintenance ? wallets.map(item => ({ ...item, path: null })) : wallets
  return <div className="px-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-lg)]">
    <FinanceCards wallets={entry ? wallets : walletCards} services={services} icons={icons} href={href} lv={lv} shown={shown} maintenance={maintenance} />
  </div>
}

/** Ví (2 cột): icon + › · tên · giá trị. Dịch vụ (full ngang, cùng thành phần): icon · tên + giá trị · CTA bên phải.
 * Dịch vụ: 1 mục → card ngang · 2 → 2 card trắng · ≥3 → lưới icon (xem ServiceGrid).
 * Dịch vụ chưa có màn (path null) → không bấm, ẩn CTA. */
function FinanceCards({ wallets, services, icons, href, lv, shown, maintenance }: { wallets: FinanceItem[]; services: FinanceItem[]; icons: Icons; href: Href; lv: Lv; shown: boolean; maintenance: boolean }) {
  const entry = WALLET_ENTRY[lv]
  const view = (item: FinanceItem) => {
    const balance = BALANCE[item.key]
    // Chưa kích hoạt / đăng ký dở: Ví VinPay + Smart Earn dẫn về bước kích hoạt, CTA là bước tiếp theo
    const gated = (item.key === "vinpay" || item.key === "earn") && entry
    const money = !gated && balance !== undefined
    const value = gated && item.key === "vinpay" ? entry.status : money ? (shown ? `${balance.toLocaleString("vi-VN")}đ` : "••••••đ") : item.sub
    const path = gated ? entry.path : item.path
    return { path, cta: path ? (gated ? entry.cta : item.cta) : undefined, money, value, promo: gated ? undefined : item.promo }
  }
  const link = (item: FinanceItem, v: ReturnType<typeof view>) => v.path && <Link prefetch={false} href={href(v.path, { from: "h4" })} aria-label={`${item.name}: ${v.value}. ${v.cta ?? ""}`} className={cn("absolute inset-0 rounded-14", focus)} />
  const icon = (item: FinanceItem, size = "size-[44px]") => <img decoding="async" src={driverAsset(optimizedAsset(icons[item.icon]))} alt="" className={cn(size, "shrink-0 object-contain")} />
  const cta = (v: ReturnType<typeof view>) => v.cta && <span className="flex shrink-0 items-center gap-[var(--vp-space-detail-gap)] typo-title-xs text-foreground-brand">{v.cta}<ChevronRight size={16} /></span>
  return <>
    {entry && wallets.length > 0 && <ActivateCard entry={entry} wallets={wallets} icons={icons} href={href} />}
    {/* 1 ví (ẩn Sinh lời) → card ngang cùng khuôn card 1 dịch vụ: icon · tên + số dư · chevron (cả card bấm được) */}
    {!entry && wallets.length === 1 && wallets.map(item => { const v = view(item)
      return <div key={item.key} aria-disabled={maintenance || undefined} className="relative rounded-14 bg-background p-[var(--vp-space-card-padding-compact)] flex items-center gap-[var(--vp-space-inline-lg)]">
        {link(item, v)}{icon(item)}
        <span className="min-w-0 flex-1 flex flex-col gap-[var(--vp-space-detail-gap)]">
          <span className="typo-title-s truncate">{item.name}</span>
          <span className={cn("typo-body-s text-foreground-secondary truncate", v.money && "tabular-nums")}>{v.value}</span>
        </span>
        {v.path && <ChevronRight size={20} className="shrink-0 text-foreground-tertiary" />}<Badge maintenance={maintenance} />
      </div> })}
    {/* Figma: 2 card ví 173×118, cách 12 · icon 40 · nhịp dọc 8 */}
    {!entry && wallets.length > 1 && <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">
      {wallets.map(item => { const v = view(item)
        return <div key={item.key} aria-disabled={maintenance || undefined} className="relative min-w-0 rounded-14 bg-background p-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-stack-sm)]">
          {/* Ví: không CTA; chevron thẳng hàng với tên ví (cả card bấm được) · bảo trì: badge góc trên-phải, không bấm */}
          {link(item, v)}{icon(item, "size-[40px]")}<Badge maintenance={maintenance} className="absolute top-[var(--vp-space-stack-md)] right-[var(--vp-space-inline-lg)]" />
          <span className="min-w-0 flex flex-col gap-[var(--vp-space-detail-gap)]">
            <span className="flex items-center gap-[var(--vp-space-inline-xs)]"><span className="min-w-0 flex-1 typo-body-s text-foreground-secondary truncate">{item.name}</span>{v.path && <ChevronRight size={20} className="shrink-0 text-foreground-tertiary" />}</span>
            <span className={cn("block typo-title-s truncate", v.money && "tabular-nums")}>{v.value}</span>
          </span>
        </div> })}
    </div>}
    {/* Dịch vụ theo số lượng: 1 → card ngang có CTA · 2 → 2 card trắng · ≥3 → lưới icon không nền (ServiceGrid) */}
    {services.length === 2 ? <div className="grid grid-cols-2 gap-[var(--vp-space-inline-md)]">
      {/* 2 dịch vụ: 2 card trắng cùng khuôn card ví (icon + badge · tên › · mô tả) */}
      {services.map(item => { const v = view(item)
        return <div key={item.key} data-todo={v.path || maintenance ? undefined : `Chưa có màn ${item.name}`} aria-disabled={maintenance || undefined} className="relative min-w-0 rounded-14 bg-background p-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-stack-md)]">
          {link(item, v)}
          <span className="flex items-start justify-between gap-[var(--vp-space-inline-xs)]"><ServiceIcon item={item} icons={icons} size={44} /><Badge maintenance={maintenance} /></span>
          <span className="min-w-0 flex flex-col gap-[var(--vp-space-detail-gap)]">
            <span className="flex items-center gap-[var(--vp-space-inline-xs)]"><span className="min-w-0 flex-1 typo-body-s text-foreground-secondary truncate">{item.name}</span>{v.path && <ChevronRight size={20} className="shrink-0 text-foreground-tertiary" />}</span>
            <span className="typo-title-xs truncate">{item.sub}</span>
          </span>
        </div> })}
    </div>
    : services.length > 2 ? <ServiceGrid items={services} icons={icons} href={href} maintenance={maintenance} /> : services.map(item => { const v = view(item)
      return <div key={item.key} data-todo={v.path || maintenance ? undefined : `Chưa có màn ${item.name}`} aria-disabled={maintenance || undefined} className="relative rounded-14 bg-background p-[var(--vp-space-card-padding-compact)] flex items-center gap-[var(--vp-space-inline-lg)]">
        {link(item, v)}<span className="relative shrink-0">{icon(item)}<Badge maintenance={maintenance} className="absolute -top-[var(--vp-space-item-gap-compact)] left-1/2 -translate-x-1/2" /></span>
        {/* Dịch vụ: tên đậm + mô tả/hạn mức chữ phụ (khuyến mãi chạy luân phiên, chữ vàng) */}
        <span className="min-w-0 flex-1 flex flex-col gap-[var(--vp-space-detail-gap)]">
          <span className="typo-title-s truncate">{item.name}</span>
          {v.promo ? <RotatingValue lines={[v.value, v.promo]} className="typo-body-s text-foreground-secondary" /> : <span className="typo-body-s text-foreground-secondary line-clamp-2">{v.value}</span>}
        </span>
        {cta(v)}
      </div> })}
  </>
}

/** Giá trị chạy luân phiên 3s/lần: hạn mức ↔ khuyến mãi (chữ vàng ánh kim). Đứng yên khi reduced motion. */
function RotatingValue({ lines, className = "typo-title-s" }: { lines: string[]; className?: string }) {
  const [i, setI] = React.useState(0)
  React.useEffect(() => {
    if (lines.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t = setInterval(() => setI(v => (v + 1) % lines.length), 3000)
    return () => clearInterval(t)
  }, [lines.length])
  return <span className="block overflow-hidden">
    <span key={i} className={cn("block truncate animate-in fade-in slide-in-from-bottom-3 duration-500", className, i > 0 && cn("typo-title-xs", styles.goldText))}>{lines[i]}</span>
  </span>
}

/** Lưới icon không nền, chia cột cho hàng cân: 3 → 3 cột · 4 → 4 · 5–6 → 3 cột 2 hàng · 7–8 → 4 cột 2 hàng ·
 *  >8 → 4 cột, 7 ô + "Xem tất cả" (sheet liệt kê đủ) để khối tối đa 2 hàng */
const GRID_MAX = 8
function ServiceGrid({ items, icons, href, maintenance }: { items: FinanceItem[]; icons: Icons; href: Href; maintenance: boolean }) {
  const [all, setAll] = React.useState(false)
  const overflow = items.length > GRID_MAX
  const visible = overflow ? items.slice(0, GRID_MAX - 1) : items
  // 22/10: badge ở góc trên-phải icon (không đè giữa đầu icon — trước bị che thành "khuyết")
  const icon = (item: FinanceItem) => <><ServiceIcon item={item} icons={icons} size={40} /><Badge maintenance={maintenance} className="absolute top-0 right-0" /></>
  // Không nền trắng (22/10): icon + tên nằm thẳng trên sheet; hàng cao theo ô cao nhất (tên tối đa 2 dòng)
  // Figma 4 dịch vụ: ô 84×80 · pt 12 (chỗ badge) · icon 40 · cách 8 · tên Body/S Foreground/Primary
  const tile = "relative min-w-0 flex flex-col items-center gap-[var(--vp-space-stack-sm)] rounded-14 pt-[var(--vp-space-card-padding-compact)]"
  const label = "w-full line-clamp-2 text-center typo-body-s"
  const grid = "grid gap-x-[var(--vp-space-inline-md)] gap-y-[var(--vp-space-stack-md)]"
  const renderTile = (item: FinanceItem, onPick?: () => void) => item.path
    ? <Link prefetch={false} key={item.key} href={href(item.path, { from: "h4" })} onClick={onPick} className={cn(tile, focus)}>{icon(item)}<span className={label}>{item.name}</span></Link>
    : <div key={item.key} data-todo={maintenance ? undefined : `Chưa có màn ${item.name}`} aria-disabled={maintenance || undefined} className={tile}>{icon(item)}<span className={label}>{item.name}</span></div>
  // Sheet "Tất cả dịch vụ": nhóm theo category (thứ tự FINANCE_CATEGORIES), mỗi nhóm = tiêu đề section + lưới 4 cột cùng ô
  const groups = FINANCE_CATEGORIES.map(cat => ({ cat, list: items.filter(item => (item.category ?? "Khác") === cat) })).filter(g => g.list.length > 0)
  return <>
    <div className={cn(grid, items.length === 3 || items.length === 5 || items.length === 6 ? "grid-cols-3" : "grid-cols-4")}>
      {visible.map(item => renderTile(item))}
      {overflow && <button type="button" onClick={() => setAll(true)} className={cn(tile, focus)}>
        {/* Icon 3D "Xem tất cả" theo màu hạng (finance-ranks/flat-<màu>/xem-tat-ca.webp) */}
        <img width={40} height={40} decoding="async" src={driverAsset(optimizedAsset(icons.xemTatCa))} alt="" style={{ width: 40, height: 40 }} className="shrink-0 object-contain" />
        <span className={label}>Xem tất cả</span>
      </button>}
    </div>
    {overflow && <BottomSheet open={all} onClose={() => setAll(false)} onBack={() => setAll(false)} closeIcon="x" title="Tất cả dịch vụ" className="max-w-[390px]">
      {/* Slot sheet đã có px-[16px] → tiêu đề/lưới không thêm gutter */}
      <div className="flex flex-col pb-[var(--vp-space-stack-lg)]">
        {groups.map(({ cat, list }) => <section key={cat} aria-label={cat}>
          <h3 className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s">{cat} {"{chờ data}"}</h3>
          <div className={cn(grid, "grid-cols-4")}>{list.map(item => renderTile(item, () => setAll(false)))}</div>
        </section>)}
      </div>
    </BottomSheet>}
  </>
}
