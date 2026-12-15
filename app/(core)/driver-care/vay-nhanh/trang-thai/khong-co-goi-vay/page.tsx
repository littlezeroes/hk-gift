"use client"

import { StatusScreen } from "../_status"
import { ONBOARDING } from "../_shared"

/* Figma 64:367989 + 64:369715 (identical) · [VSP] Status Screen — chưa có gói vay phù hợp */
export default function Page() {
  return <StatusScreen
    image="reject.webp"
    title="Rất tiếc, bạn chưa có gói vay phù hợp lúc này"
    description=" Đừng lo lắng, hãy tiếp tục chi tiêu và sử dụng dịch vụ thường xuyên trên {tên platform} để nâng cao cơ hội vay trong tương lai."
    cta="Đóng"
    to={ONBOARDING}
  />
}
