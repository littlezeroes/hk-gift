"use client"

import type { ReactNode } from "react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { cn } from "@core/lib/utils"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/*
 * Trạng thái hồ sơ — shared pieces (Figma mVajVpHwBLc8e54qVQQFkD).
 * Status screens follow [VSP] Status Screen: Header (status bar + empty 56px nav slot)
 * → content → fixedBottom (one primary CTA + home indicator).
 */

export const BASE = "/driver-care/vay-nhanh/trang-thai"
export const ART = "/driver-care/vay-nhanh/trang-thai/"
export const ONBOARDING = "/driver-care/vay-nhanh/gioi-thieu/onboarding"

/** 390px mobile screen frame */
export function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return <main className={cn("relative mx-auto min-h-dvh max-w-[390px] overflow-hidden bg-background text-foreground", className)}>{children}</main>
}

/** fixedBottom — single primary CTA + home indicator */
export function BottomCta({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <FixedBottom showHomeIndicator className="mx-auto max-w-[390px] px-[var(--vp-space-screen-inset)] pb-0">
      <Button variant="primary" className="w-full" onClick={onClick}>{label}</Button>
    </FixedBottom>
  )
}

/** Header of a Status Screen: status bar + empty nav slot (100px), transparent so artwork can sit behind */
export function StatusHeader({ leading }: { leading?: ReactNode }) {
  return <Header hostTypography className="relative bg-transparent [&>div:nth-child(2)]:pl-[var(--vp-space-inline-sm)]" leading={leading} />
}

/** Home indicator only (screens without CTA) */
export function HomeIndicator() {
  return (
    <div aria-hidden="true" className="fixed bottom-0 inset-x-0 z-50 mx-auto max-w-[390px] h-[21px] flex items-center justify-center">
      <HomeIndicatorBar />
    </div>
  )
}

/** "Được cung cấp bởi TNEX" */
export function Provider() {
  return (
    <div className="flex items-center justify-center gap-[var(--vp-space-inline-md)]">
      <span className="typo-caption-m-subtle text-foreground-tertiary">Được cung cấp bởi</span>
      <img src={ART + "tnex.webp"} alt="TNEX" width={60} height={20} decoding="async" className="h-[20px] w-[60px] object-cover" />
    </div>
  )
}
