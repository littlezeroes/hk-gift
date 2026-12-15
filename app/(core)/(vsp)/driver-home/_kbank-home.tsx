"use client"

import { earnHome } from "../sinhloi/earn-home"
import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronRight } from "lucide-react"
import Image from "next/image"
import { RANK_CONFIG } from "@core-app/driver-care/rank-config"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { StatusBar } from "@core/components/ui/device"
import { HomeIcon } from "./_icons"
import { HomeServices, MoneyActions, ReminderStack, type HomeReminder } from "./_home-sections"
import { PROMO, SERVICE, PromoCard, type HomeState } from "./_screen"
import home from "./home.module.css"
import css from "./kbank-home.module.css"
import { WalletGuilloche } from "./_wallet-guilloche"
import { WalletMaterial } from "./_wallet-material"
import { sheetPalette } from "./_sheet-palettes"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/** Kbank screenshot adaptation: earning account behind the everyday wallet. */
export function KbankHome({ state }: { state: HomeState }) {
  const router = useRouter()
  const query = useSearchParams()
  const [shown, setShown] = React.useState(true)
  const open = (path: string) => {
    const url = new URL(path, window.location.origin)
    for (const key of ["brand", "theme"]) {
      const value = query.get(key)
      if (value) url.searchParams.set(key, value)
    }
    router.push(url.pathname + url.search)
  }
  const money = shown ? state.funded ? "5.000.000đ" : "0đ" : "••••••đ"
  const earning = shown ? state.earn === "on" && state.funded ? "5.000.000đ" : "0đ" : "••••••đ"
  const reminders: HomeReminder[] = [
    ...(state.otp === "off" ? [{ id: "otp", art: "/driver-home/rem-otp.webp", title: "Kích hoạt Smart OTP", sub: "Để xác thực giao dịch", cta: "Bật ngay", href: "/driver-care/smart-otp" }] : []),
    { id: "bank", art: "/driver-home/rem-bank.webp", title: "Liên kết ngân hàng", sub: "Nạp, rút tiền thuận tiện hơn", cta: "Liên kết", href: "/driver-care/link" },
  ].slice(0, Math.min(2, Math.max(1, Number(query.get("reminders")) || 2)))

  return <main data-wallet-ui data-home-concept="kbank" data-sheet-palette={sheetPalette(query.get("sheet")).id} className={`${home.homeBackground} ${css.screen} text-foreground`}>
    <div className={css.top}>
    <StatusBar os="notch" transparent />
    <header className="flex h-[56px] items-center justify-between px-[var(--vp-space-card-padding)]">
      <div className="flex items-center gap-[var(--vp-space-inline-md)]"><h1 className="typo-title-m">VinPay</h1></div>
      <Button variant="secondary" motion="none" size="32" className="relative size-[40px] p-0" aria-label="Thông báo" onClick={() => open("/driver-care/notifications")}>
        <HomeIcon name="notification-02" size={21} /><span aria-hidden className="absolute -right-[var(--vp-space-detail-gap)] -top-[var(--vp-space-detail-gap)] rounded-full bg-danger px-[var(--vp-space-inline-xs)] typo-caption-s text-danger-foreground">9</span>
      </Button>
    </header>
    </div>


    <section aria-label="Ví và sinh lời" className="relative px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]">
      <div className={css.walletCard}>
        <WalletMaterial />
        <WalletGuilloche />
        <div className="flex items-center justify-between gap-[var(--vp-space-inline-md)]"><span className="typo-body-s text-foreground-secondary">Số dư VinPay</span>
          <Button variant="secondary" size="32" motion="none" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} className={css.eye} onClick={() => setShown(value => !value)}><HomeIcon name={shown ? "view" : "view-off"} size={18} /></Button>
        </div>
        <p className="typo-heading-l tabular-nums">{money}</p>


      </div>
      <Button variant="secondary" motion="none" className={css.earningTab} onClick={() => open(state.earn === "on" ? earnHome() : "/sinhloi/intro")}>
        <span className="flex items-center gap-[var(--vp-space-inline-md)]"><Image src={RANK_CONFIG[state.rank].financeIcons.saving} alt="" width={28} height={28} className="object-contain" /><span className="typo-title-s">Sinh lời</span></span>
        <span className="ml-auto flex items-center gap-[var(--vp-space-inline-md)] typo-title-xs tabular-nums">{state.earn === "on" ? earning : "Bật ngay"}<ChevronRight size={16} /></span>
      </Button>
    </section>

    <div className={`${home.hero} ${css.outsideActions} relative px-[var(--vp-space-card-padding)]`}>
      <MoneyActions count={Math.min(4, Math.max(1, Number(query.get("actions")) || 4))} />
    </div>

    <section aria-label="Cần hoàn tất" className={`${css.reminderRegion} relative pt-[var(--vp-space-card-padding)] pb-[var(--vp-space-card-padding)]`}><ReminderStack items={reminders} /></section>
    <div data-home-sheet className={css.contentSheet}>
    <section aria-label="Dịch vụ tài chính" className="relative pt-[var(--vp-space-section-gap)]"><HomeServices hideEarning count={Math.max(2, Math.min(12, Number(query.get("svc")) || 2))} rank={state.rank} earn={SERVICE.earn[state.earn]} loan={SERVICE.loan[state.loan]} /></section>
    <section aria-label="Dành cho bạn" className="relative pb-[var(--vp-layout-clearance-glass-navigation)]">
      <h2 className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s">Dành cho bạn</h2>
      <div className="grid gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-card-padding)]">{(["earn", "loan"] as const).map(key => <PromoCard key={key} art={PROMO[key].art} label={key === "earn" ? "SINH LỜI" : "VAY LINH HOẠT"} {...PROMO[key][state[key]]} />)}</div>
    </section>
    </div>
    <GlassBar bottomFade className={`bottom-[var(--vp-space-section-break)] ${home.glassBar}`} activeItem="home" onItemChange={value => { if (value === "history") open("/core-wallet/flows?embedded=1&nav=home&flow=F22&state=F22-S03"); if (value === "account") open("/core-wallet/account") }} items={[
      { value: "home", label: "VinPay", icon: <HomeIcon name="wallet-01" />, activeIcon: <HomeIcon name="wallet-01-solid" /> },
      { value: "history", label: "Lịch sử", icon: <HomeIcon name="clock-01" />, activeIcon: <HomeIcon name="clock-01-solid" /> },
      { value: "account", label: "Tài khoản", icon: <HomeIcon name="user" /> },
    ]} />
    <div aria-hidden className="fixed inset-x-0 bottom-[var(--vp-space-stack-md)] mx-auto flex max-w-[390px] justify-center"><HomeIndicatorBar /></div>
  </main>
}
