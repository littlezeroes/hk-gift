"use client";
import { BubbleChatIcon, Edit02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import "./payment-note.css";

export function PaymentNoteAction({ text, onEdit, placeholder = "Thêm ghi chú", labeled = false, chatIcon = false }: {
  text: string;
  onEdit?: () => void;
  placeholder?: string;
  labeled?: boolean;
  /** Labeled: icon chat thay chữ "Nội dung:" (Huy 07/12, màn số tiền v2). */
  chatIcon?: boolean;
}) {
  return <div data-slot="payment-note" data-labeled={labeled || undefined}>
    <button data-slot="payment-note-action" type="button" onClick={onEdit} disabled={!onEdit}>
      <span data-slot="payment-note-copy">{labeled && (chatIcon ? <HugeiconsIcon data-slot="payment-note-label-icon" icon={BubbleChatIcon} aria-label="Nội dung" /> : <span data-slot="payment-note-label">Nội dung:</span>)}<span data-slot="payment-note-text">{text || placeholder}</span></span>
      {onEdit && <HugeiconsIcon data-slot="payment-note-icon" icon={Edit02Icon} aria-label="Sửa ghi chú" />}
    </button>
  </div>;
}
