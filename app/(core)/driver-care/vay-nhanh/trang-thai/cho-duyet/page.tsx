"use client"

import { StatusScreen } from "../_status"
import { BASE } from "../_shared"

/* Figma 64:216289 · Result Status — Chờ duyệt (Chờ phê duyệt · Status Screen) */
export default function Page() {
  return <StatusScreen
    image="pending.webp"
    title="Khoản vay của bạn đang được phê duyệt"
    description="Hồ sơ của bạn đang được xem xét. Bạn sẽ nhận được kết quả đăng ký Vay nhanh VinPay trong vòng 1 ngày làm việc."
    cta="Về trang chủ"
    to={BASE + "/danh-sach"}
    toState="cho-ket-qua"
  />
}
