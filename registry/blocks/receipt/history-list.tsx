"use client"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { cn } from "@core/lib/utils"
import h from "../phone-frame/history.module.css"
import type { HistoryListRow } from "@registry/lib/contracts/history"
import { HistoryTransactionRow } from "./history-row"

/* Section title + list, same shell as HistoryScreen. */
export function HistoryTransactionList({ title, rows, empty, onPress, onSeeAll, showSource = true }: { title: string; rows: HistoryListRow[]; empty?: string; onPress?: (t: HistoryListRow) => void; onSeeAll?: () => void; showSource?: boolean }) {
  return <section className={h.embedded}>
    <div className={h.embeddedHead}><h3 className={h.sectionTitle}>{title}</h3>{onSeeAll && rows.length > 0 && <TextButton size="20" className={cn(h.seeAll, "text-foreground")} onClick={onSeeAll}>Xem tất cả</TextButton>}</div>
    {rows.length ? <div className={h.list}>{rows.map(t => <HistoryTransactionRow key={t.id} t={t} showSource={showSource} onPress={onPress ? () => onPress(t) : undefined} />)}</div> : <EmptyState emptyKind="history-empty" title={empty ?? "Chưa có giao dịch."} />}
  </section>
}
