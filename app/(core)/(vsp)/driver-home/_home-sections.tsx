"use client"

import * as React from "react"
import styles from "./home.module.css"
import { HomeIcon, type HomeIconName } from "./_icons"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { useRouter } from "next/navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { HomeFinance } from "@core-app/driver-care/opt/h4/home-finance"
import { RANK_CONFIG } from "@core-app/driver-care/rank-config"
import type { FinanceItem } from "@core-app/driver-care/home-release"
import type { Rank } from "./_screen"

export function HomeServices({ count, rank, earn, loan, financialInHeader = false, hideEarning = false }: {
  count: number; rank: Rank; financialInHeader?: boolean; hideEarning?: boolean
  earn: { value: string; href: string }; loan: { value: string; href: string }
}) {
  const items = ([
    { key: "smart-earn", group: "service", name: "Sinh lời", sub: earn.value, icon: "saving", path: earn.href, from: "t11", category: "Tài chính" },
    { key: "cash-loan", group: "service", name: "Vay tiền mặt", sub: loan.value, icon: "vay", path: loan.href, from: "t11", category: "Tài chính" },
    ...Array.from({ length: Math.max(0, count - 2) }, (_, i): FinanceItem => ({
      key: `service-${i + 5}`, group: "service", name: `Dịch vụ ${i + 3}`, sub: "Chờ thông tin", icon: "wallet", path: null, from: null, placeholder: true,
    })),
  ] satisfies FinanceItem[]).slice(0, count).filter(item => (!financialInHeader || !["smart-earn", "cash-loan"].includes(item.key)) && (!hideEarning || item.key !== "smart-earn"))
  return <div className={styles.services}><HomeFinance items={items} icons={RANK_CONFIG[rank].financeIcons} href={path => path} /></div>
}

const ACTIONS: { label: string; icon: HomeIconName; href: string }[] = [
  { label: "Nạp / Rút", icon: "arrow-up-down", href: "/sinhloi/deposit-withdraw" },
  { label: "Chuyển", icon: "arrow-up-02", href: "/transfer/entry" },
  { label: "Nhận tiền", icon: "arrow-down-02", href: "/ia/tab-qr" },
  { label: "Sinh lời", icon: "savings", href: "/sinhloi/intro" },
]

export function MoneyActions({ count, hideFunding = false, squareActions = false }: { count: number; hideFunding?: boolean; squareActions?: boolean }) {
  const actionIcon = (icon: HomeIconName, size: number) => <HomeIcon name={squareActions && icon === "arrow-up-02" ? "money-send-02" : icon} size={size} />
  const router = useRouter()
  const menu = React.useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = React.useState(false)
  const [menuPosition, setMenuPosition] = React.useState({ top: 0, left: 0 })
  const openMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const menuHeight = 232
    setMenuPosition({ left: Math.max(16, Math.min(rect.right - 248, window.innerWidth - 264)), top: rect.top > menuHeight + 24 ? rect.top - menuHeight - 12 : rect.bottom + 12 })
    menu.current?.showPopover()
  }
  const navigate = (href: string) => { menu.current?.hidePopover(); router.push(href) }
  const allActions = count === 4 ? [...ACTIONS.slice(0, 3), { label: "Thêm", icon: "more-horizontal" as HomeIconName, href: "" }] : ACTIONS.slice(0, count)
  const actions = hideFunding ? allActions.filter(action => action.label !== "Nạp / Rút") : allActions
  return <nav data-action-layout={squareActions ? "wealthsimple" : undefined} aria-label="Thao tác ví" className="mt-[var(--vp-space-section-gap)]">
    <div className="flex justify-evenly gap-[var(--vp-space-inline-lg)]">
      {actions.map(({ label, icon, href }, i) => count <= 2 ?
        <Button key={label} data-deposit-glass={(i === 0 && !hideFunding) || undefined} variant={(i === 0 && !hideFunding) ? "primary" : "secondary"} motion={(i === 0 && !hideFunding) ? "glow" : "none"} leftIcon={actionIcon(icon, 20)} className="min-w-0 flex-1" onClick={() => router.push(href)}>{label}</Button> :
        <div key={label} className="flex min-w-0 flex-1 flex-col items-center gap-[var(--vp-space-stack-sm)]">
          <Button data-deposit-glass={(i === 0 && !hideFunding) || undefined} aria-label={label} aria-expanded={href ? undefined : expanded} aria-haspopup={href ? undefined : "menu"} variant={(i === 0 && !hideFunding) ? "primary" : "secondary"} motion={(i === 0 && !hideFunding) ? "glow" : "none"}
            className="size-[48px] shrink-0 rounded-full p-0" onClick={event => href ? router.push(href) : openMenu(event)}>{href ? actionIcon(icon, 24) : <HomeIcon name={squareActions ? "more-horizontal" : "grid-view"} size={24} />}</Button>
          <span className="typo-body-s font-medium">{label}</span>
        </div>)}
    </div>
    <div ref={menu} popover="auto" role="menu" aria-label="Thao tác ví" onToggle={event => setExpanded(event.newState === "open")}
      className={`${styles.floatingMenu} fixed inset-auto m-0 w-[248px] overflow-hidden rounded-14 border border-border bg-overlay-evaluated p-[var(--vp-space-inline-md)] text-foreground shadow-float backdrop-blur-[24px]`}
      style={menuPosition}>
      {ACTIONS.map(({ label, icon, href }) => <ItemListItem key={label} label={label} prefixType="icon" prefix={<HomeIcon name={icon} />} onPress={() => navigate(href)} />)}
    </div>
  </nav>
}

