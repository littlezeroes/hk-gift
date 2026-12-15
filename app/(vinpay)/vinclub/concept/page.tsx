import { Suspense } from "react"
import type { Metadata } from "next"
import ConceptClient from "./page-client"

export const metadata: Metadata = {
  title: "VinClub · Sơn mài sống",
  description: "Bản concept VinClub trước khi áp dụng VSP DLS.",
}

export default function VinClubConceptPage() {
  return <Suspense fallback={<main className="bg-background p-[var(--vp-space-card-padding)] text-foreground">Đang mở VinClub…</main>}><ConceptClient /></Suspense>
}
