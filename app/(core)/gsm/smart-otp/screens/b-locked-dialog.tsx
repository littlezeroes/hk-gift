/* GSM Smart OTP · Nhập sai PIN quá số lần · Figma node 40028856:59233 (file k8O71GbRiiWsL0xG0f1qSh)
   [VSP] dialog type Icon / Slot Popup Error → kit GsmDialog (= DS Dialog type="icon" iconType="error" layout="vertical"). */
import { GsmDialog } from "../_ui/dialog"

export default function Screen() {
  return (
    <GsmDialog
      iconType="error"
      title="Bạn đã nhập sai PIN quá số lần cho phép"
      description="Bạn đã nhập sai mã PIN 7 lần. Vui lòng cài đặt PIN mới để tiếp tục."
      primaryLabel="Cài đặt lại"
      secondaryLabel="Để sau"
    />
  )
}
