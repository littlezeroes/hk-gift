"use client"
/* Lịch sử giao dịch — ONE screen for every entry point (user 2026-11-20 "unify"): the F22 flow (core-wallet), Tiện ích › Lịch sử
   and VPoint › Lịch sử all mount TransactionHistory. Before, each entry point had its own copy (F22 HistoryScreen, Tiện ích
   HistoryPanel, VPointHistory) and fixes landed on one copy only.
   Layout: header = back + title only. Two tabs (VPoint · Ví). Under the tab bar, each tab keeps its own tools:
   Ví = search + filter (Thời gian · Loại giao dịch · Nguồn thanh toán · Trạng thái). VPoint = no search (the VPoint backend has
   no search and no type filter: dev Mai Đức Duy, Teams 01/12/2026 9:02 "bên vpoint ko có search + type") but still a filter
   with Thời gian · Trạng thái only (user 01/12 "ko có search vẫn có bộ lọc"); its row puts a label on the left so the filter
   button lines up (user 01/12 "thêm cái label bên trái để align"). Hosts pass the rows and may take over
   row taps (their own Chi tiết); otherwise the shared HistoryRowDetail opens in place. */
import { FilterIcon, ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"
import * as React from "react"
import { BadgeIndicator } from "@vsp/design-system/components/base/badge/badge"
import { WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { CoreSearchBar as SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { SelectBox } from "@vsp/design-system/components/composite/select-box/select-box"
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { cn } from "@core/lib/utils"
import { formatMoneyNumber as money } from "@core/lib/money"
import { HistoryFrame } from "@registry/blocks/phone-frame/history-frame"
import h from "@registry/blocks/phone-frame/history.module.css"
import { TextKeyboard as HistoryKeyboard } from "@vsp/design-system/components/composite/keyboard/text-keyboard"
import { HistoryTransactionRow } from "@registry/blocks/receipt/history-row"
import { HistoryAsset } from "@registry/blocks/receipt/asset"
import { useSupportRequest } from "@registry/features/utilities/account/_support-link"
import { TransactionDetailBody, type TransactionDetailData } from "@registry/blocks/receipt/detail-body"
import { TypeGlyph } from "@registry/blocks/receipt/type-glyph"
import { withArt } from "@registry/lib/fixtures/history-art"
import { BILL_DETAIL, TYPE_ART, historyDetailSource, historyParties } from "@registry/lib/fixtures/receipt-profiles"
import { HISTORY_TABS, HISTORY_TYPES, historyRowMatch, historySourceGroup, typeOfRow, type HistoryTab } from "@registry/lib/history-taxonomy"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import type { HistoryListRow } from "@registry/lib/contracts/history"
import { WALLET_HISTORY_SEED, readWalletHistory } from "@vinpay/lib/wallet-history"
/* Known cross-feature edges (VPoint belongs to registry/features/utilities): kept on their old app paths, as in screens.tsx. */
import { VPOINT_LEDGER, type VPointTxn } from "@core-app/(vsp)/core-wallet/vpoint/_data"
import { vpointArt, vpointDetailData } from "@core-app/(vsp)/core-wallet/vpoint/_detail-data"
import { Button } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { SYSTEM_ERRORS } from "@core-app/(vsp)/core-wallet/flows/_system-errors"

export type { HistoryTab }
/** Lỗi khi tải lịch sử / chi tiết: câu chữ lấy từ lỗi hệ thống dùng chung (core-wallet _system-errors), tiêu đề theo ngữ cảnh LSGD. */
export type HistoryLoadError = "system" | "network" | "timeout"
const LOAD_ERROR_COPY: Record<HistoryLoadError, string> = { system: "Vui lòng thử lại sau ít phút", network: SYSTEM_ERRORS.network.description, timeout: SYSTEM_ERRORS.timeout.description }
const loadErrorOf = (value: boolean | HistoryLoadError | undefined): HistoryLoadError => value === "network" || value === "timeout" ? value : "system"
/** `source` = Nguồn thanh toán (PRD SC_02, single select): all · wallet (Số dư ví) · bank (Ngân hàng liên kết: tài khoản hoặc thẻ) · other. */
export type HistoryFilters = { month: string; types: string[]; source: string; status: string }
export const NO_HISTORY_FILTERS: HistoryFilters = { month: "all", types: [], source: "all", status: "all" }
export type HistoryTabState = { query: string; filters: HistoryFilters }
/** Everything the list needs to reopen exactly where the user left it (after a host-owned Chi tiết).
 *  `tab` is a HistoryTab, or a feed tab value when the host passes its own feed (Sinh lời). */
export type HistoryViewState = { tab: string; byTab: Record<string, HistoryTabState>; scrollTop: number }

const blankTab = (): HistoryTabState => ({ query: "", filters: NO_HISTORY_FILTERS })
export function historyViewState(tab: string = "wallet", patch: Partial<Record<string, Partial<HistoryTabState>>> = {}): HistoryViewState {
  const of = (t: string): HistoryTabState => ({ query: patch[t]?.query ?? "", filters: { ...NO_HISTORY_FILTERS, ...patch[t]?.filters } })
  return { tab, byTab: Object.fromEntries([...new Set(["vpoint", "wallet", tab, ...Object.keys(patch)])].map(t => [t, of(t)])), scrollTop: 0 }
}

/** Nguồn thanh toán of a row (PRD SC_02): Số dư ví · Ngân hàng liên kết (tài khoản hoặc thẻ NAPAS) · Khác. */
export const historyFundGroup = (source: string) => { const g = historySourceGroup(source); return g === "wallet" ? "wallet" : g === "bank" || g === "card" ? "bank" : "other" }

/** GreenSM (User · Driver): không có VPoint → một danh sách VinPay, tab Tất cả + các loại có giao dịch, nút lọc trên header.
 *  Dùng chung cho Tiện ích GSM (HistoryPanel) và F22 khi ?brand=gsm (GSM Driver mở F22 từ driver-home) — Teams 08/12 Mai Tấn Thành. */
export function gsmHistoryFeed(rows: HistoryListRow[]): HistoryFeed {
  const order = ["payment", "transfer", "receive", "bills", "topup", "withdraw", "other"] /* user 27/11 "move thanh toán cạnh tab tất cả" */
  const types = order.flatMap(value => HISTORY_TYPES.wallet.filter(type => type.value === value && rows.some(row => historyRowMatch("wallet", [value], row))))
  return { tabs: [{ label: "Tất cả", value: "all" }, ...types], rows, match: (tab: string, row: HistoryListRow) => tab === "all" || historyRowMatch("wallet", [tab], row), headerFilter: true }
}

/** A host's own list (Sinh lời): own tabs and type rule; filter = Thời gian · Trạng thái. */
export type HistoryFeed = { tabs: { label: string; value: string }[]; initialTab?: string; rows: HistoryListRow[]; match: (tab: string, row: HistoryListRow) => boolean; title?: string; emptyDescription?: string; onBack?: () => void; headerFilter?: boolean }
type FilterSection = "time" | "types" | "source" | "status"
const sectionsOf = (tab: string, feed?: HistoryFeed): FilterSection[] => feed?.headerFilter ? ["time", "types", "source", "status"] : feed || tab === "vpoint" ? ["time", "status"] : ["time", "types", "source", "status"]

/** VPoint ledger → list rows (coin art, no "đ"). `kind` picks the row's transaction icon. */
export function vpointHistoryRows(ledger: VPointTxn[]): HistoryListRow[] {
  return ledger.map(t => ({ id: t.id, title: t.title, recipient: t.party, amount: t.amount, status: t.status, source: "vpoint", date: t.date, time: t.time, art: vpointArt(t), unit: "", kind: t.kind }))
}

/** Ví rows: transactions made in VinClub (same-origin ledger) + sample rows, kept in sync across frames. */
export function useWalletHistoryRows(): HistoryListRow[] {
  const [rows, setRows] = React.useState(() => withArt(WALLET_HISTORY_SEED))
  React.useEffect(() => {
    const sync = () => setRows(withArt(readWalletHistory()))
    sync()
    window.addEventListener("storage", sync)
    window.addEventListener("vinclub:wallet-change", sync)
    return () => { window.removeEventListener("storage", sync); window.removeEventListener("vinclub:wallet-change", sync) }
  }, [])
  return rows
}

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/đ/g, "d").replace(/[̀-ͯ\s]/g, "")
const timestamp = (t: HistoryListRow) => { const [day, month, year] = t.date.split("/").map(Number); const [hh = 0, mm = 0] = (t.time ?? "00:00").split(":").map(Number); return new Date(year, month - 1, day, hh, mm).getTime() }
const monthLabel = (date: string) => { const [, month, year] = date.split("/"); return month && year ? `Tháng ${Number(month)}/${year}` : "Giao dịch gần đây" }
const filterCount = (f: HistoryFilters) => Number(f.month !== "all") + Number(f.types.length > 0) + Number(f.source !== "all") + Number(f.status !== "all")
const scrollerOf = (scenarioId: string) => document.querySelector<HTMLElement>(`[data-history-source][data-scenario="${scenarioId}"] [data-core-scroll]`)

export type TransactionHistoryProps = {
  scenarioId: string
  /** Host không có VPoint (GreenSM, user 2026-11-27 "trên GSM ko có tab vpoint"): ẩn thanh tab, chỉ danh sách ví. */
  hideTabs?: boolean
  /** LSGD là một tab của app (GSM Driver, ?nav=home): không nút quay lại, tiêu đề vẫn giữa. */
  tabRoot?: boolean
  /** Đề xuất PO 08/12 (TI-active e12e9c74 "cân nhắc display loại giao dịch dạng chip"): hàng chip Loại giao dịch dưới ô tìm kiếm, chọn một loại. */
  typeChips?: boolean
  /** Tab, per-tab search/filter and scroll to open with. */
  initial?: HistoryViewState
  walletRows: HistoryListRow[]
  vpointRows: HistoryListRow[]
  /** VPoint ledger behind vpointRows, for the shared Chi tiết. */
  vpointLedger?: VPointTxn[]
  /** Fixture tables (F22 "Bảng mẫu dòng") keep their own order instead of newest first. */
  keepOrder?: boolean
  /** Review states: skeleton · filtered to nothing · iOS keyboard already up. */
  loading?: boolean
  forceNoResults?: boolean
  /** PRD CC02/CC03: không truy vấn được lịch sử → Error State + Thử lại, không lẫn với "chưa có giao dịch".
   *  true / "system" = lỗi API · "network" = mất mạng · "timeout" = hệ thống phản hồi chậm (Teams 08/12 Mai Tấn Thành). */
  error?: boolean | HistoryLoadError
  keyboard?: boolean
  /** Host's own list instead of VPoint · Ví (Sinh lời). */
  feed?: HistoryFeed
  onBack: () => void
  /** Return true when the host opened its own Chi tiết; otherwise the shared one opens in place. */
  onOpen?: (row: HistoryListRow, view: HistoryViewState) => boolean | void
  toast?: (message: string) => void
}

export function TransactionHistory({ scenarioId, hideTabs = false, tabRoot = false, typeChips = false, initial, walletRows, vpointRows, vpointLedger = VPOINT_LEDGER, keepOrder = false, loading: loadingPreset = false, forceNoResults: noResultsPreset = false, error: errorPreset = false, keyboard = false, feed, onBack, onOpen, toast }: TransactionHistoryProps) {
  const [view, setView] = React.useState<HistoryViewState>(() => initial ?? historyViewState())
  /* Review presets (skeleton, filtered to nothing) hold until the viewer changes tab, search or filter. */
  const [dirty, setDirty] = React.useState(false)
  const loading = loadingPreset && !dirty
  const forceNoResults = noResultsPreset && !dirty
  /* Thử lại: the prototype has no backend, so a retry simply loads the rows (skeleton 1,2 s first, like F24 loading). */
  const [retrying, setRetrying] = React.useState(false)
  const [recovered, setRecovered] = React.useState(false)
  React.useEffect(() => { if (!retrying) return; const id = window.setTimeout(() => { setRetrying(false); setRecovered(true) }, 1200); return () => window.clearTimeout(id) }, [retrying])
  const error = errorPreset && !recovered && !retrying
  const [filterOpen, setFilterOpen] = React.useState(false)
  const [detail, setDetail] = React.useState<HistoryListRow | null>(null)
  /* Tab VPoint: no search (Teams 01/12/2026), so it never opens with the keyboard up. */
  const [keyboardVisible, setKeyboardVisible] = React.useState(keyboard && (!!feed || (initial?.tab ?? "wallet") !== "vpoint"))
  // A mounted history can change brand without remounting. Select a valid tab for the new feed.
  React.useEffect(() => {
    const tabs = feed?.tabs ?? HISTORY_TABS
    setView(current => tabs.some(item => item.value === current.tab) ? current : { ...current, tab: tabs[0]?.value ?? "wallet" })
  }, [feed])
  /* PO 08/12 TI-active 5708a13d + 67444291 — rule tab mặc định khi mở LSGD (ưu tiên từ trên xuống):
     1. deeplink / ngữ cảnh mở (?tab=…, thẻ VPoint → tab VPoint, thẻ VinPay / Sinh lời → tab VinPay) — truyền qua `initial`;
     2. không có ngữ cảnh → tab VinPay;
     3. tab được chọn chưa có giao dịch mà tab kia có → tự chuyển sang tab có dữ liệu (một lần, lúc mở; user bấm tab rồi thì thôi).
     Cả hai tab trống → giữ tab đã chọn, hiện "Chưa có giao dịch nào". */
  const autoTabDone = React.useRef(false)
  React.useEffect(() => {
    if (feed || autoTabDone.current || dirty || loadingPreset || errorPreset) return
    const rowsOf = (t: string) => t === "vpoint" ? vpointRows : walletRows
    const other = view.tab === "vpoint" ? "wallet" : "vpoint"
    if (!rowsOf(view.tab).length && rowsOf(other).length) { autoTabDone.current = true; setView(v => ({ ...v, tab: other })) }
  }, [feed, dirty, loadingPreset, errorPreset, view.tab, walletRows, vpointRows])
  const tab = view.tab
  /* Tab VPoint has no search and no Loại giao dịch / Nguồn: a query, types or source handed in for it are ignored. */
  const vpointTab = !feed && tab === "vpoint"
  const stored = view.byTab[tab] ?? blankTab()
  const query = vpointTab ? "" : stored.query
  const filters = vpointTab ? { ...stored.filters, types: [], source: "all" } : stored.filters
  /* Search waits for 3 characters and 300 ms of quiet (unchanged from F23). */
  const [term, setTerm] = React.useState(query.trim().length >= 3 ? query.trim() : "")
  React.useEffect(() => {
    const next = query.trim()
    if (!next) { setTerm(""); return }
    if (next.length < 3) return
    const id = window.setTimeout(() => setTerm(next), 300)
    return () => window.clearTimeout(id)
  }, [query])
  /* Reopen at the same scroll position (back from a Chi tiết). */
  const restoreScroll = React.useRef(view.scrollTop)
  React.useEffect(() => {
    if (detail || filterOpen || !restoreScroll.current) return
    scrollerOf(scenarioId)?.scrollTo(0, restoreScroll.current)
    restoreScroll.current = 0
  }, [detail, filterOpen, scenarioId])

  const patchTab = (patch: Partial<HistoryTabState>) => { setDirty(true); setView(v => ({ ...v, byTab: { ...v.byTab, [v.tab]: { ...(v.byTab[v.tab] ?? blankTab()), ...patch } } })) }
  const switchTab = (next: string) => { setDirty(true); setView(v => ({ ...v, tab: next })); setKeyboardVisible(false); scrollerOf(scenarioId)?.scrollTo(0, 0) }

  const tabRows = feed ? feed.rows.filter(t => feed.match(tab, t)) : (tab === "vpoint" ? vpointRows : walletRows).filter(t => historyRowMatch(tab as HistoryTab, [], t))
  /* PO 08/12 TI-active 0dee60e3: Loại giao dịch chỉ gồm dịch vụ có trên kênh hiện tại (VinClub / GSM User / GSM Driver), không liệt kê loại kênh không có.
     Prototype suy từ sổ giao dịch của kênh; bản thật lấy danh sách dịch vụ theo kênh từ cấu hình BE. */
  const typeTab = (feed?.headerFilter ? "wallet" : tab) as HistoryTab
  const channelRows = feed ? feed.rows : typeTab === "vpoint" ? vpointRows : walletRows
  const channelTypes = (HISTORY_TYPES[typeTab] ?? []).filter(o => channelRows.some(row => historyRowMatch(typeTab, [o.value], row)))
  const needle = fold(term)
  const visible = forceNoResults ? [] : tabRows.filter(t => {
    if (needle && !fold(`${t.title} ${t.recipient} ${t.provider ?? ""} ${t.period ?? ""} ${t.id} ${Math.abs(t.amount)} ${money(Math.abs(t.amount))} ${(t as { draft?: { note?: string } }).draft?.note ?? ""}`).includes(needle)) return false
    if (filters.status !== "all" && !filters.status.split("|").includes(t.status)) return false
    const [, m, y] = t.date.split("/")
    if (filters.month !== "all" && filters.month !== `${y}-${Number(m)}`) return false
    if (filters.source !== "all" && t.source !== "vpoint" && historyFundGroup(t.source) !== filters.source) return false
    return feed?.headerFilter ? historyRowMatch("wallet", filters.types, t) : feed ? true : historyRowMatch(tab as HistoryTab, filters.types, t)
  })
  if (!keepOrder) visible.sort((a, b) => timestamp(b) - timestamp(a))
  const groups = new Map<string, HistoryListRow[]>()
  for (const t of visible) { const label = monthLabel(t.date); groups.set(label, [...(groups.get(label) ?? []), t]) }

  const open = (row: HistoryListRow) => {
    const snapshot = { ...view, scrollTop: scrollerOf(scenarioId)?.scrollTop ?? 0 }
    setKeyboardVisible(false)
    if (onOpen?.(row, snapshot)) return
    restoreScroll.current = snapshot.scrollTop
    setDetail(row)
  }

  if (detail) return <HistoryRowDetail row={detail} vpointLedger={vpointLedger} scenarioId={scenarioId} onBack={() => setDetail(null)} toast={toast} />
  if (filterOpen) return <HistoryFilterPanel tab={feed?.headerFilter ? "wallet" : tab} typeOptions={channelTypes} sections={sectionsOf(tab, feed)} value={filters} scenarioId={scenarioId} onClose={() => setFilterOpen(false)} onApply={next => { patchTab({ filters: next }); setFilterOpen(false); restoreScroll.current = 0 }} />

  const hasData = tabRows.length > 0
  const active = filterCount(filters)
  const tools = (loading || retrying || hasData) && !error
  const filterButton = <IconButton icon={FilterIcon} label="Bộ lọc giao dịch" className="relative" onClick={() => { setKeyboardVisible(false); setFilterOpen(true) }}>
    {active > 0 && <BadgeIndicator data-filter-indicator type="dot" className="absolute right-[-2px] top-[-2px]" aria-label={`${active} nhóm bộ lọc đang áp dụng`} />}
  </IconButton>
  /* Lỗi tải: header (tiêu đề + back) và tab giữ nguyên để user biết đang ở LSGD; nút lọc trên header ẩn như ô tìm kiếm (không có gì để lọc). */
  return <HistoryFrame plainHeader hideBack={tabRoot} title={feed?.title ?? "Lịch sử giao dịch"} scenarioId={scenarioId} onBack={onBack} trailing={feed?.headerFilter && !error ? filterButton : undefined} onScroll={() => { if (keyboardVisible) setKeyboardVisible(false) }}
    tabs={<div data-history-tabs data-history-tab={tab}>
      {!hideTabs && <Tab className={cn(h.tabs, !feed?.headerFilter && (feed?.tabs ?? HISTORY_TABS).length === 2 && h.tabsFill, feed?.headerFilter && h.tabsHug)} variant="primary" size="40" activeTab={tab} onTabChange={switchTab} tabs={feed?.tabs ?? HISTORY_TABS} />}
      {tools && vpointTab && <div className={cn(h.tools, h.toolsRow)} data-history-tools="vpoint">
        <h2 className={h.toolsLabel}>{filters.month !== "all" ? monthLabel(`1/${filters.month.split("-")[1]}/${filters.month.split("-")[0]}`) : "Tất cả giao dịch"}</h2>
        {filterButton}
      </div>}
      {tools && !feed?.headerFilter && !vpointTab && <div className={h.tools} data-history-tools>
        <SearchBar aria-label="Tìm giao dịch" placeholder="Tìm kiếm giao dịch" value={query}
          onChange={value => patchTab({ query: value })}
          onClear={() => { patchTab({ query: "" }); setTerm("") }}
          onFocus={() => setKeyboardVisible(true)}
          onKeyDown={e => { if (e.key === "Escape") { patchTab({ query: "" }); setKeyboardVisible(false); e.currentTarget.blur() } else if (e.key === "Enter") setKeyboardVisible(false) }}
          trailing={filterButton} />
      </div>}
      {tools && typeChips && !feed && !vpointTab && <div className={h.typeChips} role="group" aria-label="Loại giao dịch" data-history-type-chips>
        {[{ label: "Tất cả", value: "all" }, ...channelTypes].map(o => <Chip key={o.value} size="sm" presentation="surface" selected={o.value === "all" ? !filters.types.length : filters.types.length === 1 && filters.types[0] === o.value} onClick={() => patchTab({ filters: { ...filters, types: o.value === "all" ? [] : [o.value] } })}>{o.label}</Chip>)}
      </div>}
    </div>}>
    {error ? <div className={h.empty} data-history-error><EmptyState emptyKind="load-error" title="Chưa tải được lịch sử giao dịch" description={LOAD_ERROR_COPY[loadErrorOf(errorPreset)]} actionLabel="Thử lại" actionProps={{ onClick: () => { setDirty(true); setRetrying(true) } }} /></div>
      : loading || retrying ? <div className={cn(h.list, h.loadingList)}>{Array.from({ length: 8 }, (_, i) => <div className={h.skeletonRow} key={i}><Skeleton width={48} height={48} className="rounded-14" /><div className={h.skeletonCopy}><Skeleton width={48} height={12} /><Skeleton width={120} height={12} /><Skeleton width={48} height={12} /></div><Skeleton width={32} height={12} /></div>)}</div>
      : !hasData ? <div className={h.empty}><EmptyState imageSrc="/vsp-dls/notifications/history-crystal-v1.webp" title="Chưa có giao dịch nào" description={feed?.emptyDescription ?? (tab === "vpoint" ? "Các giao dịch VPoint của bạn\nsẽ hiển thị tại đây" : "Các giao dịch của bạn trên VinPay\nsẽ hiển thị tại đây")} /></div>
      : !visible.length ? <div className={h.empty}><EmptyState imageSrc="/vsp-dls/notifications/history-crystal-v1.webp" title="Không tìm thấy giao dịch" description={query ? "Có thể bạn vừa nhập từ khoá chưa chính xác.\nThử tìm lại với từ khóa khác nhé" : "Thử điều chỉnh hoặc xóa bộ lọc bạn nhé"} actionLabel={!query ? "Điều chỉnh bộ lọc" : undefined} actionProps={{ onClick: () => setFilterOpen(true) }} /></div>
      : [...groups].map(([label, rows], index) => <React.Fragment key={label}><h3 className={h.monthTitle}>{label}</h3><div className={h.list} style={index < groups.size - 1 ? { paddingBottom: 0 } : undefined}>{rows.map(t => <HistoryTransactionRow key={t.id} t={t} onPress={() => open(t)} />)}</div></React.Fragment>)}
    {keyboardVisible && <HistoryKeyboard onKey={key => patchTab({ query: key === "delete" ? query.slice(0, -1) : query + key })} onSubmit={() => setKeyboardVisible(false)} onAccessory={() => toast?.("Bạn có thể nhập trực tiếp bằng bàn phím thiết bị")} />}
  </HistoryFrame>
}

const STATUS_OPTIONS = [{ id: "all", label: "Tất cả" }, { id: "success", label: "Thành công" }, { id: "pending", label: "Đang xử lý" }, { id: "failed", label: "Thất bại" }]

/** Bộ lọc of one tab. Ví: Thời gian · Loại giao dịch · Nguồn thanh toán · Trạng thái. VPoint: Thời gian · Trạng thái only
 *  (no Loại giao dịch: Teams 01/12/2026 "bên vpoint ko có search + type"). */
/** PRD SC_02 Nguồn thanh toán. */
const SOURCE_OPTIONS = [{ id: "all", label: "Tất cả" }, { id: "wallet", label: "Số dư ví" }, { id: "bank", label: "Ngân hàng liên kết" }, { id: "other", label: "Khác" }]

export function HistoryFilterPanel({ tab, sections = sectionsOf(tab), value, scenarioId, onApply, onClose, typeOptions }: { tab: string; sections?: FilterSection[]; typeOptions?: { label: string; value: string }[]; value: HistoryFilters; scenarioId: string; onApply: (filters: HistoryFilters) => void; onClose: () => void }) {
  /* Months after this one have no data yet: Disabled (F24-S03). */
  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth() + 1
  const [year, setYear] = React.useState(value.month !== "all" ? Number(value.month.split("-")[0]) : currentYear)
  const [month, setMonth] = React.useState(value.month)
  const [types, setTypes] = React.useState(value.types)
  /* PRD SC_02: Trạng thái và Nguồn thanh toán chọn 1 giá trị tại 1 thời điểm (bản cũ cho chọn nhiều trạng thái: "a|b"). */
  const [status, setStatus] = React.useState(value.status.includes("|") ? "all" : value.status)
  const [source, setSource] = React.useState(value.source ?? "all")
  const options = typeOptions ?? HISTORY_TYPES[tab as HistoryTab] ?? []
  const has = (s: FilterSection) => sections.includes(s)
  const next: HistoryFilters = { month: has("time") ? month : "all", types: has("types") ? types : [], source: has("source") ? source : "all", status: has("status") ? status : "all" }
  /* PRD: Xóa bộ lọc disable khi điều kiện lọc đang ở mặc định. */
  const isDefault = next.month === "all" && !next.types.length && next.source === "all" && next.status === "all"
  const reset = () => { setYear(currentYear); setMonth("all"); setTypes([]); setSource("all"); setStatus("all") }
  /* Selecting every type is the same as Tất cả. */
  const toggleType = (id: string, checked: boolean) => {
    if (id === "all") { setTypes([]); return }
    const next = checked ? [...types, id] : types.filter(t => t !== id)
    setTypes(next.length === options.length ? [] : next)
  }

  return <HistoryFrame close title="Bộ lọc giao dịch" scenarioId={scenarioId} onBack={onClose} footer={<div className={h.filterActions}>
    <Button motion="none" variant="secondary" disabled={isDefault} onClick={reset}>Xóa bộ lọc</Button>
    <Button motion="none" onClick={() => onApply(next)}>Xác nhận</Button>
  </div>}>
    {has("time") && <section className={h.filterSection}><h3>Thời gian</h3>
      <div className={h.calendarHead}><IconButton icon={ArrowLeft01Icon} label="Năm trước" onClick={() => setYear(year - 1)} /><span>Năm {year}</span><IconButton icon={ArrowRight01Icon} label="Năm sau" disabled={year >= currentYear} onClick={() => setYear(year + 1)} /></div>
      <div className={cn(h.options, h.months)}>{Array.from({ length: 12 }, (_, i) => <SelectBox className={h.option} key={i} selected={month === `${year}-${i + 1}`} disabled={year > currentYear || (year === currentYear && i + 1 > currentMonth)} onSelectedChange={checked => setMonth(checked ? `${year}-${i + 1}` : "all")}>Tháng {i + 1}</SelectBox>)}</div>
    </section>}
    {has("types") && <section className={h.filterSection} data-history-filter-types={tab}><h3>Loại giao dịch</h3>
      <div className={h.options}>{[{ value: "all", label: "Tất cả" }, ...options].map(o => <SelectBox className={h.option} key={o.value} selected={o.value === "all" ? !types.length : types.includes(o.value)} onSelectedChange={checked => toggleType(o.value, checked)}>{o.label}</SelectBox>)}</div>
    </section>}
    {has("source") && <section className={h.filterSection} data-history-filter-source><h3>Nguồn thanh toán</h3>
      <div className={h.options}>{SOURCE_OPTIONS.map(s => <SelectBox className={h.option} key={s.id} selected={source === s.id} onSelectedChange={checked => setSource(checked ? s.id : "all")}>{s.label}</SelectBox>)}</div>
    </section>}
    {has("status") && <section className={h.filterSection}><h3>Trạng thái</h3>
      <div className={h.options}>{STATUS_OPTIONS.map(s => <SelectBox className={h.option} key={s.id} selected={status === s.id} onSelectedChange={checked => setStatus(checked ? s.id : "all")}>{s.label}</SelectBox>)}</div>
    </section>}
  </HistoryFrame>
}

/** Chi tiết giao dịch of one row, on the shared receipt body. VPoint rows read the VPoint ledger; money rows their type's profile. */
/** Kết quả / Chi tiết giao dịch chưa có dữ liệu: skeleton khi đang tải, Empty state lỗi + Thử lại khi lỗi.
 *  Header (back + tiêu đề) luôn giữ để user quay lại được. Dùng chung cho LSGD và Kết quả / Chi tiết VAS (PO 08/12 VS-result-loan-failed). */
export function ReceiptLoadState({ scenarioId, onBack, error, onRetry, result = false }: { scenarioId: string; onBack: () => void; error?: HistoryLoadError; onRetry: () => void; result?: boolean }) {
  const title = result ? "Kết quả giao dịch" : "Chi tiết giao dịch"
  /* Kết quả chưa tải được thì không có footer Đóng → giữ nút quay lại làm lối ra. */
  if (error) return <HistoryFrame detail title={title} scenarioId={scenarioId} onBack={onBack}>
    <div className={h.empty} data-history-detail-error><EmptyState emptyKind="load-error" title="Chưa tải được giao dịch" description={LOAD_ERROR_COPY[error]} actionLabel="Thử lại" actionProps={{ onClick: onRetry }} /></div>
  </HistoryFrame>
  return <HistoryFrame detail title={title} scenarioId={scenarioId} onBack={onBack}>
    <div role="status" aria-label={`Đang tải ${title.toLowerCase()}`} data-history-detail-loading className="flex flex-col items-center gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)]">
      <Skeleton variant="circle" width={56} height={56} /><Skeleton width={160} height={16} /><Skeleton width={200} height={28} />
      <div className="flex w-full flex-col gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-section-gap)]">{Array.from({ length: 5 }, (_, i) => <div key={i} className="flex justify-between"><Skeleton width={96} height={14} /><Skeleton width={120} height={14} /></div>)}</div>
    </div>
  </HistoryFrame>
}

export function HistoryRowDetail({ row, vpointLedger = VPOINT_LEDGER, scenarioId, onBack, toast, loading: loadingPreset = false, error: errorPreset }: { row: HistoryListRow; vpointLedger?: VPointTxn[]; scenarioId: string; onBack: () => void; toast?: (message: string) => void
  /** Review states of Chi tiết giao dịch (Teams 08/12 Mai Tấn Thành "Loading · Failed to load · Timeout"): skeleton, or the error with Thử lại.
   *  Header (back + "Chi tiết giao dịch") stays in every state, so the user can always go back to the list. */
  loading?: boolean; error?: HistoryLoadError }) {
  const [retrying, setRetrying] = React.useState(false), [recovered, setRecovered] = React.useState(false)
  React.useEffect(() => { if (!retrying) return; const id = window.setTimeout(() => { setRetrying(false); setRecovered(true) }, 1200); return () => window.clearTimeout(id) }, [retrying])
  const failed = !!errorPreset && !recovered && !retrying, busy = (loadingPreset && !recovered) || retrying
  const vp = row.source === "vpoint" ? vpointLedger.find(t => t.id === row.id) : undefined
  const openSupport = useSupportRequest()
  /* cùng cách chọn mẫu như Chi tiết ví (screens.tsx historical): hoá đơn → BILL_DETAIL (ví ↓ nhà cung cấp) */
  const profile = row.type === "bill" || (!row.type && /ho[áa] đơn|dịch vụ/i.test(`${row.title} ${row.recipient}`)) ? BILL_DETAIL : historyDetailSource(row.type ?? `${row.title} ${row.recipient}`)
  const art = row.art || TYPE_ART[row.type ?? ""] || profile.hero
  const glyph = row.image ? undefined : typeOfRow(row) /* Huy 15/12 "đồ ăn sao icon kì": dòng có ảnh dịch vụ (GSM) → chi tiết dùng đúng ảnh của dòng, như HistoryTransactionRow */
  const data: TransactionDetailData = vp ? vpointDetailData(vp) : {
    hero: glyph ? <TypeGlyph type={glyph} size={56} /> : <HistoryAsset file={row.image ?? art} size={56} />,
    service: row.type === "bill" ? "Thanh toán dịch vụ" : profile.title, amount: row.amount, incoming: row.amount > 0, status: row.status, id: row.id,
    time: `${row.time ?? "11:15"} • ${row.date}`,
    /* Huy 15/12 "xem lại history để hiểu a->b": bên gửi ↓ bên nhận theo mẫu của loại giao dịch (receipt-profiles), đối tác lấy từ dòng — cùng logic Chi tiết ví */
    parties: historyParties(profile, row).map(([name, description, file]) => ({ name, description, art: <HistoryAsset file={file} size={44} /> })), /* ảnh bên nhận = ảnh dịch vụ nền trong của mẫu (không dùng ảnh dòng GSM có đĩa xám — Huy 15/12 "sao có cái xám xám trong circle") */
  }
  const copy = async () => { try { await navigator.clipboard.writeText(row.id); toast?.("Đã sao chép mã giao dịch") } catch { toast?.("Bạn có thể sao chép mã giao dịch hiển thị trên màn hình") } }
  if (failed || busy) return <ReceiptLoadState scenarioId={scenarioId} onBack={onBack} error={failed ? errorPreset : undefined} onRetry={() => setRetrying(true)} />
  return <HistoryFrame detail title="Chi tiết giao dịch" scenarioId={scenarioId} onBack={onBack}>
    <TransactionDetailBody d={data} onCopy={copy} onSupport={() => vp ? toast?.("Hỗ trợ giao dịch VPoint: gọi 1900 232389") : openSupport({ kind: row.type ?? `${row.title} ${row.recipient}`, id: row.id })} />
  </HistoryFrame>
}
