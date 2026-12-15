"use client"
/* Moved to registry/blocks/receipt/detail-body.tsx (Phase 2 · step 0). This path re-exports it for existing callers. */
export { DETAIL_NOTICE, TransactionDetailBody } from "@registry/blocks/receipt/detail-body"
export type { TransactionDetailStatus, TransactionDetailRow, TransactionDetailParty, TransactionDetailData } from "@registry/blocks/receipt/detail-body"
/* Compat: this module used to reach the global payment-transitions.css through ../_transaction-check; keep it loaded for its callers. */
import "../payment-transitions.css"
