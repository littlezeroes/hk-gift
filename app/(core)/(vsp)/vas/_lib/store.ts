"use client"
import { isFlowPreview } from "@registry/lib/flow-preview"

/**
 * VAS session store (sessionStorage, SSR-safe) + the rule "URL wins over stored state".
 *
 * What a screen shows:
 *   catalog URL (no `live=1`, nothing tapped yet) → the PRESET of its `?state=` — fixtures only, deterministic.
 *   after a tap (`live=1`, router.set(), or any store action) → the STORE.
 * VasScreen seeds the store with the preset when a catalog URL opens, so a flow started from any catalog state
 * continues from exactly what was on screen. Server render and first client render use the same snapshot
 * (useSyncExternalStore), so there is no hydration mismatch.
 *
 * Read (hooks)
 *   useSavedBills()   → SavedBill[]   bills with a debt first
 *   useSavedPhones()  → SavedPhone[]  most recently used first
 *   useSavedBill(id)  → SavedBill | undefined
 *   useTx()           → TxContext     `?tx=<id>` matching the stored transaction → that one;
 *                                     otherwise the fixture of `?kind=` + `?status=` (+ `?saved=`)
 *   useVasStore()     → whole VasState (rarely needed)
 * Presets (pure)
 *   presetBills(state) · presetPhones(state) · defaultTx(kind, status, saved?)
 * Write (plain functions, callable from event handlers)
 *   vasStore.saveBill(bill) · renameBill(id, nickname) · deleteBill(id) · checkBill(id) → "due" | "no-due" | "rate-limit"
 *           · clearBillDue(key) · markBillPending(key)
 *   vasStore.savePhone(phone, carrierId, nickname?) · renamePhone(id, nickname) · deletePhone(id) · touchPhone(phone)
 *   vasStore.setTx(tx) · patchTx(patch)
 *   vasStore.flash(toast) · takeFlash()      toast for the NEXT screen (delete → list)
 *   vasStore.seed(partial) · reset()
 *   createTx(draft, status?) builds a TxContext from a PaymentDraft (ids, time, totals).
 *   Nicknames are trimmed, cut at 35 chars; an empty nickname removes it (PRD).
 */

import { useEffect, useMemo, useSyncExternalStore } from "react"
import {
  NICKNAME_MAX, SAVED_BILLS, SAVED_PHONES, WALLET, billDue, billKey, dataPackageName, dataPackagesOf, salePrice, defaultFee, detectCarrier, digitsOf,
  feeTotal, getCarrier, getProvider, getService, totalOf,
  type FeeKind, type SavedBill, type SavedPhone, type ServiceId, type TxKind, type TxStatus,
} from "./data"
import { markInteracted, useInteracted, useVasParams } from "./nav"

/* ── Types ─────────────────────────────────────────────────────────────── */

/** What a screen hands to the confirmation sheet. */
export interface PaymentDraft {
  service: ServiceId
  /** Promotion is supplied by the service; the review fixture is explicitly selected by URL. */
  discount?:number
  promotionCode?:string
  /** Amount before fees. */
  amount: number
  /** Bills / loans. */
  providerId?: string
  customerCode?: string
  customerName?: string
  /** Bills: labels of the periods this payment settles ("Tháng 11/2025"…), newest first. Bill page › Lịch sử thanh toán shows them. */
  periods?: string[]
  /** Label of the code row: "Mã khách hàng" (default) · "Mã hợp đồng" · "Số CCCD/CMND". */
  codeLabel?: string
  /** Topup / data / card. */
  carrierId?: string
  phone?: string
  /** Data package name ("1,2 GB · 1 ngày"). */
  packageName?: string
  /** The bill / phone is already in the saved list (result hides the "Lưu" card). */
  saved?: boolean
  /** Fee variant when the URL has no `?fee=`. Default: defaultFee(kind). */
  fee?: FeeKind
  /** "flat" = rows + fee rows (Figma 29422…29504) · "grouped" = "Chi tiết giao dịch" + "Thông tin giao dịch" (29742). */
  layout?: "flat" | "grouped"
  /** Where "Thanh toán lại" / "Nạp thêm" on result and detail returns to (path + query). */
  back?: string
  /** Payment source id (core-wallet SOURCES: wallet · bank · vietinbank · earn). Default wallet. */
  source?: string
}

