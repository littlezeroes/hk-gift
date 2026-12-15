"use client"
import { CorePaymentApp } from "../(vsp)/core-wallet/flows/_app"
import QuickTransfer from "../(vsp)/core-wallet/flows/_quick-transfer"
import type { PreviewRouteProps } from "./runtime"

/** Same source screens, without loading adapters for unrelated utility areas. */
export function PaymentRoute({ url }: PreviewRouteProps) {
  if (url.pathname === "/core-wallet/flows") {
    const p = url.searchParams
    const amount = p.get("flow") === "F01" && /^\d{1,12}$/.test(p.get("amount") ?? "") && Number(p.get("amount")) > 0 ? p.get("amount")! : undefined
    const customerLevel = p.get("customerLevel") === "1" ? 1 as const : p.get("customerLevel") === "2" ? 2 as const : undefined
    return <CorePaymentApp initialFlow={p.get("flow") ?? undefined} initialState={p.get("state") ?? undefined} initialService={p.get("service") ?? undefined} initialDraft={{ ...(amount ? { amount } : {}), ...(p.get("earn") === "1" && ["F01", "F05"].includes(p.get("flow") ?? "") ? { viaEarn: true } : {}), ...(customerLevel ? { customerLevel } : {}), ...(p.get("sotp") === "inactive" ? { smartOtpActive: false } : {}) }} embedded />
  }
  if (url.pathname === "/core-wallet/transfer") return <QuickTransfer />
  throw Error("Missing payment preview adapter: " + url.pathname)
}
