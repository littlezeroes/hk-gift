"use client"

import { earnHome } from "../sinhloi/earn-home"
import * as React from "react"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, ChevronRight, ChevronDown } from "lucide-react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { StatusBar } from "@core/components/ui/device"
import { HomeIcon, type HomeIconName } from "./_icons"
import { RANK_CONFIG } from "@core-app/driver-care/rank-config"
import type { HomeState } from "./_screen"
import type { FintechHeaderLayout } from "./_fintech-header-catalog"
import css from "./fintech-header.module.css"

const FUND = "/core-wallet/flows?flow=F01&state=F01-S02"
const HISTORY = "/core-wallet/flows?embedded=1&nav=home&flow=F22&state=F22-S03"
const ACTIONS: { label: string; icon: HomeIconName; href: string }[] = [
  { label: "Nạp tiền", icon: "add-01", href: FUND },
  { label: "Chuyển tiền", icon: "money-send-02", href: "/transfer/entry" },
  { label: "Nhận tiền", icon: "arrow-down-02", href: "/ia/tab-qr" },
  { label: "Lịch sử", icon: "clock-01", href: HISTORY },
]

/** Source geometry is adapted to VSP content, tokens and controls; see sources.json. */
export function FintechHeader({ layout, state, shown, onToggle }: {
  layout: FintechHeaderLayout; state: HomeState; shown: boolean; onToggle: () => void
}) {
  const router = useRouter()
  const query = useSearchParams()
  const [account, setAccount] = React.useState("wallet")
  const icons = RANK_CONFIG[state.rank].financeIcons
  const open = (href: string) => {
    const url = new URL(href, window.location.origin)
    for (const key of ["brand", "theme"]) {
      const value = query.get(key)
      if (value) url.searchParams.set(key, value)
    }
    router.push(url.pathname + url.search)
  }
  const money = (funded: boolean) => shown ? funded ? "5.000.000đ" : "0đ" : "••••••đ"
  const balance = money(state.funded)
  const earning = money(state.funded && state.earn === "on")
  const earnHref = state.earn === "on" ? earnHome() : "/sinhloi/intro"
  const eye = <Button variant="secondary" size="32" motion="none" className={css.iconButton} aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} onClick={onToggle}><HomeIcon name={shown ? "view" : "view-off"} size={20} /></Button>
  const profile = <Button variant="secondary" size="32" motion="none" className={`${css.iconButton} ${css.avatar}`} aria-label="Tài khoản" onClick={() => open("/core-wallet/account")}><HomeIcon name="user" size={20} /></Button>
  const notification = <Button variant="secondary" size="32" motion="none" className={css.iconButton} aria-label="Thông báo" onClick={() => open("/driver-care/notifications")}><HomeIcon name="notification-02" size={20} /></Button>
  const search = <Button variant="secondary" size="32" motion="none" className={css.iconButton} aria-label="Tìm giao dịch" onClick={() => open(HISTORY)}><Search size={20} /></Button>
  const status = <div className={css.status}><StatusBar os="notch" transparent /></div>
  const quickActions = <nav aria-label="Thao tác ví" className={css.quickActions}>{ACTIONS.slice(0, Math.min(4, Math.max(1, Number(query.get("actions")) || 4))).map((action, i) => <div key={action.label}>
    <Button variant={i === 0 ? "primary" : "secondary"} motion="none" className={css.quickButton} aria-label={action.label} onClick={() => open(action.href)}><HomeIcon name={action.icon} size={24} /></Button>
    <span className="typo-caption-m">{action.label}</span>
  </div>)}</nav>
  const savingRow = <Button variant="secondary" motion="none" className={css.savingRow} onClick={() => open(earnHref)}>
    <span className={css.savingIcon}><Image src={icons.saving} width={36} height={36} alt="" /></span>
    <span className={css.rowCopy}><span className="typo-title-xs">Sinh lời</span><span className="typo-caption-m text-foreground-secondary">Đến 5,7% / năm</span></span>
    <span className="typo-title-xs">{state.earn === "on" ? earning : "Bật ngay"}</span><ChevronRight size={16} />
  </Button>
  const heading = <h1 className="typo-title-l">VinPay</h1>

  let content: React.ReactNode = null
  if (layout === "revolut") content = <>
    {status}<header className={css.topbar}>{profile}<Button variant="secondary" size="32" motion="none" className={css.search} onClick={() => open(HISTORY)}><Search size={18} /><span>Tìm giao dịch</span></Button>{notification}</header>
    <section aria-label="Số dư ví" className={css.revolutBalance}>
      <div className={css.accountLabel}><span className="typo-body-s">Ví cá nhân · VND</span>{eye}</div>
      <h1 className={css.amount}>{balance}</h1>
      <Button variant="secondary" size="32" motion="none" className={css.accountPill} onClick={() => open("/core-wallet/account")}>Tài khoản<ChevronDown size={14} /></Button>
    </section>
    {quickActions}<div className={css.attachedSaving}>{savingRow}</div>
  </>
  else if (layout === "monzo") content = <>
    {status}<header className={css.topbar}>{profile}<div className={css.toolbar}>{notification}{search}<Button variant="secondary" size="32" motion="none" className={css.iconButton} aria-label="Nạp tiền" onClick={() => open(FUND)}><HomeIcon name="add-01" size={22} /></Button></div></header>
    <div className={css.monzoNotice}><HomeIcon name="notification-02" size={22} /><span className={css.rowCopy}><span className="typo-title-xs">Chào mừng đến VinPay</span><span className="typo-body-xs text-foreground-secondary">Ví của bạn, sẵn sàng mỗi ngày</span></span>{eye}</div>
    <section aria-label="Ví và Sinh lời" className={css.stack}>
      <Button variant="secondary" motion="none" className={css.backCard} onClick={() => open(earnHref)}><span className="typo-title-m">Sinh lời</span><span className="typo-title-l">{state.earn === "on" ? earning : "5,7% / năm"}</span></Button>
      <div className={css.frontCard}>
        <div className={css.cardTop}><h1 className="typo-title-l">VinPay</h1><p className={css.cardAmount}>{balance}</p></div>
        <div className={css.cardMeta}><HomeIcon name="wallet-01" size={18} /><span className="typo-body-xs">Ví cá nhân</span><span className="typo-body-xs ml-auto">Số dư ví</span></div>
        <div className={css.cardFooter}><Button variant="primary" size="32" motion="none" leftIcon={<HomeIcon name="add-01" size={18} />} onClick={() => open(FUND)}>Nạp tiền</Button><Button variant="secondary" size="32" motion="none" onClick={() => open("/transfer/entry")}>Chuyển tiền</Button><Button variant="secondary" size="32" motion="none" className={`${css.iconButton} ml-auto`} aria-label="Lịch sử giao dịch" onClick={() => open(HISTORY)}><HomeIcon name="more-horizontal" size={22} /></Button></div>
      </div>
    </section>
  </>
  else if (layout === "cashapp") content = <>
    {status}<header className={css.topbar}>{notification}<div className="flex items-center gap-[var(--vp-space-inline-md)]">{search}{profile}</div></header>
    <div className={css.cashBack}><HomeIcon name="wallet-01" size={16} /><span className="typo-caption-m">Ví cá nhân</span><span className="ml-auto typo-caption-m">VinPay</span></div>
    <section aria-label="Số dư ví" className={css.cashSheet}>
      <div className={css.cardTop}><h1 className="typo-title-s">Số dư ví<ChevronRight size={16} className="inline ml-[var(--vp-space-inline-xs)]" /></h1>{eye}</div>
      <p className={css.amount}>{balance}</p>
      <div className={css.cashFunding}><Button variant="primary" motion="none" onClick={() => open(FUND)}>Nạp tiền</Button><Button variant="secondary" motion="none" onClick={() => open("/core-wallet/flows?flow=F05&state=F05-S02")}>Rút tiền</Button></div>
      <Button variant="secondary" motion="none" className={css.cashSavings} onClick={() => open(earnHref)}><span className={css.rowCopy}><span className="typo-title-xs">Sinh lời</span><span className="typo-title-l">{state.earn === "on" ? earning : "Bật sinh lời"}</span><span className="typo-body-xs text-foreground-secondary">Lãi suất đến 5,7% / năm</span></span><Image src={icons.saving} width={48} height={48} alt="" /><ChevronRight size={16} /></Button>
    </section>
  </>
  else if (layout === "n26") content = <>
    {status}<header className={css.topbar}>{heading}<div className="flex items-center gap-[var(--vp-space-inline-xs)]">{eye}{search}{notification}</div></header>
    <section aria-label="Tài khoản" className={css.n26Accounts}>
      <div className={css.accountTabs} role="group" aria-label="Chọn tài khoản">{[{ id: "wallet", label: "Ví", icon: "wallet-01" as const }, { id: "earn", label: "Sinh lời", icon: "savings" as const }].map(item => <Button key={item.id} variant="secondary" motion="none" size="32" className={css.accountTile} aria-label={item.label} aria-pressed={account === item.id} onClick={() => setAccount(item.id)}><HomeIcon name={item.icon} size={24} /></Button>)}<Button variant="secondary" motion="none" size="32" className={css.iconButton} aria-label="Liên kết ngân hàng" onClick={() => open("/driver-care/link")}><HomeIcon name="add-01" size={20} /></Button></div>
      <Button variant="secondary" motion="none" className={css.n26Card} onClick={() => open(account === "earn" ? earnHref : FUND)}><span className="typo-title-xs">{account === "earn" ? "Sinh lời" : "Ví chính"}<ChevronRight size={16} className="inline" /></span><span className="typo-title-xl tabular-nums">{account === "earn" ? earning : balance}</span><span className="typo-body-xs text-foreground-secondary">{account === "earn" ? state.earn === "on" ? "Đến 5,7% / năm" : "Kích hoạt để bắt đầu" : "Số dư khả dụng"}</span></Button>
    </section>
    {quickActions}<div className={css.attachedSaving}>{savingRow}</div>
  </>

  return <div className={`${css.root} ${css[layout]}`} data-fintech-header={layout}>{content}</div>
}
