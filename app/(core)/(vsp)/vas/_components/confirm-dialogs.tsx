"use client"

/**
 * Every VAS dialog, built on DLS Dialog (R10: `intent="action"` vertical · `intent="choice"` horizontal; status
 * glyph only through `iconType`). Copy is the Figma copy. Pass one of them to <VasScreen overlay={…}>.
 * All take `onClose` (scrim tap / Esc / the dismissing button).
 *
 *   <DeleteBillDialog onClose onConfirm />        "Xóa hóa đơn?" · Quay lại / Xóa (danger)            Figma 40018622:28202
 *   <DeletePhoneDialog onClose onConfirm phone? />  "Xóa số điện thoại?" · Quay lại / Xóa (danger)      28425
 *                                                   with `phone`: PRD copy "Xóa số [SĐT] khỏi danh sách đã lưu?" · Hủy / Xóa
 *   <RateLimitDialog onClose wait? />             warning · "Bạn đã kiểm tra quá nhiều lần" · Đã hiểu  28189
 *   <NoDueDialog onClose variant? providerName? loan? />   image · "Chưa có hóa đơn cần thanh toán" · Đã hiểu
 *                                                   variant "saved" (default, 28190) | "lookup" (29683, bill input)
 *                                                   providerName: PRD "Bạn chưa có hóa đơn cần thanh toán từ [Tên NCC]" · loan: "Chưa có khoản vay cần thanh toán"
 *   <NoDueSaveDialog onClose onSave loan? />      image · "…lưu thông tin hoá đơn này…" · Không lưu / Lưu hóa đơn   29673
 *   <NotFoundDialog onClose />                    "Thông báo" · "Vui lòng kiểm tra thông tin mã…" · Đóng           29753
 *   <InsufficientDialog onClose onTopUp />        "Số dư ví không đủ" · Nạp thêm / Thoát (vertical)   28188 · 28308 · 29028 · 29313
 *   <FaceIdRetryDialog onClose onRetry />         Face ID failed once · Thử lại Face ID / Hủy
 *   <FaceIdFailedDialog onClose onPin />          Face ID failed twice · Nhập mã PIN (then Smart OTP)
 *   <MaintenanceDialog onClose carrierName onBuyCard />   topup carrier in maintenance → offer Mua mã thẻ (PRD VAS UI v2)
 *   <NoticeDialog … />                            generic: { title, description?, iconType?, image?, primaryLabel, onPrimary?,
 *                                                 secondaryLabel?, onSecondary?, intent?, danger?, onClose }
 */

import * as React from "react"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { emptyVisualUrl } from "@vsp/design-system/components/composite/empty-visual/empty-visual"
import { RATE_LIMIT_WAIT } from "../_lib/data"

const ART = "/vas/illustrations"

export interface NoticeDialogProps {
  title: string
  description?: string
  /** DLS Slot Popup glyph. Omit for a text-only dialog. */
  iconType?: "warning" | "error" | "info" | "verify"
  /** 80×80 illustration (path under /public). Wins over iconType. */
  image?: string
  primaryLabel: string
  /** Default: onClose. */
  onPrimary?: () => void
  /** Omit for a single-button dialog. */
  secondaryLabel?: string
  onSecondary?: () => void
  /** action = primary on top (vertical) · choice = 50/50 (horizontal). Default: choice with two buttons, action with one. */
  intent?: "action" | "choice"
  /** Destructive primary (Xóa). */
  danger?: boolean
  onClose: () => void
}

export function NoticeDialog({ title, description, iconType, image, primaryLabel, onPrimary, secondaryLabel, onSecondary, intent, danger, onClose }: NoticeDialogProps) {
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose() }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])
  return (
    <Dialog
      open
      onClose={onClose}
      type={image ? "image" : iconType ? "icon" : "default"}
      iconType={image ? undefined : iconType}
      // eslint-disable-next-line @next/next/no-img-element
      image={image ? <img src={image} alt="" width={80} height={80} className="size-full object-contain" /> : undefined}
      title={title}
      description={description}
      primaryLabel={primaryLabel}
      secondaryLabel={secondaryLabel}
      intent={intent ?? (secondaryLabel ? "choice" : "action")}
      /* Figma image slot has no fill; the DLS image slot paints Surface/Tertiary behind a transparent PNG. */
      className={image ? "[&_.bg-tertiary]:bg-transparent" : undefined}
      footerProps={{
        showSecondary: Boolean(secondaryLabel),
        primaryProps: { intent: danger ? "danger" : "default", onClick: onPrimary ?? onClose },
        secondaryProps: { onClick: onSecondary ?? onClose },
      }}
    />
  )
}

export function DeleteBillDialog({ onClose, onConfirm }: { onClose: () => void; onConfirm: () => void }) {
  return <NoticeDialog title="Xóa hóa đơn?" description="Nếu xóa hóa đơn này, bạn sẽ cần nhập lại thông tin từ đầu." primaryLabel="Xóa" danger onPrimary={onConfirm} secondaryLabel="Quay lại" onClose={onClose} />
}

