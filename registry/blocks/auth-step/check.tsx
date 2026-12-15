"use client"

import css from "./transaction-check.module.css"

/** The same source silhouette travels from the payment CTA into its receipt. */
export function TransactionCheck({ size = 32 }: { size?: number }) {
  return <span className={css.check} style={{ width: size, height: size, viewTransitionName: "payment-transaction-check" }} role="img" aria-label="Giao dịch thành công" data-transaction-check /> // dls-allow: receipt-shared — icon check dùng trong ResultScreen chung
}
