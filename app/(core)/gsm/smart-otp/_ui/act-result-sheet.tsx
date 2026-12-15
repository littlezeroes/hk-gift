/* GSM kit · act-result · NoteSheet — [VSP] bottomSheet "Lưu ý" (a-note-sheet).
   Figma: sheetHeader full (khung grabber 8 trống + hàng điều hướng: X trái, tiêu đề giữa) → Slot px 22 py 16 → [VSP] fixedBottom (pt 12 px 22 pb 16, nút 48) → home indicator 21.
   = DS BottomSheet open showGrabber={false} (Figma không vẽ thanh grabber) + DS SheetHeader type="full" leftIcon="close"
     + DS FixedBottom placement="payment" (tĩnh trong sheet, pt 12 / px 22 / pb 16) + DS Button primary 48; vẽ trong khung nhờ ReadOnlyPreviewContext.
   (Không dùng GsmSheet của kit vì nó để BottomSheet vẽ thêm thanh grabber, lệch hàng tiêu đề xuống.)
   import { NoteSheet } from "../_ui/act-result-sheet"
   <NoteSheet title="Lưu ý" cta="Đóng">{…}</NoteSheet>
   Props: title, cta, onClose?, children. */
import type { ReactNode } from "react"
import { BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/bottom-sheet"
import { SheetHeader } from "@vsp/design-system/components/composite/sheet-header/sheet-header"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { ReadOnlyPreviewContext } from "@vsp/design-system/components/composite/preview-context/preview-context"

export function NoteSheet({ title, cta, onClose, children }: { title: string; cta: string; onClose?: () => void; children: ReactNode }) {
  return (
    <ReadOnlyPreviewContext.Provider value={true}>
      <BottomSheet
        open
        onClose={onClose}
        showGrabber={false}
        aria-label={title}
        header={<SheetHeader type="full" title={title} leftIcon="close" onLeftPress={onClose} />}
        footer={
          <FixedBottom placement="payment">
            <Button variant="primary" size="48" className="w-full" onClick={onClose}>{cta}</Button>
          </FixedBottom>
        }
      >
        {children}
      </BottomSheet>
    </ReadOnlyPreviewContext.Provider>
  )
}