export function DeletePhoneDialog({ onClose, onConfirm, phone }: { onClose: () => void; onConfirm: () => void; /** PRD Lưu SĐT: the question names the number. */ phone?: string }) {
  return phone
    /* Figma [VSP] dialog 4457:722: title 20/24 "cố gắng 1 dòng" — the number moves to the description (user 2026-11-26 "dialog chữ to"). */
    ? <NoticeDialog title="Xóa số điện thoại?" description={`Số ${phone} sẽ bị xóa khỏi danh sách đã lưu.`} primaryLabel="Xóa" danger onPrimary={onConfirm} secondaryLabel="Hủy" onClose={onClose} />
    : <NoticeDialog title="Xóa số điện thoại?" description="Nếu xóa số điện thoại này, bạn sẽ cần nhập lại thông tin từ đầu." primaryLabel="Xóa" danger onPrimary={onConfirm} secondaryLabel="Quay lại" onClose={onClose} />
}

export function RateLimitDialog({ onClose, wait = RATE_LIMIT_WAIT }: { onClose: () => void; /** Remaining time, e.g. "15 phút". */ wait?: string }) {
  return <NoticeDialog iconType="warning" title="Bạn đã kiểm tra quá nhiều lần" description={`Vui lòng thử lại sau ${wait}.`} primaryLabel="Đã hiểu" onClose={onClose} />
}

const noDueTitle = (loan?: boolean) => (loan ? "Chưa có khoản vay cần thanh toán" : "Chưa có hóa đơn cần thanh toán")

export function NoDueDialog({ onClose, variant = "saved", providerName, loan }: { onClose: () => void; /** saved = checking a saved bill · lookup = from the customer-code screen. */ variant?: "saved" | "lookup"; /** Saved bill: PRD names the provider. */ providerName?: string; /** Loan lookup: PRD US_VAS_03 copy. */ loan?: boolean }) {
  return variant === "lookup"
    ? <NoticeDialog image={emptyVisualUrl("dues-empty")} title={noDueTitle(loan)} description="Bạn vui lòng kiểm tra lại sau" primaryLabel="Đã hiểu" onClose={onClose} />
    : <NoticeDialog image={emptyVisualUrl("dues-empty")} title={noDueTitle(loan)} description={providerName ? `Bạn chưa có hóa đơn cần thanh toán từ ${providerName}` : "Vui lòng kiểm tra lại sau"} primaryLabel="Đã hiểu" onClose={onClose} />
}

export function NoDueSaveDialog({ onClose, onSave, loan }: { onClose: () => void; onSave: () => void; loan?: boolean }) {
  return <NoticeDialog image={emptyVisualUrl("dues-empty")} title={noDueTitle(loan)} description="Bạn có muốn lưu thông tin hoá đơn này để thanh toán nhanh hơn vào lần sau?" primaryLabel="Lưu hóa đơn" onPrimary={onSave} secondaryLabel="Không lưu" intent="choice" onClose={onClose} />
}

export function NotFoundDialog({ onClose }: { onClose: () => void }) {
  return <NoticeDialog title="Thông báo" description="Vui lòng kiểm tra thông tin mã hợp đồng / khách hàng đã nhập và thử lại." primaryLabel="Đóng" onClose={onClose} />
}

export function InsufficientDialog({ onClose, onTopUp }: { onClose: () => void; onTopUp: () => void }) {
  return <NoticeDialog title="Số dư ví không đủ" description="Vui lòng nạp thêm để tiếp tục" primaryLabel="Nạp thêm" onPrimary={onTopUp} secondaryLabel="Thoát" intent="action" onClose={onClose} />
}

/* Same copy as Core Wallet (flows/_money-screens.tsx): Face ID only unlocks Smart OTP; two misses → PIN → Smart OTP. */
export function FaceIdRetryDialog({ onClose, onRetry }: { onClose: () => void; onRetry: () => void }) {
  return <NoticeDialog title="Không nhận diện được khuôn mặt" description="Vui lòng thử lại." primaryLabel="Thử lại Face ID" onPrimary={onRetry} secondaryLabel="Hủy" intent="action" onClose={onClose} />
}

export function FaceIdFailedDialog({ onClose, onPin }: { onClose: () => void; onPin: () => void }) {
  return <NoticeDialog iconType="error" title="Không nhận diện được khuôn mặt" description="Bạn đã thử Face ID 2 lần chưa thành công. Vui lòng nhập mã PIN Smart OTP để tiếp tục." primaryLabel="Nhập mã PIN" onPrimary={onPin} onClose={onClose} />
}

export function MaintenanceDialog({ onClose, carrierName, onBuyCard }: { onClose: () => void; carrierName: string; onBuyCard: () => void }) {
  return <NoticeDialog iconType="warning" title={`Nhà mạng ${carrierName} đang bảo trì dịch vụ`} description="Bạn có thể mua mã thẻ để tiếp tục dịch vụ" primaryLabel="Mua mã thẻ" onPrimary={onBuyCard} secondaryLabel="Đóng" intent="action" onClose={onClose} />
}
