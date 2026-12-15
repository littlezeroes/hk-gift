"use client"

/* Share sheet của hệ điều hành (Figma 40027148:47578 Mời bạn · 0NxS 4002:14481 Mã nhận tiền). PRD Referral + PRD 9 Show QR:
 * chia sẻ chỉ qua share sheet hệ thống — một component cho mọi chỗ chia sẻ. Trên web thật gọi Web Share, không có thì sao chép. */

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Copy01Icon, Mail01Icon, Message01Icon, Share08Icon } from "@hugeicons/core-free-icons"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Sheet } from "./_ui"

export type ShareAction = { label: string; icon: typeof Copy01Icon; onPress: () => void }

export function SystemShareSheet({ preview, title, text, file, copied, extra = [], onClose, toast }: {
  /** Hàng xem trước đầu sheet (ảnh / avatar + nội dung). */
  preview: React.ReactNode
  title: string
  text: string
  /** Ảnh đính kèm khi chia sẻ (Web Share level 2). */
  file?: () => Promise<File | null>
  /** Toast sau khi sao chép. */
  copied: string
  /** Hành động hệ thống thêm (vd. Lưu hình ảnh), đặt trước "Sao chép". */
  extra?: ShareAction[]
  onClose: () => void
  toast: (message: string) => void
}) {
  const copy = async () => { try { await navigator.clipboard.writeText(text); toast(copied) } catch { toast("Chưa thể sao chép. Bạn có thể thử lại.") } onClose() }
  const native = async () => {
    try {
      const attached = file ? await file().catch(() => null) : null
      if (attached && navigator.canShare?.({ files: [attached] })) { await navigator.share({ title, text, files: [attached] }); onClose(); return }
      if (navigator.share) { await navigator.share({ title, text }); onClose() } else await copy()
    } catch (e) { if (!(e instanceof DOMException && e.name === "AbortError")) toast("Chưa thể chia sẻ. Bạn có thể thử lại.") }
  }
  return <Sheet onClose={onClose}>
    {preview}
    <div className="flex flex-col">
      <ItemListItem label="Tin nhắn" prefixType="icon" prefix={<HugeiconsIcon icon={Message01Icon} size={24} />} onPress={native} />
      <ItemListItem label="Mail" prefixType="icon" prefix={<HugeiconsIcon icon={Mail01Icon} size={24} />} onPress={native} />
      {extra.map(action => <ItemListItem key={action.label} label={action.label} prefixType="icon" prefix={<HugeiconsIcon icon={action.icon} size={24} />} onPress={action.onPress} />)}
      <ItemListItem label="Sao chép" prefixType="icon" prefix={<HugeiconsIcon icon={Copy01Icon} size={24} />} onPress={copy} />
      <ItemListItem label="Ứng dụng khác" prefixType="icon" prefix={<HugeiconsIcon icon={Share08Icon} size={24} />} onPress={native} />
    </div>
  </Sheet>
}
