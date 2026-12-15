"use client"

import { EarnServiceIcon } from "@core-app/(vsp)/sinhloi/earn-service-icon"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, ArrowDown02Icon, ArrowRight01Icon, HelpCircleIcon, ArrowUp01Icon, CancelCircleIcon, CheckmarkCircle02Icon, Clock01Icon, Copy01Icon, InformationCircleIcon, Message01Icon, ViewOffSlashIcon } from "@hugeicons/core-free-icons"
import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { HistoryFrame } from "@registry/blocks/phone-frame/history-frame"
import { HistoryAsset } from "@registry/blocks/receipt/asset"
import h from "@registry/blocks/phone-frame/history.module.css"
import { cn } from "@core/lib/utils"
import { BILL_DETAIL, TYPE_ART, historyDetailSource, historyParties, historyVariant, type HistoryProfile } from "@registry/lib/fixtures/receipt-profiles"
/* Known cross-feature edges (VPoint belongs to registry/features/utilities): kept on their old app paths until the ownership step. */
import { VPOINT_LEDGER } from "@core-app/(vsp)/core-wallet/vpoint/_data"
import { vpointDetailData } from "@core-app/(vsp)/core-wallet/vpoint/_detail-data"
import { TransactionDetailBody } from "@registry/blocks/receipt/detail-body"
import { useSupportRequest } from "@registry/features/utilities/account/_support-link"
import { TypeGlyph } from "@registry/blocks/receipt/type-glyph"
import { typeOfRow } from "@registry/lib/history-taxonomy"
/* Wallet host pieces not extracted yet (funding step): Draft model, catalog, ScreenProps, shared UI. */
import { Button, Identity, MerchantArt, Sheet, useBrandText } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { DEFAULT_FILTERS, money, purposeTitle, totalOf, type Transaction } from "@core-app/(vsp)/core-wallet/flows/_model"
import type { ReceiptAction, ReceiptContext, ScreenProps } from "@core-app/(vsp)/core-wallet/flows/_types"
import { FLOWS } from "@core-app/(vsp)/core-wallet/flows/_catalog"
/* Old path on purpose: it also loads the global payment-transitions.css. */
import { TransactionCheck, transitionPayment } from "@core-app/(vsp)/core-wallet/_transaction-check"
import { SOURCES } from "@core-app/(vsp)/core-wallet/flows/_model"
import { HistoryFilterPanel, HistoryRowDetail, NO_HISTORY_FILTERS, TransactionHistory, gsmHistoryFeed, historyViewState, useWalletHistoryRows, vpointHistoryRows, type HistoryFeed, type HistoryFilters, type HistoryViewState } from "./transaction-history"
export type { HistoryFeed }
import type { HistoryListRow } from "@registry/lib/contracts/history"
import journey from "@core-app/(vsp)/core-wallet/payment-journey.module.css"

const STATUS = {
  success: { title: "Giao dịch thành công", short: "Thành công", Icon: CheckmarkCircle02Icon, color: "text-foreground-success", surface: "bg-success-subtle", description: "Giao dịch của bạn đã được hoàn tất." },
  pending: { title: "Giao dịch đang xử lý", short: "Đang xử lý", Icon: Clock01Icon, color: "text-foreground-warning", surface: "bg-warning-subtle", description: "Giao dịch đã được tiếp nhận. Kết quả sẽ được cập nhật trong lịch sử giao dịch." },
  failed: { title: "Giao dịch chưa thành công", short: "Thất bại", Icon: CancelCircleIcon, color: "text-foreground-danger", surface: "bg-danger-subtle", description: "Giao dịch chưa thể hoàn tất. Vui lòng kiểm tra thông tin trước khi thử lại." },
}

function fixtureStatus(p: ScreenProps): Transaction["status"] {
  return p.scenario.id.startsWith("live") && p.transaction ? p.transaction.status : historyVariant(p.scenario.variant).status ?? "success"
}

/* One Kết quả + one Chi tiết screen; the content (parties, rows, CTAs) comes from the transaction type:
   picker ("Mẫu dịch vụ") → fixture variant `<type>-<status>` → live transaction → the flow's own draft purpose
   (untyped F20 success/pending/failed = Chuyển tiền, Figma wROJ 40025548:83269 — never a hard-coded Nạp tiền). */
function profileOf(p: ScreenProps, live: boolean): HistoryProfile {
  if (live && p.draft.product === "earn" && ["topup", "withdraw"].includes(p.draft.purpose)) return historyDetailSource(p.draft.purpose === "withdraw" ? "earn-withdraw" : "earn-topup")
  const typed = historyVariant(p.scenario.variant).type
  /* A LAK (VietQR global) payment reads the cross-currency template whichever way it was opened. */
  return historyDetailSource(p.service || typed || (p.draft.currency === "LAK" ? "vietqr-global" : live ? p.transaction?.title ?? purposeTitle(p.draft) : purposeTitle(p.draft)))
}

/** A neutral profile for services: required data replaces every wallet fixture. */
/** Fee rows of a receipt: `fees` (one row per fee) when given, else the single `fee` row — other wallet receipts unchanged. */
function receiptFees(data: ReceiptContext["data"]) {
  return data.fees ?? (data.fee ? [data.fee] : [])
}

function receiptProfile({ data }: ReceiptContext): HistoryProfile {
  const noActions = { success: [], pending: [], failed: [] }
  return { label: data.title, title: data.title, service: data.service, hero: "", height: data.height ?? 881,
    incoming: data.incoming ?? false, parties: data.parties.map(party => [party.name, party.description ?? "", ""]),
    note: data.note ?? "", balance: !!data.balance, amount: data.showAmount ?? true, amountText: data.amountText, origin: "receipt", actions: [],
    resultActions: noActions, detailActions: noActions }
}

function ReceiptActions({ actions }: { actions: ReceiptAction[] }) {
  return actions.length ? <div className={h.filterActions}>{actions.map((action, index) => <Button key={`${action.label}-${index}`} motion="none" variant={action.variant ?? (index === actions.length - 1 ? "primary" : "secondary")} onClick={action.onClick}>{action.label}</Button>)}</div> : null
}

/* Kết quả / Chi tiết đi tay: cùng component và cùng mẫu dữ liệu với state catalog (R16). Tên in hoa có dấu, mô tả "{Ví|Ngân hàng}︱Tài khoản ***xxx"
   (PRD Nạp/Rút). Bên là ngân hàng dùng logo đúng ngân hàng đó; Nạp: ngân hàng → ví · Rút: ví → ngân hàng. */
