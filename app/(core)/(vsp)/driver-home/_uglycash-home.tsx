"use client"

import { earnHome } from "../sinhloi/earn-home"
import * as React from "react"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronRight } from "lucide-react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { StatusBar } from "@core/components/ui/device"
import { WalletBackground } from "../core-wallet/_background"
import { RANK_CONFIG } from "@core-app/driver-care/rank-config"
import { HomeIcon } from "./_icons"
import { HomeServices, MoneyActions, ReminderStack, type HomeReminder } from "./_home-sections"
import { PROMO, SERVICE, PromoCard, type HomeState } from "./_screen"
import home from "./home.module.css"
import css from "./uglycash-home.module.css"
import { FintechHeader } from "./_fintech-header"
import { findFintechHeader } from "./_fintech-header-catalog"
import { NativeFintechHeader } from "./_native-fintech-header"
import { HomeHeader } from "./_home-header"
import { findHomeHeader } from "./_home-header-catalog"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/** User reference: UGLYCASH. Earning back-card, balance face, one service row. */
export function UglycashHome({ state }: { state: HomeState }) {
  const router = useRouter()
  const query = useSearchParams()
  const [shown, setShown] = React.useState(true)
  const fintechHeader = findFintechHeader(query.get("header"))
  const headerOption = findHomeHeader(query.get("hdr"))
  const services = Math.min(12, Math.max(1, Number(query.get("svc")) || 1))
  const actions = Math.min(4, Math.max(1, Number(query.get("actions")) || 2))
  const backgroundTone = query.get("bg") === "brand" ? "brand" : query.get("bg") === "mono" ? "mono" : "layout"
  const actionRef = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    const actions = actionRef.current
    const main = actions?.closest("main")
    if (!actions || !main) return
    const measure = () => main.style.setProperty("--ugly-hero-end", `${actions.getBoundingClientRect().bottom - main.getBoundingClientRect().top}px`)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(actions)
    const card = main.querySelector('[data-balance-card]')
    if (card) observer.observe(card)
    return () => observer.disconnect()
  }, [state.earn, state.funded, actions, fintechHeader?.id, headerOption?.id])
  const icons = RANK_CONFIG[state.rank].financeIcons
  const open = (path: string) => {
    const url = new URL(path, window.location.origin)
    for (const key of ["brand", "theme"]) {
      const value = query.get(key)
      if (value) url.searchParams.set(key, value)
    }
    router.push(url.pathname + url.search)
  }
  const balance = shown ? state.funded ? "5.000.000đ" : "0đ" : "••••••đ"
  const earning = shown ? state.earn === "on" && state.funded ? "5.000.000đ" : "0đ" : "••••••đ"
  const reminders: HomeReminder[] = [
    ...(state.otp === "off" ? [{ id: "otp", title: "Kích hoạt Smart OTP", sub: "Để xác thực giao dịch", cta: "Bật ngay", href: "/driver-care/smart-otp", art: "/driver-home/rem-otp.webp" }] : []),
    { id: "bank", title: "Liên kết ngân hàng", sub: "Nạp, rút tiền thuận tiện hơn", cta: "Liên kết", href: "/driver-care/link", art: "/driver-home/rem-bank.webp" },
  ].slice(0, Math.min(2, Math.max(1, Number(query.get("reminders")) || 2)))

  return <main data-wallet-ui data-home-concept="uglycash" data-background-tone={fintechHeader ? "fintech" : backgroundTone} className={`${home.homeBackground} ${css.screen} ${css.homeCanvas} text-foreground`}>
    {!fintechHeader && backgroundTone !== "layout" && <WalletBackground />}
    {fintechHeader ? fintechHeader.id === "revolut" && query.get("fidelity") !== "vsp" ? <NativeFintechHeader layout="revolut" shown={shown} /> : <FintechHeader layout={fintechHeader.id} state={state} shown={shown} onToggle={() => setShown(value => !value)} /> : <>{headerOption ? <HomeHeader option={headerOption.id} open={open} className={css.header} /> : <div className={css.header}>
      <StatusBar os="notch" transparent />
      <header className="flex h-[56px] items-center justify-between px-[var(--vp-space-card-padding)]">
        <h1 className="typo-title-m">VinPay</h1>
        <Button variant="secondary" size="32" motion="none" aria-label="Thông báo" onClick={() => open("/driver-care/notifications")}><HomeIcon name="notification-02" size={20} /></Button>
      </header>
    </div>}

    <section aria-label="Số dư VinPay" className={`${css.balanceSection} px-[var(--vp-space-card-padding)]`}>
        <div data-balance-card className={css.balanceCard}>
          <div className="flex items-start justify-between gap-[var(--vp-space-inline-md)]">
            <div className="flex items-center gap-[var(--vp-space-inline-md)]"><span className="typo-title-s">Số dư ví</span><Button variant="secondary" size="32" motion="none" className={css.eye} aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} onClick={() => setShown(value => !value)}><HomeIcon name={shown ? "view" : "view-off"} size={17} /></Button></div>
          </div>
          <p className={css.amount}>{balance}</p>
          {state.earn === "on" && <p className="flex flex-wrap items-center gap-[var(--vp-space-inline-xs)] typo-caption-m text-foreground-secondary">Đang sinh lời <span className="font-semibold tabular-nums text-foreground">{earning}</span></p>}



        </div>
      </section>

    <section aria-label="Sinh lời" className={`${css.earningSection} px-[var(--vp-space-card-padding)]`}>
      <Button variant="secondary" motion="none" className={css.earningBack} onClick={() => open(state.earn === "on" ? earnHome() : "/sinhloi/intro")}>
        <span className={css.earningLabel}><Image src={icons.saving} alt="" width={28} height={28} /><span className="flex flex-col items-start gap-[var(--vp-space-stack-xs)]"><span className="typo-title-xs">Sinh lời</span><span className="typo-caption-s font-normal opacity-75">Đến 5,7% / năm</span></span></span>
        <span className="ml-auto flex items-center gap-[var(--vp-space-inline-xs)] typo-title-xs tabular-nums">{state.earn === "on" ? earning : "Bật ngay"}<ChevronRight size={15} /></span>
      </Button>
    </section>

    <div ref={actionRef} className={`${home.hero} ${css.actions} relative px-[var(--vp-space-card-padding)] pt-[var(--vp-space-card-padding)]`}>
      <MoneyActions count={actions} squareActions />
    </div></>}

    <div className={css.bodySheet}>
      <section aria-label="Cần hoàn tất" className={`${css.reminderCompact} pt-[var(--vp-space-section-gap)]`}><ReminderStack items={reminders} /></section>
      <section aria-label="Dịch vụ tài chính" className="pt-[var(--vp-space-section-gap)]">
        {services === 1 ? <div className="px-[var(--vp-space-card-padding)]"><div className={css.serviceCard}>
          <Image src={icons.vay} alt="" width={40} height={40} className="shrink-0 object-contain" />
          <div className="flex min-w-0 flex-1 flex-col gap-[var(--vp-space-stack-xs)]"><h2 className="typo-title-xs">Vay tiền mặt</h2><p className="typo-title-m tabular-nums">{state.loan === "on" ? shown ? "30.000.000đ" : "••••••đ" : "Đến 50 triệu"}</p></div>
          <Button variant={fintechHeader ? "secondary" : "primary"} className={css.serviceCta} motion="none" onClick={() => open("/cash-loan")}>{state.loan === "on" ? "Xem" : "Khám phá"}</Button>
        </div></div> : <HomeServices count={services + 1} hideEarning rank={state.rank} earn={SERVICE.earn[state.earn]} loan={SERVICE.loan[state.loan]} />}
      </section>
      <section aria-label="Dành cho bạn" className="pb-[var(--vp-layout-clearance-glass-navigation)]">
        <h2 className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s">Dành cho bạn</h2>
        <div className="grid gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-card-padding)]">{(["earn", "loan"] as const).map(key => <PromoCard key={key} art={PROMO[key].art} label={key === "earn" ? "SINH LỜI" : "VAY LINH HOẠT"} {...PROMO[key][state[key]]} />)}</div>
      </section>
    </div>
    <GlassBar data-home-navigation bottomFade activeItem="home" className={`bottom-[var(--vp-space-section-break)] ${home.glassBar}`} onItemChange={value => { if (value === "history") open("/core-wallet/flows?embedded=1&nav=home&flow=F22&state=F22-S03"); if (value === "account") open("/core-wallet/account") }} items={[
      { value: "home", label: "VinPay", icon: <HomeIcon name="wallet-01" />, activeIcon: <HomeIcon name="wallet-01-solid" /> },
      { value: "history", label: "Lịch sử", icon: <HomeIcon name="clock-01" />, activeIcon: <HomeIcon name="clock-01-solid" /> },
      { value: "account", label: "Tài khoản", icon: <HomeIcon name="user" /> },
    ]} />
    <div aria-hidden className="fixed inset-x-0 bottom-[var(--vp-space-stack-md)] mx-auto flex max-w-[390px] justify-center"><HomeIndicatorBar /></div>
  </main>
}
