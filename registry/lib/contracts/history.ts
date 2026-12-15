import type { WalletHistoryRow } from "@vinpay/lib/wallet-history"
import type { Draft } from "./payment-draft"

export type Transaction = { id: string; title: string; recipient: string; amount: number; status: "success" | "pending" | "failed"; source: string; date: string; time?: string; type?: string; draft?: Draft }

export type HistoryListRow = WalletHistoryRow & { art: string; ride?: boolean; unit?: string; image?: string }