const ME = "NGUYỄN VĂN AN"
type LiveParty = { name: string; description: string; bank?: string }
function liveParties(p: ScreenProps, detail: boolean): LiveParty[] {
  const d = p.draft
  const wallet: LiveParty = { name: ME, description: d.viaEarn && (d.purpose === "topup" || d.purpose === "withdraw") ? "VinPay︱Số dư sinh lời" : "VinPay︱Tài khoản ***222" }
  const linked = (d.linkedBank && d.source === "linked" ? { name: d.linkedBank, detail: "Tài khoản • 2393" } : undefined) ?? SOURCES.find(s => s.id === d.source && s.bank) ?? SOURCES.find(s => s.bank)!
  const bank: LiveParty = { name: ME, description: `${linked.name}︱Tài khoản ***${linked.detail.replace(/\D/g, "").slice(-3)}`, bank: linked.name }
  if (d.purpose === "topup") return [bank, wallet]
  if (d.purpose === "withdraw") return [wallet, bank]
  const payer = d.source === "earn" ? { name: ME, description: "VinPay︱Số dư sinh lời" } : SOURCES.find(s => s.id === d.source)?.bank ? bank : wallet
  const name = detail ? d.beneficiary.replace(/^(Tới|Tại)\s+/i, "") : d.beneficiary
  if (d.purpose === "merchant") return [payer, { name, description: d.account }]
  return [payer, { name: name.toLocaleUpperCase("vi"), description: `${d.bank}︱${d.account}`, bank: d.bank !== "VinPay" ? d.bank : undefined }]
}

const historicalParties = (profile: HistoryProfile, t: Transaction) => historyParties(profile, t)

/* user 2026-11-19 "logo VinPay ở history phải đồng bộ logo ở source of fund": ví / Earn dùng cùng Identity (avatar tròn) như hàng Nguồn thanh toán. */
/* user 2026-11-26 "icon Vinpay là 2D": VinPay party = the DLS 2D logo (white disc + Border ring, same as bank logos), not the glass mark. */
const VINPAY_2D = "/vsp-dls/bank-logos/vinpay-black.svg" /* "2D màu đen" */
const walletParty = (c: LiveParty) => c.bank ? null : /^VinPay Earn$/.test(c.name) ? "VinPay Earn" : /^VinPay\b/.test(c.description) || c.name === "VinPay" ? "VinPay" : null
function ReceiptParties({ p, profile, live, detail = false }: { p: ScreenProps; profile: HistoryProfile; live: boolean; detail?: boolean }) {
  const bt = useBrandText()
  if (!profile.parties.length) return null
  const liveEarn = live && p.draft.product === "earn"
  const parties = live && !liveEarn ? liveParties(p, detail) : null
  const party = (index: number, name: string, description: string): LiveParty => {
    if (!live) return { name, description }
    if (liveEarn) {
      const earn = p.draft.purpose === "withdraw" ? index === 0 : index === 1
      return { name: earn ? "VinPay Earn" : p.draft.beneficiary || ME, description: earn ? "" : "VinPay • Ví của bạn" }
    }
    return parties?.[index] ?? { name, description }
  }
  return <div className={cn(h.detailCard,h.parties)}>{profile.parties.map(([name,description,art],i) => {
    const content = party(i, name, description)
    return <React.Fragment key={i}>{i > 0 && <div className={h.direction}><HugeiconsIcon icon={ArrowDown02Icon} size={16}/></div>}<div className={h.party}>{p.receipt ? p.receipt.data.parties[i].icon : content.bank ? <span className={cn(h.partyLogo, "size-[44px] shrink-0 rounded-full bg-surface-white border border-border overflow-hidden [&>[data-slot=avatar]]:size-full")} /* Huy 15/12 "border TCB đâu": ô tròn trắng viền như mọi logo bên gửi/nhận */><Identity name={content.bank} bank bankName={content.bank} /></span> : walletParty(content) === "VinPay" ? <img src={VINPAY_2D} alt="" width={44} height={44} className="size-[44px] shrink-0 rounded-full" /> : walletParty(content) === "VinPay Earn" ? <EarnServiceIcon className="size-[44px] shrink-0 object-contain" /> : live && p.draft.purpose === "merchant" && i === profile.parties.length - 1 ? /* cửa hàng: cùng ảnh theo brand với header màn trước */ <span className={cn(h.partyLogo, "!size-[44px] shrink-0 rounded-full !bg-surface-white border border-border flex items-center justify-center")}><MerchantArt className="size-[32px]" /></span> : <HistoryAsset file={art} size={44} className={h.partyLogo}/>}<div><strong>{bt(content.name)}</strong>{content.description && <p>{bt(content.description)}</p>}</div></div></React.Fragment>
  })}</div>
}

function ReceiptMetadata({ receipt }: { receipt: ReceiptContext }) {
  return <>{receipt.data.metadata?.map((row, index) => <div key={`${row.label}-${index}`} className={h.metadataRow}><span>{row.label}</span><strong>{row.value}</strong></div>)}</>
}

/* Dòng "Gửi yêu cầu hỗ trợ" của wallet (không có receipt adapter riêng): mở form Tạo yêu cầu hỗ trợ của giao dịch, Dịch vụ theo
   loại giao dịch, gắn mã giao dịch (Figma Help Center; user 01/12 "nối sang form Tạo yêu cầu hỗ trợ mới"). */
function supportKind(p: ScreenProps, title: string) { return p.draft.product === "earn" ? "earn" : p.transaction?.type ?? `${p.draft.purpose} ${title}` }

/* VietQR global: "Số tiền trước quy đổi" + "Tỷ giá" (WIP wROJ 40025674:60578…60633). Live receipts read the draft (LAK × rate). */
function FxRows({ fx, live, p, only }: { fx: NonNullable<HistoryProfile["fx"]>; live: boolean; p: ScreenProps; only?: "original" | "rate" }) {
  const lak = live && p.draft.currency === "LAK"
  const original = lak ? `${money(Number(p.draft.amount || 0))} LAK` : fx.original
  const rate = lak ? `1 LAK = ${money(p.draft.rate)}đ` : fx.rate
  return <>
    {only !== "rate" && <div className={h.metadataRow}><span>Số tiền trước quy đổi</span><strong>{original}</strong></div>}
    {only !== "original" && <div className={h.metadataRow}><span>Tỷ giá</span><strong>{rate}</strong></div>}
  </>
}

