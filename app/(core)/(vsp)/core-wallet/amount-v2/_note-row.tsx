"use client"
/* Dòng nội dung / lời nhắn ở màn số tiền mới (Huy 10/12 "làm cho đơn giản lại, bỏ box border, chỉ có icon nội dung và nút edit").
   Ghép từ Icon + WalletIconButton của DS; không viền, không nền. Bấm cả dòng hoặc nút bút đều mở sheet sửa. */
import { BubbleChatIcon, Edit02Icon } from "@hugeicons/core-free-icons"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import s from "./amount-v2.module.css"

export function NoteRow({ text, placeholder = "Thêm lời nhắn", muted, onEdit }: { text: string; placeholder?: string; muted?: boolean; onEdit: () => void }) {
  return <div className={s.noteRow} data-note-row data-note-default={muted || !text || undefined}>
    <Icon icon={BubbleChatIcon} size={20} className={s.noteIcon} aria-label="Nội dung" />
    <span className={s.noteText}>{text || placeholder}</span>
    <span className={s.noteEdit}><IconButton icon={Edit02Icon} label="Sửa nội dung" iconSize={18} onClick={onEdit} /></span>
  </div>
}
