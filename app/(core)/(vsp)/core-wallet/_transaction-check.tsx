"use client"

import "./payment-transitions.css"
/* Moved (Phase 2 · step 0): TransactionCheck → registry/blocks/auth-step/check.tsx, transitionPayment → registry/hooks/payment-transition.ts.
   This path re-exports both and still loads the global payment-transitions.css for its callers. */
export { TransactionCheck } from "@registry/blocks/auth-step/check"
export { transitionPayment } from "@registry/hooks/payment-transition"
