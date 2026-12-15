"use client"

/* Moved to registry/features/history/screens.tsx (Phase 2 · step 1). This path re-exports it for existing callers. */
export { ResultScreen, DetailScreen, HistoryScreen, FilterScreen } from "@registry/features/history/screens"
/* The one Lịch sử giao dịch screen (user 2026-11-20): Tiện ích and VPoint mount it through this path (features never import each other). */
export { TransactionHistory, HistoryRowDetail, historyViewState, vpointHistoryRows, useWalletHistoryRows, gsmHistoryFeed, ReceiptLoadState } from "@registry/features/history/transaction-history"
