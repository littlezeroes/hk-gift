import type { Metadata } from "next"
import { Suspense } from "react"
import VehicleFlow from "./vehicle-flow"

export const metadata: Metadata = {
  title: "Bảo hiểm Vật chất xe ô tô · VinPay",
  description: "Nhập thông tin xe, xem báo giá, chụp ảnh thẩm định và thanh toán bảo hiểm vật chất ô tô.",
}

export default function Page() {
  return <Suspense><VehicleFlow /></Suspense>
}
