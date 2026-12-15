import { Suspense } from "react"
import type { Metadata } from "next"
import { VPointApp } from "./_app"

export const metadata: Metadata = { title: "VPoint · VinClub", description: "Nạp, chuyển và lịch sử VPoint trong Tiện ích." }

export default async function VPointPage({ searchParams }: { searchParams: Promise<{ flow?: string }> }) {
  const { flow } = await searchParams
  return <Suspense fallback={null}><VPointApp initialFlow={flow} /></Suspense>
}
