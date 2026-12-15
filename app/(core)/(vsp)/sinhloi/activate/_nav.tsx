"use client"

/*
 * VinPay Earn · Kích hoạt — [VSP] Header (Default) as drawn in Figma k8O71GbRiiWsL0xG0f1qSh.
 * Composes the library Header (status bar 44px forced by app/sinhloi/layout) and only adjusts geometry:
 *   nav pl-[6px] · back 44×44 (p-10, 24 glyph) · title either centred in x=58…332 (top 72) or left after the back button.
 */
import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import * as React from "react"
import { useRouter } from "@registry/lib/preview-navigation"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { cn } from "@core/lib/utils"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


export function EarnNav({
  title,
  align = "center",
  titleClassName,
  onBack,
  className,
}: {
  title?: string
  /** center = Figma absolute title (x 58, w 274, centred) · left = title inside the nav title wrapper */
  align?: "center" | "left"
  titleClassName?: string
  onBack?: () => void
  className?: string
}) {
  const router = useRouter()
  /* user 2026-11-27 "quá nhiều header sai, đúng DLS": dùng nguyên Header DLS (title prop + back ArrowLeft02Icon) như Thông tin / Chính sách — bỏ tiêu đề vẽ tuyệt đối và icon back riêng. align/titleClassName giữ để không vỡ API. */
  void align; void titleClassName
  return (
    <div className={cn("relative w-full shrink-0 bg-background", className)}>
      <Header hostTypography title={title}
        leading={<SurfaceIconButton appearance="round" aria-label="Quay lại" onClick={onBack ?? (() => router.back())}><HugeiconsIcon icon={ArrowLeft02Icon} size={24} /></SurfaceIconButton>}
      />
    </div>
  )
}

/** Home indicator bar (Figma "Home Indicator Bar" 40018566:139 — h 21, bar 139×5) */
export function HomeIndicator({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-[21px] w-full items-center justify-center", className)} aria-hidden="true">
      <HomeIndicatorBar />
    </div>
  )
}
