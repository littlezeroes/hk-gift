/* GSM Smart OTP · Cài đặt mã PIN · Đủ 6 số · Figma node 40028856:205836 (file k8O71GbRiiWsL0xG0f1qSh) */
import { ActPinScreen } from "../_ui/act-pin-screen"

export default function Screen() {
  return <ActPinScreen first={{ value: "123456" }} second={{ value: "123456" }} cta="Xác nhận" />
}
