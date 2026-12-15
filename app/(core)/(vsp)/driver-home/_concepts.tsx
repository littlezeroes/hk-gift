"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import { Bell, ChevronDown, ChevronLeft, Eye, EyeOff, Plus, ShieldCheck, Wallet, ArrowUpRight, ArrowDownLeft, ArrowDownUp, Clock3, UserRound } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { HomeIndicator } from "@core/components/ui/device"
import { useBrand } from "@core/components/providers/brand-provider"
import { BRAND_DEFINITIONS } from "@core/lib/brands"
import { HomeServices } from "./_home-sections"
import { WalletLogo } from "../core-wallet/_wallet-logo"
import { SERVICE, PROMO, type HomeState } from "./_screen"
import type { HomeConcept } from "./_concept-catalog"
import css from "./concepts.module.css"

const ACTIONS = [
  { name: "Nạp / Rút", icon: ArrowDownUp, href: "/sinhloi/deposit-withdraw" },
  { name: "Chuyển", icon: ArrowUpRight, href: "/transfer/entry" },
  { name: "Nhận tiền", icon: ArrowDownLeft, href: "/ia/tab-qr" },
  { name: "Sinh lời", icon: Plus, href: "/sinhloi/intro" },
]

/** VSP adaptations of the inspected Mobbin references, not native replicas. */
export function ConceptHome({ state, concept }: { state: HomeState; concept: HomeConcept }) {
  const router = useRouter()
  const query = useSearchParams()
  const [brand] = useBrand()
  const brandName = BRAND_DEFINITIONS.find(item => item.id === brand)?.label ?? "VSP"
  const count = (key: string, fallback: number, max: number) => Math.min(max, Math.max(1, Number(query.get(key)) || fallback))
  const services = count("svc", 2, 12)
  const [shown, setShown] = React.useState(true)
  const [notice, setNotice] = React.useState(false)
  const [tab, setTab] = React.useState("home")
  const balance = shown ? (state.funded ? "5.000.000" : "0") : "••••••"
  const earn = SERVICE.earn[state.earn]
  const loan = SERVICE.loan[state.loan]
  const reminders = [
    ...(state.otp === "off" ? [{ title: "Kích hoạt Smart OTP", subtitle: "Thêm một lớp bảo vệ cho ví", href: "/driver-care/smart-otp", art: "/driver-home/rem-otp.webp" }] : []),
    { title: "Liên kết ngân hàng", subtitle: "Nạp, rút tiền thuận tiện hơn", href: "/driver-care/link", art: "/driver-home/rem-bank.webp" },
  ].slice(0, count("reminders", 2, 2))

  const heading = (title: string, extra?: React.ReactNode) => <div className={css.sectionHeading}><h2 className="typo-title-s">{title}</h2>{extra}</div>
  const actions = <nav aria-label="Thao tác ví" className={css.actions}>
    {ACTIONS.slice(0, count("actions", 4, 4)).map(({ name, icon: Icon, href }, index) => <div key={name} className={css.action}>
      <Button data-deposit-glass={index === 0 || undefined} variant={index === 0 ? "primary" : "secondary"} aria-label={name} onClick={() => router.push(href)} className={css.actionButton}><Icon size={22} /></Button>
      <span className="typo-body-s">{name}</span>
    </div>)}
  </nav>
  const balanceContent = <>
    <div className={css.balanceLabel}><span>Số dư VinPay</span><Button variant="secondary" size="32" className={css.eye} aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} onClick={() => setShown(v => !v)}>{shown ? <Eye size={17} /> : <EyeOff size={17} />}</Button></div>
    <p className={css.amount}>{balance}<span>đ</span></p>
  </>
  const account = <section aria-label="Ví VinPay" className={css.account}>
    {concept === "n26" && <div className={css.accountIdentity}><span className={css.logoTile}><WalletLogo /></span><span className="typo-title-xs">Tài khoản chính</span><ChevronDown size={16} /></div>}
    {concept === "monzo" && <div className={css.accountIdentity}><WalletLogo width={28} height={18} /><span className="typo-title-xs">VinPay</span><span className={css.accountBrand}>{brandName}</span></div>}
    {balanceContent}
    {concept === "cashapp" ? <div className={css.moneyButtons}><Button data-deposit-glass onClick={() => router.push(ACTIONS[0].href)}>Nạp tiền</Button><Button data-deposit-glass variant="secondary" onClick={() => router.push(ACTIONS[0].href)}>Rút tiền</Button></div> : (concept === "monzo" ? <div className={css.accountLinks}><Button data-deposit-glass size="32" variant="secondary" leftIcon={<Plus size={16} />} onClick={() => router.push(ACTIONS[0].href)}>Nạp tiền</Button><span className="typo-caption-m">Sẵn sàng thanh toán</span></div> : null)}
  </section>
  const reminder = reminders.length > 0 && <section aria-label="Cần hoàn tất" className={css.reminderSection}>
    {concept === "monzo" && heading("Dành một phút cho ví")}
    <div className={css.reminder}>
      {reminders.map(item => <ItemListItem prefixType="avatar" key={item.title} label={item.title} subtitle={item.subtitle} prefix={<Image src={item.art} alt="" width={36} height={36} className="size-[36px] object-contain" />} showChevron onPress={() => router.push(item.href)} />)}
    </div>
  </section>
  const serviceSection = <section aria-label="Dịch vụ tài chính" className={css.services}>
    {heading(concept === "wealthsimple" ? "Thêm giá trị cho mỗi ngày" : "Dịch vụ tài chính")}
    <HomeServices count={services} rank={state.rank} earn={earn} loan={loan} />
  </section>
  const offers = <section aria-label="Dành cho bạn" className={css.offers}>
    {heading(concept === "wealthsimple" ? "Một bước cho tương lai" : "Dành cho bạn")}
    <div className={css.offerGrid}>{(["earn", "loan"] as const).map(key => { const item = PROMO[key]; const copy = item[state[key]]; return <Link key={key} href={copy.href} className={css.offer}>
      <div className={css.offerCopy}><span className="typo-caption-m">{key === "earn" ? "SINH LỜI" : "VAY LINH HOẠT"}</span><h3>{copy.title}</h3><p className="typo-body-s">{copy.sub}</p><span className={css.discover}>Khám phá <ArrowUpRight size={16} /></span></div>
      <Image src={item.art} alt="" width={210} height={190} className={css.offerArt} />
    </Link> })}</div>
  </section>
  const protection = <div className={css.protection}><ShieldCheck size={16} /><span className="typo-caption-m">{state.otp === "on" ? "Ví được bảo vệ bằng Smart OTP" : "Giao dịch an toàn cùng VinPay"}</span></div>

  return <main data-home-concept={concept} className={`${css.screen} ${css[concept]}`}>
    <Header hostTypography background={false} className="[&>div:nth-child(2)]:justify-between" leading={<div className={css.brandIdentity}><Button variant="secondary" size="32" aria-label="Quay lại" className={css.back} onClick={() => router.back()}><ChevronLeft size={21} /></Button><span className={css.wordmark}>{concept === "wealthsimple" ? "Chào bạn." : concept === "cashapp" ? "Ví của bạn" : concept === "mercury" ? brandName : "VinPay"}</span>{concept === "mercury" && <ChevronDown size={16} />}</div>}
      trailing={<Button variant="secondary" size="32" aria-label="Thông báo" aria-expanded={notice} className={css.notification} onClick={() => setNotice(v => !v)}><Bell size={20} /></Button>} />
    {notice && <div role="status" className={css.notice}>Bạn chưa có thông báo mới.</div>}
    <div className={css.content}>
      {concept === "cashapp" && <div className={css.cashBackdrop}><span className={css.cashMark}><WalletLogo width={64} height={40} /></span><span className="typo-caption-m">VinPay · {brandName}</span></div>}
      {concept === "wealthsimple" && <p className={css.introduction}>Một chút hôm nay.<br />Nhiều hơn cho ngày mai.</p>}
      <div className={css.accountWrap}>{account}</div>
      {concept === "wealthsimple" && protection}
      <div className={css.actionsWrap}>{actions}</div>
      {concept === "mercury" && <section className={css.overview} aria-label="Tổng quan"><div><span className="typo-caption-m text-foreground-secondary">Sinh lời VinPay</span><p className="typo-title-s">{earn.value}</p></div><div><span className="typo-caption-m text-foreground-secondary">Vay tiền mặt</span><p className="typo-title-s">{loan.value}</p></div></section>}
      {concept === "wise" ? <>{serviceSection}{reminder}{offers}</> : <>{reminder}{serviceSection}{offers}</>}
      {concept !== "wealthsimple" && protection}
    </div>
    <footer className={css.fixedBottom}>
      <GlassBar bottomFade className={css.tabBar} activeItem={tab} onItemChange={value => { setTab(value); if (value === "history") router.push(`/core-wallet/flows?embedded=1&nav=home&flow=F22&state=F22-S03&${new URLSearchParams([...query.entries()].filter(([key]) => ["brand", "theme"].includes(key)))}`); if (value === "account") router.push("/core-wallet/account") }} items={[
        { value: "home", label: "VinPay", icon: <Wallet size={22} /> }, { value: "history", label: "Lịch sử", icon: <Clock3 size={22} /> }, { value: "account", label: "Tài khoản", icon: <UserRound size={22} /> },
      ]} />
      <HomeIndicator />
    </footer>
  </main>
}
