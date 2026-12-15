import type { ReactNode } from "react"
import type { Transaction } from "@registry/lib/contracts/history"

/** Data supplied by a service to the shared wallet receipt screens. No wallet fixtures are inferred. */
export type ReceiptAction = { label: string; variant?: "primary" | "secondary"; onClick: () => void }
export type ReceiptRow = { label: string; value: ReactNode }
export type ReceiptData = {
  amount: number
  status: Transaction["status"]
  /** Detail hero title and service label, kept as the service's Figma copy. */
  title: string
  service: string
  id: string
  time: string
  parties: { name: string; description?: string; icon?: ReactNode }[]
  resultActions: ReceiptAction[]
  detailActions: ReceiptAction[]
  note?: string
  fee?: ReceiptRow
  /** Several fee lines, one row each (VAS: Phí tiện ích từ nhà cung cấp, Phí dịch vụ VinPay…). Wins over `fee`; omit to keep the single `fee` row. */
  fees?: ReceiptRow[]
  metadata?: ReceiptRow[]
  hero?: ReactNode
  /** Service-specific block under the parties on the result (e.g. VAS "Lưu thông tin hoá đơn"). */
  extra?: ReactNode
  /** Service-specific block under the parties on the detail (e.g. VAS Mua mã thẻ: Mã nạp + copy, Số seri, Hạn sử dụng). */
  detailExtra?: ReactNode
  detailTrailing?: ReactNode
  incoming?: boolean
  /** Detail only: the shared "Số dư sau giao dịch" row (eye toggle) at the top of the rows; label overridable (e.g. "Số dư ví sau giao dịch"). Omit = no balance row. */
  balance?: { label?: string; value: string }
  /** Detail only: value of the automatic "Số tiền" row when it differs from the hero amount (hero = total incl. fees). Defaults to the hero amount. */
  showAmount?: boolean
  amountText?: string
  /** Result headline; defaults to the shared status headline. */
  statusTitle?: string
  /** Omit to use shared pending/failed copy; null suppresses the notice. */
  statusDescription?: string | null
  height?: number
}
export type ReceiptContext = {
  data: ReceiptData
  onClose: () => void
  onSupport?: () => void
  onDetail?: () => void
}
