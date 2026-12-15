"use client"

import { earnHome } from "../sinhloi/earn-home"
import * as React from "react"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronRight, Eye, EyeOff, Plus, TrendingUp, Wallet, CreditCard, ScanLine, ShieldCheck } from "lucide-react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { DriverHome, type HomeState } from "./_screen"
import { MoneyActions } from "./_home-sections"
import type { HomeHeaderConcept } from "./_concept-catalog"
import { RANK_CONFIG } from "@core-app/driver-care/rank-config"
import css from "./financial-header.module.css"

type Account = "wallet" | "earn" | "credit"

export function FinancialHeaderHome({ state, direction }: { state: HomeState; direction: HomeHeaderConcept }) {
  const router = useRouter()
  const query = useSearchParams()
  const [shown, setShown] = React.useState(true)
  const [fundingOpen, setFundingOpen] = React.useState(false)
  const [active, setActive] = React.useState<Account>("wallet")
  const wallet = state.funded ? 5_000_000 : 0
  const earning = state.earn === "on" ? 5_000_000 : 0
  const credit = state.loan === "on" ? 30_000_000 : 0
  const empty = wallet + earning === 0
  const amount = (value: number) => shown ? `${value.toLocaleString("vi-VN")}đ` : "••••••đ"
  const open = (href: string) => {
    const params = new URLSearchParams()
    for (const key of ["brand", "theme"]) { const value = query.get(key); if (value) params.set(key, value) }
    router.push(`${href}${href.includes("?") ? "&" : "?"}${params}`)
  }
  const accounts = [
    { id: "wallet" as const, label: "Trong ví", value: wallet, icon: Wallet, href: "/core-wallet/flows?flow=F01&state=F01-S02", detail: "Dùng để thanh toán, chuyển và rút tiền", enabled: true },
    { id: "earn" as const, label: "Đang sinh lời", value: earning, icon: TrendingUp, href: state.earn === "on" ? earnHome() : "/sinhloi/intro", detail: state.earn === "on" ? "Lãi suất đến 5,7%/năm" : "Kích hoạt để tiền nhàn rỗi sinh lời", enabled: state.earn === "on" },
    { id: "credit" as const, label: "Hạn mức khả dụng", value: credit, icon: CreditCard, href: "/cash-loan", detail: "Hạn mức tín dụng, không cộng vào tổng tài sản", enabled: state.loan === "on" },
  ]
  const selected = accounts.find(item => item.id === active)!
  const eye = <Button variant="secondary" size="32" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} className={css.eye} onClick={() => setShown(value => !value)}>{shown ? <Eye size={17} /> : <EyeOff size={17} />}</Button>
  const fund = <Button data-motion-cta data-deposit-glass motion={direction === "header-cashapp" ? "none" : "auto"} className={`${css.fund} ${direction === "header-cashapp" ? css.glassDeposit : ""}`} leftIcon={<Plus size={18} />} onClick={() => open(accounts[0].href)}>Nạp tiền vào ví</Button>
  const emptyWallet = <div className={css.emptyWallet}><Image src="/driver-care/visuals/finance-ranks/glass-green/wallet.webp" width={104} height={104} alt="Ví VinPay" /><h2 className="typo-title-l">Bắt đầu với ví của bạn</h2>{fund}</div>
  const row = (item: typeof accounts[number]) => <Button key={item.id} variant="secondary" size="40" className={css.accountRow} onClick={() => open(item.href)}>
    <span className={css.rowLabel}><item.icon size={17} />{item.label}</span><span className={css.rowValue}>{item.enabled ? amount(item.value) : "Kích hoạt"}<ChevronRight size={16} /></span>
  </Button>
  const actions = <MoneyActions count={Math.min(4, Math.max(1, Number(query.get("actions")) || 4))} />

  let content: React.ReactNode
  if (direction === "header-cashapp") {
    // Port of Money() / .ca-shipped / .ca-money-wrap / .ca-saving-card from
    // vinclub-gam-voc/app/ui-templates/cashapp/{screens.tsx,fidelity.css}.
    // Keep the source composition; use VSP tokens, controls and account data.
    content = <>
      <div className={css.cashBackdrop}><span><Wallet size={15} />Ví của bạn</span><span>VinPay</span></div>
      <div className={css.cashMoneyWrap}>
      <div className={css.cashWallet}>
        <div className={css.caption}><span className="typo-body-s">Số dư VinPay</span>{eye}</div>
        {empty ? emptyWallet : <><p className={css.total}>{amount(wallet)}</p>{state.earn === "on" && <div className={css.earningSubbalance}><span>Số dư đang sinh lời</span><span>{amount(earning)}</span></div>}<div className={css.cashFunding}><Button data-motion-cta data-deposit-glass motion="none" className={css.glassDeposit} onClick={() => setFundingOpen(true)}>Nạp / Rút tiền</Button></div></>}
      </div>
      <div className={css.cashCards} aria-label="Sinh lời và tín dụng">{accounts.slice(1).map(item => <Button key={item.id} variant="secondary" data-account={item.id} className={css.assetCard} onClick={() => open(item.href)}>
        <span className={css.cashCardTop}><Image src={RANK_CONFIG[state.rank].financeIcons[item.id === "earn" ? "saving" : "vay"]} width={40} height={40} alt="" /><ChevronRight size={17} /></span>
        <span className={css.assetLabel}>{item.id === "earn" ? "Sinh lời" : "Vay tiền mặt"}</span>
        <span className={css.assetAmount}>{item.enabled ? amount(item.value) : "Kích hoạt"}</span>
        <span className={css.cashCardNote}>{item.enabled ? item.id === "earn" ? "Tiền đang sinh lời" : "Hạn mức khả dụng" : item.id === "earn" ? "Lãi suất đến 5,7%/năm" : "Khám phá khoản vay"}</span>
        <span className={css.cardAction}>{item.enabled ? item.id === "earn" ? "Xem sinh lời" : "Xem hạn mức" : "Tìm hiểu"}<ChevronRight size={15} /></span>
      </Button>)}</div>
      </div>
    </>
  } else if (direction === "header-one") {
    content = <>
      <div className={css.summary}>
        <div className={css.caption}><span className="typo-body-s">Tổng tiền của bạn</span>{eye}</div>
        {empty ? emptyWallet : <><p className={css.total} data-total-assets>{amount(wallet + earning)}</p><div className={css.breakdown}>{accounts.slice(0, 2).map(row)}</div></>}
      </div>
      <div className={css.creditStrip}>{row(accounts[2])}</div>
      {!empty && actions}
    </>
  } else if (direction === "header-sber") {
    content = <>
      <div className={css.sberBalance}><div className={css.caption}><span className="typo-body-s">Trong ví VinPay</span>{eye}</div>{empty ? <div className={css.sberEmpty}><Image src="/driver-care/visuals/finance-ranks/glass-green/wallet.webp" width={80} height={80} alt="Ví VinPay" /><div><h2 className="typo-title-s">Bắt đầu từ ví của bạn</h2>{fund}</div></div> : <p className={css.total}>{amount(wallet)}</p>}</div>
      <div className={css.sberAccounts}>
        <div className={css.quickTools} aria-label="Truy cập nhanh"><Button variant="secondary" aria-label="Nhận tiền bằng QR" className={css.tool} onClick={() => open("/ia/tab-qr")}><ScanLine size={25} /></Button><Button variant="secondary" aria-label="Bảo mật Smart OTP" className={css.tool} onClick={() => open("/driver-care/smart-otp")}><ShieldCheck size={25} /></Button></div>
        <div className={css.accountCarousel} aria-label="Nguồn tiền" tabIndex={0}>{[accounts[1], accounts[2], accounts[0]].map(item => <Button key={item.id} variant="secondary" data-account={item.id} className={css.assetCard} onClick={() => open(item.href)}>
          <span className={css.assetIcon}><item.icon size={23} /></span><span className={css.assetAmount}>{item.enabled ? (item.id === "wallet" && empty ? "Nạp tiền" : amount(item.value)) : "Kích hoạt"}</span><span className={css.assetLabel}>{item.label}</span><span className={css.cardAction}>{!item.enabled ? "Kích hoạt" : item.id === "earn" ? "Xem sinh lời" : item.id === "credit" ? "Xem hạn mức" : "Nạp tiền"}<ChevronRight size={15} /></span>{item.id === "credit" && <span className={css.creditNote}>Tín dụng</span>}
        </Button>)}</div>
      </div>
      {!empty && actions}
    </>
  } else {
    const ordered = [...accounts.filter(item => item.id !== active), selected]
    content = <>
      <div className={css.stackTop}><span className="typo-body-s text-foreground-secondary">Ví & tài khoản</span>{eye}</div>
      <div role="group" aria-label="Chọn tài khoản" className={css.accountChoices}>{accounts.map(item => <Button key={item.id} variant="secondary" size="32" aria-pressed={active === item.id} onClick={() => setActive(item.id)}>{item.id === "wallet" ? "Ví" : item.id === "earn" ? "Sinh lời" : "Tín dụng"}</Button>)}</div>
      <div className={css.stack} role="tablist" aria-label="Các tài khoản" onKeyDown={event => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return
        event.preventDefault()
        const index = accounts.findIndex(item => item.id === active)
        const next = event.key === "Home" ? 0 : event.key === "End" ? 2 : (index + (event.key === "ArrowRight" ? 1 : 2)) % 3
        setActive(accounts[next].id)
        requestAnimationFrame(() => document.getElementById(`home-account-${accounts[next].id}`)?.focus())
      }}>
        {ordered.map((item, index) => <Button key={item.id} id={`home-account-${item.id}`} variant="secondary" role="tab" aria-selected={active === item.id} aria-controls="home-account-panel" tabIndex={active === item.id ? 0 : -1} data-account={item.id} data-depth={2 - index} className={css.stackCard} onClick={() => setActive(item.id)}>
          <span className={css.cardLine}><span><item.icon size={17} />{item.label}</span><span className={css.miniBalance}>{item.enabled ? amount(item.value) : "Kích hoạt"}<ChevronRight size={14} /></span></span>
          <span className={css.cardBalance}>{item.enabled ? (item.id === "wallet" && empty ? "Nạp tiền đầu tiên" : amount(item.value)) : "Bắt đầu ngay"}</span>
          <span className={css.cardDetail}>{item.id === "credit" ? "Hạn mức tín dụng" : item.id === "earn" ? "Lãi suất đến 5,7%/năm" : "Tài khoản VinPay"}</span>
        </Button>)}
      </div>
      <div id="home-account-panel" role="tabpanel" aria-labelledby={`home-account-${active}`} className={css.accountPanel}><p className="typo-caption-m text-foreground-secondary">{selected.detail}</p><Button data-deposit-glass={active === "wallet" || undefined} variant="secondary" size="32" onClick={() => open(selected.href)}>{active === "wallet" ? "Nạp tiền" : active === "earn" ? state.earn === "on" ? "Xem sinh lời" : "Kích hoạt sinh lời" : state.loan === "on" ? "Xem hạn mức" : "Khám phá"}<ChevronRight size={14} /></Button></div>
      {actions}
    </>
  }
  return <><DriverHome state={state} minimal financialServicesInHeader={direction === "header-cashapp"} heroTone={direction === "header-cashapp" ? "cashapp" : direction === "header-sber" ? "ambient" : "neutral"} heroContent={<div data-financial-header={direction} className={`${css.header} ${css[direction.replace("header-", "")]}`}>{content}</div>} /><BottomSheet open={fundingOpen} onClose={() => setFundingOpen(false)} title="Nạp / Rút tiền"><div className="flex flex-col gap-[var(--vp-space-stack-md)]"><Button variant="secondary" onClick={() => { setFundingOpen(false); open(accounts[0].href) }}>Nạp tiền vào ví</Button><Button variant="secondary" onClick={() => { setFundingOpen(false); open("/core-wallet/flows?flow=F05&state=F05-S02") }}>Rút tiền về ngân hàng</Button></div></BottomSheet></>
}
