"use client"

import { earnHome } from "../sinhloi/earn-home"
import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronRight, ScanLine } from "lucide-react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { StatusBar } from "@core/components/ui/device"
import { HomeIcon } from "./_icons"
import { HomeServices, MoneyActions, ReminderStack, type HomeReminder } from "./_home-sections"
import { PROMO, PromoCard, type HomeState } from "./_screen"
import home from "./home.module.css"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/*
 * Home · Slots — ráp wireframe slot structure (chốt 31/10) lên library Home options.
 * Khung 5 slot cố định, nội dung là dữ liệu:
 *   1 Tiền của tôi (tổng + nguồn tiền)  2 Thao tác ví  3 Cần xử lý
 *   4 Dịch vụ  5 Dành cho bạn
 * Sản phẩm chưa dùng nằm ở slot 5 (khuôn chung, bán ngang nhau);
 * kích hoạt rồi thì thăng lên slot 1. Tab bar 5 vị trí, QR giữa.
 * Custom số lượng dùng chung catalog: ?svc=1–12 · ?actions=1–4 · ?reminders=1–2
 */

const FUND = "/core-wallet/flows?flow=F01&state=F01-S02"
const HISTORY = "/core-wallet/flows?embedded=1&nav=home&flow=F22&state=F22-S03"

const VND = (value: number) => `${value.toLocaleString("vi-VN")}đ`