/* Dữ liệu mẫu cho state catalog (không phải giao dịch thật) — thay placeholder {{…}} của Figma. */
/** Câu hỏi thường gặp cho giao dịch đang xử lý (đề xuất 08/12, chờ CS/BA duyệt nội dung) — chỉ bật ở case đề xuất (variant *-faq hoặc ?pendingFaq=1) tới khi duyệt. */
const PENDING_FAQ: [string, string][] = [
  ["Vì sao giao dịch đang xử lý?", "Ngân hàng hoặc đối tác chưa trả kết quả cuối cùng. Phần lớn giao dịch có kết quả trong vài phút."],
  ["Tôi cần làm gì lúc này?", "Bạn không cần thực hiện lại giao dịch. VinPay sẽ gửi thông báo khi có kết quả, bạn cũng có thể xem trong Lịch sử giao dịch."],
  ["Nếu giao dịch không thành công thì sao?", "Số tiền đã trừ (nếu có) sẽ được hoàn về nguồn tiền của bạn theo thời gian xử lý của ngân hàng."],
  ["Sau 24 giờ vẫn đang xử lý?", "Vui lòng gửi yêu cầu hỗ trợ kèm mã giao dịch để VinPay kiểm tra giúp bạn."],
]
const SAMPLE_TX = { id: "FT26111109428831", time: "09:42 • 11/11/2026", amount: "1.000.000đ" }

export function ResultScreen(p: ScreenProps) {
  const bt = useBrandText()
  const status = p.receipt?.data.status ?? fixtureStatus(p)
  const openSupport = useSupportRequest()
  const live = !p.receipt && p.scenario.id.startsWith("live") && !!p.transaction
  const profile = p.receipt ? receiptProfile(p.receipt) : profileOf(p, live)
  const amount = p.receipt?.data.amount ?? (live ? totalOf(p.draft) : profile.value ?? 1_000_000)
  const toHistory = p.receipt?.onClose ?? (() => p.go("F22",2,true))
  const resumable = p.canResume && p.draft.purpose === "topup" && status === "success"
  const newTransaction = () => p.repeat && p.draft.purpose === "transfer" ? p.repeat() : p.go(live?p.draft.origin:profile.origin,1,false)
  const failed = status === "failed"
  const [faq, setFaq] = React.useState(false)
  const share = async () => { try { await navigator.clipboard.writeText(`${profile.title} • ${money(amount)}đ • ${p.transaction?.id ?? SAMPLE_TX.id}`); p.toast("Đã sao chép thông tin giao dịch để chia sẻ") } catch { p.toast("Bạn có thể chia sẻ thông tin giao dịch hiển thị trên màn hình") } }
  /* PRD Nạp/Rút: "Đóng" về màn đã mở giao dịch (đi tay); state catalog về Lịch sử. */
  const closeResult = live ? p.home : toHistory
  const act = (label: string) => label === "Đóng" ? closeResult : label === "Về trang chủ" ? p.home : label === "Chia sẻ" ? share : label === "Nạp tiền" ? () => p.go("F01", 1, false) : ["Nạp lại", "Thử lại"].includes(label) ? () => p.go(live ? p.draft.origin : profile.origin, 1, false) : newTransaction
  const actions = profile.resultActions[status]
  return <HistoryFrame result className={live?journey.theme:undefined} earn={profile.title.includes("Earn")} title="Kết quả giao dịch" scenarioId={p.scenario.id} onBack={toHistory} height={p.receipt ? p.receipt.data.height ?? "100dvh" : ((status==="success"?844:865)+(profile.fx?88:0))}
    footer={p.receipt ? <ReceiptActions actions={p.receipt.data.resultActions} />
      /* R16: nút theo Figma từng case (profile.resultActions) cho cả đi tay và state. Nạp thêm sau khi nạp để trả tiền dở → "Tiếp tục thanh toán". */
      : <div className={h.filterActions}>{actions.map((label,i)=>{ const resume = resumable && label==="Nạp thêm"; return <Button key={label} motion="none" variant={i===actions.length-1?"primary":"secondary"} onClick={resume?p.resume:act(label)}>{resume?"Tiếp tục thanh toán":label}</Button> })}</div>}>
    <div data-result-status={status} className={cn(h.resultStatus,status==="pending"&&h.resultStatusPending,failed&&h.resultStatusFailed)}>
      <HistoryAsset file="4f017.png" size={346} />
      {status==="success"?<TransactionCheck/>:<HistoryAsset file={status==="pending"?"result-pending.svg":"result-failed.svg"} size={32}/>}
      <h2 data-receipt-title>{p.receipt?.data.statusTitle ?? (status==="success"?"Giao dịch thành công":status==="pending"?"Giao dịch đang xử lý":"Giao dịch thất bại")}</h2>
      <p data-receipt-amount className={cn(h.resultAmount,failed&&"text-foreground-tertiary")}>{money(amount)}<small>đ</small></p>
    </div>
    {(status!=="success" || !!p.receipt?.data.statusDescription)&&p.receipt?.data.statusDescription !== null&&<div className={cn(h.detailInform,status==="failed"?"bg-danger-subtle text-foreground":"bg-info-subtle [&>svg]:text-foreground-info")}><HugeiconsIcon icon={InformationCircleIcon} size={20}/><p>{p.receipt?.data.statusDescription ?? (status==="failed" && profile.failReason ? bt(profile.failReason) : status==="pending"?"Giao dịch đã được tiếp nhận và chờ xử lý. Vui lòng kiểm tra lại trong ít phút hoặc liên hệ chăm sóc khách hàng để được tư vấn.":"Chúng tôi rất tiếc vì giao dịch chưa hoàn thành.")}</p></div>}
    <ReceiptParties p={p} profile={profile} live={live} />
    {p.receipt?.data.extra}
    {profile.note&&<div className={cn(h.detailCard,h.noteCard)}><HugeiconsIcon icon={Message01Icon} size={24}/><p>{live ? p.draft.note || profile.note : profile.note}</p></div>}
    <div className={h.detailCard}>
      <div className={h.metadataRow}><span>Dịch vụ</span><strong>{bt(profile.service ?? profile.title)}</strong></div>
      <div className={h.metadataRow}><span>Mã giao dịch</span><strong>{p.receipt?.data.id ?? (live?p.transaction?.id:SAMPLE_TX.id)}</strong>{(!p.receipt || p.receipt.onDetail) && <IconButton size="24" iconSize={20} icon={ArrowRight01Icon} label="Xem chi tiết giao dịch" onClick={p.receipt?.onDetail ?? (()=>transitionPayment(()=>p.show("detail",status)))} />}</div>
      <div className={h.metadataRow}><span>Thời gian</span><strong>{p.receipt?.data.time ?? (live?`${p.transaction?.time ?? "11:15"} • ${p.transaction?.date}`:SAMPLE_TX.time)}</strong></div>
      {profile.fx&&<FxRows fx={profile.fx} live={live} p={p} />}
      {p.receipt && <ReceiptMetadata receipt={p.receipt} />}
      {p.receipt && receiptFees(p.receipt.data).map(row => <div key={row.label} className={h.metadataRow}><span>{row.label}</span><strong>{row.value}</strong></div>)}
    </div>
    {/* PO 08/12 DC-result-nap-tien-pending 4f0719e6: giao dịch đang xử lý → lối vào Câu hỏi thường gặp ngay trên Kết quả (trước Gửi yêu cầu hỗ trợ). */}
    {status === "pending" && (p.scenario.variant.endsWith("-faq") || new URLSearchParams(typeof window === "undefined" ? "" : window.location.search).get("pendingFaq") === "1") && <div className={cn(h.detailCard,h.supportCard)}><ItemListItem className={h.support} label="Câu hỏi thường gặp" prefixType="icon" prefix={<HugeiconsIcon icon={HelpCircleIcon} size={24} strokeWidth={1.5}/>} showChevron onPress={() => setFaq(true)}/></div>}
    {(!p.receipt || p.receipt.onSupport) && <div className={cn(h.detailCard,h.supportCard)}><ItemListItem className={h.support} label="Gửi yêu cầu hỗ trợ" prefixType="icon" prefix={<HistoryAsset file="customer-support-exact.svg" size={24}/>} showChevron onPress={p.receipt?.onSupport ?? (()=>openSupport({ kind: supportKind(p, profile.title), id: (live ? p.transaction?.id : undefined) ?? SAMPLE_TX.id }))}/></div>}
    {faq && <Sheet title="Câu hỏi thường gặp" onClose={() => setFaq(false)}>
      <div className="flex flex-col gap-[var(--vp-space-stack-xl)] pb-[var(--vp-space-stack-lg)]">{PENDING_FAQ.map(([q, a]) => <div key={q} className="flex flex-col gap-[var(--vp-space-stack-xs)]"><strong className="[font-family:var(--vp-type-title-xs-family)] text-[length:var(--vp-type-title-xs-size)] leading-[var(--vp-type-title-xs-line-height)] font-[number:var(--vp-type-title-xs-weight)] tracking-[var(--vp-type-title-xs-letter-spacing)] text-foreground">{q}</strong><p className="[font-family:var(--vp-type-body-m-family)] text-[length:var(--vp-type-body-m-size)] leading-[var(--vp-type-body-m-line-height)] font-[number:var(--vp-type-body-m-weight)] tracking-[var(--vp-type-body-m-letter-spacing)] text-foreground-secondary">{a}</p></div>)}</div>
    </Sheet>}
  </HistoryFrame>
}

