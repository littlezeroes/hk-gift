/* GSM Smart OTP · Kích hoạt lại Smart OTP · Dialog · Figma node 40028856:59313 (file k8O71GbRiiWsL0xG0f1qSh)
   [VSP] dialog type Icon / Slot Popup Verify → kit GsmDialog (= DS Dialog type="icon" iconType="verify" layout="vertical").
   Figma title text is " Kích hoạt lại Smart OTP" (leading space; HTML collapses it, rendered identically). */
import { GsmDialog } from "../_ui/dialog"

export default function Screen() {
  return (
    <GsmDialog
      iconType="verify"
      title="Kích hoạt lại Smart OTP"
      description="Nhằm bảo vệ an toàn tuyệt đối cho tài khoản của bạn, vui lòng kích hoạt lại Smart OTP trên thiết bị này."
      primaryLabel="Kích hoạt ngay"
      secondaryLabel="Quay lại"
    />
  )
}
