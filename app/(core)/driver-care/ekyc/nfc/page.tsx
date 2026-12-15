"use client"

import { useRouter } from "next/navigation"
import { Nfc } from "../../_icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletButtonGroup as ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { FlowScreen, Frame, useFlow } from "../../_flow"

/* B3. Bổ sung CCCD — NFC hoặc VNeID · state: default · scanning · success · no-nfc · fail */
export default function EkycNfc() {
  const router = useRouter()
  const { state, href, exit, lv } = useFlow()
  const face = href("/driver-care/ekyc/face")

  if (state === "no-nfc" || state === "fail") {
    return (
      <FlowScreen confirmExit cta={<Button className="w-full" onClick={() => router.push(state === "fail" ? href("/driver-care/ekyc/nfc") : exit(lv))}>{state === "fail" ? "Thử lại" : "Đóng"}</Button>}>
        <FeedbackState variant="status" icon={<Nfc size={64} />}
          title={state === "no-nfc" ? "Thiết bị không hỗ trợ NFC" : "Xác thực không thành công"}
          description={state === "no-nfc" ? "Thông tin đã cung cấp được lưu 7 ngày. Bạn có thể xác thực qua VNeID hoặc trên thiết bị khác." : "Không đọc được chip CCCD. Vui lòng thử lại."} />
      </FlowScreen>
    )
  }

  return (
    <FlowScreen title="Bổ sung thông tin CCCD" step="Bước 2/3" confirmExit
      cta={<ButtonGroup layout="vertical" primaryLabel="Quét NFC bằng điện thoại" secondaryLabel="Xác thực qua ứng dụng VNeID"
        primaryProps={{ onClick: () => router.push(href("/driver-care/ekyc/nfc", { state: "scanning" })) }} secondaryProps={{ onClick: () => router.push(face) }} />}>
      <Frame label="Minh hoạ vị trí NFC mặt lưng" className="h-[240px] mt-[var(--vp-space-stack-sm)]" />
      <p className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] typo-body-s text-foreground-secondary">Vị trí đọc NFC nằm ở mặt lưng điện thoại (vùng đánh dấu trên hình).</p>

      <BottomSheet open={state === "scanning" || state === "success"} onClose={() => router.replace(href("/driver-care/ekyc/nfc"))}>
        <div className="flex flex-col items-center gap-[var(--vp-space-stack-md)] py-[var(--vp-space-stack-lg)]">
          <Nfc size={56} className={state === "success" ? "text-foreground-success" : "text-foreground-secondary"} />
          <p className="typo-title-m">{state === "success" ? "Thành công" : "Sẵn sàng quét"}</p>
          <p className="typo-body-s text-foreground-secondary">Áp sát chip CCCD vào mặt lưng điện thoại</p>
          <Button variant="secondary" className="w-full" onClick={() => router.push(state === "success" ? face : href("/driver-care/ekyc/nfc", { state: "success" }))}>
            {state === "success" ? "Tiếp tục" : "Huỷ"}
          </Button>
        </div>
      </BottomSheet>
    </FlowScreen>
  )
}