/* Phí & ưu đãi (handoff 40018763:54458 · 55336 · 58269 · 55624/58277): một dòng mỗi nhóm; nhiều khoản thì có chevron thu gọn / mở rộng. */
const FEE_ITEMS: [string, string][] = [["Phí tiện ích", "5.000đ"], ["Phí dịch vụ của VinPay", "5.000đ"]]
const PROMO_ITEMS: [string, string][] = [["Giảm giá 1", "−5.000đ"], ["Giảm giá 2", "−5.000đ"]]
function FeeGroup({ label, total, items, promo, open, onToggle }: { label: string; total: string; items?: [string, string][]; promo?: boolean; open?: boolean; onToggle?: () => void }) {
  const tone = promo ? "text-foreground-success" : undefined
  return <>
    <div className={h.metadataRow}><span>{label}</span><strong className={tone}>{total}</strong>{items && <IconButton size="24" iconSize={20} icon={open ? ArrowUp01Icon : ArrowDown01Icon} aria-expanded={!!open} label={`${open ? "Thu gọn" : "Xem chi tiết"} ${label.toLowerCase()}`} onClick={onToggle} />}</div>
    {open && items?.map(([name, value]) => <div key={name} className={h.metadataRow}><span className="text-foreground-secondary">{name}</span><strong className={tone}>{value}</strong></div>)}
  </>
}

/* Back from a host-owned Chi tiết returns to the same tab, search, filter and scroll of Lịch sử giao dịch. */
type HistoryReturn = { scenario: ScreenProps["scenario"]; view: HistoryViewState }
const historyReturns = new WeakMap<ScreenProps["setFilters"], HistoryReturn>()

