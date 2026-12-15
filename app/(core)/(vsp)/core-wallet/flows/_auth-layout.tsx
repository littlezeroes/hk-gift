"use client"

import { BiometricHud } from "@vsp/design-system/components/composite/screen/biometric-surface";
import * as React from "react"
import { OtpDescription } from "@vsp/design-system/components/base/otp-phone/otp-phone"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDataTransferHorizontalIcon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { Avatar, AvatarFallback } from "@vsp/design-system/components/base/avatar/avatar"
import { cn } from "@core/lib/utils"
import { BankLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo"
import { WalletLogo } from "../_wallet-logo"
import { Phone } from "./_ui"
import { VisualArtwork } from "@vsp/design-system/components/composite/visual-artwork/visual-artwork"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import qr from "./qr-pay.module.css"

/*
 * Shared layout for every authentication step screen (Figma Nạp/Rút k8O71 — OTP 40026645:184587,
 * mã từ ngân hàng 40038858:62874 / 40026645:184805, chờ xác thực ngân hàng 40030320:88908).
 * Nav bar = back only (no nav title); the page name is the DLS Header **large title** + description;
 * OTP / PIN screens carry one glass icon above the title (Huy 10/12); everything sits on the 22px wallet inset (= back-glyph x, Figma content x 22).
 */

/** DLS Header, Large Title block only (status/nav bar belong to Phone). */
/* Huy 10/12 "màn OTP cho thêm 1 icon", "màn PIN cho thêm 1 icon", "icon glass", "tao cần thêm icon vào tất cả các màn OTP và PIN":
 * mọi màn OTP / PIN dùng AuthTitle có icon glass (bộ glass-champagne) trên tiêu đề, căn trái theo lề màn. OTP = otp-setup, PIN = safe (két). */
const authIcon = (title: string) => /PIN/.test(title) ? "illustration--safe" as const : /OTP|mã xác thực/i.test(title) ? "illustration--otp-setup" as const : null
export function AuthTitle({ title, description, children, icon }: { title: string; description?: React.ReactNode; children?: React.ReactNode; icon?: false }) {
  const art = icon === false ? null : authIcon(title)
  return <div className="flex flex-col">
    {art && <div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]" data-auth-icon><VisualArtwork asset={art} size={64} /></div>}
    <Header hostTypography variant="large-title" showStatusBar={false} showNavigationBar={false} background={false} largeTitle={title} description={description ? <OtpDescription>{description}</OtpDescription> : undefined} />
    {children && <div className="px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-sm)]">{children}</div>}
  </div>
}

/** Face ID / Touch ID của thiết bị nổi trên màn đang giao dịch (Figma 40026645:184536 màn số tiền, 40035441:62296 sheet Rút).
 *  Huy 10/12 "Face ID phải nằm sát trên" + "faceID bé xíu… đúng iOS" → kiểu Dynamic Island iOS: island đen giãn từ đúng chỗ island thành
 *  ô vuông 120 bo lớn (mép trên bám island), glyph quét → dấu check, rồi co lại về island; z trên scrim của DLS BottomSheet (z-50) để nổi trên sheet Rút.
 *  role="status" đặt trên chính ô HUD (không ở khung bọc) nên kiểu ô 132px của BiometricHud (chỉ áp khi nằm trong [role=status]) không áp.
 *  Sinh trắc chỉ mở khoá Smart OTP (Luật xác thực chung, PRD Soft OTP). */
export function FaceIdHud({ done = false }: { done?: boolean }) {
  return <div className={qr.fidoIsland} data-face-id-hud>
    <BiometricHud className={qr.fidoPill} data-done={done || undefined} role="status" aria-label={done ? "Đã xác thực Face ID" : "Đang xác thực Face ID"}>
      {done ? <HugeiconsIcon key="done" icon={CheckmarkCircle02Icon} size={56} strokeWidth={1.5} aria-hidden /> : <span key="scan" aria-hidden="true" className={qr.faceGlyphSm} />}
    </BiometricHud>
  </div>
}

/** VinPay ⇄ bank app pair (Figma handoff 40030320:88908 + sheet 40026645:184816). */
export function AppSwitch({ bank, align = "start" }: { bank: string; align?: "start" | "center" }) {
  /* Review ND-handoff-countdown / ND-code-countdown-sheet "bug logo" (20/11): theo luật ảnh bên gửi / bên nhận (CLAUDE.md 26/11) — ô tròn nền trắng
     viền Border; VinPay dùng logo 3D glass (Huy 10/12 chốt), cỡ theo ô (WalletLogo fit="avatar"). */
  const circle = "size-[64px] bg-surface-white text-foreground-black"
  return <div className={cn("flex items-center gap-[var(--vp-space-stack-md)]", align === "center" ? "justify-center" : "justify-start")} aria-label={`VinPay chuyển sang ${bank}`}>
    <Avatar className={cn(circle, "border border-border")}><AvatarFallback className={circle}><WalletLogo fit="avatar" /* Huy 10/12: cỡ theo ô tròn như logo ngân hàng */ /></AvatarFallback></Avatar>
    <HugeiconsIcon icon={ArrowDataTransferHorizontalIcon} size={20} className="text-foreground-tertiary" aria-hidden />
    <Avatar className={cn(circle, "border border-border")}><AvatarFallback className={circle}><BankLogo variant="recipient" name={bank} size={36} /></AvatarFallback></Avatar>
  </div>
}

/** Labelled DLS PinInput variant="underline" — OTP gạch chân (Figma k8O71 40026645:184587, cell 40033851:125948;
 *  DLS request docs/dls/requests/2026-11-11-pin-input-underline.md). Same component for OTP 6 / 8 số and mã từ ngân hàng:
 *  cells share the 22-inset content width, gap 12, first empty cell focused. */
export function CodeField({ label, labelAction, length, value, onChange, secure, error, errorMessage, disabled, meta }: {
  label?: string; /** Trailing action on the label row (Figma 40039592:125846: link "Dán" bên phải nhãn). */ labelAction?: React.ReactNode; length: 6 | 8; value: string; onChange: (next: string) => void; secure?: boolean; error?: boolean; errorMessage?: string; disabled?: boolean; meta?: React.ReactNode
}) {
  const field = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (disabled) return
    // Focus after the phone transition; virtual-keypad input advances the typing cell too.
    const timer = window.setTimeout(() => {
      if (field.current) field.current.dataset.ready = "true"
      if (field.current?.closest("[inert]")) return
      field.current?.querySelectorAll<HTMLInputElement>("input")[Math.min(value.length, length - 1)]?.focus({ preventScroll: true })
    }, 100)
    return () => window.clearTimeout(timer)
  }, [value, length, disabled])
  return <div ref={field} className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)]" data-code-field>{/* Figma 40026645:184587: ô mã cách mô tả 24 */}
    {label && <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)]"><p className="vp-type-title-s">{label}</p>{labelAction}</div>}
    <PinInput cellLayout="bank-code" variant="underline" length={length} value={value} onChange={onChange} secure={secure} error={error} errorMessage={errorMessage} disabled={disabled} autoFocus />
    {meta}
  </div>
}

