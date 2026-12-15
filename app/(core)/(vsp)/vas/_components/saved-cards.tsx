"use client"
import { useEffect, useRef, useState } from "react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { money } from "@core/lib/money"
import { cn } from "@core/lib/utils"
import { VAS_COPY, billDue, billName, billSubtitle, billTitle, getProvider, type SavedBill, type SavedPhone } from "../_lib/data"
import { useVasRouter } from "../_lib/nav"
import { vasStore } from "../_lib/store"
import { NoDueDialog, RateLimitDialog } from "./confirm-dialogs"
import { NicknameEditButton } from "./nickname-sheet"
import { ProviderLogo } from "./provider-logo"
import { ServiceIcon } from "./service-icon"
import { showVasToast } from "./vas-toast"
export function BillCard({ bill, onCheck, onRename, busy, glass = false }: { bill: SavedBill; onCheck: (id: string) => void; /** Pen beside the name: opens the "Tên gợi nhớ" sheet (add or edit). */ onRename?: (id: string) => void; busy?: boolean; glass?: boolean }) {
 const router = useVasRouter()
 const row = <ItemListItem prefixType="avatar" label={billName(bill)} sublabel={billSubtitle(bill)} prefix={<ProviderLogo providerId={bill.providerId} />} className="min-w-0 flex-1 py-0" onPress={() => bill.check === "unchecked" ? onCheck(bill.id) : router.push("/vas/bill-detail", { id: bill.id })} /* user 01/12 "tiếp cận sai… có những thứ phải dùng dialog": chạm hóa đơn chưa kiểm tra = Kiểm tra ngay trên danh sách — có nợ → mở tờ hóa đơn; không nợ / quá lượt → dialog (PRD SAVE); lỗi NCC → toast */ />
 return <article className={cn("flex min-h-[140px] flex-col gap-[var(--vp-space-stack-md)] rounded-[var(--vp-radius-card-compact)] p-[var(--vp-space-card-padding-compact)]", glass ? "bg-background/80 shadow-sm" : "bg-secondary")}>
  {/* Teams 01/12 (dev Lê Sỹ Hội): the list needs a visible way in to add / edit the nickname — a pen next to the card's
      name row (sibling of the row button, never nested in it). Tapping the rest of the card still opens the bill. */}
  {onRename ? <div className="flex items-center gap-[var(--vp-space-inline-xs)]">{row}<NicknameEditButton hasName={!!bill.nickname} className="shrink-0" onPress={() => onRename(bill.id)} /></div> : row}
  {bill.check === "due" ? <ItemListItem label="Cần thanh toán" metadata={money(billDue(bill))} className="rounded-[var(--vp-radius-surface-inset)] bg-background px-[var(--vp-space-card-padding-compact)] [&_p]:text-foreground-warning" onPress={() => router.push("/vas/bill-detail", { id: bill.id })} />
   /* pending = PRD State 4 (payment processing): button locked. locked = after the rate-limit dialog, for z minutes. */
   : <div className="mt-auto flex justify-end"><Button size="32" variant="primary" motion="none" isLoading={busy} disabled={bill.check === "pending" || bill.locked} onClick={() => onCheck(bill.id)}>{bill.check === "pending" ? "Đang xử lý" : "Kiểm tra"}</Button></div>}
 </article>
}
export function PhoneCard({ phone, onOpen }: { phone: SavedPhone; onOpen: () => void }) {
 const router = useVasRouter()
 return <article className="flex items-center gap-[var(--vp-space-inline-lg)] rounded-[var(--vp-radius-card-compact)] bg-secondary px-[var(--vp-space-card-padding-compact)]">
  <ItemListItem prefixType="avatar" label={phone.nickname ?? phone.phone} sublabel={phone.nickname ? phone.phone : undefined} prefix={<ServiceIcon service="topup" />} onPress={onOpen} />
  <Button size="32" variant="primary" motion="none" onClick={() => { vasStore.touchPhone(phone.phone); router.push("/vas/topup", { state: "prefilled", phone: phone.phone }) }}>Nạp tiền</Button>
 </article>
}
/** onDue / onNoDue replace the default answer (due → bill page, no debt → dialog) when the caller shows the result itself. */
export function useCheckBill(onDue?: (id: string) => void, onNoDue?: (id: string) => void) {
 const router = useVasRouter(); const [busy, setBusy] = useState<string | null>(null)
 const [dialog, setDialog] = useState<{ result: string; id: string } | null>(null); const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
 useEffect(() => () => { if(timer.current) clearTimeout(timer.current) }, [])
 const check = (id: string) => { if(timer.current) return; setBusy(id); timer.current = setTimeout(() => {
  timer.current = null; setBusy(null); const result = vasStore.checkBill(id)
  if(result === "due") { if(onDue) onDue(id); else router.push("/vas/bill-detail", {id, state:"due"}) }
  else if(result === "no-due" && onNoDue) onNoDue(id)
  /* Provider error / timeout: toast, the card keeps its state (PRD Lưu HĐ). */
  else if(result === "error") showVasToast({ type: "error", title: VAS_COPY.checkError })
  else setDialog({ result, id })
 }, 550) }
 const providerName = dialog ? getProvider(vasStore.get().bills.find(bill => bill.id === dialog.id)?.providerId)?.name : undefined
 const overlay = dialog?.result === "no-due" ? <NoDueDialog providerName={providerName} onClose={() => setDialog(null)} /> : dialog?.result === "rate-limit" ? <RateLimitDialog onClose={() => setDialog(null)} /> : null
 return {check, busy, overlay}
}
