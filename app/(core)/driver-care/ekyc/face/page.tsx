"use client"

import { useRouter } from "next/navigation"
import { ScanFace } from "../../_icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { FlowScreen, Frame, useFlow } from "../../_flow"

/* B4. Xác thực khuôn mặt · state: guide (default) · capture · verifying */
export default function EkycFace() {
  const router = useRouter()
  const { state, href } = useFlow()

  if (state === "verifying") {
    return (
      <FlowScreen cta={<Button className="w-full" onClick={() => router.push(href("/driver-care/ekyc/info"))}>(demo) Tiếp</Button>}>
        <FeedbackState variant="status" icon={<ScanFace size={64} />} title="Đang xác thực" description="Đang đối chiếu khuôn mặt với thông tin CCCD. Vui lòng không thoát ứng dụng." />
      </FlowScreen>
    )
  }

  return (
    <FlowScreen title="Chụp ảnh khuôn mặt" step="Bước 3/3" confirmExit
      cta={<Button className="w-full" onClick={() => router.push(href("/driver-care/ekyc/face", { state: state === "capture" ? "verifying" : "capture" }))}>{state === "capture" ? "Chụp" : "Bắt đầu"}</Button>}>
      {state === "capture" ? (
        <Frame label="Camera — khung khuôn mặt" className="h-[320px] mt-[var(--vp-space-stack-sm)] rounded-full mx-[var(--vp-space-section-display-gap)]" />
      ) : (
        <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)] flex flex-col gap-[var(--vp-space-stack-md)]">
          <Frame label="Minh hoạ" className="h-[200px] mx-0" />
          <p className="typo-body-m">Nhìn thẳng vào camera, giữ khuôn mặt trong khung hình.</p>
          <p className="typo-body-m">Không đội mũ, đeo kính hoặc khẩu trang.</p>
        </div>
      )}
    </FlowScreen>
  )
}
