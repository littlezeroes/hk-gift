/* GSM Smart OTP · Nhập mã PIN Smart OTP · Sai mã · Figma node 40031015:102839 (file k8O71GbRiiWsL0xG0f1qSh)
   [VSP] bottomSheet PIN → _ui/pin-dialog-sheet PinSheet (DS BottomSheet + SheetHeader + PinInput asterisk + Button 32 + PaymentTextButton + Keyboard payment). */
import { PinSheet } from "../_ui/pin-dialog-sheet"

export default function Screen() {
  return <PinSheet initialPin="123456" error="Mã PIN không chính xác. Bạn còn 6 lần thử" />
}
