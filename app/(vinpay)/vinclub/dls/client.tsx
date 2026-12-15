"use client"

import { useEffect, useRef, useSyncExternalStore } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Bell, ChevronLeft, House, Moon, QrCode, Sun, Tag, Trophy, UserRound } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentHeader as Header } from "@vsp/design-system/components/composite/header/surface-header"
import { PaymentFixedBottom as FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { PaymentGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import { Home } from "./home"
import { ContentScreens } from "./content-screens"
import { EventScreens } from "./event-screens"
import { MemberScreens } from "./member-screens"
import { VRedeemScreens } from "./v-redeem-screens"
import { VWalletScreens } from "./v-wallet-screens"
import { VAftercareScreens } from "./v-aftercare-screens"
import { EAftercareScreens } from "./e-aftercare-screens"
import { GProgramScreens } from "./g-program-screens"
import { GMissionScreens } from "./g-mission-screens"
import { GRewardScreens } from "./g-reward-screens"
import { MIdentityScreens } from "./m-identity-screens"
import { MRankScreens } from "./m-rank-screens"
import { SQrScreens } from "./s-qr-screens"
import { screens, tabBar } from "./_screens"
import type { Navigate } from "./types"

/* IA v1.1 — 4 tab điều hướng, Quét QR là thao tác trung tâm. Sự kiện không có tab riêng. */
const tabItems = [
  { icon: <House size={22} />, label: "Trang chủ", value: "home" },
  { icon: <Tag size={22} />, label: "Ưu đãi", value: "offers" },
  { icon: <QrCode size={22} />, label: "Quét QR", value: "scan" },
  { icon: <Trophy size={22} />, label: "Thử thách", value: "challenges" },
  { icon: <UserRound size={22} />, label: "Hội viên", value: "rank" },
]

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  return () => observer.disconnect()
}

export default function VinClubDLS() {
  const router = useRouter()
  const pathname = usePathname()
  const search = useSearchParams()
  const requestedScreen = search.get("screen") ?? "home"
  const screen = screens[requestedScreen] ? requestedScreen : "not-found"
  const meta = screens[screen]
  const title = meta?.title ?? "Không tìm thấy"
  const item = search.get("item") ?? search.get("partner") ?? ""
  const main = useRef<HTMLElement>(null)
  const navigationDepth = useRef(0)
  const dark = useSyncExternalStore(subscribeTheme, () => document.documentElement.classList.contains("dark"), () => false)
  const go: Navigate = (next, params = {}) => {
    const query = new URLSearchParams()
    const brand = search.get("brand")
    if (brand) query.set("brand", brand)
    if (next !== "home") query.set("screen", next)
    for (const [key, value] of Object.entries(params)) query.set(key, value)
    navigationDepth.current += 1
    router.push(`${pathname}${query.size ? `?${query}` : ""}`, { scroll: false })
  }
  function back() {
    if (navigationDepth.current > 0) { navigationDepth.current -= 1; router.back() }
    else go(meta?.parent ?? "home")
  }
  useEffect(() => {
    main.current?.scrollTo({ top: 0 })
    main.current?.focus({ preventScroll: true })
    document.title = `${title} · VinClub`
  }, [screen, item, title])

  const isTab = (tabBar as readonly string[]).includes(screen)

  return <div className="vinclub-dls min-h-dvh bg-secondary text-foreground" lang="vi">
    <div className="relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-background shadow-sheet">
      <Header title={title} variant="vp-header" className="shrink-0"
        leading={!isTab ? <Button variant="secondary" aria-label="Quay lại" className="size-[44px] min-w-0 p-0" onClick={back}><ChevronLeft size={22} /></Button> : undefined}
        trailing={<div className="flex gap-[var(--vp-space-inline-md)]"><Button variant="secondary" className="size-[44px] min-w-0 p-0" aria-label={dark ? "Bật giao diện sáng" : "Bật giao diện tối"} onClick={() => document.documentElement.classList.toggle("dark")}>{dark ? <Sun size={20} /> : <Moon size={20} />}</Button>{screen === "home" && <Button variant="secondary" className="size-[44px] min-w-0 p-0" aria-label="Thông báo" onClick={() => go("notifications")}><Bell size={20} /></Button>}</div>} />
      <main ref={main} tabIndex={-1} aria-label={title} className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[var(--vp-space-section-group-gap)] outline-none" key={`${screen}:${item}`}>
        {screen === "home" ? <Home go={go} /> : <>
          <ContentScreens screen={screen} item={item} go={go} />
          <EventScreens screen={screen} item={item} go={go} />
          <MemberScreens screen={screen} item={item} go={go} />
          <VRedeemScreens screen={screen} item={item} go={go} />
          <VWalletScreens screen={screen} item={item} go={go} />
          <VAftercareScreens screen={screen} item={item} go={go} />
          <EAftercareScreens screen={screen} item={item} go={go} />
          <GProgramScreens screen={screen} item={item} go={go} />
          <GMissionScreens screen={screen} item={item} go={go} />
          <GRewardScreens screen={screen} item={item} go={go} />
          <MIdentityScreens screen={screen} item={item} go={go} />
          <MRankScreens screen={screen} item={item} go={go} />
          <SQrScreens screen={screen} item={item} go={go} />
        </>}
        {screen === "not-found" && <Section variant="page" title="Không tìm thấy trang" contentClassName="gap-[var(--vp-space-item-gap)]"><p className="typo-body-m text-foreground-secondary">Trang này không có trong bản trải nghiệm VinClub.</p><Button variant="primary" onClick={() => go("home")}>Về trang chủ</Button></Section>}
      </main>
      <FixedBottom showHomeIndicator className="static shrink-0 pt-[var(--vp-space-stack-sm)] [&>div:last-child]:mt-[var(--vp-space-stack-sm)]">
        {isTab && <GlassBar className="static w-full min-w-0 translate-x-0 rounded-none bg-background p-0 shadow-none backdrop-blur-none" items={tabItems} activeItem={screen} onItemChange={value => go(value)} />}
      </FixedBottom>
    </div>
  </div>
}
