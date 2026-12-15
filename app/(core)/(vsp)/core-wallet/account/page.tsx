import { Suspense } from "react"
import type { Metadata } from "next"
import { AccountScreen } from "./_screen"

export const metadata: Metadata = { title: "Tài khoản · VinPay" }
export default function AccountPage() {
  return <Suspense fallback={null}><AccountScreen /></Suspense>
}