export function DetailScreen(p: ScreenProps) {
  const bt = useBrandText()
  const v = p.scenario.variant
  const status = p.receipt?.data.status ?? fixtureStatus(p)
  const openSupport = useSupportRequest()
  const [balanceVisible, setBalanceVisible] = React.useState(false)
  const [feesOpen, setFeesOpen] = React.useState(v === "expanded")
  const [promosOpen, setPromosOpen] = React.useState(v === "expanded")
  const live = !p.receipt && p.scenario.id.startsWith("live")
  /* F21-S04…S07 vẽ trên mẫu Thanh toán hoá đơn; "Mẫu dịch vụ" vẫn đổi được nội dung. */
  const fees = !live && ["no-fee", "discount", "collapsed", "expanded"].includes(v) ? v : ""
  const many = fees === "collapsed" || fees === "expanded"
  const originalProfile = p.receipt ? receiptProfile(p.receipt) : fees && !p.service ? BILL_DETAIL : profileOf(p, live)
  const historical = live && p.transaction && !p.transaction.draft ? p.transaction : undefined
  // History records without a payment draft must not acquire the current draft's bank/account/note.
  /* Dòng có type (gắn sẵn theo bảng loại giao dịch Figma) mở đúng mẫu chi tiết; dòng cũ không có type mới đoán theo tiêu đề. */
  const profile = historical ? { ...(historical.type === "bill" || (!historical.type && /ho[áa] đơn|dịch vụ/i.test(`${historical.title} ${historical.recipient}`)) ? BILL_DETAIL : historical.type ? historyDetailSource(historical.type) : historyDetailSource(historyVariant(`${historical.title}-success`).type ?? (historical.title === "Hoàn tiền" ? "refund" : `${historical.title} ${historical.recipient}`))), incoming: historical.amount > 0, note: "", balance: false, extra: undefined, fx: undefined, amountText: undefined, fee: undefined } : originalProfile
  const returnToHistory = () => {
    const saved = historyReturns.get(p.setFilters)
    if (saved) { const flow = FLOWS.find(f => f.id === saved.scenario.flowId); p.go(saved.scenario.flowId, Math.max(0, flow?.states.findIndex(s => s.id === saved.scenario.id) ?? 0), true) }
    else p.back()
  }
  const amount = p.receipt?.data.amount ?? (live && p.transaction ? Math.abs(p.transaction.amount) : profile.value ?? 1_000_000)
  const actions = profile.detailActions[status]
  const service = profile.title
  const originalTransaction = profile.originalTransactionId ? p.transactions.find(t => t.id === profile.originalTransactionId) : undefined
  const continueTransaction = (label: string) => {
    const origin = live && (label !== "Thử lại" || p.draft.product === "earn") ? p.draft.origin : profile.origin
    if (label === "Nạp thêm") {
      // Start with the empty amount state; the ready fixture seeds a sample amount.
      p.go(origin, 0, false)
      return
    }
    if (label === "Chuyển thêm" && live && p.transaction?.draft) {
      const amountState = FLOWS.find(f => f.id === origin)?.states.findIndex(s => s.view === "amount" && s.variant === "ready") ?? -1
      if (amountState >= 0) { p.go(origin, amountState, true); return }
    }
    p.go(origin, origin === "F22" ? 2 : 1, false)
  }
  const share = async () => { try { await navigator.clipboard.writeText(`${service} • ${money(amount)}đ • ${p.transaction?.id ?? SAMPLE_TX.id}`); p.toast("Đã sao chép thông tin giao dịch để chia sẻ") } catch { p.toast("Bạn có thể chia sẻ thông tin giao dịch hiển thị trên màn hình") } }
  const copy = async () => { try { await navigator.clipboard.writeText(p.receipt?.data.id ?? p.transaction?.id ?? SAMPLE_TX.id); p.toast("Đã sao chép mã giao dịch") } catch { p.toast("Bạn có thể sao chép mã giao dịch hiển thị trên màn hình") } }
  const extraHeight = (fees === "discount" ? 44 : many ? 44 + (feesOpen ? 88 : 0) + (promosOpen ? 88 : 0) : 0) + (profile.extra?.length ?? 0) * 44
  return <HistoryFrame detail trailing={p.receipt?.data.detailTrailing} height={p.receipt ? p.receipt.data.height ?? "100dvh" : profile.height + extraHeight + (status !== "success" ? 80 : 0)} title="Chi tiết giao dịch" scenarioId={p.scenario.id} onBack={p.receipt?.onClose ?? returnToHistory} footer={p.receipt ? <ReceiptActions actions={p.receipt.data.detailActions} /> : actions.length ? <div className={h.filterActions}>{actions.map((label,i)=><Button key={label} motion="none" variant={i===actions.length-1?"primary":"secondary"} onClick={label==="Chia sẻ"?share:()=>continueTransaction(label)}>{label}</Button>)}</div> : undefined}>
    <div className={h.detailStatus}>
      {/* Hero = the transaction-type glyph on the grey shape — the same glyph as the tapped row (user 2026-11-17). */}
      {p.receipt ? p.receipt.data.hero : (() => { const heroType = historical ? typeOfRow(historical) : live && p.transaction ? typeOfRow(p.transaction) : historyVariant(p.scenario.variant).type ?? (fees ? "bill" : undefined); return heroType ? <TypeGlyph type={heroType} size={56} /> : <HistoryAsset file={profile.hero} size={56} /> })()}
      <h2>{bt(service)}</h2>
      <p className={cn(h.detailAmount, status === "success" ? profile.incoming ? "text-foreground-success" : "text-foreground" : "text-foreground-tertiary")}>{status === "success" ? profile.incoming ? "+" : "-" : ""}{money(amount)}<small>đ</small></p>
      <span>{status === "success" ? <TransactionCheck size={16}/> : <HistoryAsset file={status === "pending" ? "6f08a.svg" : "f2043.svg"} size={16} />}{STATUS[status].short}</span>
    </div>
    {(status !== "success" || !!p.receipt?.data.statusDescription) && p.receipt?.data.statusDescription !== null && <div className={cn(h.detailInform, status === "failed" ? "bg-danger-subtle text-foreground" : "bg-info-subtle [&>svg]:text-foreground-info")}><HugeiconsIcon icon={InformationCircleIcon} size={20} /><p>{p.receipt?.data.statusDescription ?? (status === "failed" && profile.failReason ? bt(profile.failReason) : status === "pending" ? "Giao dịch đã được tiếp nhận và chờ xử lý. Vui lòng kiểm tra lại trong ít phút hoặc liên hệ chăm sóc khách hàng để được tư vấn." : "Chúng tôi rất tiếc vì giao dịch chưa hoàn thành.")}</p></div>}
    {historical ? <ReceiptParties p={p} profile={{ ...profile, parties: historicalParties(profile, historical) }} live={false} detail /> : <ReceiptParties p={p} profile={profile} live={live} detail />}
    {p.receipt?.data.detailExtra}
    {profile.note&&<div className={cn(h.detailCard,h.noteCard)}><HugeiconsIcon icon={Message01Icon} size={24} strokeWidth={1.5}/><p>{live ? p.draft.note || profile.note : profile.note}</p></div>}
    <div className={h.detailCard}>
      {profile.balance && !live && !profile.label.startsWith("Paylater · Thanh toán dịch vụ") &&<div className={h.metadataRow}><span>{p.receipt?.data.balance?.label ?? "Số dư sau giao dịch"}</span><strong>{balanceVisible ? p.receipt?.data.balance?.value ?? "20.000.000đ" : "*******"}</strong><Button variant="secondary" motion="none" className={h.iconButton} aria-label={balanceVisible ? "Ẩn số dư" : "Hiện số dư"} onClick={() => setBalanceVisible(!balanceVisible)}>{balanceVisible ? <HugeiconsIcon icon={ViewOffSlashIcon} size={24} /> : <HistoryAsset file="view-exact.svg" size={24} />}</Button></div>}
      <div className={h.metadataRow}><span>Mã giao dịch</span><strong>{p.receipt?.data.id ?? (live ? p.transaction?.id : SAMPLE_TX.id)}</strong><IconButton size="24" iconSize={20} icon={Copy01Icon} label="Sao chép mã giao dịch" onClick={copy} /></div>
      <div className={h.metadataRow}><span>Thời gian</span><strong>{p.receipt?.data.time ?? (live ? `${p.transaction?.time ?? "11:15"} • ${p.transaction?.date}` : SAMPLE_TX.time)}</strong></div>
      {p.receipt && <ReceiptMetadata receipt={p.receipt} />}
      {profile.extra?.map(([label, value]) => <div key={label} className={h.metadataRow}><span>{label}</span><strong>{value}</strong></div>)}
      {profile.fx&&<><div className={h.metadataRow}><span>Số tiền</span><strong>{money(amount)}đ</strong></div><FxRows fx={profile.fx} live={live} p={p} only="original" /><div className={h.metadataRow}><span>Phí dịch vụ</span><strong>{live ? p.draft.fee ? `${money(p.draft.fee)}đ` : "Miễn phí" : profile.fee?.[1] ?? "Miễn phí"}</strong></div><FxRows fx={profile.fx} live={live} p={p} only="rate" /></>}
      {profile.amount&&!profile.fx&&<div className={h.metadataRow}><span>Số tiền</span><strong>{live ? `${money(amount)}đ` : fees ? SAMPLE_TX.amount : profile.amountText ?? `${money(amount)}đ`}</strong></div>}
      {p.receipt ? receiptFees(p.receipt.data).map(row => <div key={row.label} className={h.metadataRow}><span>{row.label}</span><strong>{row.value}</strong></div>) : !profile.noFee&&profile.amount&&!profile.fx&&!historical&&(fees === "discount" || many ? <>
        <FeeGroup label="Phí dịch vụ" total="10.000đ" items={many ? FEE_ITEMS : undefined} open={feesOpen} onToggle={() => setFeesOpen(!feesOpen)} />
        <FeeGroup label="Ưu đãi" total="−10.000đ" promo items={many ? PROMO_ITEMS : undefined} open={promosOpen} onToggle={() => setPromosOpen(!promosOpen)} />
      </> : <div className={h.metadataRow}><span>{profile.fee?.[0] ?? "Phí dịch vụ"}</span><strong>{fees === "no-fee" || !live ? profile.fee?.[1] ?? "Miễn phí" : `${money(p.draft.fee)}đ`}</strong></div>)}
      {profile.original && originalTransaction &&<ItemListItem label="Xem giao dịch gốc" showChevron onPress={()=>p.inspect(originalTransaction)} />}
    </div>
    {(!p.receipt || p.receipt.onSupport) && <div className={cn(h.detailCard,h.supportCard)}><ItemListItem className={h.support} label="Gửi yêu cầu hỗ trợ" prefixType="icon" prefix={<HistoryAsset file="customer-support-exact.svg" size={24} />} showChevron onPress={p.receipt?.onSupport ?? (() => openSupport({ kind: supportKind(p, profile.title), id: (live ? p.transaction?.id : undefined) ?? SAMPLE_TX.id }))} /></div>}
  </HistoryFrame>
}

