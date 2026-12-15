import { Suspense } from "react"
import type { Metadata } from "next"
import VinClubDLS from "./client"
import "./dls.css"

export const metadata: Metadata = {
  title: "VinClub · VSP DLS",
  description: "VinClub — quyền lợi thành viên, ưu đãi và sự kiện. Bản trải nghiệm local sử dụng VSP Design System.",
}

export default function VinClubDLSPage() {
  return <Suspense fallback={<main className="min-h-dvh bg-background px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-gap)] text-foreground">Đang mở VinClub…</main>}><VinClubDLS /></Suspense>
}
