"use client"

import { useState } from "react"
import { usePaymentAmountFeedback } from "@registry/hooks/use-payment-amount-feedback"

/** Presentation timing from MoneyScreen: pause 900ms, skeleton 600ms;
 * minimum errors wait 2s after typing. Seeded review states render settled. */
export function useVPointAmountState(value: string, valid: boolean, belowMinimum: boolean) {
  const [edited, setEdited] = useState(false)
  const { bill, minimumSettled } = usePaymentAmountFeedback(value, valid, belowMinimum, { edited })
  return { bill, showMinimumError: !edited || minimumSettled, markEdited: () => setEdited(true) }
}
