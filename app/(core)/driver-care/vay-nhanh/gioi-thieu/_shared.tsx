"use client"

import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { cn } from "@core/lib/utils"

/* Shared bits for the gioi-thieu group (Onboarding + Offering). Figma mVajVpHwBLc8e54qVQQFkD. */
export const ART = "/driver-care/vay-nhanh/gioi-thieu/"
export const BASE = "/driver-care/vay-nhanh/gioi-thieu"
export const EKYC_START = "/driver-care/vay-nhanh/ekyc/full"
export const NO_OFFER = "/driver-care/vay-nhanh/trang-thai/khong-co-goi-vay"

/** Single-colour DLS icon exported from Figma, tinted with a token via CSS mask (no hardcoded colour). */
export function MaskIcon({ file, size = 24, width, height, className }: { file: string; size?: number; width?: number; height?: number; className?: string }) {
  const url = `url(${ART}${file})`
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block shrink-0 bg-current", className)}
      style={{ width: width ?? size, height: height ?? size, maskImage: url, WebkitMaskImage: url, maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}
    />
  )
}

export const money = (n: number) => n.toLocaleString("vi-VN") + "đ"

/** DLS icon (Figma icons are Hugeicons stroke) — colour from currentColor/token classes. */
export function Hi({ icon, size = 24, className, strokeWidth = 1.5 }: { icon: IconSvgElement; size?: number; className?: string; strokeWidth?: number }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} color="currentColor" className={cn("shrink-0", className)} />
}