/** The transaction that travels from the confirmation sheet to /vas/result and /vas/tx-detail. */
export interface TxContext {
  id: string
  kind: TxKind
  service: ServiceId
  status: TxStatus
  amount: number
  fee: FeeKind
  discount?:number
  promotionCode?:string
  feeTotal: number
  total: number
  /** Receiving party: provider name (bill / loan) or carrier name (topup / data / card). */
  partyName: string
  partyLogo: string | null
  /** Second line under the party: customer code or phone number. Empty for card. */
  partyDetail: string
  providerId?: string
  carrierId?: string
  customerCode?: string
  customerName?: string
  /** Bills: periods settled by this payment (from the draft), newest first. */
  periods?: string[]
  phone?: string
  packageName?: string
  /** Already saved before this payment. */
  saved: boolean
  /** "Mã giao dịch". */
  code: string
  /** "09:41 • 16/11/2025". */
  time: string
  balanceAfter: number
  /** Card only (success): the bought card. */
  cardCode?: string
  cardSerial?: string
  /** Mua mã thẻ: hạn sử dụng của mã nạp (dữ liệu mẫu). */
  cardExpiry?: string
  back?: string
  /** Payment source id (default wallet): the detail shows the bank + last digits when it is a bank. */
  source?: string
}

export interface FlashToast { type: "success" | "error" | "default"; title: string }

export interface VasState {
  balance: number
  transactions: TxContext[]
  bills: SavedBill[]
  phones: SavedPhone[]
  tx: TxContext | null
  flash: FlashToast | null
}

/* ── Presets ───────────────────────────────────────────────────────────── */

const NICK_BILL = "Nhà Quận 1"
const NICK_PHONE = "Huy Kiều"
const unchecked = (bills: SavedBill[]): SavedBill[] => bills.map(bill => ({ ...bill, check: "unchecked", nickname: undefined }))
const first = (bills: SavedBill[], patch: Partial<SavedBill>): SavedBill[] => bills.map((bill, index) => (index === 0 ? { ...bill, ...patch } : bill))

/**
 * Saved bills of a catalog `?state=` (any screen):
 *   (none) · due                                   #1 checked "Cần thanh toán 1.250.000đ", the rest "Kiểm tra"
 *   bill-tab · due-nickname                        same + #1 nickname "Nhà Quận 1"
 *   unchecked · rate-limit · no-due · delete · nickname-empty · nickname-error · nickname-filled   all "Kiểm tra"
 *   renamed · no-due-nickname · nickname-saved     all "Kiểm tra", #1 nickname "Nhà Quận 1"
 *   deleted                                        2 bills left
 *   empty-bill · add-sheet · empty-saved           none
 *   pending                                        #1 "Đang xử lý" + nickname "Nhà Quận 1" (a payment is processing: card locked)
 *   rate-locked                                    all "Kiểm tra", #4 locked (after the rate-limit dialog)
 *   check-error                                    all "Kiểm tra", #2 answers a provider error
 *   paid                                           #1 paid just now: back to "Kiểm tra" (debt cache dropped)
 *   history · history-all · history-empty          #1 checked "Không nợ cước" (bill page › Lịch sử thanh toán: 3 newest + Xem tất cả /
 *                                                  the full list sheet open / no payment yet)
 */
export function presetBills(state: string | null): SavedBill[] {
  switch (state) {
    case "bill-tab": case "due-nickname": return first(SAVED_BILLS, { nickname: NICK_BILL })
    case "unchecked": case "rate-limit": case "no-due": case "delete": case "delete-fail": case "nickname-empty": case "nickname-error": case "nickname-filled": case "nickname-fail": return unchecked(SAVED_BILLS)
    case "renamed": case "no-due-nickname": case "nickname-saved": case "nickname-clear": return first(unchecked(SAVED_BILLS), { nickname: NICK_BILL })
    case "pending": return first(SAVED_BILLS, { check: "pending", nickname: NICK_BILL })
    case "rate-locked": return unchecked(SAVED_BILLS).map(bill => (bill.checkResult === "rate-limit" ? { ...bill, locked: true } : bill))
    case "check-error": return unchecked(SAVED_BILLS).map(bill => (bill.id === "2" ? { ...bill, checkResult: "error" } : bill))
    case "paid": return first(SAVED_BILLS, { check: "unchecked", checkResult: "no-due", periods: [] })
    case "history": case "history-all": case "history-empty": return first(SAVED_BILLS, { check: "no-due", checkResult: "no-due", periods: [] })
    case "deleted": return unchecked(SAVED_BILLS).slice(1, 3)
    case "empty-bill": case "add-sheet": case "empty-saved": return []
    default: return SAVED_BILLS
  }
}

