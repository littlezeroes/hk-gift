import type { Metadata } from "next"
import KitGallery from "./client"
import "../tet.css"

export const metadata: Metadata = {
  title: "UI kit · Mở Cửa Tết 2027",
  description: "Bộ mảnh giao diện game Mở Cửa Tết: nút tone vàng gradient, khung chạm, biển ruy băng, thanh tiến trình, hộp lộc và icon. Xem từng mảnh ở trạng thái thật.",
}

export default function KitPage() {
  return <KitGallery />
}
