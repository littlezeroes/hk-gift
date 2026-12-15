import { Suspense } from "react"
import type { Metadata } from "next"
import { SecurityCenter } from "@registry/features/utilities/account/_security"

export const metadata: Metadata = { title: "Trung tâm bảo mật · VinPay" }
export default function SecurityPage() {
  return <Suspense fallback={null}><SecurityCenter /></Suspense>
}
