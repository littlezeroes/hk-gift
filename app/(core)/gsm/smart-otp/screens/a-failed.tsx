/* GSM Smart OTP · Kích hoạt thất bại · Figma node 40049784:229802 (file k8O71GbRiiWsL0xG0f1qSh) */
import { ResultLayout } from "../_ui/act-result-layout"

export default function Screen() {
  return (
    <ResultLayout
      image={{ src: "/gsm/smart-otp/lock-failed.png", frame: [120, 120], inset: [8.41, 7.67, 104.14, 104.14] }}
      title={<>Kích hoạt Smart OTP<br />thất bại</>}
      desc={<>Để tiếp tục, bạn vui lòng thử lại sau hoặc<br />liên hệ tổng đài {"{{hotline}}"} để được hỗ trợ.</>}
      cta="Thử lại"
      gap={16}
    />
  )
}
