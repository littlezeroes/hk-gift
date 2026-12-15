/* GSM kit · Dialog — [VSP] dialog type Icon (b-locked-dialog, b-system-dialog, b-reactivate-dialog).
   = DS Dialog open type="icon" layout="vertical" (SlotPopup error/verify đúng path Figma), vẽ tại chỗ nhờ DS ReadOnlyPreviewContext.
   import { GsmDialog } from "../_ui/dialog"
   <GsmDialog iconType="error" title="Bạn đã nhập sai PIN quá số lần cho phép"
     description="Bạn đã nhập sai mã PIN 7 lần. Vui lòng cài đặt PIN mới để tiếp tục." primaryLabel="Cài đặt lại" secondaryLabel="Để sau"
     behind={<ScreenBehind />} />
   Props: iconType: "error" | "verify" | "warning" | "info", title, description, primaryLabel, secondaryLabel?, onClose?,
          behind?: ReactNode (màn dưới lớp phủ). */
import type { ReactNode } from "react"
import { Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { ReadOnlyPreviewContext } from "@vsp/design-system/components/composite/preview-context/preview-context"
import type { SlotPopupType } from "@vsp/design-system/components/base/slot-popup/slot-popup"

export function GsmDialog({ iconType, title, description, primaryLabel, secondaryLabel, onClose, behind }: {
  iconType: SlotPopupType; title: string; description?: string; primaryLabel: string; secondaryLabel?: string; onClose?: () => void; behind?: ReactNode
}) {
  return (
    <ReadOnlyPreviewContext.Provider value={true}>
      {behind}
      <Dialog open type="icon" iconType={iconType} layout="vertical" title={title} description={description}
        primaryLabel={primaryLabel} secondaryLabel={secondaryLabel} onClose={onClose} />
    </ReadOnlyPreviewContext.Provider>
  )
}