export function SlotsHome({ state }: { state: HomeState }) {
  const router = useRouter()
  const query = useSearchParams()
  const [shown, setShown] = React.useState(true)
  const services = Math.min(12, Math.max(1, Number(query.get("svc")) || 2))
  const actions = Math.min(4, Math.max(1, Number(query.get("actions")) || 3))
  const open = (path: string) => {
    const url = new URL(path, window.location.origin)
    for (const key of ["brand", "theme"]) {
      const value = query.get(key)
      if (value) url.searchParams.set(key, value)
    }
    router.push(url.pathname + url.search)
  }

  const wallet = state.funded ? 5_000_000 : 0
  const earning = state.earn === "on" && state.funded ? 5_000_000 : 0
  const money = (value: number) => (shown ? VND(value) : "••••••đ")

  /* Slot 1 — nguồn tiền đã kích hoạt; Sinh lời chưa bật thì KHÔNG hiện ở đây (xuống slot 6) */
  const rows: { label: string; value: string; href: string; note?: string }[] = [
    { label: "Số dư ví", value: money(wallet), href: FUND },
    ...(state.earn === "on"
      ? [{ label: "Sinh lời", value: money(earning), note: shown ? "+1.120đ hôm qua" : undefined, href: earnHome() }]
      : []),
  ]

  /* Slot 3 — việc đang chờ, theo state */
  const reminders: HomeReminder[] = [
    ...(state.otp === "off" ? [{ id: "otp", title: "Kích hoạt Smart OTP", sub: "Để xác thực giao dịch", cta: "Bật ngay", href: "/driver-care/smart-otp", art: "/driver-home/rem-otp.webp" }] : []),
    { id: "bank", title: "Liên kết ngân hàng", sub: "Nạp, rút tiền thuận tiện hơn", cta: "Liên kết", href: "/driver-care/link", art: "/driver-home/rem-bank.webp" },
  ].slice(0, Math.min(2, Math.max(1, Number(query.get("reminders")) || 2)))

  /* Slot 5 — kệ sản phẩm chưa dùng, khuôn chung */
  const offers = ([
    ...(state.earn === "off" ? ["earn" as const] : []),
    ...(state.loan === "off" ? ["loan" as const] : []),
  ]).map(key => ({ key, label: key === "earn" ? "SINH LỜI" : "VAY LINH HOẠT", ...PROMO[key][state[key]], art: PROMO[key].art }))

  return (
    <main data-wallet-ui data-home-concept="slots" className={`${home.homeBackground} min-h-dvh text-foreground`}>
      <StatusBar os="notch" transparent />
      {/* Icon-only: số tiền 40px bên dưới là title của màn, không thêm text nhỏ */}
      <header className="flex h-[56px] items-center justify-end px-[var(--vp-space-card-padding)]">
        <Button variant="secondary" size="32" motion="none" aria-label="Thông báo" onClick={() => open("/driver-care/notifications")}>
          <HomeIcon name="notification-02" size={20} />
        </Button>
      </header>

      {/* ── Slot 1 · Tiền của tôi ── */}
      <section aria-label="Tiền của bạn" className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-xs)]">
        <div className="flex items-center gap-[var(--vp-space-inline-md)]">
          <span className="typo-body-s text-foreground-secondary">Tổng tiền của bạn</span>
          <Button variant="secondary" size="32" motion="none" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} onClick={() => setShown(value => !value)}>
            <HomeIcon name={shown ? "view" : "view-off"} size={16} />
          </Button>
        </div>
        <p className="pt-[var(--vp-space-detail-gap)] text-[40px] leading-[48px] font-bold tabular-nums">{money(wallet + earning)}</p>
        <div className="pt-[var(--vp-space-stack-xs)]">
          {rows.map(row => (
            <Button key={row.label} variant="secondary" motion="none" className="h-auto w-full justify-between rounded-14 bg-transparent px-0 py-[var(--vp-space-surface-block-inset)]" onClick={() => open(row.href)}>
              <span className="flex flex-col items-start gap-[var(--vp-space-detail-gap)]">
                <span className="typo-body-m">{row.label}</span>
                {row.note && <span className="typo-caption-m text-foreground-secondary">{row.note}</span>}
              </span>
              <span className="flex items-center gap-[var(--vp-space-inline-xs)] typo-title-xs tabular-nums">{row.value}<ChevronRight size={15} /></span>
            </Button>
          ))}
        </div>
      </section>

      {/* ── Slot 2 · Thao tác ví ── */}
      <div className="px-[var(--vp-space-card-padding)]">
        <MoneyActions count={actions} />
      </div>

      {/* ── Slot 3 · Cần xử lý ── */}
      <section aria-label="Cần xử lý" className="pt-[var(--vp-space-section-gap)]">
        <ReminderStack items={reminders} />
      </section>

      {/* ── Slot 4 · Dịch vụ ── */}
      <section aria-label="Dịch vụ" className="pt-[var(--vp-space-stack-sm)]">
        <h2 className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-stack-xs)] typo-title-s">Dịch vụ</h2>
        <HomeServices count={services + 1} hideEarning rank={state.rank} earn={{ value: "", href: "/sinhloi/intro" }} loan={{ value: state.loan === "on" ? "30.000.000đ" : "Đến 50 triệu", href: "/cash-loan" }} />
      </section>

      {/* ── Slot 5 · Dành cho bạn — sản phẩm chưa dùng, khuôn chung, không thằng nào to hơn ── */}
      {offers.length > 0 && (
        <section aria-label="Dành cho bạn" className="pb-[calc(var(--vp-layout-clearance-glass-navigation)_+_var(--vp-space-stack-lg))]">
          <h2 className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s">Dành cho bạn</h2>
          <div className="grid gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-card-padding)]">
            {offers.map(offer => (
              <PromoCard key={offer.key} art={offer.art} label={offer.label} title={offer.title} sub={offer.sub} href={offer.href} />
            ))}
          </div>
        </section>
      )}
      {offers.length === 0 && <div className="pb-[calc(var(--vp-layout-clearance-glass-navigation)_+_var(--vp-space-stack-lg))]" />}

      {/* ── Tab bar 5 vị trí, QR giữa ── */}
      <GlassBar
        data-home-navigation
        bottomFade
        activeItem="home"
        className={`bottom-[var(--vp-space-section-break)] ${home.glassBar}`}
        mainItem={{ icon: <ScanLine size={22} />, label: "Quét QR", onClick: () => open("/ia/tab-qr") }}
        onItemChange={value => {
          if (value === "history") open(HISTORY)
          if (value === "account") open("/core-wallet/account")
        }}
        items={[
          { value: "home", label: "Trang chủ", icon: <HomeIcon name="wallet-01" />, activeIcon: <HomeIcon name="wallet-01-solid" /> },
          { value: "services", label: "Dịch vụ", icon: <HomeIcon name="grid-view" /> },
          { value: "history", label: "Giao dịch", icon: <HomeIcon name="clock-01" />, activeIcon: <HomeIcon name="clock-01-solid" /> },
          { value: "account", label: "Tài khoản", icon: <HomeIcon name="user" /> },
        ]}
      />
      <div aria-hidden className="fixed inset-x-0 bottom-[var(--vp-space-stack-md)] mx-auto flex max-w-[390px] justify-center"><HomeIndicatorBar /></div>
    </main>
  )
}
