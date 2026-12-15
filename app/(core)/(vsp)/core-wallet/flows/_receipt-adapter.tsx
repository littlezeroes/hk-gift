"use client"

import { DetailScreen, ResultScreen } from "./_history-screens"
import { DEFAULT_FILTERS } from "./_model"
import type { ReceiptContext, ScreenProps } from "./_types"

export type { ReceiptAction, ReceiptData, ReceiptRow } from "./_types"
export type ReceiptScreenProps = ReceiptContext & { onToast?: (message: string) => void }

const noop = () => {}

/** Navigation plumbing only. All visible receipt content is supplied by ReceiptContext.data. */
function screenProps({ data, onClose, onSupport, onDetail, onToast }: ReceiptScreenProps, view: "result" | "detail"): ScreenProps {
  return {
    receipt: { data, onClose, onSupport, onDetail },
    scenario: { id: `receipt-${view}-${data.id}`, flowId: "receipt", label: data.title, view, variant: data.status, evidence: [] },
    draft: { purpose: "merchant", amount: String(data.amount), currency: "VND", beneficiary: "", account: "", bank: "", note: data.note ?? "", source: "", fee: 0, rate: 1, origin: "receipt", walletBalance: 0 },
    update: noop, go: onClose, show: onDetail ?? noop, back: onClose, complete: noop,
    transactions: [], transaction: null, inspect: noop, filters: DEFAULT_FILTERS, setFilters: noop,
    toast: onToast ?? noop, fund: onClose, resume: onClose, home: onClose, canResume: false, service: data.service,
  }
}

/** Insurance and other services use the exact same ResultScreen rendering as Core Wallet. */
export function ReceiptResultScreen(props: ReceiptScreenProps) {
  return <ResultScreen {...screenProps(props, "result")} />
}

/** Insurance and other services use the exact same DetailScreen rendering as Core Wallet. */
export function ReceiptDetailScreen(props: ReceiptScreenProps) {
  return <DetailScreen {...screenProps(props, "detail")} />
}
