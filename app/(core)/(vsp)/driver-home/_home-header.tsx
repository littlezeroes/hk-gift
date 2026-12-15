"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, QrCodeScanIcon, Search01Icon } from "@hugeicons/core-free-icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { StatusBar } from "@core/components/ui/device"
import { WalletLogo } from "../core-wallet/_wallet-logo"
import { HomeIcon } from "./_icons"
import type { HomeHeaderOption } from "./_home-header-catalog"
import css from "./home-header.module.css"

const HISTORY = "/core-wallet/flows?embedded=1&nav=home&flow=F22&state=F22-S03"

/** Header-only variants. Everything below the header (balance, Sinh lời, actions, body) is untouched. */
export function HomeHeader({ option, open, className }: { option: HomeHeaderOption; open: (path: string) => void; className?: string }) {
  const icon = (label: string, glyph: React.ReactNode, href: string, extra = "") =>
    <Button variant="secondary" size="32" motion="none" className={`${css.iconButton} ${extra}`} aria-label={label} onClick={() => open(href)}>{glyph}</Button>
  const bell = icon("Thông báo", <HomeIcon name="notification-02" size={20} />, "/driver-care/notifications")
  const qr = icon("Quét QR", <HugeiconsIcon icon={QrCodeScanIcon} size={20} strokeWidth={1.5} />, "/ia/tab-qr")
  const avatar = icon("Tài khoản", <HomeIcon name="user" size={20} />, "/core-wallet/account", css.avatar)

  let row: React.ReactNode
  if (option === "greeting") row = <header className={css.row}>
    <div className={css.lead}>{avatar}<div className={css.copy}><span className="typo-caption-m opacity-75">Xin chào</span><span className="typo-title-s">Ví VinPay</span></div></div>
    <div className={css.tools}>{qr}{bell}</div>
  </header>
  else if (option === "search") row = <header className={css.row}>
    {avatar}
    <Button variant="secondary" size="32" motion="none" className={css.search} onClick={() => open(HISTORY)}><HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.5} /><span>Tìm dịch vụ, giao dịch</span></Button>
    {bell}
  </header>
  else if (option === "center") row = <header className={`${css.row} ${css.centerRow}`}>
    {avatar}
    <h1 className={`${css.centerTitle} typo-title-m`}><WalletLogo width={22} height={13} />VinPay</h1>
    {bell}
  </header>
  else if (option === "account") row = <header className={css.row}>
    <Button variant="secondary" size="32" motion="none" className={css.accountPill} onClick={() => open("/core-wallet/account")}><HomeIcon name="wallet-01" size={18} /><span>Ví cá nhân</span><HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={1.5} /></Button>
    <div className={css.tools}>{qr}{bell}</div>
  </header>
  else if (option === "large") row = <>
    <header className={css.row}>{avatar}<div className={css.tools}>{qr}{bell}</div></header>
    <h1 className={`${css.largeTitle} typo-heading-m`}>VinPay</h1>
  </>
  else if (option === "logo") row = <header className={css.row}>
    <h1 className={`${css.logoTitle} typo-title-m`}><span className={css.logoMark}><WalletLogo width={20} height={12} /></span>VinPay</h1>
    <div className={css.tools}>{qr}{bell}{avatar}</div>
  </header>
  else row = <header className={css.row}>
    <h1 className="typo-title-m">VinPay</h1>
    {bell}
  </header>

  return <div className={`${css.root} ${className ?? ""}`} data-home-header={option}>
    <StatusBar os="notch" transparent />
    {row}
  </div>
}
