"use client"
/* Kết quả / Chi tiết giao dịch VAS = the shared Core Payment receipt (core-wallet/flows/_receipt-adapter: ResultScreen /
   DetailScreen), same as Nạp tiền, Chuyển tiền, Bảo hiểm. VAS only supplies the data: parties (ví → nhà cung cấp, with
   the same 44px wallet identity as Core), rows, actions, and the "Lưu thông tin" prompt. User 2026-11-17: "kết quả giao dịch
   của VAS đang không đồng bộ với các phần khác". */
import { useEffect, useState } from "react"
import { ReceiptLoadState } from "../../core-wallet/flows/_history-screens"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Copy01Icon, Home01Icon } from "@hugeicons/core-free-icons"
import { money } from "@core/lib/money"
import { ReceiptDetailScreen, ReceiptResultScreen, type ReceiptData } from "../../core-wallet/flows/_receipt-adapter"
import { historyStyles as h } from "../../core-wallet/flows/_history-parts"
import { WalletLogo } from "../../core-wallet/_wallet-logo"
import { Identity } from "../../core-wallet/flows/_ui"
import { SOURCES } from "../../core-wallet/flows/_model"
import { VasToast, useTransientToast, showVasToast, hideVasToast } from "./vas-toast"
import { TypeGlyph } from "@registry/blocks/receipt/type-glyph"
import { ProviderLogo } from "./provider-logo"
import { CarrierLogo } from "./carrier-logo"
import { SavePrompt } from "./save-prompt"
import { feeInfoRows } from "./payment-sheet"
import { useSupportRequest } from "@registry/features/utilities/account/_support-link"
import { useTx, useVasSeed, vasStore } from "../_lib/store"
import { useVasParams, useVasRouter } from "../_lib/nav"
import { SAVED_BILLS, getService, lookupBill, serviceOfType, VAS_COPY, WALLET } from "../_lib/data"
import "./vas.css"

const LABEL = { success: "Thành công", processing: "Đang xử lý", failed: "Thất bại" } as const