/* Row art, status badge and withArt live in _history-row.tsx (shared with the "Ví của bạn" deck). */

/* F22 "Bảng mẫu dòng giao dịch theo loại" (Figma 40027905:289127): one row per transaction type; tapping opens that type's Chi tiết state. */
/* Tab VPoint (user 2026-11-17): cùng sổ VPoint với Tiện ích › VPoint, dòng dùng đồng xu VPoint, không đơn vị "đ".
   User 2026-11-20: VPoint and Ví are separate tabs now, so VPoint rows keep their real ledger dates (no re-dating to mix with money). */
/* F22-S06…S11: chi tiết VPoint trên template chung (Figma sitemap 4:887 · 17-08/17-09). */
const VP_DETAIL: Record<string, string> = { "vp-topup": "P26110410802SQVHJ7", "vp-transfer-failed": "01a1a5f4-04d4-709d-9be3-b769d6726809", "vp-receive": "VP2611021530T", "vp-earn": "VP2611051647E", "vp-spend": "VP2611070646S", "vp-refund": "VP2611070646R" }
const VPOINT_ROWS: HistoryListRow[] = vpointHistoryRows(VPOINT_LEDGER)
/* Chỉ các loại giao dịch có trong VinClub (user 2026-11-17): bỏ GSM (Xe máy/Đồ ăn/Giao hàng) và Ví trả sau. */
/* "Tất cả loại giao dịch" (user 2026-11-26 "thêm 1 page list hết các transaction type"): one row per type, in the order of
   PRD VinClub LSGD bảng 3.3 (A. Ví · VAS → nạp/rút/chuyển/nhận/QR, B. Sinh lời, C. Vay, E. Ưu đãi) + user stories (payment token, NAPAS)
   + Figma Transaction record Type Icon (Bảo hiểm, Vé tàu), then the two statuses that must show (PRD 3.1). Names and line copy follow
   the PRD list item (Tên dịch vụ · Tên nhà cung cấp / đến · từ). `type` picks the Figma icon; `detail` opens the matching Chi tiết. */
const ROW_TYPES: (HistoryListRow & { detail: string })[] = ([
  ["Điện", "EVN Hà Nội", -420_000, "success", "electric", "no-fee"],
  ["Nước", "Nước sạch Hà Nội", -185_000, "success", "water", "no-fee"],
  ["Internet", "FPT Telecom · Kỳ 11/2026" /* review 30/11 LD-list-ready: dòng 2 Internet = Nhà cung cấp · Kỳ thanh toán */, -250_000, "success", "internet", "no-fee"],
  ["Khoản vay", "Home Credit", -1_250_000, "success", "vas-loan", "no-fee"],
  ["Trả sau", "Viettel", -320_000, "success", "postpaid", "postpaid-success"],
  ["Nạp tiền điện thoại", "Viettel · 0987654321", -100_000, "success", "phone-topup", "no-fee"],
  ["Nạp 4G/5G", "Viettel · 0987654321", -70_000, "success", "data", "no-fee"],
  ["Mua mã thẻ", "Viettel · 2 thẻ 100.000đ", -200_000, "success", "card", "no-fee"],
  ["Nạp tiền", "Từ Techcombank", 1_200_000, "success", "topup", "topup-success"],
  ["Rút tiền", "Về Techcombank", -500_000, "success", "withdraw", "withdraw-success"],
  ["Chuyển tiền", "Đến HOANG MINH VU", -150_000, "success", "p2p", "p2p-success"],
  ["Nhận tiền", "Từ NGUYEN THI LAN", 200_000, "success", "received", "received-success"],
  ["Chuyển tiền", "Đến NGUYEN VAN MANH · Techcombank", -2_000_000, "success", "transfer", "bank-success"],
  ["Nhận tiền qua mã QR", "Từ TRAN VAN BINH · Vietcombank", 300_000, "success", "received-bank", "received-bank-success"],
  ["Chuyển tiền", "Đến Circle K Đồng Khởi · VNPAY-QR", -25_000, "success", "qr", "vnpay-success"],
  ["Chuyển tiền", "Đến Highlands Coffee · VinPay QR", -55_000, "success", "qr", "qr-pay-success"],
  ["Nạp Sinh lời", "Vào VinPay Earn", -100_000, "success", "earn-topup", "earn-topup-success"],
  ["Rút Sinh lời", "Về Tài khoản chính", 100_000, "success", "earn-withdraw", "earn-withdraw-success"],
  ["Nhận lãi", "Từ VinPay Earn", 10_000, "success", "earn-profit", "earn-profit-success"],
  ["Hoàn tiền từ Khuyến mãi", "Ưu đãi Thứ Sáu vui vẻ", 15_000, "success", "refund", "refund-success"],
  ["Bảo hiểm", "TNDS xe máy · Bảo Việt", -66_000, "success", "insurance", "no-fee"],
  ["Vé tàu", "Hà Nội → Đà Nẵng", -850_000, "success", "train", "no-fee"],
  ["Chuyển tiền", "Đến HOANG MINH VU", -150_000, "pending", "p2p", "p2p-pending"],
  ["Chuyển tiền", "Đến HOANG MINH VU", -150_000, "failed", "p2p", "p2p-failed"],
] as const).map(([title, recipient, amount, status, type, detail], i) => ({
  id: `row-type-${i + 1}`, title, recipient, amount, status, detail, source: "wallet", date: "26/11/2026", time: "09:41", art: "v2/transfer.png",
  type,
}) as HistoryListRow & { detail: string })

