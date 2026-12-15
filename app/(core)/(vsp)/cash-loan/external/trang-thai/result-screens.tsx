"use client"

// Figma B59vkwL2oTi5tjhBfNij3p — nhánh "Thành công?" của section 64:216283 "Trạng thái hồ sơ":
//   Chờ duyệt → 64:216289 "Result Status" (instance 122:45316 "Chờ phê duyệt · Status Screen")
//   NO        → 64:368038 "[VSP] Status Screen" (Hồ sơ không được duyệt)
//               64:369715 "[VSP] Status Screen" (Chưa có gói vay phù hợp)
import { useFlow } from "../_kit/nav"
import { ASSET, StatusResult } from "./status-result"

/** 64:216289 — Chờ phê duyệt (kết quả trong 1 ngày làm việc). */
export function PendingScreen() {
  const { go } = useFlow()
  return (
    <StatusResult
      illustration={`${ASSET}/processing.png`}
      title="Khoản vay của bạn đang được phê duyệt"
      description="Hồ sơ của bạn đang được xem xét. Bạn sẽ nhận được kết quả đăng ký Vay nhanh VinPay trong vòng 1 ngày làm việc."
      actionLabel="Đóng"
      onAction={() => go("onboarding-intro")}
    />
  )
}

/** 64:368038 — Hồ sơ không được duyệt. */
export function RejectedScreen() {
  const { go } = useFlow()
  return (
    <StatusResult
      illustration={`${ASSET}/rejected.png`}
      title={"Hồ sơ của bạn không\nđược duyệt"}
      description="Rất tiếc, hiện bạn chưa đủ điều kiện sử dụng Vay nhanh."
      actionLabel="Đóng"
      onAction={() => go("onboarding-intro")}
    />
  )
}

/** 64:369715 — Chưa có gói vay phù hợp. */
export function NoOfferScreen() {
  const { go } = useFlow()
  return (
    <StatusResult
      illustration={`${ASSET}/rejected.png`}
      title="Rất tiếc, bạn chưa có gói vay phù hợp lúc này"
      description="Đừng lo lắng, hãy tiếp tục chi tiêu và sử dụng dịch vụ thường xuyên trên VinPay để nâng cao cơ hội vay trong tương lai."
      actionLabel="Đóng"
      onAction={() => go("onboarding-intro")}
    />
  )
}
