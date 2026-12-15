"use client"

import type { ReactNode } from "react"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { ArtworkHotspot } from "@vsp/design-system/components/composite/image-frame/artwork-hotspot"
import { Button } from "./_ui"
import { cn } from "@core/lib/utils"

const IOS_FRAME = { width: 393, height: 852 }
const ART = "/core-wallet/transfer/ios/"
// Hit regions correspond to the 393×852 source artwork. The image and its
// regions scale together; OS chrome is independent of VinClub / GreenSM tokens.
function Hotspot({ label, top, height = 48, left = 0, width = 393, onClick }: { label: string; top: number; height?: number; left?: number; width?: number; onClick: () => void }) {
  return <ArtworkHotspot data-ios-hotspot label={label} onPress={onClick} frame={IOS_FRAME} region={{ x: left, y: top, width, height }} />
}

export function IosSettingsArtwork({ contacts, onBack, onContacts, onLimited, onFull }: { contacts: boolean; onBack: () => void; onContacts: () => void; onLimited: () => void; onFull: () => void }) {
  return <div data-core-phone data-ios-settings={contacts ? "contacts" : "app"} className="relative h-[min(852px,100dvh)] w-full overflow-hidden" aria-label={contacts ? "Cài đặt iOS · quyền Danh bạ" : "Cài đặt iOS · VinPay"}>
    <img src={`${ART}${contacts ? "settings-contacts" : "settings-app"}.png`} width={393} height={852} alt={contacts ? "Danh bạ: Không có, Truy cập giới hạn, Truy cập đầy đủ" : "Cài đặt VinPay: quyền Danh bạ hiện là Không có"} className="absolute inset-0 size-full" />
    <Hotspot label="Quay lại" top={59} left={0} width={128} onClick={onBack} />
    {contacts ? <><Hotspot label="Không có" top={162} onClick={() => {}} /><Hotspot label="Truy cập giới hạn" top={210} onClick={onLimited} /><Hotspot label="Truy cập đầy đủ" top={258} onClick={onFull} /></> : <Hotspot label="Danh bạ" top={280} onClick={onContacts} />}
  </div>
}

/* Hộp thoại hệ thống vẽ theo alert của hệ điều hành (Figma 40027148:47365 iOS · 47349 Android), không phải DLS Dialog của app.
   Dùng chung: quyền Danh bạ (Chuyển tiền F08) · quyền máy ảnh (Quét QR F10, reviewer QD-scan-permission 23/11).
   `icon`: mặc định minh hoạ danh bạ; null = alert iOS chuẩn không hình (quyền máy ảnh). */
export function SystemAlert({ os, title, body, primary, secondary, onPrimary, onSecondary, icon = "/core-wallet/transfer/contacts-book.png", stacked = false }: { os: "ios" | "android"; title: string; body?: ReactNode; primary: string; secondary: string; onPrimary: () => void; onSecondary: () => void; icon?: string | null; /** iOS: nhãn dài không vừa 2 cột ("Không cho phép") → xếp dọc như alert hệ thống. */ stacked?: boolean }) {
  const ios = os === "ios"
  return <div className="fixed inset-0 z-50 grid place-items-center bg-overlay px-[calc(var(--vp-space-section-break)_+_var(--vp-space-stack-xs))]" data-align-exempt="system permission alert (OS UI, not app layout)">
    <div role="alertdialog" aria-modal="true" aria-label={title} tabIndex={-1} className={ios ? "flex w-full max-w-[300px] flex-col gap-[var(--vp-space-stack-md)] rounded-[var(--vp-radius-sheet-wallet)] bg-background-muted p-[var(--vp-space-card-padding-spacious)] shadow-sheet backdrop-blur-[20px]" : "flex w-full max-w-[300px] flex-col items-center gap-[var(--vp-space-stack-lg)] rounded-[var(--vp-radius-sheet-result)] bg-background p-[var(--vp-space-section-gap)] shadow-sheet"}>
      {icon && <ImageFrame src={icon} alt="" className={ios ? "!size-[56px] !bg-transparent" : "!size-[28px] !bg-transparent"} />}
      <p className={ios ? "[font-family:var(--vp-type-title-s-family)] text-[length:var(--vp-type-title-s-size)] leading-[var(--vp-type-title-s-line-height)] font-[number:var(--vp-type-title-s-weight)] tracking-[var(--vp-type-title-s-letter-spacing)] text-foreground" : "[font-family:var(--vp-type-title-s-family)] text-[length:var(--vp-type-title-s-size)] leading-[var(--vp-type-title-s-line-height)] font-[number:var(--vp-type-title-s-weight)] tracking-[var(--vp-type-title-s-letter-spacing)] text-center text-foreground"}>{title}</p>
      {body && <p className="[font-family:var(--vp-type-body-m-family)] text-[length:var(--vp-type-body-m-size)] leading-[var(--vp-type-body-m-line-height)] font-[number:var(--vp-type-body-m-weight)] tracking-[var(--vp-type-body-m-letter-spacing)] text-foreground-secondary">{body}</p>}
      <div className={ios ? cn("grid gap-[var(--vp-space-stack-sm)] pt-[var(--vp-space-stack-xs)]", stacked ? "grid-cols-1" : "grid-cols-2") : "flex w-full flex-col gap-[var(--vp-space-stack-sm)]"}>
        {ios ? <><Button variant="secondary" onClick={onSecondary}>{secondary}</Button><Button variant="secondary" onClick={onPrimary}>{primary}</Button></>
          : <><Button variant="secondary" onClick={onPrimary}>{primary}</Button><Button variant="secondary" onClick={onSecondary}>{secondary}</Button></>}
      </div>
    </div>
  </div>
}
