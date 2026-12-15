"use client"

/**
 * VasScreen — the shell of every VAS route (one screen = one VasScreen; sheet / dialog / keyboard / toast are states of it).
 *
 * Layout (393×852 in the Design Engine, fluid up to 430): DLS Header (status bar + nav row) · scrolling body · footer.
 * Root carries data-slot="screen". Back = DLS IconButton icon="back" (ink x=22); body inset 22; footer = DLS FixedBottom
 * (in flow, never covers content) with the home indicator; overlays are contained in the phone frame and a status bar
 * is drawn above their scrim (same as Core Wallet's Phone).
 *
 * API
 *   <VasScreen
 *     title?: string                     nav title (Title/M, left). Omit when using largeTitle.
 *     largeTitle?: ReactNode             DLS large title under the nav row (sentence headers "Thanh toán tiền nước …")
 *     description?: string               Body/M under the large title
 *     back?: boolean = true              show the leading button
 *     close?: boolean                    leading X instead of the chevron
 *     onBack?: () => void                default: router.back() (falls back to /vas/home when opened directly)
 *     trailing?: ReactNode               right of the nav row (IconButton / TextButton)
 *     tabs?: { items: { label; value }[]; active: string; onChange(value) }   DLS Tab under the header, 22 inset
 *     headerExtra?: ReactNode            fixed block under the header (not scrolling)
 *     background?: ReactNode             decor behind header + body (Home gradient). Header turns transparent.
 *     headerTone?: "default" | "white"   status bar + nav ink
 *     surface?: "default" | "muted"      body colour: Background/Surface/Primary | Secondary
 *     inset?: boolean = true             22px side padding on the body; false for full-bleed content
 *     footer?: ReactNode                 CTA area (Button / ButtonGroup). Rendered in DLS FixedBottom.
 *     keyboard?: ReactNode               numeric / letter keyboard under the footer (replaces the home indicator)
 *     homeIndicator?: boolean = true
 *     overlay?: ReactNode                VasSheet / DLS Dialog / PaymentSheet overlay. Truthy → body inert.
 *     toast?: VasToastData | null        toast that stays (catalog states). Transient: showVasToast().
 *     toastPosition?: "bottom" | "top"   default bottom (above the CTA / home indicator)
 *     bodyClassName?: string · className?: string · scrollRef?: Ref<HTMLDivElement>
 *     id?: string                        data-vas-screen, for tests
 *   >{children}</VasScreen>
 *   <VasFooterNote>…</VasFooterNote>     Body/XS note above the CTA inside `footer`
 */

import * as React from "react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { cn } from "@core/lib/utils"
import { usePhoneOverlayFocus } from "../../core-wallet/flows/_overlay-focus"
/* View-transition rules shared with Chuyển tiền (the tapped icon flying into the title: `data-transfer-fly`). */
import "../../core-wallet/payment-transitions.css"
/* Every VAS screen needs the VAS styles even when it is opened directly (not through Home). */
import "./vas.css"
import { useVasRouter } from "../_lib/nav"
import { useVasSeed, vasStore } from "../_lib/store"
import { VasToast, hideVasToast, showVasToast, useTransientToast, type VasToastData } from "./vas-toast"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


export interface VasScreenTabs { items: { label: string; value: string }[]; active: string; onChange: (value: string) => void }

export interface VasScreenProps {
  children?: React.ReactNode
  title?: string
  largeTitle?: React.ReactNode
  description?: string
  back?: boolean
  close?: boolean
  onBack?: () => void
  trailing?: React.ReactNode
  tabs?: VasScreenTabs
  headerExtra?: React.ReactNode
  background?: React.ReactNode
  headerTone?: "default" | "white"
  surface?: "default" | "muted"
  inset?: boolean
  footer?: React.ReactNode
  keyboard?: React.ReactNode
  homeIndicator?: boolean
  overlay?: React.ReactNode
  toast?: VasToastData | null
  toastPosition?: "top" | "bottom"
  bodyClassName?: string
  className?: string
  scrollRef?: React.Ref<HTMLDivElement>
  id?: string
}

function HomeIndicator() {
  return (
    <div data-home-indicator aria-hidden="true" className="flex h-[21px] w-full shrink-0 items-center justify-center">
      <HomeIndicatorBar />
    </div>
  )
}

