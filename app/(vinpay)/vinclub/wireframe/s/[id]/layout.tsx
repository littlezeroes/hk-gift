import { Suspense } from "react"

export default function WireScreenLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<main className="p-[var(--vp-space-card-padding)]">Đang mở…</main>}>{children}</Suspense>
}
