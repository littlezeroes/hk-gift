import { Suspense } from "react"
import type { Metadata } from "next"
import { ProfileScreen } from "@registry/features/utilities/account/_profile"

export const metadata: Metadata = { title: "Thông tin tài khoản · VinClub" }
export default function ProfilePage() {
  return <Suspense fallback={null}><ProfileScreen /></Suspense>
}
