/* GSM Smart OTP · Kích hoạt thành công · Figma node 40026645:251658 (file k8O71GbRiiWsL0xG0f1qSh) */
import { ResultLayout } from "../_ui/act-result-layout"
import { SettingStack } from "../_ui/act-result-settings"

export default function Screen() {
  return (
    <ResultLayout
      image={{ src: "/gsm/smart-otp/lock-success.png", frame: [120, 119], inset: [5.83, 5.3, 108, 108] }}
      title={<>Kích hoạt Smart OTP<br />thành công</>}
      desc={<>Bạn hãy ghi nhớ mã PIN để sử dụng cho<br />các giao dịch trên VinPay nhé!</>}
      cta="Đóng"
      below={<SettingStack biometricOn />}
    />
  )
}
