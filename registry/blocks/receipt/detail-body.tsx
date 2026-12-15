"use client"
/** Chi tiết giao dịch — ONE template for every history (VinPay, VPoint, Hóa đơn…).
 *  Layout = VinPay "Transaction history" (Figma k8O71GbRiiWsL0xG0f1qSh 40027454:36363):
 *  hero (art · dịch vụ · số tiền · trạng thái) → thông báo trạng thái → thẻ bên giao dịch → lời nhắn
 *  → thẻ thông tin (Mã giao dịch có nút sao chép, Thời gian, dòng riêng của từng loại) → Gửi yêu cầu hỗ trợ.
 *  Each service only maps its data into TransactionDetailData (user 2026-11-17: "đẩy các phần lịch sử giao dịch theo 1 template"). */
import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown02Icon, Copy01Icon, InformationCircleIcon, Message01Icon } from "@hugeicons/core-free-icons"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { formatMoneyNumber } from "@core/lib/money"
import { cn } from "@core/lib/utils"
import { HistoryAsset } from "./asset"
import h from "../phone-frame/history.module.css"
import { TransactionCheck } from "../auth-step/check"

export type TransactionDetailStatus = "success" | "pending" | "failed"
export type TransactionDetailRow = { label: string; value: React.ReactNode; hint?: string }
export type TransactionDetailParty = { name: string; description?: string; art: React.ReactNode }
export type TransactionDetailData = {
  /** 56px art above the service name. */
  hero: React.ReactNode
  service: string
  amount: number
  /** "đ" for money, "VPoint" for points. */
  unit?: string
  incoming: boolean
  status: TransactionDetailStatus
  /** Pending/failed notice; null hides it; omitted uses the shared VinPay copy. */
  notice?: string | null
  parties?: TransactionDetailParty[]
  note?: string
  id: string
  time: string
  /** Rows after Mã giao dịch · Thời gian, in Figma order. */
  rows?: TransactionDetailRow[]
}

const STATUS_SHORT: Record<TransactionDetailStatus, string> = { success: "Thành công", pending: "Đang xử lý", failed: "Thất bại" }
export const DETAIL_NOTICE: Record<Exclude<TransactionDetailStatus, "success">, string> = {
  pending: "Giao dịch đã được tiếp nhận và chờ xử lý. Vui lòng kiểm tra lại trong ít phút hoặc liên hệ chăm sóc khách hàng để được tư vấn.",
  failed: "Chúng tôi rất tiếc vì giao dịch chưa hoàn thành.",
}

export function TransactionDetailBody({ d, onCopy, onSupport, before }: { d: TransactionDetailData; onCopy: () => void; onSupport: () => void; before?: React.ReactNode }) {
  const unit = d.unit ?? "đ"
  const notice = d.status === "success" ? null : d.notice === undefined ? DETAIL_NOTICE[d.status] : d.notice
  return <>
    <div className={h.detailStatus}>
      {d.hero}
      <h2>{d.service}</h2>
      <p className={cn(h.detailAmount, d.status === "success" ? d.incoming ? "text-foreground-success" : "text-foreground" : "text-foreground-tertiary")}>{d.status === "success" ? d.incoming ? "+" : "-" : ""}{formatMoneyNumber(Math.abs(d.amount))}{unit === "đ" ? <small>đ</small> : <small>{"\u00a0"}{unit}</small>}</p>
      <span>{d.status === "success" ? <TransactionCheck size={16} /> : <HistoryAsset file={d.status === "pending" ? "6f08a.svg" : "f2043.svg"} size={16} />}{STATUS_SHORT[d.status]}</span>
    </div>
    {notice && <div className={cn(h.detailInform, d.status === "failed" ? "bg-danger-subtle text-foreground" : "bg-info-subtle")}><HugeiconsIcon icon={InformationCircleIcon} size={20} /><p>{notice}</p></div>}
    {before}
    {!!d.parties?.length && <div className={cn(h.detailCard, h.parties)}>{d.parties.map((party, i) => <React.Fragment key={party.name}>{i > 0 && /* Huy 15/12 "A->B đâu": gửi ↓ nhận như Chi tiết ví (ReceiptParties) */ <div className={h.direction}><HugeiconsIcon icon={ArrowDown02Icon} size={16} /></div>}<div className={h.party}>{party.art}<div><strong>{party.name}</strong>{party.description && <p className="text-foreground-secondary">{party.description}</p>}</div></div></React.Fragment>)}</div>}
    {d.note && <div className={cn(h.detailCard, h.noteCard)}><HugeiconsIcon icon={Message01Icon} size={24} strokeWidth={1.5} /><p>{d.note}</p></div>}
    <div className={h.detailCard}>
      <div className={h.metadataRow}><span>Mã giao dịch</span><strong className="break-all">{d.id}</strong><IconButton size="24" iconSize={20} icon={Copy01Icon} label="Sao chép mã giao dịch" onClick={onCopy} /></div>
      <div className={h.metadataRow}><span>Thời gian</span><strong>{d.time}</strong></div>
      {d.rows?.map(row => <div key={row.label} className={h.metadataRow}><span>{row.label}</span><strong>{row.value}{row.hint && <span className="block [font-family:var(--vp-type-caption-2xs-family)] text-[length:var(--vp-type-caption-2xs-size)] leading-[var(--vp-type-caption-2xs-line-height)] font-[number:var(--vp-type-caption-2xs-weight)] tracking-[var(--vp-type-caption-2xs-letter-spacing)] text-foreground-tertiary">{row.hint}</span>}</strong></div>)}
    </div>
    <div className={cn(h.detailCard, h.supportCard)}><ItemListItem className={h.support} label="Gửi yêu cầu hỗ trợ" prefixType="icon" prefix={<HistoryAsset file="customer-support-exact.svg" size={24} />} showChevron onPress={onSupport} /></div>
  </>
}