export type HomeReminder = { id: string; art: string; title: string; sub: string; cta: string; href: string }

export function ReminderStack({ items }: { items: HomeReminder[] }) {
  const router = useRouter()
  const dialog = React.useRef<HTMLDialogElement>(null)
  const stack = React.useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = React.useState(false)
  const [top, setTop] = React.useState(48)
  const multiple = items.length > 1
  React.useEffect(() => {
    const el = dialog.current
    if (!el || !expanded) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    el.showModal()
    return () => { el.close(); document.body.style.overflow = previousOverflow }
  }, [expanded])
  const open = () => {
    const y = stack.current?.getBoundingClientRect().top ?? 48
    setTop(Math.max(48, Math.min(y, window.innerHeight - items.length * 104 - 32)))
    setExpanded(true)
  }
  const glass = "relative flex min-h-[80px] items-center gap-[var(--vp-space-inline-lg)] rounded-28 border border-border bg-background/90 p-[var(--vp-space-card-padding-compact)] shadow-float backdrop-blur-[24px]"
  const card = (r: HomeReminder, trigger = false) => <div key={r.id} data-reminder-card data-reminder-layer="1" className={`${glass} ${styles.reminderCard}`}>
    {trigger && multiple && <Button variant="secondary" aria-label="Mở nhắc nhở" aria-haspopup="dialog" aria-expanded={expanded} className="absolute inset-0 z-10 h-full w-full rounded-28 p-0 opacity-0" onClick={open} />}
    <img src={r.art} alt="" width={44} height={44} className={`pointer-events-none size-[44px] shrink-0 object-contain ${styles.reminderArt}`} />
    <div className="pointer-events-none flex min-w-0 flex-1 flex-col gap-[var(--vp-space-detail-gap)]"><p className="typo-title-xs">{r.title}</p><p className="typo-body-s text-foreground-secondary">{r.sub}</p></div>
    <Button variant="secondary" size="32" className="relative z-20 shrink-0" onClick={() => { setExpanded(false); router.push(r.href) }}>{r.cta}</Button>
  </div>
  return <div className={multiple ? "px-[var(--vp-space-card-padding)] pb-[var(--vp-space-card-padding)]" : "px-[var(--vp-space-card-padding)]"} data-reminder-stack>
    <div ref={stack} className="relative">
      {multiple && <>
        <div aria-hidden="true" data-reminder-layer="3" className={`${styles.reminderLayer} absolute inset-x-[16px] top-[16px] h-full rounded-28 border border-border bg-background/80 shadow-card backdrop-blur-[24px]`} />
        <div aria-hidden="true" data-reminder-layer="2" className={`${styles.reminderLayer} absolute inset-x-[8px] top-[8px] h-full rounded-28 border border-border bg-background/90 shadow-card backdrop-blur-[24px]`} />
      </>}
      {card(items[0], true)}
    </div>
    <dialog ref={dialog} aria-label="Nhắc nhở" onClose={() => setExpanded(false)} onCancel={() => setExpanded(false)}
      onClick={e => { if (e.target === e.currentTarget) setExpanded(false) }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-group-gap)] text-foreground outline-none backdrop:bg-overlay-btn backdrop:backdrop-blur-[12px]"
      style={{ paddingTop: top }}>
      <div className="mx-auto flex w-full max-w-[358px] flex-col gap-[var(--vp-space-stack-md)] motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-200">
        {items.map(r => card(r))}
      </div>
    </dialog>
  </div>
}
