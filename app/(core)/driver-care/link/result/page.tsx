"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Landmark } from "../../_icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletButtonGroup as ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { FlowScreen, useFlow } from "../../_flow"

/* C4. Kết quả liên kết — success (+ tuỳ chọn thanh toán tự động) · fail */
export default function LinkResult() {
  const router = useRouter()
  const bank = useSearchParams().get("bank") ?? "LPBank"
  const { state, href } = useFlow()
  const [auto, setAuto] = React.useState(false)
  const home = href("/driver-care/home", { lv: "l2" })

  if (state === "fail") {
    return (
      <FlowScreen close cta={<ButtonGroup layout="vertical" primaryLabel="Thực hiện lại" secondaryLabel="Về Driver Care"
        primaryProps={{ onClick: () => router.push(href("/driver-care/link/form", { bank })) }} secondaryProps={{ onClick: () => router.push(home) }} />}>
        <FeedbackState variant="status" icon={<Landmark size={64} className="text-foreground-danger" />} title={`Liên kết ${bank} thất bại`} description="Kiểm tra lại thông tin tài khoản và thực hiện lại." />
      </FlowScreen>
    )
  }

  return (
    <FlowScreen close cta={<Button className="w-full" onClick={() => router.push(home)}>Hoàn tất</Button>}>
      <FeedbackState variant="status" icon={<Landmark size={64} className="text-foreground-success" />} title={`Đã liên kết ${bank}`} description="Bạn có thể rút thu nhập về ngân hàng bất cứ lúc nào." />
      <div className="mx-[var(--vp-space-item-gap)] rounded-28 bg-secondary p-[var(--vp-space-card-padding)] flex items-center gap-[var(--vp-space-inline-lg)]">
        <div className="flex-1">
          <p className="typo-title-xs">Bật thanh toán tự động</p>
          <p className="typo-body-xs text-foreground-secondary">Dùng {bank} khi số dư VinPay không đủ</p>
        </div>
        <Toggle checked={auto} onChange={setAuto} />
      </div>
    </FlowScreen>
  )
}
