/* GSM kit · Sheet — [VSP] bottomSheet + sheetHeader. = DS BottomSheet (open) + DS SheetHeader type="full", vẽ tại chỗ trong khung
   nhờ DS ReadOnlyPreviewContext (không portal ra body, không khoá cuộn).
   import { GsmSheet } from "../_ui/sheet"
   <GsmSheet title="Lưu ý" leftIcon="close" footer={<GsmFixedBottom label="Đóng" />}>…</GsmSheet>   (a-note-sheet)
   <GsmSheet leftIcon="close">…PIN…</GsmSheet>                                                      (b-pin-*: chỉ nút X)
   Props: title?: string, leftIcon?: "close" | "back" | "none" (mặc định "close"), onClose?, footer?: ReactNode, children,
          behind?: ReactNode (màn nằm dưới lớp phủ, vẽ trước sheet). */
import type { ReactNode } from "react"
import { BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/bottom-sheet"
import { SheetHeader } from "@vsp/design-system/components/composite/sheet-header/sheet-header"
import { ReadOnlyPreviewContext } from "@vsp/design-system/components/composite/preview-context/preview-context"

export function GsmSheet({ title, leftIcon = "close", onClose, footer, children, behind }: {
  title?: string; leftIcon?: "close" | "back" | "none"; onClose?: () => void; footer?: ReactNode; children?: ReactNode; behind?: ReactNode
}) {
  return (
    <ReadOnlyPreviewContext.Provider value={true}>
      {behind}
      <BottomSheet
        open
        onClose={onClose}
        aria-label={title ?? "Bottom sheet"}
        header={<SheetHeader type="full" title={title} leftIcon={leftIcon} onLeftPress={onClose} />}
        footer={footer}
      >
        {children}
      </BottomSheet>
    </ReadOnlyPreviewContext.Provider>
  )
}