/* Figma vẽ danh sách ở nền tối (40045006:692766): state này bật dark cho cả trang khi đang mở. */
function useForcedDark(on: boolean) {
  React.useEffect(() => {
    if (!on) return
    const root = document.documentElement
    let had = true
    /* After the app shell's preview-theme effect (parent effects run later). */
    const id = window.setTimeout(() => { had = root.classList.contains("dark"); root.classList.add("dark") })
    return () => { window.clearTimeout(id); if (!had) root.classList.remove("dark") }
  }, [on])
}

const SEARCH_VARIANTS = ["search", "results", "search-loading", "no-results"]
const FILTER_VARIANTS = ["filtered", "filter-empty", "filter-loading"]
const LOADING_VARIANTS = ["loading", "search-loading", "filter-loading", "cleared"]
/* F23 review queries. "results"/"search-loading" used "Xe máy"/"XanhSM": GSM rows were removed on 2026-11-17, so they found nothing. */
const PRESET_QUERY: Record<string, string> = { results: "Techcombank", "search-loading": "Techcombank", "no-results": "ABCDEF" }

/** F22 · F23 · F24 host of the shared Lịch sử giao dịch (TransactionHistory): maps each review state onto it and keeps the
 *  flow's own Chi tiết (DetailScreen states) and VPoint detail/result states. ?tab=vpoint opens the VPoint tab. */
