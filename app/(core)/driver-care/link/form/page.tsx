"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { FlowScreen, useFlow } from "../../_flow"

/* C2. Nhập số tài khoản — họ tên/SĐT lấy từ eKYC (không sửa)
 * state: empty (default) · filled · invalid · mismatch (không trùng thông tin) · loading */
export default function LinkForm() {
  const router = useRouter()
  const bank = useSearchParams().get("bank") ?? "LPBank"
  const { state, href } = useFlow()
  const [acc, setAcc] = React.useState(state === "default" ? "" : "375929595")

  return (
    <FlowScreen title={`Liên kết ${bank}`}
      cta={<Button className="w-full" isLoading={state === "loading"} disabled={!acc || state === "invalid"} onClick={() => router.push(href("/driver-care/link/otp", { bank }))}>Tiếp tục</Button>}>
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)] flex flex-col gap-[var(--vp-space-stack-lg)]">
        <p className="typo-body-s text-foreground-secondary">Thông tin đăng ký tài khoản {bank} phải trùng với thông tin đã xác thực trên VinPay.</p>
        {state === "mismatch" && <InformMessage hierarchy="error" body="Thông tin chủ tài khoản chưa trùng khớp với CCCD đã xác thực." />}
        <TextField autoFocus aria-label="Số tài khoản" label="Số tài khoản" inputMode="numeric" value={acc} onChange={(e) => setAcc(e.target.value)}
          error={state === "invalid" ? "Số tài khoản không hợp lệ" : undefined} />
      </div>
      <ItemList className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-card-padding)]">
        <ItemListItem label="Họ và tên" metadata="NGUYEN VAN A" divider />
        <ItemListItem label="Số điện thoại" metadata="0938 *** 732" />
      </ItemList>
    </FlowScreen>
  )
}
