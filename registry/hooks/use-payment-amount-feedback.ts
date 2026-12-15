"use client"

import { useEffect, useState } from "react"

/** Shared MoneyScreen feedback. Domain limits and fee values remain with each flow. */
export function usePaymentAmountFeedback(value: string, valid: boolean, belowMinimum: boolean, { edited, loading = false }: { edited: boolean; loading?: boolean }) {
  const [bill, setBill] = useState<"hidden" | "loading" | "shown">(loading ? "loading" : valid ? "shown" : "hidden")
  const [minimumSettled, setMinimumSettled] = useState(false)
  useEffect(() => {
    if (loading) { setBill("loading"); return }
    if (!valid) { setBill("hidden"); return }
    if (!edited) { setBill("shown"); return }
    setBill(previous => previous === "hidden" ? "hidden" : "loading")
    let reveal: ReturnType<typeof setTimeout> | undefined
    const request = setTimeout(() => { setBill("loading"); reveal = setTimeout(() => setBill("shown"), 600) }, 900)
    return () => { clearTimeout(request); if (reveal) clearTimeout(reveal) }
  }, [value, valid, loading, edited])
  useEffect(() => {
    setMinimumSettled(false)
    if (!belowMinimum || !edited) return
    const timer = setTimeout(() => setMinimumSettled(true), 2000)
    return () => clearTimeout(timer)
  }, [value, belowMinimum, edited])
  return { bill, minimumSettled }
}
