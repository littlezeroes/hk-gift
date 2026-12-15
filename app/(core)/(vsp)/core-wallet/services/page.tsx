import { Suspense } from "react"
import type { Metadata } from "next"
import { AllServicesScreen } from "@registry/features/utilities/services/_screen"

export const metadata: Metadata = { title: "Tất cả dịch vụ · VinPay" }
export default function AllServicesPage() {
  return <Suspense fallback={null}><AllServicesScreen /></Suspense>
}
