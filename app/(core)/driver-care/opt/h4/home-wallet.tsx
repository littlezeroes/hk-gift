"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import * as React from "react"
import Link from "next/link"
import { optimizedAsset } from "../../optimized-asset"
import { Eye, EyeOff } from "../../_icons"
import { cn } from "@core/lib/utils"
import styles from "./home.module.css"
import { servicePath } from "../../services/content"
import type { RankVisual } from "../../rank-config"
import type { Lv } from "../../_ui"

type Href = (path: string, extra?: Record<string, string>) => string
type Icons = RankVisual["financeIcons"]

// Số dư minh hoạ — thay bằng số dư thật từ Ví VinPay / Smart Earn.
const VINPAY_BALANCE = 2_450_000
const EARN_BALANCE = 15_320_000

/** Thẻ dịch vụ tài chính sau 2 thẻ ví (brief Driver Care Home 19/10: Cashloan). Thêm dịch vụ = thêm 1 dòng.
 * Quỹ dự phòng (vay nhanh): hạn mức đến 100 triệu · 0% lãi cho khoản vay dưới 3 triệu (nhãn có hiệu ứng ánh sáng). */
const SERVICES: { label: string; value: string; promo: string; note: string; art: keyof Icons; path: string }[] = [
  { label: "Vay nhanh", value: "Đến 100 triệu", promo: "Vay 3tr lãi 0%", note: "lãi 0% cho khoản vay dưới 3 triệu", art: "vay", path: servicePath("loan") },
]

/** Entry point Ví VinPay theo trạng thái ví (brief 19/10, mục 4):
 *  l0 chưa đăng ký/kích hoạt → CTA "Đăng ký ví" → luồng đăng ký/kích hoạt ví
 *  l1 đang đăng ký dở      → CTA "Hoàn tất đăng ký ví" → tiếp tục tại bước đang dở
 *  l2 đã kích hoạt          → số dư → màn hình Ví */
const WALLET_ENTRY: Record<Lv, { status: string; cta?: string; path: string }> = {
  l0: { status: "Chưa kích hoạt", cta: "Đăng ký ví", path: "/driver-care/activate" },
  l1: { status: "Đang đăng ký dở", cta: "Hoàn tất đăng ký ví", path: "/driver-care/activate/verification" },
  l2: { status: "", path: "/driver-care/home/vi" },
}

export function HomeWallet({ icons, href, lv = "l2", children }: { icons: Icons; href: Href; lv?: Lv; children?: React.ReactNode }) {
  const [shown, setShown] = React.useState(true)
  const entry = WALLET_ENTRY[lv]
  const active = lv === "l2"
  const money = (n: number) => shown ? `${n.toLocaleString("vi-VN")}đ` : "••••••đ"
  const spoken = (n: number) => shown ? `${n.toLocaleString("vi-VN")} đồng` : "đã ẩn số dư"
  const img = (src: string) => driverAsset(optimizedAsset(src))!
  const eye = <button type="button" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} onClick={() => setShown(v => !v)}
    className="relative z-10 -my-[var(--vp-space-detail-stack)] -mr-[var(--vp-space-inline-sm)] flex size-[28px] shrink-0 items-center justify-center rounded-8 text-foreground-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
    {shown ? <Eye size={14} /> : <EyeOff size={14} />}
  </button>
  /* 3 ô cùng 1 khuôn: icon (+ slot phải) · tên · giá trị.
   * Chưa kích hoạt / đang đăng ký dở: giá trị = bước tiếp theo (màu brand), không báo lỗi. */
  const tiles: { key: string; name: string; icon: string; path: string; value: string; brand?: boolean; slot?: React.ReactNode; rotate?: string[]; label: string }[] = [
    active
      ? { key: "vinpay", name: "Ví VinPay", icon: icons.wallet, path: entry.path, value: money(VINPAY_BALANCE), slot: eye, label: `Ví VinPay: ${spoken(VINPAY_BALANCE)}` }
      : { key: "vinpay", name: "Ví VinPay", icon: icons.wallet, path: entry.path, value: lv === "l1" ? "Hoàn tất" : "Đăng ký ví", brand: true, label: `Ví VinPay: ${entry.cta}` },
    active
      ? { key: "earn", name: "Sinh lời", icon: icons.saving, path: servicePath("saving"), value: money(EARN_BALANCE), label: `Smart Earn: ${spoken(EARN_BALANCE)}` }
      : { key: "earn", name: "Sinh lời", icon: icons.saving, path: entry.path, value: "Đến 5,7%/năm", brand: true, label: "Smart Earn: mở sau khi kích hoạt Ví VinPay" },
    ...SERVICES.map(s => ({ key: s.label, name: s.label, icon: icons[s.art], path: s.path, value: s.value, rotate: [s.value, s.promo],
      label: `${s.label}: hạn mức ${s.value.toLowerCase()}, ${s.note}` })),
  ]
  // rounded-[var(--radius-28)] thay rounded-28: class rounded-* có mask-image (smooth corner) sẽ cắt mất shadow
  return <section data-group="wallet" aria-label="Ví và dịch vụ tài chính" className="relative mx-[var(--vp-space-item-gap)] overflow-hidden rounded-[var(--radius-28)] bg-overlay-evaluated backdrop-blur-[10px] shadow-soft">
    <div className="grid grid-cols-3 divide-x divide-border">
      {tiles.map(t => <div key={t.key} className="relative min-w-0 px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-surface-inline-inset)] flex flex-col gap-[var(--vp-space-stack-sm)]">
        <Link prefetch={false} href={href(t.path, { from: "h4" })} aria-label={t.label} className="absolute inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" />
        <img decoding="async" src={img(t.icon)} alt="" className="size-[28px] shrink-0 object-contain" />
        <span className="flex flex-col gap-[var(--vp-space-detail-gap)]">
          {/* Nút ẩn/hiện số dư: mắt nhỏ ngay sau tên ví (Mobbin: X Money, Neo Financial) thay vì icon lớn góc phải */}
          <span className="flex min-w-0 items-center gap-[var(--vp-space-detail-gap)]"><span aria-hidden="true" className="truncate typo-body-s text-foreground-secondary">{t.name}</span>{t.slot}</span>
          <span aria-hidden="true">{t.rotate ? <RotatingValue lines={t.rotate} /> : <span className={cn("block truncate typo-title-xs tabular-nums", t.brand && "text-foreground-brand")}>{t.value}</span>}</span>
        </span>
      </div>)}
    </div>
    {children}
  </section>
}

/** Giá trị chạy luân phiên 3s/lần (trượt lên + hiện dần): hạn mức ↔ khuyến mãi (chữ vàng ánh kim). Đứng yên khi reduced motion. */
function RotatingValue({ lines }: { lines: string[] }) {
  const [i, setI] = React.useState(0)
  React.useEffect(() => {
    if (lines.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t = setInterval(() => setI(v => (v + 1) % lines.length), 3000)
    return () => clearInterval(t)
  }, [lines.length])
  return <span className="block h-[20px] overflow-hidden">
    <span key={i} className={cn("block truncate typo-title-xs animate-in fade-in slide-in-from-bottom-3 duration-500", i > 0 && styles.goldText)}>{lines[i]}</span>
  </span>
}
