"use client"
/* Moved (Phase 2 · step 0): HistoryTransactionRow/List → registry/blocks/receipt/history-{row,list}.tsx,
   tabs/source taxonomy → registry/lib/history-taxonomy.ts, HISTORY_ART/withArt → registry/lib/fixtures/history-art.ts,
   HistoryListRow → registry/lib/contracts/history.ts. This path re-exports them for existing callers. */
export { HISTORY_ART, withArt } from "@registry/lib/fixtures/history-art"
export { historySourceLabel, historySourceGroup, HISTORY_TABS, HISTORY_TYPES, historyRowMatch, historyTabMatch } from "@registry/lib/history-taxonomy"
export type { HistoryListRow } from "@registry/lib/contracts/history"
export { HistoryTransactionRow } from "@registry/blocks/receipt/history-row"
export { HistoryTransactionList } from "@registry/blocks/receipt/history-list"
