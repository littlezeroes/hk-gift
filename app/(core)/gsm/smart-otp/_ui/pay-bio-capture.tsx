/* GSM Smart OTP · Chụp ảnh khuôn mặt (b-face-capture) — Figma "[Screen] Face authen" 40026645:251707.
   Ghép từ DS: Screen (header slot; không có footer nên Screen tự vẽ HomeIndicator) · GsmStatusBar 54 ·
   Header (showStatusBar false, leading IconButton icon="close") · Text titleL / bodyS / bodyM ·
   ảnh khuôn mặt trạng thái đã căn dựng tại chỗ (DS frame không có trạng thái này).
   Vòng xanh 276x376 là phần tử riêng của _ui bao quanh khung DS (Figma vẽ bằng 4 mảnh "Subtract" #17B26A; DS không có vòng) —
   không ghi đè gì bên trong khung DS. Ảnh khuôn mặt xuất từ Figma (public/gsm/smart-otp/bio/face-photo.jpg).
   Chỗ DS khác Figma (hàng điều hướng 56 vs 58, nút đóng x16 vs 22, nét icon, lớp phủ "chưa căn" của khung, cắt ảnh) ghi ds-gaps.md.
   import { FaceCapture } from "../_ui/pay-bio-capture"
   <FaceCapture /> */
import { Text } from "@vsp/design-system/components/base/text/text"
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Screen } from "@vsp/design-system/components/composite/screen/screen"
import { GsmStatusBar } from "./status-bar"
import c from "./pay-bio-capture.module.css"

const A = "/gsm/smart-otp/bio"

export function FaceCapture() {
  return (
    <Screen
      scroll={false}
      header={
        <div className={c.header}>
          <GsmStatusBar size="54" />
          <Header showStatusBar={false} variant="default" leading={<IconButton icon="close" label="Đóng" />} />
        </div>
      }
    >
      <div className={c.copy}>
        <Text as="p" variant="titleL" className={c.text}>Chụp ảnh khuôn mặt</Text>
        <Text as="p" variant="bodyS" className={c.text}>Giữ khuôn mặt của bạn trong khung hình </Text>
      </div>
      <div className={c.body}>
        <div className={c.ring}>
          {/* DS BiometricAlignmentFrame chỉ có trạng thái "chưa căn" (lớp mờ đỏ + blur, cắt ảnh 62% 30%); Figma là trạng thái "đã căn" → dựng tại chỗ, gap ghi ds-gaps.md. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${A}/face-photo.jpg`} alt="" className={c.photo} />
        </div>
        <Text as="p" variant="bodyM" className={c.nowrap}>Vui lòng giữ trong giây lát</Text>
      </div>
    </Screen>
  )
}