/** One screen layout for OTP ngân hàng · mã từ ngân hàng · chờ xác thực ngân hàng. */
export function AuthStepLayout({ scenarioId, onBack, close, overlay, footer, visual, title, description, intro, field, children }: {
  scenarioId: string; onBack: () => void; /** X thay cho back. */ close?: boolean; overlay?: React.ReactNode; footer?: React.ReactNode
  /** Optional visual above the title (only the bank hand-off uses one: the app pair). */
  visual?: React.ReactNode
  title: string; description?: React.ReactNode
  /** Inline content under the description (guide link, open-app button…). */
  intro?: React.ReactNode
  field?: React.ReactNode
  /** Content after the field (details, notes). */
  children?: React.ReactNode
}) {
  return <Phone title="" headerTone="white" scenarioId={scenarioId} onBack={onBack} close={close} overlay={overlay} footer={footer}>
    <div className="flex min-h-full flex-col pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-lg)]" data-auth-step>
      {visual && <div className="px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-lg)]">{visual}</div>}
      <AuthTitle title={title} description={description}>{intro}</AuthTitle>
      {field}
      {children}
    </div>
  </Phone>
}

/** Gửi lại mã OTP — một mẫu cho mọi màn OTP (Nạp/Rút, Liên kết ngân hàng, Cổng V-Smart Pay; user 30/11 "gửi lại mã ko đồng bộ"):
 *  căn trái dưới ô mã · "Mã còn hiệu lực {n}s" / "Mã đã hết hiệu lực" (body-xs, secondary) · nút chữ "Gửi lại mã" cỡ 20, tắt khi còn đếm. */
export function OtpResend({ remaining, onResend }: { remaining: number; onResend: () => void }) {
  /* user 02/12 "check lại cái này": thống nhất một mẫu cho mọi màn OTP theo Figma Handoff Smart OTP — 1 nút chữ cỡ lớn nhất, canh trái,
     cách ô mã section-gap: "Gửi lại mã OTP (59s)" khi còn đếm (tắt), hết đếm thì "Gửi lại mã OTP". */
  return <div className="flex flex-col items-start pt-[var(--vp-space-section-gap)]" data-otp-resend={remaining ? "countdown" : "ready"}>
    <TextButton size="24" disabled={remaining > 0} onClick={onResend}>{remaining ? `Gửi lại mã OTP (${remaining}s)` : "Gửi lại mã OTP"}</TextButton>
  </div>
}
