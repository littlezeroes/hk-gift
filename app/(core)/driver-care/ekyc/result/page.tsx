"use client"

import { useRouter } from "next/navigation"
import { ShieldCheck, ShieldX } from "../../_icons"
import { WalletButtonGroup as ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { FlowScreen, useFlow } from "../../_flow"

/* B6. Kết quả eKYC — success: QUAY VỀ NƠI GỌI (from), lv=l2. Link ngân hàng chỉ là gợi ý phụ, không bắt buộc.
 * (Figma hiện ghi "Liên kết ngân hàng để hoàn tất kích hoạt" → đổi: eKYC xong là xong.) · state: default · fail */
export default function EkycResult() {
  const router = useRouter()
  const { state, href, exit, ret, from } = useFlow()
  const fail = state === "fail"
  return (
    <FlowScreen
      close
      cta={fail
        ? <ButtonGroup layout="vertical" primaryLabel="Thử lại" secondaryLabel="Để sau" primaryProps={{ onClick: () => router.push(href("/driver-care/ekyc")) }} secondaryProps={{ onClick: () => router.push(exit("l1")) }} />
        : <ButtonGroup layout="vertical" showSecondary={from !== "link"} primaryLabel={ret.label} secondaryLabel="Liên kết ngân hàng (tuỳ chọn)"
            primaryProps={{ onClick: () => router.push(exit("l2")) }} secondaryProps={{ onClick: () => router.push(href("/driver-care/link", { lv: "l2", from: "home" })) }} />}
    >
      <FeedbackState
        variant="status"
        icon={fail ? <ShieldX size={64} className="text-foreground-danger" /> : <ShieldCheck size={64} className="text-foreground-success" />}
        title={fail ? "Xác thực chưa thành công" : "Xác thực tài khoản thành công"}
        description={fail ? "Thông tin CCCD và khuôn mặt chưa khớp. Bạn vẫn dùng được ưu đãi Driver Care." : "Bạn đã mở được ứng lương, vay, sinh lời và các quyền lợi tài chính."}
      />
    </FlowScreen>
  )
}
