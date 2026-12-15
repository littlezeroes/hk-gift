"use client"

import { flushSync } from "react-dom"

export function transitionPayment(update: () => void, phase: "entry" | "receipt" | "sheet" = "receipt") {
  if (phase === "entry" || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update()
    return
  }
  document.documentElement.dataset.paymentTransition = phase
  const transition = document.startViewTransition(() => flushSync(update))
  /* A transition skipped by the browser (another transition, hidden tab, element gone) rejects ready/updateCallbackDone too:
     swallow them so a skipped animation never surfaces as a page error. */
  void transition.ready.catch(() => {})
  void transition.updateCallbackDone.catch(() => {})
  void transition.finished.catch(() => {}).finally(() => { delete document.documentElement.dataset.paymentTransition })
}
