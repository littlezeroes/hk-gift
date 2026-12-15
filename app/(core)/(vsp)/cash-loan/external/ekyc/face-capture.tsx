"use client"

/*
 * Xác thực khuôn mặt — Figma "[Screen] Face authen" 64:214606 (section 64:214605) · 1082:49531 (section 1082:49530, bản trùng)
 * Đồng bộ đợt 1 (2026-11-11): dùng thẳng màn Core Wallet `FaceCaptureScreen` (Figma Core Wallet 40026645:219688/219689)
 * — header X, tiêu đề căn giữa, khung oval đổi màu đỏ → xanh khi canh xong, "Vui lòng giữ trong giây lát".
 * Chạy tự động (~2.8s) → OTP, như bản cũ. Không mở camera.
 *
 * FaceCaptureScreen nhận nguyên `ScreenProps` của Core Wallet nhưng chỉ đọc `scenario.id`, `scenario.variant`, `back`
 * (+ `onDone`). Luồng Cash Loan không có draft/giao dịch nên truyền đúng các trường đó; phần còn lại không được đọc.
 * Cần ở Core Wallet: thu hẹp prop thành Pick<ScreenProps, "scenario" | "back" | "complete"> để bỏ ép kiểu này.
 */

import { FaceCaptureScreen } from "../../../core-wallet/flows/_qr-pay"
import type { ScreenProps } from "../../../core-wallet/flows/_types"
import { useFlow } from "../_kit/nav"

export function FaceCapture() {
  const { go, back } = useFlow()
  const props = {
    scenario: { id: "CL-ekyc-face", flowId: "cash-loan-external", label: "Xác thực khuôn mặt", view: "face", variant: "", evidence: [] },
    back,
    complete: () => go("otp-input"),
  } as unknown as ScreenProps
  // .face (CSS module, ngoài layer ⇒ cần !) giới hạn 390 × min(844, 100dvh); khung Cash Loan full màn (393×852)
  return (
    <main className="absolute inset-0 flex justify-center bg-background [&>[data-core-phone]]:max-w-none! [&>[data-core-phone]]:h-full!">
      <FaceCaptureScreen {...props} onDone={() => go("otp-input")} />
    </main>
  )
}
