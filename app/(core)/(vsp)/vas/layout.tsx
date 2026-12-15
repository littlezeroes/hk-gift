/**
 * VAS (Thanh toán tiện ích) route group: /vas/home, /vas/saved, /vas/bill-detail, /vas/bill/provider, /vas/bill/input,
 * /vas/topup, /vas/data, /vas/card, /vas/result, /vas/tx-detail.
 * Every page is a client screen that reads its state from the query string, so it sits in a Suspense boundary here
 * (useSearchParams). The shell itself is `_components/vas-screen.tsx`.
 */
import type { Metadata } from "next"
import { Suspense, type ReactNode } from "react"

export const metadata: Metadata = { title: "Thanh toán · VinPay" }

import { VasClientBoundary } from "./_components/client-boundary"

export default function VasLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}><VasClientBoundary>{children}</VasClientBoundary></Suspense>
}