/**
 * Saved phones of a catalog `?state=`:
 *   (default)                     5 numbers
 *   phone-renamed-toast           #1 nickname "Huy Kiều"
 *   phone-deleted                 4 numbers
 *   empty-phone · empty-saved · autofill   none
 */
export function presetPhones(state: string | null): SavedPhone[] {
  switch (state) {
    case "phone-renamed-toast": return SAVED_PHONES.map((phone, index) => (index === 0 ? { ...phone, nickname: NICK_PHONE } : phone))
    case "phone-deleted": return SAVED_PHONES.slice(1)
    case "empty-phone": case "empty-saved": case "autofill": return []
    default: return SAVED_PHONES
  }
}

/**
 * VAS transactions of a catalog `?state=` (the session ledger that /vas/tx-detail reads by `?tx=`):
 *   history · history-all   5 successful payments of saved bill #1 (BILL_HISTORY_SAMPLE), so the bill page shows the 3 newest
 *                           + "Xem tất cả" (history) or the full-list sheet (history-all)
 *   (others)                none
 */
export function presetTransactions(state: string | null): TxContext[] {
  return state === "history" || state === "history-all" ? billHistorySample() : []
}

/** DỮ LIỆU MẪU (fixture, không phải dữ liệu thật) — Lịch sử thanh toán của hóa đơn đã lưu #1 (EVN · PE0123456789).
 *  Tự chốt 01/12, user cho phép: đủ 5 lần để thấy "Xem tất cả" (màn chỉ hiện 3 lần gần nhất). Lần mới nhất = defaultTx("bill",
 *  "success") (cùng id / giờ / số tiền với /vas/tx-detail?kind=bill&status=success); một lần có ưu đãi để thấy số tiền trên dòng
 *  = tổng đã trả (gồm phí, trừ ưu đãi). Cố ý không theo thứ tự: useBillHistory tự sắp mới nhất trước. */
function billHistorySample(): TxContext[] {
  const pay = (id: string, time: string, periods: [string, number][], discount = 0) => {
    const draft: PaymentDraft = { ...DEFAULT_DRAFT.bill, saved: true, amount: periods.reduce((sum, [, amount]) => sum + amount, 0), discount, periods: periods.map(([label]) => label) }
    return txFrom(draft, "success", defaultFee("bill"), id, time, WALLET.balance)
  }
  return [
    pay("FT25071207301184", "07:30 • 12/07/2025", [["Tháng 6/2025", 640_000]]),
    defaultTx("bill", "success", true),
    pay("FT25081820150372", "20:15 • 18/08/2025", [["Tháng 7/2025", 820_000]], 20_000),
    pay("FT25051408020915", "08:02 • 14/05/2025", [["Tháng 4/2025", 455_000]]),
    pay("FT25061521050548", "21:05 • 15/06/2025", [["Tháng 5/2025", 580_000]]),
  ]
}

/** "HH:MM • DD/MM/YYYY" → sortable "YYYYMMDDHHMM" (payment time of a VAS transaction). */
function timeKey(time: string): string {
  const match = /^(\d{2}):(\d{2}) • (\d{2})\/(\d{2})\/(\d{4})$/.exec(time)
  return match ? `${match[5]}${match[4]}${match[3]}${match[1]}${match[2]}` : ""
}

const FIXED_TIME = "09:41 • 16/11/2025"

function partyOf(draft: PaymentDraft): Pick<TxContext, "partyName" | "partyLogo" | "partyDetail"> {
  const kind = getService(draft.service).kind
  if (kind === "bill" || kind === "loan") {
    const provider = getProvider(draft.providerId)
    return { partyName: provider?.name ?? "", partyLogo: provider?.logo ?? null, partyDetail: draft.customerCode ?? "" }
  }
  const carrier = getCarrier(draft.carrierId)
  return { partyName: carrier?.name ?? "", partyLogo: carrier?.logo ?? null, partyDetail: kind === "card" ? "" : draft.phone ?? "" }
}

export function payableTotal(draft:PaymentDraft,fee:FeeKind){return Math.max(0,totalOf(getService(draft.service).kind,draft.amount,fee)-Math.min(Math.max(0,draft.discount||0),draft.amount))}

