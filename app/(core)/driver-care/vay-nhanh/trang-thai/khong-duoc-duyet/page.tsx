"use client"

import { StatusScreen } from "../_status"
import { BASE } from "../_shared"

/* Figma 64:368038 · [VSP] Status Screen — Hồ sơ của bạn không được duyệt */
export default function Page() {
  return <StatusScreen
    image="reject.webp"
    title={"Hồ sơ của bạn không\nđược duyệt"}
    description="Rất tiếc, hiện bạn chưa đủ điều kiện sử dụng {{tên sản phẩm}}."
    cta="Đóng"
    to={BASE + "/danh-sach"}
    toState="bi-tu-choi"
  />
}
