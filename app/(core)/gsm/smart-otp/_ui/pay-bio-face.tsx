/* GSM Smart OTP · lớp hệ thống iOS của nhóm sinh trắc (b-faceid, b-face-fail-1, b-face-fail-2).
   Bezel Face ID và Alert "Face Not Recognized" là UI hệ thống iOS, không có component VSP → ảnh xuất từ Figma
   (public/gsm/smart-otp/bio), không mượn hay sửa component DS nào. DS BiometricHud (132, bo 44, chỉ có kiểu trong role=status)
   khác bezel iOS 150 bo 42 → ghi ds-gaps.md.
   import { FaceIdHud, FaceFailAlert } from "../_ui/pay-bio-face"
   <FaceIdHud />                         Figma 40026645:251731: bezel 150 ở giữa ngang, cách đỉnh 30
   <FaceFailAlert attempt={1 | 2} />     Figma 40026645:251732 / 251751: sheet thanh toán phía sau (DS, pay-bio-sheet) + lớp phủ + Alert iOS */
import c from "./pay-bio-face.module.css"
import { PayBillSheet } from "./pay-bio-sheet"

const A = "/gsm/smart-otp/bio"

export function FaceIdHud() {
  /* faceid-bezel.png = Bezel + Face ID Symbol xuất Figma @2x, cắt theo khung 150 bo 42 (nền #0A0C11 nằm trong ảnh).
     Bóng = --vp-shadow-biometric-prompt (= Figma 0 20 50 #0000004D). */
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img role="img" aria-label="Face ID" src={`${A}/faceid-bezel.png`} className={c.bezel} />
  )
}

/* Alert xuất Figma (40026645:251744 / 251762) @2x, cắt sát hình Alert bo 34 (ngoài hình trong suốt), giữ lề ảnh 40 trái, 32 trên
   như bản cắt cũ → ảnh rộng 380 đặt ở x 5. Figma: Alert x 45, y 315 (lần 1) / 360 (lần 2). */
const ALERT = {
  1: { src: `${A}/alert-fail-1.png`, cls: c.alert1, label: "Face Not Recognized. Try again" },
  2: { src: `${A}/alert-fail-2.png`, cls: c.alert2, label: "Face Not Recognized" },
} as const

export function FaceFailAlert({ attempt }: { attempt: 1 | 2 }) {
  const a = ALERT[attempt]
  return (
    <div className={c.stage}>
      {/* Màn phía sau: [VSP] bottomSheet "Thanh toán hóa đơn điện" (Figma 40026645:251740) dựng bằng DS — xem pay-bio-sheet.tsx. */}
      <div aria-hidden="true" className={`${c.fill} ${c.back}`}><PayBillSheet /></div>
      {/* Figma "overlay" #0a0a0a 90% + blur 5 → token ngữ nghĩa overlay-strong (0.8) + surface-overlay-blur; chênh độ mờ ghi ds-gaps.md. */}
      <div aria-hidden="true" className={`${c.fill} ${c.scrim}`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img role="alertdialog" alt={a.label} src={a.src} className={a.cls} />
    </div>
  )
}
