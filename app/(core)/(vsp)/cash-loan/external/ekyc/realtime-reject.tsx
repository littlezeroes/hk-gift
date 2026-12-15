"use client"

/*
 * Kiểm tra realtime sau eKYC/Face → REJECT — Figma B59vkwL2oTi5tjhBfNij3p node 64:367989 "[VSP] Status Screen"
 * Cùng khung "[VSP] Status Screen" (64:367905) với kết quả hồ sơ ở Trạng thái hồ sơ → dùng chung StatusResult
 * (Header trống · illustration 200 · Title/L + Body/M · fixedBottom 1 nút). "Đóng" → về màn giới thiệu.
 */

import { useFlow } from "../_kit/nav"
import { ASSET, StatusResult } from "../trang-thai/status-result"

export function RealtimeReject() {
  const { go } = useFlow()
  return (
    <StatusResult
      illustration={`${ASSET}/rejected.png`}
      title="Rất tiếc, hồ sơ chưa được duyệt lần này"
      description="Hồ sơ của bạn chưa đáp ứng điều kiện thẩm định của đối tác. VinPay sẽ thông báo khi có gói vay phù hợp hơn với bạn."
      actionLabel="Đóng"
      onAction={() => go("onboarding-intro")}
    />
  )
}
