import { Suspense } from "react"
import type { Metadata } from "next"
import { SupportScreen } from "@registry/features/utilities/account/_support"

export const metadata: Metadata = { title: "Liên hệ & hỗ trợ · VinClub" }
export default function SupportPage() {
  return <Suspense fallback={null}><SupportScreen /></Suspense>
}