function txFrom(draft: PaymentDraft, status: TxStatus, fee: FeeKind, id: string, time: string, balance: number): TxContext {
  const kind = getService(draft.service).kind
  const total = payableTotal(draft,fee)
  return {
    id, kind, service: draft.service, status, amount: draft.amount, discount:draft.discount,promotionCode:draft.promotionCode,fee, feeTotal: feeTotal(kind, draft.amount, fee), total, ...partyOf(draft),
    providerId: draft.providerId, carrierId: draft.carrierId, customerCode: draft.customerCode, customerName: draft.customerName, periods: draft.periods, phone: draft.phone,
    packageName: draft.packageName, saved: !!draft.saved, source: draft.source, code: `VAS${id}`, time, balanceAfter: status === "failed" || (draft.source ?? "wallet") !== "wallet" ? balance : balance - total,
    ...(kind === "card" && status === "success" ? { cardCode: "5139 2204 7718 630", cardSerial: "10004871236650", cardExpiry: "31/12/2027" } : {}),
    back: draft.back,
  }
}

/** Draft each kind shows when a catalog URL opens result / detail (or a confirmation sheet) with no context. */
export const DEFAULT_DRAFT: Record<TxKind, PaymentDraft> = {
  bill: { service: "electric", amount: billDue(SAVED_BILLS[0]), providerId: "evn", customerCode: SAVED_BILLS[0].code, customerName: SAVED_BILLS[0].customerName, periods: SAVED_BILLS[0].periods.map(period => period.label), back: "/vas/bill-detail?id=1&state=due" },
  topup: { service: "topup", amount: 50_000, carrierId: "mobifone", phone: "0939399222", back: "/vas/topup?state=prefilled" },
  data: { service: "data", amount: salePrice(dataPackagesOf("viettel")[0].price), carrierId: "viettel", phone: WALLET.phone, packageName: dataPackageName(dataPackagesOf("viettel")[0]), back: "/vas/data?state=autofill" },
  card: { service: "card", amount: 50_000, carrierId: "viettel", back: "/vas/card?state=default" },
  loan: { service: "loan", amount: 240_000, providerId: "fe-credit", customerCode: "ABCDEFG", customerName: "NGUYEN VAN A", codeLabel: "Mã hợp đồng", back: "/vas/bill/input?type=loan&provider=fe-credit&method=contract" },
}

/** Fixture transaction of `?kind=` + `?status=` (+ `?saved=1`). Same numbers as the screens before it. */
export function defaultTx(kind: TxKind, status: TxStatus, saved = false): TxContext {
  const draft = { ...DEFAULT_DRAFT[kind], saved }
  return txFrom(draft, status, draft.fee ?? defaultFee(kind), "FT25111609410023", FIXED_TIME, WALLET.balance)
}

/** Transaction of a real tap-through: new id, current time. Call from an event handler only. */
export function createTx(draft: PaymentDraft, options?: { status?: TxStatus; fee?: FeeKind; balance?: number }): TxContext {
  const now = new Date()
  const two = (value: number) => String(value).padStart(2, "0")
  /* Same shape as Core Payment ids ("FT26111109428831"): FT + yyMMddHHmmss + 2 digits, one line on the receipt. */
  const id = `FT${String(now.getFullYear()).slice(2)}${two(now.getMonth() + 1)}${two(now.getDate())}${two(now.getHours())}${two(now.getMinutes())}${two(now.getSeconds())}${two(Math.floor(now.getMilliseconds() / 10))}`
  const time = `${two(now.getHours())}:${two(now.getMinutes())} • ${two(now.getDate())}/${two(now.getMonth() + 1)}/${now.getFullYear()}`
  const kind = getService(draft.service).kind
  return txFrom(draft, options?.status ?? "success", options?.fee ?? draft.fee ?? defaultFee(kind), id, time, options?.balance ?? WALLET.balance)
}

/* ── Store ─────────────────────────────────────────────────────────────── */

const KEY = "vsp-vas-store-v1"
const DEFAULT_STATE: VasState = { balance: WALLET.balance, transactions: [], bills: SAVED_BILLS, phones: SAVED_PHONES, tx: null, flash: null }
let memory: VasState = DEFAULT_STATE
let loaded = false
const listeners = new Set<() => void>()

