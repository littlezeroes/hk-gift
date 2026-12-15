"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { HomeIcon } from "./_icons"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


export function HomeTabBar({ active, onHistory }: { active: "home" | "history" | "account"; onHistory?: () => void }) {
  const router = useRouter()
  const query = useSearchParams()
  const select = (value: string) => {
    if (value === active && value !== "history") return
    if (value === "history" && onHistory) { onHistory(); return }
    const params = new URLSearchParams([...query.entries()].filter(([key]) => ["brand", "theme"].includes(key)))
    let path = "/core-wallet/account"
    if (value === "home") { path = "/driver-home"; params.set("bar", "0") }
    if (value === "history") { path = "/core-wallet/flows"; params.set("embedded", "1"); params.set("nav", "home"); params.set("flow", "F22"); params.set("state", "F22-S03") }
    router.push(`${path}?${params}`)
  }
  return <>
    <GlassBar bottomFade activeItem={active} className="bottom-[var(--vp-space-section-break)]" onItemChange={select} aria-label="Điều hướng chính" items={[
      { value: "home", label: "VinPay", icon: <HomeIcon name="wallet-01" />, activeIcon: <HomeIcon name="wallet-01-solid" /> },
      { value: "history", label: "Lịch sử", icon: <HomeIcon name="clock-01" />, activeIcon: <HomeIcon name="clock-01-solid" /> },
      { value: "account", label: "Tài khoản", icon: <HomeIcon name="user" />, activeIcon: <HomeIcon name="user-solid" /> },
    ]} />
    <div aria-hidden className="fixed inset-x-0 bottom-[var(--vp-space-stack-md)] z-50 mx-auto flex max-w-[var(--vp-layout-screen-width)] justify-center"><HomeIndicatorBar /></div>
  </>
}
