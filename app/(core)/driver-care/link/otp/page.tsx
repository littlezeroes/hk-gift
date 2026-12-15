"use client"

import { OtpPhone } from "@vsp/design-system/components/base/otp-phone/otp-phone"
import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { FlowScreen, useFlow } from "../../_flow"

/* C3. OTP ngân hàng — state: default · wrong · expired
 * (Figma: OTP 8 số; PinInput hiện chỉ hỗ trợ 4/6 → dùng 6, cần mở rộng component) */
export default function LinkOtp() {
  const router = useRouter()
  const bank = useSearchParams().get("bank") ?? "LPBank"
  const { state, href } = useFlow()
  const [otp, setOtp] = React.useState("")

  React.useEffect(() => {
    if (otp.length === 6) router.push(href("/driver-care/link/result", { bank }))
  }, [otp, bank, href, router])

  return (
    <FlowScreen title="Nhập mã OTP">
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)] flex flex-col gap-[var(--vp-space-section-gap)]">
        <p className="typo-body-m text-foreground-secondary">Mã OTP được {bank} gửi đến <OtpPhone>032 **** 959</OtpPhone></p>
        <PinInput length={6} value={otp} onChange={setOtp} error={state === "wrong"}
          errorMessage={state === "wrong" ? "Mã OTP không đúng, bạn còn 2 lần thử" : state === "expired" ? "Mã OTP đã hết hạn" : undefined} />
        <div className="flex items-center gap-[var(--vp-space-inline-md)]">
          <span className="typo-body-s text-foreground-secondary">{state === "expired" ? "Chưa nhận được mã?" : "Gửi lại mã sau 00:45"}</span>
          {state === "expired" && <TextButton size="20">Gửi lại</TextButton>}
        </div>
      </div>
    </FlowScreen>
  )
}