function read(): VasState {
  if (!loaded && typeof window !== "undefined") {
    loaded = true
    try { const raw = window.sessionStorage.getItem(KEY); if (raw) memory = { ...DEFAULT_STATE, ...(JSON.parse(raw) as Partial<VasState>) } } catch { /* storage blocked: stay in memory */ }
  }
  return memory
}

function write(next: VasState) {
  memory = next
  loaded = true
  try { window.sessionStorage.setItem(KEY, JSON.stringify(next)) } catch { /* storage blocked: stay in memory */ }
  listeners.forEach(listener => listener())
}

function update(patch: Partial<VasState>) {
  markInteracted()
  write({ ...read(), ...patch })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

const cleanNickname = (value: string | undefined) => (value ?? "").trim().slice(0, NICKNAME_MAX) || undefined
/** PRD: bills with a debt first; keep the saved order otherwise. */
const sortBills = (bills: SavedBill[]) => [...bills].sort((a, b) => Number(b.check === "due") - Number(a.check === "due"))

export const vasStore = {
  get: read,

  /** Add (or refresh) a bill at the top of the list. Identity = type + provider + code. */
  saveBill(bill: SavedBill) {
    const key = billKey(bill)
    update({ bills: [{ ...bill, nickname: cleanNickname(bill.nickname) }, ...read().bills.filter(item => billKey(item) !== key)] })
  },
  renameBill(id: string, nickname: string) {
    update({ bills: read().bills.map(bill => (bill.id === id ? { ...bill, nickname: cleanNickname(nickname) } : bill)) })
  },
  deleteBill(id: string) {
    update({ bills: read().bills.filter(bill => bill.id !== id) })
  },
  /** "Kiểm tra": marks the bill and returns what the caller must show (detail · "Chưa có hóa đơn" dialog · rate-limit dialog). */
  checkBill(id: string): SavedBill["checkResult"] {
    const bill = read().bills.find(item => item.id === id)
    if (!bill) return "no-due"
    const result = bill.checkResult
    /* Rate limit: "Kiểm tra" stays locked for z minutes (prototype: the rest of the session). Provider error: nothing changes. */
    if (result === "rate-limit") update({ bills: read().bills.map(item => (item.id === id ? { ...item, locked: true } : item)) })
    else if (result !== "error") update({ bills: read().bills.map(item => (item.id === id ? { ...item, check: result } : item)) })
    return result
  },
  /** Payment succeeded: the debt cache is dropped and the card goes back to "Kiểm tra". Failed / processing keep it. */
  clearBillDue(key: string) {
    update({ bills: read().bills.map(bill => (billKey(bill) === key ? { ...bill, check: "unchecked", checkResult: "no-due", periods: [] } : bill)) })
  },

  /** Payment ended "processing": the card shows "Đang xử lý" and cannot be paid again until it settles (PRD State 4). */
  markBillPending(key: string) {
    update({ bills: read().bills.map(bill => (billKey(bill) === key ? { ...bill, check: "pending" } : bill)) })
  },

  /** Save a phone number (no duplicate), most recent first. */
  savePhone(phone: string, carrierId?: string, nickname?: string) {
    const digits = digitsOf(phone)
    const existing = read().phones.find(item => item.phone === digits)
    const carrier = carrierId ?? existing?.carrierId ?? detectCarrier(digits).carrier?.id ?? ""
    const item: SavedPhone = { id: existing?.id ?? `p-${digits}`, phone: digits, carrierId: carrier, nickname: cleanNickname(nickname ?? existing?.nickname) }
    update({ phones: [item, ...read().phones.filter(other => other.phone !== digits)] })
  },
  renamePhone(id: string, nickname: string) {
    update({ phones: read().phones.map(phone => (phone.id === id ? { ...phone, nickname: cleanNickname(nickname) } : phone)) })
  },
  deletePhone(id: string) {
    update({ phones: read().phones.filter(phone => phone.id !== id) })
  },
  /** A saved number was just used: move it to the front (list and chips share this order). */
  touchPhone(phone: string) {
    const digits = digitsOf(phone)
    const item = read().phones.find(other => other.phone === digits)
    if (item) update({ phones: [item, ...read().phones.filter(other => other.phone !== digits)] })
  },

  setTx(tx: TxContext | null) {
    const state=read()
    if(!tx){update({tx:null});return}
    if(state.transactions.some(item=>item.id===tx.id))return
    update({tx,transactions:[tx,...state.transactions],balance:tx.status==="failed"||(tx.source??"wallet")!=="wallet"?state.balance:Math.max(0,state.balance-tx.total)})
  },
  patchTx(patch: Partial<TxContext>) { const tx = read().tx; if (tx) update({ tx: { ...tx, ...patch } }) },

  /** Toast shown once by the next VasScreen that mounts (e.g. delete bill → back to the list). */
  flash(toast: FlashToast) { update({ flash: toast }) },
  takeFlash(): FlashToast | null {
    const toast = read().flash
    if (toast) write({ ...read(), flash: null })
    return toast
  },

  /** Replace part of the store without counting as a user interaction (used by VasScreen for catalog presets). */
  seed(partial: Partial<VasState>) { write({ ...read(), ...partial }) },
  reset() { write(DEFAULT_STATE) },
}

/* ── Hooks ─────────────────────────────────────────────────────────────── */

export function useVasStore(): VasState {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_STATE)
}

