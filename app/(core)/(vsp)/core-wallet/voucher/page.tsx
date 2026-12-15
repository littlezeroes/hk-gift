import { Suspense } from "react"
import type { Metadata } from "next"
import { VoucherApp } from "./_app"

export const metadata: Metadata = { title: "Đổi ưu đãi · VinClub", description: "Dùng VPoint đổi voucher thương hiệu Vingroup trong Tiện ích › VPoint." }

export default async function VoucherPage({ searchParams }: { searchParams: Promise<{ flow?: string; voucher?: string }> }) {
  const { flow, voucher } = await searchParams
  return <Suspense fallback={null}><VoucherApp initialFlow={flow} initialVoucher={voucher} /></Suspense>
}
