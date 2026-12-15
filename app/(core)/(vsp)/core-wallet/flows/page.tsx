import type { Metadata } from "next"
import { CorePaymentApp } from "./_app"

export const metadata: Metadata = { title: "VinPay · Core Payment", description: "A consistent Core Wallet UI across core payment journeys." }

export default async function CorePaymentFlows({ searchParams }: { searchParams: Promise<{ flow?: string; state?: string; embedded?: string; amount?: string; service?: string; earn?: string; sotp?: string; customerLevel?: string }> }) {
  const params = await searchParams
  const amount = params.flow === "F01" && /^\d{1,12}$/.test(params.amount ?? "") && Number(params.amount) > 0 ? params.amount : undefined
  // ?earn=1 — Nạp (F01) / Rút (F05) qua ngân hàng với toggle Số dư sinh lời đang bật (review).
  const viaEarn = params.earn === "1" && (params.flow === "F01" || params.flow === "F05") ? { viaEarn: true } : undefined
  const customerLevel = params.customerLevel === "1" ? 1 as const : params.customerLevel === "2" ? 2 as const : undefined
  const draft = amount || viaEarn || customerLevel || params.sotp === "inactive" ? { ...(amount ? { amount } : {}), ...viaEarn, ...(customerLevel ? { customerLevel } : {}), ...(params.sotp === "inactive" ? { smartOtpActive: false } : {}) } : undefined
  return <CorePaymentApp initialFlow={params.flow} initialState={params.state} initialService={params.service} initialDraft={draft} embedded={params.embedded === "1"} />
}
