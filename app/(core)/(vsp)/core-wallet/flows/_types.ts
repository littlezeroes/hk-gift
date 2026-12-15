import type { Scenario, View } from "./_catalog"
import type { Draft, Filters, Transaction } from "./_model"
import type { ReceiptContext } from "@registry/blocks/receipt/types"

/* Receipt types moved to registry/blocks/receipt/types.ts (Phase 2 · step 0); re-exported here for existing callers. */
export type { ReceiptAction, ReceiptRow, ReceiptData, ReceiptContext } from "@registry/blocks/receipt/types"

export type ScreenProps = {
  /** Service receipt adapter; absent for existing wallet journeys. */
  receipt?: ReceiptContext
  scenario: Scenario
  draft: Draft
  update: (patch: Partial<Draft>) => void
  go: (flow: string, state?: number, preserve?: boolean) => void
  show: (view: View, variant?: string) => void
  back: () => void
  complete: (status?: Transaction["status"]) => void
  transactions: Transaction[]
  transaction: Transaction | null
  inspect: (transaction: Transaction) => void
  filters: Filters
  setFilters: (filters: Filters) => void
  toast: (message: string) => void
  fund: () => void
  resume: () => void
  home: () => void
  repeat?: () => void
  canResume: boolean
  service: string
}