export function VasFooterNote({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("[font-family:var(--vp-type-body-xs-family)] text-[length:var(--vp-type-body-xs-size)] leading-[var(--vp-type-body-xs-line-height)] font-[number:var(--vp-type-body-xs-weight)] tracking-[var(--vp-type-body-xs-letter-spacing)] pb-[var(--vp-space-card-padding-compact)] text-foreground-secondary", className)}>{children}</p>
}

export function VasScreen({
  children, title, largeTitle, description, back = true, close = false, onBack, trailing, tabs, headerExtra, background, headerTone = "default",
  surface = "default", inset = true, footer, keyboard, homeIndicator = true, overlay, toast, toastPosition = "bottom", bodyClassName, className, scrollRef, id,
}: VasScreenProps) {
  const router = useVasRouter()
  const frame = React.useRef<HTMLDivElement>(null)
  const hasOverlay = Boolean(overlay)
  usePhoneOverlayFocus(frame, hasOverlay)
  useVasSeed()

  /* Toast handed over by the previous screen (delete → list). */
  React.useEffect(() => {
    const flash = vasStore.takeFlash()
    if (flash) showVasToast(flash)
  }, [])
  const transient = useTransientToast()
  /* A catalog toast stays until its X is tapped; a transient one hides by itself (or by its X). */
  const [dismissed, setDismissed] = React.useState<string | null>(null)
  const shownToast = transient ?? (toast && toast.title !== dismissed ? toast : null)
  const dismissToast = () => { if (transient) hideVasToast(); else if (toast) setDismissed(toast.title) }

  const transparentHeader = Boolean(background) || headerTone === "white"
  const leading = back ? <IconButton icon={close ? "close" : "back"} label={close ? "Đóng" : "Quay lại"} onClick={onBack ?? (() => router.back())} /> : undefined

  return (
    <div ref={frame} lang="vi" data-slot="screen" data-vas-screen={id ?? ""} data-overlay-open={hasOverlay || undefined}
      className={cn("relative isolate mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden text-foreground [transform:translateZ(0)]", surface === "muted" ? "bg-secondary" : "bg-background", className)}>
      {background && <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">{background}</div>}

      <div className="relative z-[1] flex min-h-0 flex-1 flex-col" inert={hasOverlay ? true : undefined} aria-hidden={hasOverlay ? true : undefined}>
        <Header hostTypography
          variant={largeTitle || description ? "large-title" : "default"}
          title={largeTitle ? undefined : title}
          largeTitle={largeTitle}
          description={description}
          leading={leading}
          trailing={trailing}
          background={!transparentHeader && surface === "default"}
          textTheme={headerTone}
          className="shrink-0"
        />
        {/* DLS Tab keeps a 16 inset; VAS aligns the tab row to the 22 screen inset (recurring error 2026-11-12). */}
        {tabs && <Tab inset="screen" tabs={tabs.items} activeTab={tabs.active} onTabChange={tabs.onChange} variant="primary" size="40" className="shrink-0" />}
        {headerExtra && <div className="shrink-0">{headerExtra}</div>}

        <div className="relative flex min-h-0 flex-1 flex-col">
          <div ref={scrollRef} data-vas-scroll className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div data-vas-body className={cn("flex min-h-full flex-col", inset && "px-[var(--vp-space-screen-inset)]", bodyClassName)}>{children}</div>
          </div>
          <VasToast toast={shownToast} position={toastPosition} onClose={dismissToast} className={toastPosition === "bottom" && !footer ? "bottom-[calc(var(--vp-space-section-break)_+_var(--vp-space-detail-stack))]" : undefined} />
        </div>

        <div data-vas-footer className={cn("shrink-0", surface === "muted" && !footer ? "bg-transparent" : "bg-background")}>
          {footer && (
            <FixedBottom data-no-cta-glow={hasOverlay || undefined} showHomeIndicator={homeIndicator && !keyboard} className={cn("static z-auto", (keyboard || !homeIndicator) && "pb-[var(--vp-space-card-padding)]")}>
              {footer}
            </FixedBottom>
          )}
          {keyboard}
          {!footer && !keyboard && homeIndicator && <HomeIndicator />}
        </div>
      </div>

      {overlay}
      {/* Overlay scrims (fixed, z-50) cover the status bar: draw one above them, display only. */}
      {hasOverlay && <Header hostTypography aria-hidden showNavigationBar={false} background={false} textTheme={headerTone} className="pointer-events-none absolute inset-x-0 top-0 z-[60]" data-overlay-status-bar />}
    </div>
  )
}