export function HistoryScreen(p: ScreenProps & { feed?: HistoryFeed }) {
  const router = useRouter()
  const query = useSearchParams()
  const v = p.scenario.variant
  const [restored] = React.useState(() => { const saved = historyReturns.get(p.setFilters); historyReturns.delete(p.setFilters); return saved?.scenario.id === p.scenario.id ? saved : undefined })
  /* Review presets apply to the first open only, not after coming back from a Chi tiết. */
  const [touched, setTouched] = React.useState(!!restored)
  const firstTab = p.feed ? p.feed.initialTab ?? p.feed.tabs[0]?.value ?? "all" : query.get("brand") === "gsm" ? "all" /* GSM: một danh sách, deeplink áp lên tab Tất cả */ : query.get("tab") === "vpoint" ? "vpoint" : "wallet"
  const [view, setView] = React.useState<HistoryViewState>(() => restored?.view ?? historyViewState(firstTab, { [firstTab]: {
    query: PRESET_QUERY[v] ?? query.get("q") ?? "",
    /* Deeplink LSGD (đề xuất PO 08/12 TI-active 1d63dfa5): ?tab=wallet|vpoint &types=bills,… &month=2026-3 &status=success|pending|failed &source=wallet|bank &q=… —
       nơi gọi (thẻ ví, Kết quả, VAS, push) mở LSGD đúng ngữ cảnh; tham số lạ bị bỏ qua, thiếu thì theo rule tab mặc định (transaction-history). F22 variant "deeplink" = ví dụ hóa đơn tháng 3. */
    filters: FILTER_VARIANTS.includes(v) ? { ...NO_HISTORY_FILTERS, month: "2026-3", status: "success" } : v === "cleared" ? NO_HISTORY_FILTERS : v === "deeplink" ? { ...NO_HISTORY_FILTERS, types: ["bills"], month: "2026-3" } : { month: query.get("month") ?? p.filters.month, types: query.get("types")?.split(",").filter(Boolean) ?? p.filters.types ?? [], source: query.get("source") ?? p.filters.sources[0] ?? "all", status: query.get("status") ?? p.filters.status },
  } }))
  /* ?types=bills,…: opens pre-filtered by Loại giao dịch — VAS Chi tiết hóa đơn › Lịch sử thanh toán › "Xem tất cả" (user Huy 01/12). */
  /* F24-S04 tải sau khi lọc (Figma 6229:62135: skeleton + chấm đỏ) · F24-S09 tải sau khi xóa lọc (6229:62155: skeleton, mất chấm đỏ). */
  /* User 2026-11-17 "load hoài không ra": state tải tự xong sau 1,2 s khi người xem bấm thử; ảnh chụp tự động (webdriver) giữ khung tải. */
  const [settled, setSettled] = React.useState(false)
  const [vpDetail, setVpDetail] = React.useState<string | null>(null)
  React.useEffect(() => { setSettled(false); if (navigator.webdriver || !LOADING_VARIANTS.includes(v)) return; const id = window.setTimeout(() => setSettled(true), 1200); return () => window.clearTimeout(id) }, [v])
  const loading = !touched && !settled && LOADING_VARIANTS.includes(v)
  const { setFilters } = p
  React.useEffect(() => { if (v === "cleared") setFilters(DEFAULT_FILTERS) }, [v, setFilters])
  useForcedDark(v === "dark")
  const walletLive = useWalletHistoryRows()
  const drafts = p.transactions.filter(t => t.draft).map(t => ({ ...t, art: t.draft?.purpose === "withdraw" ? "v2/withdraw.png" : t.amount > 0 ? "v2/deposit.png" : "v2/transfer.png", ride: false }) as HistoryListRow)
  const rowTypes = v === "row-types"
  const empty = !touched && v === "empty"
  /* F22 "auto-vpoint" (PO 08/12 5708a13d): ví chưa có giao dịch, VPoint có → mở LSGD tự sang tab VPoint. */
  const walletRows = empty || (!touched && v === "auto-vpoint") ? [] : rowTypes ? ROW_TYPES : [...drafts, ...walletLive]
  const vpointRows = empty ? [] : VPOINT_ROWS
  const inspect = (t: HistoryListRow, snapshot: HistoryViewState) => {
    historyReturns.set(p.setFilters, { scenario: p.scenario, view: snapshot })
    p.inspect("detail" in t ? { ...t, title: historyVariant(String(t.detail)).type ?? "Thanh toán dịch vụ" } : t)
  }
  /* F22-S12…S15 Kết quả giao dịch VPoint (sau Nạp / Chuyển): same template, own heading + footer, no back (VPoint _history VPointResult). */
  const vpResult = /^vpr-(topup|transfer)-(success|pending|failed)$/.exec(v)
  if (vpResult && !vpDetail) {
    const [, kind, status] = vpResult as unknown as [string, "topup" | "transfer", "success" | "pending" | "failed"]
    const base = VPOINT_LEDGER.find(t => t.kind === kind && t.amount > 0 === (kind === "topup")) ?? VPOINT_LEDGER[0]
    const t = { ...base, status, reason: status === "failed" ? base.reason ?? "Chuyển VPoint không thành công. Vui lòng thử lại." : undefined }
    const topup = kind === "topup"
    const heading = status === "success" ? (topup ? "Nạp VPoint thành công" : "Chuyển VPoint thành công") : status === "pending" ? "Giao dịch đang xử lý" : topup ? "Nạp VPoint không thành công" : "Chuyển VPoint không thành công"
    const copyId = async () => { try { await navigator.clipboard.writeText(t.id); p.toast("Đã sao chép mã giao dịch") } catch { p.toast("Bạn có thể sao chép mã giao dịch hiển thị trên màn hình") } }
    const actions = status === "failed" ? ["Đóng", "Thử lại"] : status === "pending" ? ["Đóng"] : [topup ? "Nạp thêm" : "Chuyển tiếp", "Đóng"]
    return <HistoryFrame detail hideBack title="Kết quả giao dịch" scenarioId={p.scenario.id} onBack={p.back} footer={<div className={h.filterActions}>{actions.map((label, i) => <Button key={label} motion="none" variant={i === actions.length - 1 ? "primary" : "secondary"} onClick={() => p.toast(label)}>{label}</Button>)}</div>}>
      <TransactionDetailBody d={{ ...vpointDetailData(t), service: heading }} onCopy={copyId} onSupport={() => p.toast("Hỗ trợ giao dịch VPoint: gọi 1900 232389")} />
    </HistoryFrame>
  }
  const vpTxn = VPOINT_LEDGER.find(t => t.id === (vpDetail ?? VP_DETAIL[v]))
  if (vpTxn) {
    const copyId = async () => { try { await navigator.clipboard.writeText(vpTxn.id); p.toast("Đã sao chép mã giao dịch") } catch { p.toast("Bạn có thể sao chép mã giao dịch hiển thị trên màn hình") } }
    return <HistoryFrame detail title="Chi tiết giao dịch" scenarioId={p.scenario.id} onBack={() => vpDetail ? setVpDetail(null) : p.back()}>
      <TransactionDetailBody d={vpointDetailData(vpTxn)} onCopy={copyId} onSupport={() => p.toast("Hỗ trợ giao dịch VPoint: gọi 1900 232389")} />
    </HistoryFrame>
  }
  /* GreenSM (?brand=gsm, GSM Driver mở F22 từ driver-home): không VPoint — cùng danh sách GSM của Tiện ích (Teams 08/12 Mai Tấn Thành). */
  const gsm = !p.feed && query.get("brand") === "gsm"
  const gsmFeed = gsm ? gsmHistoryFeed(walletRows) : undefined /* sau các return sớm → không dùng hook */
  const baseFeed = p.feed ?? gsmFeed
  const feed = baseFeed && { ...baseFeed, rows: empty ? [] : baseFeed.rows }
  /* F22 detail-loading / detail-error / detail-timeout (Teams 08/12): Chi tiết giao dịch mở từ danh sách nhưng chưa tải xong / lỗi. */
  const detailState = /^detail-(loading|error|timeout)$/.exec(v)?.[1]
  const detailRow = (feed?.rows ?? walletRows)[0]
  if (detailState && !touched && detailRow) return <HistoryRowDetail row={detailRow} scenarioId={p.scenario.id} toast={p.toast} onBack={() => setTouched(true)}
    loading={detailState === "loading"} error={detailState === "error" ? "system" : detailState === "timeout" ? "timeout" : undefined} />
  return <TransactionHistory key={p.scenario.id} scenarioId={p.scenario.id} tabRoot={query.get("nav") === "home"} typeChips={v === "type-chips" || query.get("typeChips") === "1"} initial={view} walletRows={walletRows} vpointRows={vpointRows} keepOrder={rowTypes} feed={feed}
    loading={loading} forceNoResults={!touched && v === "filter-empty"} error={!touched && (v === "error" || v === "network" || v === "timeout") ? (v === "error" ? "system" : v) : false} keyboard={!touched && SEARCH_VARIANTS.includes(v)} toast={p.toast}
    onOpen={(t, snapshot) => { setView(snapshot); setTouched(true); if (t.source === "vpoint") setVpDetail(t.id); else inspect(t, snapshot); return true }}
    onBack={() => { if (p.feed?.onBack) { p.feed.onBack(); return } if (p.scenario.flowId !== "F22") { p.go("F22", 2, true); return } if (query.get("hostCanvas") === "sumeria" && window.parent !== window) { p.back(); return } const keep = new URLSearchParams([...query.entries()].filter(([key]) => ["brand", "theme"].includes(key))); router.push(`/driver-home?bar=0&${keep}`) }} />
}

/** F24 Bộ lọc giao dịch states: the shared filter of the open tab. Xác nhận returns to the list (F22-S03) with the filter applied.
 *  ?tab=vpoint → bộ lọc tab VPoint: chỉ Thời gian · Trạng thái, không Loại giao dịch (dev 01/12 "bên vpoint ko có search + type";
 *  user 01/12 "ko có search vẫn có bộ lọc"). */
export function FilterScreen(p: ScreenProps) {
  const v = p.scenario.variant
  const vpoint = useSearchParams().get("tab") === "vpoint"
  /* F24-S08 (Figma 6229:62156 → note "Reset về default"): mở với lựa chọn đang áp dụng rồi bấm Xóa bộ lọc → về mặc định. */
  const value: HistoryFilters = v === "selected" ? { ...NO_HISTORY_FILTERS, month: `${new Date().getFullYear()}-3`, status: "success" } : v === "reset" ? NO_HISTORY_FILTERS : { month: p.filters.month, types: p.filters.types ?? [], source: p.filters.sources[0] ?? "all", status: p.filters.status }
  return <HistoryFilterPanel key={p.scenario.id} tab={vpoint ? "vpoint" : "wallet"} value={vpoint ? { ...value, types: [], source: "all" } : value} scenarioId={p.scenario.id} onClose={p.back}
    onApply={f => { p.setFilters({ month: f.month, sources: f.source === "all" ? [] : [f.source], status: f.status, types: f.types }); p.go("F22", 2, true) }} />
}
