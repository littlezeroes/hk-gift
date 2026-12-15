"use client"

import Image from "next/image"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { ViewIcon, Copy01Icon, CustomerSupportIcon } from "@hugeicons/core-free-icons"
import { cn } from "@core/lib/utils"
import { VINPAY_GLASS_MARK, WalletLogo } from "../wallet-card/wallet-logo"

const A = "/core-wallet/history/"

export function HistoryAsset({ file, size = 48, className }: {file: string; size?: number; className?: string}) {
  const monochrome = { "view-exact.svg": ViewIcon, "copy-01-exact.svg": Copy01Icon, "customer-support-exact.svg": CustomerSupportIcon }[file as "view-exact.svg" | "copy-01-exact.svg" | "customer-support-exact.svg"]
  /* user 2026-11-19 "icon đã fix chưa": ảnh cửa hàng (bên nhận merchant ở Kết quả / Lịch sử) dùng chung bộ icon glass theo brand với header
     màn số tiền — POS vàng gold (VinClub) · teal (GreenSM); brand chọn qua CSS globals .merchant-art-*. */
  if (file.includes("40028052-121641")) return <span className={cn("inline-flex items-center justify-center rounded-full bg-surface-white border border-border", className)} style={{ width: size, height: size }} aria-hidden="true">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/core-wallet/merchant-glass-gold.webp" alt="" className="merchant-art-vcl object-contain" style={{ width: size * 0.72, height: size * 0.72 }} />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/core-wallet/merchant-glass-teal.webp" alt="" className="merchant-art-gsm object-contain" style={{ width: size * 0.72, height: size * 0.72 }} />
  </span>
  /* Huy 10/12 "sao có chút xíu vậy": logo ví (bên gửi / bên nhận ở biên lai, lịch sử) nằm trong ô tròn nền trắng viền Border như logo ngân hàng,
     dấu V cỡ theo ô (WalletLogo fit="avatar") — không kéo ảnh 192:115 vào ô vuông. */
  if (file === VINPAY_GLASS_MARK) return <span className={cn("inline-flex items-center justify-center rounded-full bg-surface-white border border-border", className)} style={{ width: size, height: size }} aria-hidden="true"><WalletLogo fit="avatar" /></span>
  return monochrome ? <Icon icon={monochrome} size={size} className={className} aria-hidden="true" /> : <Image unoptimized loading="eager" src={file.startsWith("/") ? file : `${A}${file}`} alt="" width={size} height={size} className={className} />
}
