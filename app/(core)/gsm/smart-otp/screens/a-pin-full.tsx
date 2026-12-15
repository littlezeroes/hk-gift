/* GSM Smart OTP · Cài đặt mã PIN · Nhập lại · Figma node 40028856:205661 (file k8O71GbRiiWsL0xG0f1qSh) */
import { ActPinScreen } from "../_ui/act-pin-screen"

export default function Screen() {
  return <ActPinScreen first={{ value: "123456" }} second={{ value: "", active: true }} faceId />
}
