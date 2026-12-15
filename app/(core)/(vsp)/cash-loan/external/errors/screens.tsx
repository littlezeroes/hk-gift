"use client"

/*
 * Section "Error" — Figma B59vkwL2oTi5tjhBfNij3p · 314:138273
 * Mỗi màn = một cấu hình ErrorScreen. Mã lỗi / điều kiện lấy từ "Flow shape" phía trên mỗi màn.
 */

import { useEffect, useState } from "react"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { Screen } from "../_kit/screen"
import { ErrorScreen, type ErrorConfig } from "./error-screen"

export const ERRORS = {
  // 345:43569 · Flow 345:43548 — "12018 · ekyc_not_verified" · CCCD hết hạn
  "12018": {
    code: "12018",
    image: "12018.png",
    title: "CCCD đã hết hạn",
    description: "Vui lòng cập nhật CCCD còn hiệu lực để tiếp tục.",
    ctaLabel: "Cập nhật giấy tờ",
    ctaTo: "ekyc-start",
  },
  // 345:43640 · Flow 345:43551 — "12026 · draft_failed (AGE_*)" · Không thỏa độ tuổi
  "12026-age": {
    code: "12026",
    image: "12026-age.png",
    title: "Chưa đủ điều kiện về độ tuổi",
    description: "Độ tuổi chưa phù hợp với điều kiện vay.\nKhoản vay hiện dành cho khách hàng từ 18 đến 60 tuổi.",
    ctaLabel: "Đã hiểu",
    ctaTo: "onboarding-intro",
  },
  // 345:43686 · Flow 345:43554 — "12017 · otp_max_attempts" · Vượt quá số lần tạo OTP
  "12017": {
    code: "12017",
    image: "12017.png",
    title: "Đăng ký khoản vay thất bại",
    description: "Số lần yêu cầu mã OTP đã đạt giới hạn.\nBạn có thể thử lại sau 24 giờ.",
    ctaLabel: "Đã hiểu",
    ctaTo: "onboarding-intro",
  },
  // 345:43732 · Flow 345:43557 — "12027 · face_comparison_not_verified" · Xác thực khuôn mặt sai nhiều lần
  "12027": {
    code: "12027",
    image: "12027.png",
    title: "Chưa thể xác thực khuôn mặt",
    description: "Xác thực khuôn mặt chưa thành công.\nBạn có thể thử lại sau 24 giờ.",
    ctaLabel: "Đã hiểu",
    ctaTo: "onboarding-intro",
  },
  // 392:59719 · Flow 345:43560 — "12104 · downstream_timeout" + "12002 · pre_screen_unavailable" · Lỗi hệ thống
  "12104": {
    code: "12104",
    image: "12104.png",
    title: "Dịch vụ đang được cập nhật",
    description: "Vui lòng thử lại sau ít phút.",
    ctaLabel: "Đã hiểu",
    ctaTo: "onboarding-intro",
  },
  // 345:43824 · Flow 345:43563 — "12003 · offer_not_eligible" + "12007 · draft_expired" · Gói vay hết hạn / inactive
  "12003": {
    code: "12003",
    image: "12003.png",
    title: "Gói vay vừa được cập nhật",
    description: "Vui lòng lựa chọn gói vay mới.",
    ctaLabel: "Chọn gói vay",
    ctaTo: "offering-main",
  },
  // 345:43875 · Flow 345:43566 — "Mã lỗi từ DE" + "12026 · draft_failed (reason khác AGE_*)" · Các trường hợp từ chối khác
  de: {
    code: "DE",
    image: "de.png",
    title: "Chưa có gói vay phù hợp",
    description: "Các gói vay hiện tại chưa phù hợp với hồ sơ của bạn. Bạn có thể quay lại kiểm tra sau.",
    ctaLabel: "Đã hiểu",
    ctaTo: "onboarding-intro",
  },
} satisfies Record<string, ErrorConfig>

export const Error12018Screen = () => <ErrorScreen config={ERRORS["12018"]} />
export const Error12026AgeScreen = () => <ErrorScreen config={ERRORS["12026-age"]} />
export const Error12017Screen = () => <ErrorScreen config={ERRORS["12017"]} />
export const Error12027Screen = () => <ErrorScreen config={ERRORS["12027"]} />
export const Error12104Screen = () => <ErrorScreen config={ERRORS["12104"]} />
export const Error12003Screen = () => <ErrorScreen config={ERRORS["12003"]} />
export const ErrorDeScreen = () => <ErrorScreen config={ERRORS.de} />

/*
 * 354:55785 "[VSP] dialog" · Flow 354:55705 — "Mất mạng"
 * Dialog type=default, 1 nút "Tải lại". Demo: bấm Tải lại → đóng rồi hiện lại (vẫn mất mạng).
 */
export function ErrorNetworkDialogScreen() {
  const [open, setOpen] = useState(true)

  useEffect(() => {
    if (open) return
    const t = setTimeout(() => setOpen(true), 800)
    return () => clearTimeout(t)
  }, [open])

  return (
    <Screen>
      <Dialog
        open={open}
        title="Mất kết nối mạng"
        description={"Bạn vui lòng kiểm tra kết nối mạng và\ntải lại nhé"}
        primaryLabel="Tải lại"
        footerProps={{ showSecondary: false, primaryProps: { onClick: () => setOpen(false) } }}
      />
    </Screen>
  )
}
