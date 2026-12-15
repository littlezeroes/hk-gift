/* GSM kit · Header — [VSP] Header của Figma = status bar 44 + hàng điều hướng 56 + (tuỳ chọn) tiêu đề lớn.
   Ghép từ DS: GsmStatusBar size 44 (HeaderStatusChrome) + Header showStatusBar={false} + IconButton back/close.
   import { GsmHeader } from "../_ui/header"
   <GsmHeader largeTitle="Cài đặt mã PIN Smart OTP" />                       large-title (a-pin-*, a-otp-*)
   <GsmHeader largeTitle="Nhập mã xác thực OTP" description={<>… <b>0327724959</b></>} />
   <GsmHeader title="Thanh toán" />                                          tiêu đề giữa (b-confirm, b-faceid)
   <GsmHeader />                                                             chỉ nút back (b-sotp-*)
   Props: title?: string, largeTitle?: ReactNode, description?: ReactNode, leading?: "back" | "close" | "none" (mặc định "back"),
          onBack?: () => void, trailing?: ReactNode. */
import type { ReactNode } from "react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { GsmStatusBar } from "./status-bar"

export function GsmHeader({ title, largeTitle, description, leading = "back", onBack, trailing }: {
  title?: string; largeTitle?: ReactNode; description?: ReactNode; leading?: "back" | "close" | "none"; onBack?: () => void; trailing?: ReactNode
}) {
  const lead = leading === "none" ? undefined
    : <IconButton icon={leading} label={leading === "back" ? "Quay lại" : "Đóng"} onClick={onBack} />
  const large = largeTitle !== undefined || description !== undefined
  return (
    <div data-gsm-header="" style={{ flexShrink: 0 }}>
      <GsmStatusBar size="44" />
      <Header
        showStatusBar={false}
        variant={large ? "large-title" : "default"}
        title={title}
        largeTitle={largeTitle}
        description={description}
        leading={lead}
        trailing={trailing}
      />
    </div>
  )
}