export function ReceiptScreen({ detail = false }: { detail?: boolean }) {
  const tx = useTx(), p = useVasParams(), r = useVasRouter(); useVasSeed(); const transient = useTransientToast()
  const openSupport = useSupportRequest()
  const [dismissed, setDismissed] = useState(false), [saving, setSaving] = useState(false)
  /* PO 08/12 VS-result-loan-failed 770c3d27: ?load=loading|error|network|timeout — Kết quả / Chi tiết chưa tải được; Thử lại tải lại (1,2 s) rồi hiện giao dịch. */
  const loadParam = p.get("load"), [retried, setRetried] = useState(false), [reloading, setReloading] = useState(false)
  /* State đang tải tự xong sau 1,2 s khi người xem bấm thử (user 17/11 "load hoài không ra"); ảnh chụp tự động giữ skeleton. */
  useEffect(() => { if (loadParam === "loading" && !navigator.webdriver) setReloading(true) }, [loadParam])
  useEffect(() => { if (!reloading) return; const id = window.setTimeout(() => { setReloading(false); setRetried(true) }, 1200); return () => window.clearTimeout(id) }, [reloading])
  const success = tx.status === "success", phone = tx.kind === "topup" || tx.kind === "data", done = p.get("save") === "done"
  const service = getService(tx.service)

  const copy = async (text: string, what = "Đã sao chép") => { try { await navigator.clipboard.writeText(text); showVasToast({ type: "success", title: what }) } catch { showVasToast({ type: "error", title: "Không thể sao chép. Vui lòng thử lại." }) } }
  const share = async () => {
    const text = `${service.payTitle} · ${money(tx.total)} · ${LABEL[tx.status]} · ${tx.partyDetail} · ${tx.id}`
    try { if (navigator.share) await navigator.share({ text }); else await copy(text) } catch (error) { if (!(error instanceof DOMException && error.name === "AbortError")) showVasToast({ type: "error", title: "Chưa thể chia sẻ giao dịch" }) }
  }
  const save = () => {
    if (saving || done) return; setSaving(true)
    if (p.get("saveError") === "1") { showVasToast({ type: "error", title: "Lưu thất bại, vui lòng thử lại sau" }); setSaving(false); return }
    if (phone && tx.phone) vasStore.savePhone(tx.phone, tx.carrierId)
    else if (tx.customerCode && tx.providerId) { const found = lookupBill(serviceOfType(tx.service), tx.providerId, tx.customerCode, []); if (found.status !== "not-found") vasStore.saveBill({ ...found.bill, check: "unchecked", checkResult: "no-due", periods: [] }) }
    vasStore.patchTx({ saved: true }); r.set({ save: "done" }); setSaving(false)
  }
  const toDetail = () => r.push("/vas/tx-detail", { kind: tx.kind, status: tx.status, tx: p.get("tx"), saved: tx.saved ? 1 : 0 })
  const repeat = () => r.push(tx.back ?? (tx.kind === "bill" || tx.kind === "loan" ? `/vas/bill/input?type=${tx.service}&provider=${tx.providerId}&code=${tx.customerCode}` : `/vas/${tx.kind}?phone=${tx.phone ?? ""}&carrier=${tx.carrierId ?? ""}&amount=${tx.amount}`))
  const repeatLabel = phone ? "Nạp thêm" : tx.kind === "card" ? "Mua thêm" : success ? "Thanh toán hoá đơn khác" : "Thanh toán lại"

  /* Wallet identity matches Core; provider/carrier uses the DLS logo tile with Border/Secondary. */
  const partyLogo = tx.carrierId ? <CarrierLogo carrierId={tx.carrierId} /> : <ProviderLogo providerId={tx.providerId} />
  const card = tx.kind === "card" && success
  /* Paying party = the source used (Thin Core "LSGD hiện nguồn tiền & tài khoản"): wallet, or the linked bank + last digits. */
  const bank = SOURCES.find(item => item.bank && item.id === (p.get("source") ?? tx.source))
  /* Multi-period bill, provider paid only part (PARTIAL, open question 5, mặc định, chờ PO): success + paid / remaining rows. */
  const partial = success && (tx.kind === "bill" || tx.kind === "loan") && p.flag("partial")
  const paid = SAVED_BILLS[0].periods[0].amount
  /* Mua mã thẻ thành công: own card under the parties with Mã nạp + copy, Số seri, Hạn sử dụng — on Kết quả and Chi tiết
     (comment v.thanhmt12 VS-result-card-success / VS-tx-detail-card-success "Thiếu khu vực hiển thị riêng Mã nạp, button copy
     mã nạp, số seri, HSD"). Same card + rows as the receipt's other blocks. */
  const cardBlock = card ? <div className={h.detailCard} data-vas-card-code aria-label="Thông tin mã thẻ">
    <div className={h.metadataRow}><span>Mã nạp</span><strong>{tx.cardCode}</strong><IconButton size="24" iconSize={20} icon={Copy01Icon} label="Sao chép mã nạp" onClick={() => copy((tx.cardCode ?? "").replace(/\s/g, ""), "Đã sao chép")} /></div>
    <div className={h.metadataRow}><span>Số seri</span><strong>{tx.cardSerial}</strong></div>
    <div className={h.metadataRow}><span>Hạn sử dụng</span><strong>{tx.cardExpiry}</strong></div>
  </div> : null
  const data: ReceiptData = {
    id: tx.id, time: tx.time, amount: tx.total, status: tx.status === "processing" ? "pending" : tx.status,
    title: tx.kind === "bill" ? "Thanh toán dịch vụ" : service.payTitle, service: service.payTitle,
    statusDescription: tx.status === "processing" ? (tx.kind === "card" ? "Giao dịch đang xử lý. Mã thẻ sẽ xuất hiện trong lịch sử giao dịch khi hoàn tất." : "Giao dịch đã được tiếp nhận và chờ xử lý. Vui lòng kiểm tra lại trong ít phút hoặc liên hệ chăm sóc khách hàng để được tư vấn.") : undefined, // dls-allow: receipt-shared — mô tả trạng thái truyền vào receipt chung
    parties: [
      bank
        ? { name: WALLET.holder, description: `${bank.name}︱*${bank.detail.replace(/\D/g, "").slice(-3)}`, icon: <span className={`${h.partyLogo} size-[44px] shrink-0 [&>[data-slot=avatar]]:size-full`}><Identity name={bank.name} bank bankName={bank.name} /></span> } /* same bank party as the Core receipt (history screens.tsx) */
        : { name: WALLET.holder, description: `${WALLET.name}︱Tài khoản ${WALLET.accountMask}`, icon: <span data-vas-wallet-party className={`${h.partyLogo} !size-[44px] shrink-0 rounded-[var(--vp-radius-media-round)] !bg-surface-white border border-border flex items-center justify-center`}><WalletLogo width={28} height={17} /></span> },
      { name: tx.partyName, description: tx.partyDetail || service.serviceName, icon: partyLogo },
    ],
    hero: <TypeGlyph type={({ electric: "electric", water: "water", internet: "internet", loan: "vas-loan", topup: "phone-topup", data: "data", card: "card" } as Record<string, string>)[tx.service] ?? "bill"} size={56} />,
    detailTrailing: <IconButton icon={Home01Icon} label="Về trang chủ" onClick={r.home} />,
    metadata: [
      ...(tx.discount?[{label:"Ưu đãi",value:"−"+money(tx.discount)}]:[]),
      ...(partial ? [{ label: "Đã thanh toán", value: money(paid) }, { label: "Còn lại", value: money(tx.amount - paid) }] : []),
      ...(detail ? [{ label: "Nhà cung cấp", value: tx.partyName }, ...(tx.packageName ? [{ label: "Gói data", value: tx.packageName }] : [])]  /* "Số tiền" is added by the shared DetailScreen */ : []),
    ],
    amountText: detail ? money(tx.amount) : undefined, /* detail "Số tiền" = bill amount before fees (big amount = total) */
    /* Tự chốt 01/12 (user cho phép): Chi tiết giao dịch lists each fee like the "Chi tiết thanh toán" sheet (feeInfoRows:
       Phí tiện ích từ nhà cung cấp / Phí giao dịch; khoản vay Phí thu hộ / Phí giao dịch); Phí giao dịch "Miễn phí" when none. */
    fees: detail ? feeInfoRows(tx.kind, tx.amount, tx.fee).map(row => ({ label: row.label, value: row.value })) : undefined,
    extra: card ? cardBlock : !detail && success && (!tx.saved || done) ? <div className="mt-[var(--vp-space-stack-lg)]"><SavePrompt phone={phone} done={done} onSave={save} /></div> : undefined,
    detailExtra: card ? cardBlock : undefined,
    resultActions: success ? [{ label: "Chia sẻ", variant: "secondary", onClick: share }, { label: "Đóng", onClick: r.home }]
      : tx.status === "failed" && tx.kind === "bill" ? [{ label: "Thanh toán lại", variant: "secondary", onClick: repeat }, { label: "Đóng", onClick: r.home }]
      : [{ label: "Đóng", onClick: r.home }],
    detailActions: [{ label: repeatLabel, onClick: repeat }],
  }
  const props = { data, onClose: () => r.back(), onDetail: detail ? undefined : toDetail, /* user 01/12: mở form Tạo yêu cầu hỗ trợ (Liên hệ & hỗ trợ), gắn mã giao dịch. */ onSupport: () => openSupport({ kind: tx.kind === "bill" ? "bill" : "other", id: tx.id }), onToast: (message: string) => showVasToast({ type: "success", title: message }) }
  const toast = transient ?? (dismissed ? null : p.get("save") === "failed" ? { type: "error" as const, title: VAS_COPY.saveError } : p.get("toast") === "copied" && card ? { type: "success" as const, title: "Đã sao chép" } : null)

  const loadError = loadParam === "error" ? "system" as const : loadParam === "network" || loadParam === "timeout" ? loadParam : undefined
  if (!retried && (reloading || loadParam === "loading" || loadError)) return <div data-slot="screen" data-vas-screen={detail ? "tx-detail" : "result"} className="vas-receipt relative mx-auto h-dvh w-full max-w-[430px] overflow-hidden">
    <ReceiptLoadState result={!detail} scenarioId={detail ? "vas-tx-detail" : "vas-result"} onBack={() => r.back()} error={reloading ? undefined : loadError} onRetry={() => setReloading(true)} />
  </div>
  return <div data-slot="screen" data-vas-screen={detail ? "tx-detail" : "result"} className="vas-receipt relative mx-auto h-dvh w-full max-w-[430px] overflow-hidden [transform:translateZ(0)]">
    {detail ? <ReceiptDetailScreen {...props} /> : <ReceiptResultScreen {...props} />}
    <VasToast toast={toast} onClose={() => { hideVasToast(); setDismissed(true) }} />
  </div>
}
