"use client"

import { earnHome } from "../sinhloi/earn-home"
import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ScanLine, Search } from "lucide-react"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { StatusBar } from "@core/components/ui/device"
import { HomeIcon, type HomeIconName } from "./_icons"
import { HomeServices, ReminderStack, type HomeReminder } from "./_home-sections"
import { PROMO, PromoCard, SERVICE, type HomeState } from "./_screen"
import home from "./home.module.css"
import css from "./sumeria-home.module.css"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/*
 * Home VinPay, ví kiểu Sumeria: 2 thẻ Số dư và Sinh lời trong ví, action là các ô glass trên túi ví.
 * Phần dưới dùng lại component Home: ReminderStack, HomeServices, PromoCard, GlassBar.
 * Custom: ?actions=1–5 · ?svc=1–12 · ?reminders=1–2 · bal/earn/loan/otp. Số tiền là dữ liệu mẫu.
 */

const HISTORY = "/core-wallet/flows?embedded=1&nav=home&flow=F22&state=F22-S03"
const ACTIONS: { title: string; label: string; icon: HomeIconName; href: string }[] = [
  { title: "Nạp tiền", label: "Vào ví", icon: "add-01", href: "/core-wallet/flows?flow=F01&state=F01-S02" },
  { title: "Rút tiền", label: "Từ ví", icon: "arrow-up-02", href: "/core-wallet/flows?flow=F05&state=F05-S02" },
  { title: "Chuyển tiền", label: "Bạn bè", icon: "money-send-02", href: "/transfer/entry" },
  { title: "Thanh toán", label: "Hóa đơn", icon: "wallet-01", href: "/ia/tab-qr" },
  { title: "Nhận tiền", label: "Mã QR", icon: "arrow-down-02", href: "/ia/tab-qr" },
]

export function SumeriaHome({ state }: { state: HomeState }) {
  const router = useRouter()
  const query = useSearchParams()
  const [shown, setShown] = React.useState(true)
  const count = Math.min(5, Math.max(1, Number(query.get("actions")) || 4))
  const services = Math.min(12, Math.max(1, Number(query.get("svc")) || 2))
  const open = (path: string) => {
    const url = new URL(path, window.location.origin)
    for (const key of ["brand", "theme"]) {
      const value = query.get(key)
      if (value) url.searchParams.set(key, value)
    }
    router.push(url.pathname + url.search)
  }
  const money = (value: string) => (shown ? value : "••••••đ")
  const reminders: HomeReminder[] = [
    ...(state.otp === "off" ? [{ id: "otp", title: "Kích hoạt Smart OTP", sub: "Để xác thực giao dịch", cta: "Bật ngay", href: "/driver-care/smart-otp", art: "/driver-home/rem-otp.webp" }] : []),
    { id: "bank", title: "Liên kết ngân hàng", sub: "Nạp, rút tiền thuận tiện hơn", cta: "Liên kết", href: "/driver-care/link", art: "/driver-home/rem-bank.webp" },
  ].slice(0, Math.min(2, Math.max(1, Number(query.get("reminders")) || 2)))

  return <main data-wallet-ui data-home-concept="sumeria" className={css.screen}>
    <StatusBar os="notch" transparent />
    <div className={css.search}>
      <Search size={22} aria-hidden />
      <span>Tìm dịch vụ</span>
      <button type="button" aria-label="Thông báo" onClick={() => open("/driver-care/notifications")}><HomeIcon name="notification-02" size={22} /></button>
    </div>

    <section aria-label="Tiền của bạn" className={css.wallet}>
      <div className={css.back} />
      <button type="button" className={`${css.card} ${css.earn}`} onClick={() => open(state.earn === "on" ? earnHome() : "/sinhloi/intro")}>
        Sinh lời<strong>{state.earn === "on" ? money(state.funded ? "5.000.000đ" : "0đ") : "Bật ngay"}</strong>
      </button>
      <div className={`${css.card} ${css.balance}`}>
        Số dư
        <strong>{money(state.funded ? "5.000.000đ" : "0đ")}</strong>
        <button type="button" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} onClick={() => setShown(value => !value)}><HomeIcon name={shown ? "view" : "view-off"} size={18} /></button>
      </div>
      <div className={css.pocket} />
      <nav aria-label="Thao tác ví" className={css.actions} data-count={count}>
        {ACTIONS.slice(0, count).map(action => <button type="button" key={action.title} onClick={() => open(action.href)}>
          <HomeIcon name={action.icon} size={22} />
          <span><strong>{action.title}</strong><small>{action.label}</small></span>
        </button>)}
      </nav>
    </section>

    <section aria-label="Cần hoàn tất" className="pt-[var(--vp-space-section-gap)]"><ReminderStack items={reminders} /></section>
    <section aria-label="Dịch vụ" className="pt-[var(--vp-space-section-gap)]">
      <HomeServices count={services + 1} hideEarning rank={state.rank} earn={SERVICE.earn[state.earn]} loan={SERVICE.loan[state.loan]} />
    </section>
    <section aria-label="Dành cho bạn" className="pb-[var(--vp-layout-clearance-glass-navigation)]">
      <h2 className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s">Dành cho bạn</h2>
      <div className="grid gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-card-padding)]">{(["earn", "loan"] as const).map(key => <PromoCard key={key} art={PROMO[key].art} label={key === "earn" ? "SINH LỜI" : "VAY LINH HOẠT"} {...PROMO[key][state[key]]} />)}</div>
    </section>

    <GlassBar data-home-navigation bottomFade activeItem="home" className={`bottom-[var(--vp-space-section-break)] ${home.glassBar}`}
      mainItem={{ icon: <ScanLine size={22} />, label: "Quét QR", onClick: () => open("/ia/tab-qr") }}
      onItemChange={value => { if (value === "history") open(HISTORY); if (value === "account") open("/core-wallet/account") }}
      items={[
        { value: "home", label: "Trang chủ", icon: <HomeIcon name="wallet-01" />, activeIcon: <HomeIcon name="wallet-01-solid" /> },
        { value: "services", label: "Dịch vụ", icon: <HomeIcon name="grid-view" /> },
        { value: "history", label: "Giao dịch", icon: <HomeIcon name="clock-01" />, activeIcon: <HomeIcon name="clock-01-solid" /> },
        { value: "account", label: "Tài khoản", icon: <HomeIcon name="user" /> },
      ]} />
    <div aria-hidden className="fixed inset-x-0 bottom-[var(--vp-space-stack-md)] mx-auto flex max-w-[390px] justify-center"><HomeIndicatorBar /></div>
  </main>
}
