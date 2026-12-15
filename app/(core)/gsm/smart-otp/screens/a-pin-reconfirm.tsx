/* GSM Smart OTP · Cài đặt mã PIN · Nhập lại sau lỗi · Figma node 40028856:206129 (file k8O71GbRiiWsL0xG0f1qSh) */
import { ActPinScreen, PIN_MISMATCH } from "../_ui/act-pin-screen"

export default function Screen() {
  return <ActPinScreen first={{ value: "123456" }} second={{ value: "", active: true, errorMessage: PIN_MISMATCH }} faceId />
}