/** true while the screen must show the fixed preset of its catalog URL. */
export function usePresetMode(): boolean {
  const { live } = useVasParams()
  const interacted = useInteracted()
  return !live && !interacted
}

export function useSavedBills(): SavedBill[] {
  const { state } = useVasParams()
  const preset = usePresetMode()
  const stored = useVasStore().bills
  return useMemo(() => sortBills(preset ? presetBills(state) : stored), [preset, state, stored])
}

export function useSavedPhones(): SavedPhone[] {
  const { state } = useVasParams()
  const preset = usePresetMode()
  const stored = useVasStore().phones
  return useMemo(() => (preset ? presetPhones(state) : stored), [preset, state, stored])
}

export function useSavedBill(id: string | null | undefined): SavedBill | undefined {
  const bills = useSavedBills()
  return useMemo(() => bills.find(bill => bill.id === id), [bills, id])
}

/** Successful payments of one bill (same service + provider + code), newest first: the shared VAS ledger (session store,
 *  whose ids are also written to the VinPay wallet ledger), or the preset of the catalog `?state=`. */
export function useBillHistory(bill: Pick<SavedBill, "service" | "providerId" | "code"> | undefined): TxContext[] {
  const { state } = useVasParams()
  const preset = usePresetMode()
  const stored = useVasStore().transactions
  return useMemo(() => {
    if (!bill) return []
    const key = billKey(bill)
    return (preset ? presetTransactions(state) : stored).filter(tx => tx.status === "success" && !!tx.providerId && !!tx.customerCode
      && billKey({ service: tx.service as SavedBill["service"], providerId: tx.providerId, code: tx.customerCode }) === key)
      /* Tự chốt 01/12, user cho phép: newest payment date first. */
      .sort((a, b) => timeKey(b.time).localeCompare(timeKey(a.time)))
  }, [bill, preset, state, stored])
}

const KINDS: readonly TxKind[] = ["bill", "topup", "data", "card", "loan"]
const STATUSES: readonly TxStatus[] = ["success", "processing", "failed"]

/** Transaction for /vas/result and /vas/tx-detail. URL `kind` / `status` / `saved` always win. */
export function useTx(): TxContext {
  const params = useVasParams()
  const account = useVasStore()
  const stored = account.transactions.find(tx => tx.id === params.get("tx")) ?? account.tx
  const kind = params.oneOf("kind", KINDS, "bill")
  const status = params.oneOf("status", STATUSES, "success")
  const id = params.get("tx")
  const saved = params.has("saved") ? params.get("saved") === "1" : null
  return useMemo(() => {
    const base = id && stored && stored.id === id && stored.kind === kind ? stored : defaultTx(kind, status)
    const balance = base.balanceAfter + (base.status === "failed" ? 0 : base.total)
    return { ...base, status, saved: saved ?? base.saved, balanceAfter: status === "failed" ? balance : balance - base.total, ...(status === "success" ? {} : { cardCode: undefined, cardSerial: undefined, cardExpiry: undefined }) }
  }, [id, stored, kind, status, saved])
}

/** Called by VasScreen: a catalog URL (re)starts the store from its preset so tapping continues from what is shown. */
export function useVasSeed() {
  const { live, state } = useVasParams()
  useEffect(() => {
    if (live || isFlowPreview()) return
    vasStore.seed({ balance: WALLET.balance, transactions: presetTransactions(state), bills: presetBills(state), phones: presetPhones(state), tx: null, flash: null })
    /* Seed once per opened URL; later `state` changes on the same page are user interactions. */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
