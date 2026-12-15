"use client"
import { goEarnHome } from "../earn-home"
import { VINCLUB_APP_ORIGIN, VINPAY_APP_ORIGIN } from "@core/lib/app-origins";
import { Suspense } from "react"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { CorePaymentApp } from "../../core-wallet/flows/_app"
import { useEarnBalances, setEarnBalances, getEarnBalances } from "../earn-balances"

function EarnFunding() {
  const router = useRouter(), query = useSearchParams()
  const balances = useEarnBalances()
  const withdrawal = query.get("tab") === "withdraw" || query.get("flow") === "F05"
  const exit = () => {
        if (window.parent !== window) {
      try { const origin = new URL(document.referrer).origin; if ([VINPAY_APP_ORIGIN, VINCLUB_APP_ORIGIN].includes(origin)) window.parent.postMessage({ type: "vsp:earn-balance", ...getEarnBalances() }, origin) } catch {}
    }
    goEarnHome(router.push)
  }
  return <div><CorePaymentApp initialFlow={withdrawal ? "F05" : "F01"} initialState={withdrawal ? "F05-S01" : "F01-S01"} initialService="VinPay Earn" initialDraft={{ product: "earn", viaEarn: true, earnBalance: balances.earnBalance, walletBalance: balances.walletBalance, source: "wallet", amount: query.get("amount") ?? "" }} embedded onBalancesChange={setEarnBalances} onExit={exit} /></div>
}
export default function EarnFundingPage() { return <Suspense fallback={null}><EarnFunding /></Suspense> }
