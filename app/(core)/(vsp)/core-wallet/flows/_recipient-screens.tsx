"use client"

import { ServiceArtwork } from "@vsp/design-system/components/composite/service-artwork/service-artwork"
import { CancelCircleSolidIcon } from "@core/components/ui/dls-icons"
import * as React from "react"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { AiMagicIcon, ArrowDown01Icon, ArrowUp01Icon, Camera01Icon, CellularNetworkIcon, ContactBookIcon, FaceIdIcon, Image01Icon, Loading03Icon, Notification01Icon, RefreshIcon, Search01Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { CoreSearchBar as SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { WalletSection as Section, Section as PlainSection } from "@vsp/design-system/components/composite/section/section"
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Phone, Footer, ContentSection, Button, Identity, ContactIdentity, PasteAction, Notice, Sheet } from "./_ui"
import { BANKS, PEOPLE } from "./_model"
import { BankLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo"
import { HistoryKeyboard } from "./_history-keyboard"
import type { ScreenProps } from "./_types"
import { SystemShareSheet } from "./_system-share"
import { IosSettingsArtwork, SystemAlert } from "./_ios-native"

const normalize = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/\s/g, "")
/** Per-character fold (1 char → 1 char) so a match index in the folded string is the same index in the original name. */
const foldChar = (c: string) => c.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().charAt(0) || c

/** Figma 40027148:47204: phần chữ khớp từ khoá tô màu (cùng token với "Xem thêm"). */
function Highlight({ text, query }: { text: string; query: string }) {
  const q = [...query.trim()].map(foldChar).join("")
  const folded = [...text].map(foldChar).join("")
  const at = q ? folded.indexOf(q) : -1
  if (at < 0) return <>{text}</>
  const chars = [...text]
  return <>{chars.slice(0, at).join("")}<span className="text-foreground-success">{chars.slice(at, at + q.length).join("")}</span>{chars.slice(at + q.length).join("")}</>
}

/** Figma skeleton row (40027734:212399): 44 circle + two bars, rows stacked like ItemList (no gap). Shared by recipient + bank search. */
function LoadingRows({ count = 2 }: { count?: number }) {
  return <div className="flex flex-col" role="status" aria-label="Đang tải danh sách">{Array.from({ length: count }, (_, i) => <div className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-md)]" key={i}><Skeleton variant="circle" width={44} height={44} /><div className="flex flex-col gap-[var(--vp-space-stack-sm)]"><Skeleton width={140} height={20} /><Skeleton width={226} height={20} /></div></div>)}</div>
}

/** Figma [VSP] Section v2 as list: title (+ suffix action) and ItemList rows stacked with no extra gap (68px rows). */
function ListSection({ title, action, expanded, onAction, children }: { title?: string; action?: string; expanded?: boolean; onAction?: () => void; children: React.ReactNode }) {
  return <Section variant="page" data-list-title={title} title={title} action={action} onAction={onAction} actionIcon={action ? <Icon icon={expanded ? ArrowUp01Icon : ArrowDown01Icon} size={20} /> : undefined} paddingTop paddingBottom={false} className="pb-[var(--vp-space-card-padding)]" contentClassName="gap-0">{children}</Section>
}

type Person = { name: string; phone: string; contactName?: string }
/** Recent-recipient fixtures mirror Figma's three collapsed / nine expanded rows. */
const RECENT_PEOPLE: Person[] = [
  ...["Phạm Minh Nhật", "Cường Cao", "Trần Thị Thu Thảo", "Nguyễn Văn A", "Nguyễn Văn An", "Minh Anh"].map(name => PEOPLE.find(person => person.name === name)!),
  { name: "Nguyễn Thị Mai", phone: "0908 123 456" },
  { name: "Đặng Hoàng Nam", phone: "0917 234 567" },
  { name: "Vũ Tuấn Anh", phone: "0936 345 678" },
]

/** One recipient row for every list on this screen (recent, contacts, search): no chevron, phone as Body/S. */
function PersonRow({ person, onPress, suffix, query }: { person: Person; onPress?: () => void; suffix?: React.ReactNode; query?: string }) {
  /* DLS ItemListItem types label as string; the highlighted name is still plain inline text (Figma 40027148:47204). */
  const label = query ? <Highlight text={person.name} query={query} /> as unknown as string : person.name
  return <ItemListItem label={label} subtitle={person.phone.replace(/\s/g, "")} prefix={<ContactIdentity name={person.name} />} suffix={suffix} onPress={onPress} />
}

/** Danh bạ trên thiết bị chưa dùng VinPay (Figma 40027148:47364 / 47582 "Chưa dùng V-Smart"). */
const NON_USERS: Person[] = [{ name: "A Chiến", phone: "0985 351 127" }, { name: "Phương Vũ", phone: "0934 789 125" }, { name: "Chi Sương", phone: "0908 882 435" }]
/** Danh bạ máy (iOS picker 40027148:47460): người dùng VinPay + chưa dùng, A–Z. */
/* So sánh chuỗi đã bỏ dấu (không dùng localeCompare: ICU của server và trình duyệt có thể xếp khác → lệch hydrate). */
/** Liên hệ đặc biệt trong danh bạ đã đồng bộ (Figma 40027148:47364 / 47477): lưu bằng số (nhóm "0"), tên toàn ký tự đặc biệt hoặc emoji (nhóm "#"). */
const ODD_CONTACTS: Person[] = [{ name: "0912678345", phone: "0912 678 345" }, { name: "@#$%111", phone: "0916 788 828" }, { name: "🙌🙌🙌", phone: "0938 456 120" }]
const DEVICE_CONTACTS: Person[] = [...PEOPLE, ...NON_USERS].sort((a, b) => normalize(a.name) < normalize(b.name) ? -1 : 1)
/* Nhóm chữ cái theo Figma 47364: A–Z theo tên (chữ cuối), tên bắt đầu bằng số → nhóm số đó, còn lại (ký tự đặc biệt, emoji) → "#". Thứ tự A–Z, số, #. */
const initialOf = (name: string) => { const c = normalize(name.trim().split(/\s+/).at(-1) ?? "").charAt(0).toUpperCase(); return /[A-Z0-9]/.test(c) ? c : "#" }
const groupRank = (g: string) => /[A-Z]/.test(g) ? 0 : /[0-9]/.test(g) ? 1 : 2
const groupByInitial = (people: Person[]) => [...people].sort((a, b) => { const x = initialOf(a.name), y = initialOf(b.name); return groupRank(x) - groupRank(y) || (x < y ? -1 : x > y ? 1 : 0) }).reduce((all, person) => { const key = initialOf(person.name); all.set(key, [...(all.get(key) ?? []), person]); return all }, new Map<string, Person[]>()) /* Map giữ thứ tự (object đưa khoá số "0" lên đầu) */

/* ── Quyền danh bạ (Figma 40027148:47099 · 40028800:77668) ─────────────────────────────────────────────────────
   Mọi nhánh xin quyền phủ lên chính màn Người nhận: dialog app → hộp thoại hệ thống → (iOS 18) chọn cách chia sẻ /
   chọn liên hệ → về Người nhận. Từ chối / Bỏ qua / Để sau / Don't allow → Người nhận + banner. */
export type ContactAccess = "unknown" | "skipped" | "full" | "limited" | "later" | "denied"
type PermissionStep = "explain" | "ios" | "ios-share" | "picker" | "picker-confirm" | "android" | "reask" | "failed" | "share"
type Sync = "done" | "syncing" | "empty" | "error"
const CONTACT_COPY = "Cho phép VinPay truy cập và đồng bộ danh bạ trên thiết bị của bạn, bao gồm tên liên hệ và số điện thoại, lên hệ thống VinPay để tìm kiếm người nhận tiền và gợi ý bạn bè/liên hệ đang sử dụng VinPay."
const INVITE_MESSAGE = "Cài đặt và sử dụng VinPay cùng mình nhé: https://v-smartpay.vn/"

/** Catalog state → điểm bắt đầu của hành trình quyền. Query (?step / ?contacts / ?os) mở các bước con không có state riêng trong evidence. */
function startOf(v: string, flowId: string, q: { step?: string | null; contacts?: string | null; os?: string | null }) {
  const base: { access: ContactAccess; step: PermissionStep | null; sync: Sync; os: "ios" | "android" } = { access: "full", step: null, sync: "done", os: q.os === "android" ? "android" : "ios" }
  if (v === "permission") Object.assign(base, { access: "unknown", step: "explain" })
  else if (v === "android") Object.assign(base, { access: "unknown", step: "android", os: "android" })
  else if (v === "ios") Object.assign(base, { access: "unknown", step: "ios" })
  else if (v === "limited") Object.assign(base, { access: "unknown", step: "picker" })
  else if (v === "limited-list") Object.assign(base, { access: q.contacts === "later" ? "later" : "limited" })
  else if (v === "denied") Object.assign(base, { access: "denied" })
  else if (v === "settings") Object.assign(base, { access: "denied", step: "reask" })
  else if (v === "syncing") Object.assign(base, { sync: "syncing" })
  else if (v === "sync-failed") Object.assign(base, { sync: "error", step: "failed" })
  else if (v === "sync-error") Object.assign(base, { sync: "error" })
  else if (v === "contacts-empty") Object.assign(base, { sync: "empty" })
  else if (flowId === "F09" && v === "share") Object.assign(base, { step: "share" })
  const steps: PermissionStep[] = ["explain", "ios", "ios-share", "picker", "picker-confirm", "android", "reask", "failed", "share"]
  if (q.step && steps.includes(q.step as PermissionStep)) base.step = q.step as PermissionStep
  if (q.contacts && ["unknown", "skipped", "full", "limited", "later", "denied"].includes(q.contacts)) base.access = q.contacts as ContactAccess
  return base
}

/** iOS 18 "Bạn muốn chia sẻ các liên hệ như thế nào?" (Figma 40027148:47369) và xác nhận quyền giới hạn (47466): trang hệ thống toàn màn. */
function SystemPage({ top, title, body, primary, secondary, onPrimary, onSecondary }: { top: React.ReactNode; title: string; body: string; primary: string; secondary: string; onPrimary: () => void; onSecondary: () => void }) {
  return <div role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} className="fixed inset-0 z-50 flex flex-col bg-background" data-align-exempt="iOS contacts sharing sheet (OS UI)">
    <div className="flex min-h-[46%] flex-col justify-end bg-secondary px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-lg)] pt-[var(--vp-layout-nav-bar)]">{top}</div>
    <div className="flex flex-1 flex-col gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-group-gap)]"><p className="vp-type-title-l text-foreground">{title}</p><p className="vp-type-body-l text-foreground-secondary">{body}</p></div>
    <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-section-break)]"><Button variant="secondary" onClick={onPrimary}>{primary}</Button><Button variant="secondary" onClick={onSecondary}>{secondary}</Button></div>
  </div>
}

/** iOS chọn liên hệ (Figma 40027148:47463 chưa chọn · 47460 đã chọn): Liên hệ A–Z, ô tìm, Tiếp tục xám khi chưa chọn, "Chọn liên hệ vào lúc khác". */
function ContactPicker({ selected, onToggle, onContinue, onLater }: { selected: string[]; onToggle: (phone: string, on: boolean) => void; onContinue: () => void; onLater: () => void }) {
  const [query, setQuery] = React.useState("")
  const list = DEVICE_CONTACTS.filter(person => normalize(person.name + person.phone).includes(normalize(query)))
  return <div role="dialog" aria-modal="true" aria-label="Chọn các liên hệ" tabIndex={-1} className="fixed inset-0 z-50 flex flex-col bg-overlay pt-[var(--vp-layout-status-bar)]" data-align-exempt="iOS contact picker (OS UI)">
    <div className="flex min-h-0 flex-1 flex-col rounded-t-28 bg-background">
      <p className="vp-type-caption-m pt-[var(--vp-space-stack-md)] text-center text-foreground-info">{selected.length ? `Hiển thị mục đã chọn (${selected.length})` : "Chọn các liên hệ"}</p>
      <div className="grid grid-cols-[44px_1fr_44px] items-center px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]"><IconButton icon="back" label="Đóng chọn liên hệ" onClick={onLater} /><p className="vp-type-title-s text-center text-foreground">Liên hệ</p><span /></div>
      <div className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-sm)]"><SearchBar aria-label="Tìm liên hệ" placeholder="Tìm kiếm" value={query} onChange={setQuery} /></div>
      <div className="min-h-0 flex-1 overflow-y-auto px-[var(--vp-space-card-padding)]">{list.map(person => <ItemListItem key={person.phone} label={person.name} prefix={<ContactIdentity name={person.name} />} divider
        suffix={<Checkbox aria-label={`Chọn ${person.name}`} checked={selected.includes(person.phone)} onChange={on => onToggle(person.phone, on)} />} onPress={() => onToggle(person.phone, !selected.includes(person.phone))} />)}</div>
      <div className="flex flex-col gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-group-gap)] pt-[var(--vp-space-stack-md)]"><Button disabled={!selected.length} onClick={onContinue}>Tiếp tục</Button><Button variant="secondary" onClick={onLater}>Chọn liên hệ vào lúc khác</Button></div>
    </div>
  </div>
}

/** Share sheet hệ thống mời bạn (Figma 40027148:47578; PRD Referral: chỉ share sheet của hệ điều hành, message + link từ BE).
 *  PO CD-invite-share e0b38700: nội dung đúng câu INVITE_MESSAGE, hiện ở hàng xem trước đầu sheet. */
function InviteShareSheet({ name, onClose, toast }: { name?: string; onClose: () => void; toast: (message: string) => void }) {
  return <SystemShareSheet title="VinPay" text={INVITE_MESSAGE} copied="Đã sao chép lời mời" onClose={onClose} toast={toast}
    preview={<div className="flex items-center gap-[var(--vp-space-inline-lg)]" data-invite-share={name ?? ""}><Identity name="VinPay" size="lg" /><p className="vp-type-body-m flex-1 text-foreground">{INVITE_MESSAGE}</p></div>} />
}

/** Banner quyền danh bạ (Figma 47479 "Đồng bộ danh bạ điện thoại" · 47477 / 115126 "Cho phép truy cập danh bạ"). */
function ContactsBanner({ lead, action, onPress }: { lead: string; action: string; onPress: () => void }) {
  /* Huy 11/12 "icon danh bạ xấu quá làm glass": icon dịch vụ danh bạ của DS (glass VSP / bản GSM riêng theo brand). */
  return <InformMessage hierarchy="secondary" data-contacts-banner icon={<ServiceArtwork name="contacts" size={32} />} body={lead} actionLabel={action} onAction={onPress} />
}

/* DLS Dialog image slot là ô 80×80 nền tertiary (cho ảnh chụp). Minh hoạ trong suốt của Figma bỏ nền; ảnh Cài đặt iOS rộng hết dialog. */
const ART_SLOT = "[&_.bg-tertiary]:bg-transparent [&_.bg-tertiary]:h-[64px] [&_.bg-tertiary]:w-[64px]"
const ART_SLOT_WIDE = "[&_.bg-tertiary]:bg-transparent [&_.bg-tertiary]:h-auto [&_.bg-tertiary]:w-full"

export type RecipientLive = { access: ContactAccess | null; onAccess: (access: ContactAccess) => void; onPick: (person: Person) => void; onBank: () => void }

/* Figma Người nhận V-Smart (40027148:47099 · 40028800:77668): header không phụ đề, ô tìm có "Dán" bên trong, Người nhận gần đây
   (3 → Xem thêm 9), divider Big, Danh bạ A–Z + "Chưa dùng VinPay" (Mời). Mọi hộp thoại quyền / share sheet phủ lên chính màn này.
   `live`: hub Chuyển tiền (R17) — lần đầu mở dialog xin quyền, lần 2 tự focus ô tìm (annotation 40028800:80570). */
export function RecipientScreen(p: ScreenProps & { live?: RecipientLive }) {
  const v = p.scenario.variant
  const query$ = useSearchParams()
  const live = p.live
  const start = React.useMemo(() => live ? { access: live.access ?? "unknown", step: live.access ? null : "explain", sync: "done", os: query$.get("os") === "android" ? "android" : "ios" } as ReturnType<typeof startOf>
    : startOf(v, p.scenario.flowId, { step: query$.get("step"), contacts: query$.get("contacts"), os: query$.get("os") }), [live, v, p.scenario.flowId, query$])
  /* F08-S11 / hub lần 2: danh bạ đã đồng bộ, ô tìm trống tự focus, bàn phím mở. */
  const autofocus = v === "paste" || v === "search" || (!!live && !!live.access && live.access !== "unknown")
  const [query, setQuery] = React.useState(live ? "" : v === "name" || v === "loading" ? "an" : v === "number" ? "0901232512" : v === "empty" ? "99999999" : v === "paste" ? "0901232512" : "")
  const [dirty, setDirty] = React.useState(false)
  const [typing, setTyping] = React.useState(autofocus || (!live && ["name", "number", "empty", "loading"].includes(v)))
  const [access, setAccessState] = React.useState<ContactAccess>(start.access)
  const [os, setOs] = React.useState(start.os)
  const [sync, setSync] = React.useState<Sync>(start.sync)
  const [step, setStep] = React.useState<PermissionStep | null>(start.step)
  /* ?picked=none: bộ chọn liên hệ iOS chưa chọn ai, Tiếp tục xám (Figma 40027148:47463). */
  const [picked, setPicked] = React.useState<string[]>(query$.get("picked") === "none" ? [] : ["0901 232 512"])
  const [shareTo, setShareTo] = React.useState<string | undefined>(undefined)
  const searchRef = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  /* Figma 40027148:47108: khi cuộn, ô tìm kiếm dính dưới header. State "sticky" mở sẵn ở vị trí đã cuộn; Mời bạn bè cuộn tới "Chưa dùng VinPay". */
  React.useEffect(() => {
    const el = searchRef.current?.closest<HTMLElement>("[data-core-scroll]")
    if (!el) return
    if (v === "sticky") el.scrollTop = 260
    if (p.scenario.flowId === "F09") el.scrollTop = el.querySelector<HTMLElement>("[data-non-users]")?.offsetTop ?? 0
    /* ?scroll=contacts: mở sẵn ở mục Danh bạ (ngay dưới ô tìm dính); ?scroll=end: cuối danh sách (nhóm 0 / # và Chưa dùng VinPay). Review CD-recipient-synced-contacts 29/11. */
    const to = query$.get("scroll"), mark = el.querySelector<HTMLElement>("[data-contacts]")
    /* PO CD-recipient-synced-contacts 03/12 "màn này dài quá bị cắt đôi": không mở sát mép "Danh bạ" (dải divider lửng dưới ô tìm trông như màn bị cắt);
       chừa hai dòng Người nhận gần đây (dưới tiêu đề dính) phía trên để thấy đây là danh sách đang cuộn. */
    const rows = mark ? [...el.querySelectorAll<HTMLElement>('[data-list-title="Người nhận gần đây"] [data-slot="section-inner-content"] > *')].slice(-3) : []
    if (to === "contacts" && mark && searchRef.current) el.scrollTop += (rows[0] ?? mark).getBoundingClientRect().top - searchRef.current.getBoundingClientRect().bottom
    if (to === "end") el.scrollTop = el.scrollHeight
  }, [v, p.scenario.flowId, query$])
  /* PO CD-recipient-scroll-sticky 03/12 "thiếu title Người nhận gần đây": khi cuộn, tiêu đề mục đang xem dính ngay dưới ô tìm (gần đây / Danh bạ). */
  const [stuckTitle, setStuckTitle] = React.useState<string | null>(null)
  React.useEffect(() => {
    const el = searchRef.current?.closest<HTMLElement>("[data-core-scroll]")
    if (!el) return
    const measure = () => {
      const edge = searchRef.current?.getBoundingClientRect().bottom ?? 0
      const passed = [...el.querySelectorAll<HTMLElement>("[data-list-title]")].filter(node => { const box = node.getBoundingClientRect(); return box.top < edge - 1 && box.bottom > edge })
      setStuckTitle(passed.at(-1)?.dataset.listTitle || null)
    }
    measure()
    el.addEventListener("scroll", measure, { passive: true })
    return () => el.removeEventListener("scroll", measure)
  })
  const setAccess = (next: ContactAccess) => { setAccessState(next); live?.onAccess(next) }
  const runSync = () => { setStep(null); setSync("syncing"); if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(() => setSync("done"), 1200) }
  const grantAll = () => { setAccess("full"); runSync() }
  const pick = (person: Person) => {
    if (live) { live.onPick(person); return }
    p.update({ purpose: "transfer", beneficiary: person.name, contactName: person.contactName, account: person.phone, bank: "VinPay", origin: "F06", note: "Nguyễn Văn An chuyển tiền", source: "wallet" }); p.show("amount", "empty"); p.update({ amount: "" })
  }
  const toBank = () => live ? live.onBank() : p.go("F07", 0, true)
  /* user 2026-11-17: Dán always works in the prototype; a blocked / empty clipboard pastes a sample number. */
  const paste = async () => { let text = ""; try { text = await navigator.clipboard.readText() } catch { /* sample below */ } setQuery(text.trim() || "0901232512"); setDirty(true) }
  const invite = (person?: Person) => { setShareTo(person?.name); setStep("share") }
  /* Banner → dialog cấp lại quyền mở Cài đặt (Figma 47479 → 47480 iOS · 47481 Android). Hỏi lại dialog giải thích sau Bỏ qua: PRD chưa nói (chờ PD), giữ theo Figma. */
  const askAgain = () => setStep("reask")

  const granted = access === "full" || access === "limited"
  const contacts = access === "full" ? [...PEOPLE, ...ODD_CONTACTS] : access === "limited" ? PEOPLE.filter(person => picked.includes(person.phone)) : []
  const nonUsers = access === "full" ? NON_USERS : access === "limited" ? NON_USERS.filter(person => picked.includes(person.phone)) : []
  const searchPool = [...new Map([...RECENT_PEOPLE.slice(0, 6), ...contacts].map(person => [person.phone, person])).values()]
  /* Tra SĐT ví là MVP, độc lập danh bạ (PRD 1.1.6.1): gõ đủ số điện thoại của người dùng VinPay thì vẫn ra người nhận. */
  const digits = query.replace(/\D/g, "")
  const filtered = [...new Map([...searchPool.filter(person => normalize(person.name + person.phone).includes(normalize(query))), ...(digits.length >= 10 ? PEOPLE.filter(person => person.phone.replace(/\D/g, "") === digits) : [])].map(person => [person.phone, person])).values()]
  const loading = v === "loading" && !dirty
  const showRecent = !query && v !== "no-recent"
  const banner = access === "denied" || access === "skipped" ? <ContactsBanner lead="Chuyển tiền đến bạn bè dùng VinPay" action="Đồng bộ danh bạ điện thoại" onPress={askAgain} /> : null

  const overlay = step === "explain" ? <Dialog open type="image" className={ART_SLOT} image={/* Figma 40028800:78595: minh hoạ danh bạ 64px, thông báo thuần nên không icon trạng thái (R10). */ <ImageFrame src="/core-wallet/transfer/contacts-book.png" alt="" ratio={null} className="mx-auto !w-[64px] !h-[64px] !bg-transparent [&_img]:object-contain" />} title="Cho phép đồng bộ danh bạ" description={CONTACT_COPY} primaryLabel="Tiếp tục" secondaryLabel="Bỏ qua" layout="horizontal" onClose={() => { setStep(null); setAccess("skipped") }} footerProps={{ primaryProps: { onClick: () => setStep(os === "android" ? "android" : "ios") }, secondaryProps: { onClick: () => { setStep(null); setAccess("skipped") } } }} />
    : step === "ios" ? <SystemAlert os="ios" title="“VinPay” muốn truy cập Danh bạ của bạn" body="Cho phép VinPay truy cập danh bạ để giúp bạn nhanh chóng tìm người nhận và chuyển tiền đến bạn bè." primary="Tiếp tục" secondary="Từ chối" onPrimary={() => setStep("ios-share")} onSecondary={() => { setStep(null); setAccess("denied") }} />
    : step === "android" ? <SystemAlert os="android" title="Cho phép VinPay truy cập danh bạ của bạn?" primary="Cho phép" secondary="Không cho phép" onPrimary={grantAll} onSecondary={() => { setStep(null); setOs("android"); setAccess("denied") }} />
    : step === "ios-share" ? <SystemPage title="Bạn muốn chia sẻ các liên hệ như thế nào?" body="Việc lựa chọn các liên hệ cho phép bạn chọn những liên hệ mà bạn muốn thêm ngay bây giờ. Bạn luôn có thể bổ sung thêm sau này. Việc cho phép truy cập đầy đủ sẽ thêm tất cả các liên hệ của bạn."
        top={<><div className="grid grid-cols-6 gap-[var(--vp-space-item-gap-compact)] pb-[var(--vp-space-stack-lg)]">{DEVICE_CONTACTS.concat(RECENT_PEOPLE.slice(6)).map(person => <ContactIdentity key={person.phone} name={person.name} />)}</div><p className="vp-type-title-xs text-foreground">Bạn có 107 liên hệ.</p><p className="vp-type-caption-m text-foreground-secondary">Thông tin liên hệ bao gồm tên, email, ảnh, số điện thoại, địa chỉ, v.v.</p></>}
        primary="Chọn các liên hệ" secondary="Chia sẻ tất cả 107 liên hệ" onPrimary={() => setStep("picker")} onSecondary={grantAll} />
    : step === "picker" ? <ContactPicker selected={picked} onToggle={(phone, on) => setPicked(list => on ? [...new Set([...list, phone])] : list.filter(x => x !== phone))} onContinue={() => setStep("picker-confirm")} onLater={() => { setStep(null); setAccess("later") }} />
    : step === "picker-confirm" ? <SystemPage title={`Cho phép truy cập vào ${picked.length} liên hệ?`} body={`“VinPay” sẽ chỉ có quyền truy cập vào thông tin liên hệ cho các liên hệ mà bạn đã chọn. Thông tin này bao gồm tên, email, ảnh, số điện thoại, địa chỉ, v.v.`}
        top={<div className="grid place-items-center pb-[var(--vp-space-section-gap)] [&_[data-slot=avatar]]:size-[160px] [&_[data-slot=avatar]_*]:font-[family-name:var(--vp-type-heading-xl-family)] [&_[data-slot=avatar]_*]:text-[length:var(--vp-type-heading-xl-size)] [&_[data-slot=avatar]_*]:leading-[var(--vp-type-heading-xl-line-height)] [&_[data-slot=avatar]_*]:font-[number:var(--vp-type-heading-xl-weight)] [&_[data-slot=avatar]_*]:tracking-[var(--vp-type-heading-xl-letter-spacing)]"><Identity name={DEVICE_CONTACTS.find(person => person.phone === picked[0])?.name ?? "A"} size="lg" /></div>}
        primary="Cho phép liên hệ được chọn" secondary="Để sau" onPrimary={() => { setStep(null); setAccess("limited") }} onSecondary={() => { setStep(null); setAccess("later") }} />
    : step === "reask" ? <Dialog open type={os === "ios" ? "image" : "default"} className={ART_SLOT_WIDE}
        image={/* Figma 40027148:47480: hình Cài đặt › Danh bạ (iOS); Android 47481 không hình. DLS chỉ có slot ảnh phía trên chữ. */ <ImageFrame src="/core-wallet/transfer/settings-contacts.png" alt="Cài đặt › VinPay › Danh bạ" ratio={null} className="w-full max-w-[318px] aspect-[318/203] !bg-transparent [&_img]:object-contain" />}
        title="Cho phép đồng bộ danh bạ" description={CONTACT_COPY} primaryLabel="Mở cài đặt" secondaryLabel="Hủy" layout="horizontal" onClose={() => setStep(null)}
        footerProps={{ primaryProps: { onClick: () => { setStep(null); p.go("F08", 14, true) } }, secondaryProps: { onClick: () => setStep(null) } }} />
    : step === "failed" ? <Notice iconType="error" title="Chưa thể đồng bộ danh bạ" description="Bạn vui lòng thử lại sau." action="Thử lại" secondary="Để sau" onAction={runSync} onSecondary={() => { setStep(null); setSync("error") }} onClose={() => { setStep(null); setSync("error") }} />
    : step === "share" ? <InviteShareSheet name={shareTo} onClose={() => setStep(null)} toast={p.toast} />
    : sync === "syncing" ? <div className="fixed inset-0 z-50 grid place-items-center backdrop-blur-[5px] bg-overlay" role="status" aria-live="polite"><div className="flex flex-col items-center gap-[var(--vp-space-stack-md)] rounded-[var(--vp-radius-card)] bg-background-muted px-[var(--vp-space-section-gap)] py-[var(--vp-space-stack-xl)]"><Icon icon={Loading03Icon} size={32} className="animate-spin text-foreground-secondary" aria-hidden /><p className="vp-type-body-s">Đang đồng bộ danh bạ</p></div></div>
    : undefined
  /* Hộp thoại hệ thống chỉ vẽ sau khi mount: lần render server không có lớp phủ hệ điều hành (tránh lệch hydrate). */
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  const keys = typing && !overlay
  return <Phone title="Người nhận VinPay" transferTo="VinPay" scenarioId={p.scenario.id} onBack={p.back} overlay={mounted ? overlay : undefined} footer={keys
    ? <div className="relative h-[var(--vp-layout-text-keyboard)] shrink-0"><HistoryKeyboard onKey={key => { setDirty(true); setQuery(q => key === "delete" ? q.slice(0, -1) : q + key) }} onSubmit={() => setTyping(false)} onAccessory={() => p.toast("Bạn có thể nhập trực tiếp bằng bàn phím thiết bị")} /></div>
    : <Footer />}>
    <div ref={searchRef} className="sticky top-0 z-[2] bg-background"><div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]"><SearchBar aria-label="Tìm người nhận" placeholder="Tìm kiếm tên, số điện thoại" autoFocus={typing} onFocus={() => setTyping(true)} value={query} onChange={q => { setQuery(q); setDirty(true) }} action={<PasteAction onClick={paste} />} /></div>
      {stuckTitle && <div className="absolute top-full w-full bg-background pb-[var(--vp-space-stack-sm)]" aria-hidden data-stuck-title><PlainSection title={stuckTitle} paddingBottom={false} /></div>}</div>
    {/* user 2026-11-17 "spacing": the banner keeps the 12px gap the section title has above its content. */}
    {banner && !query && <div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-md)]">{banner}</div>}
    {loading ? <ListSection title="Kết quả tìm kiếm"><LoadingRows count={2} /></ListSection>
      : query && !filtered.length ? <ContentSection><EmptyState emptyKind="search" title="Không tìm thấy người nhận" description="Thử tên hoặc số điện thoại khác." actionVariant="text" actionLabel="Chuyển tiền ngân hàng" actionProps={{onClick:toBank}} /></ContentSection>
      : query ? <ListSection title="Kết quả tìm kiếm">{filtered.map(person => <PersonRow key={person.phone} person={person} query={digits.length === query.trim().length ? undefined : query} onPress={() => pick(person)} />)}</ListSection>
      : showRecent ? <ListSection title="Người nhận gần đây" /* user 2026-11-17: no "Xem thêm", the list shows in full */>{RECENT_PEOPLE.map(person => <PersonRow key={person.phone} person={person} onPress={() => pick(person)} />)}</ListSection>
      : null}
    {!query && (granted || access === "later") && <><span data-contacts aria-hidden />{showRecent && <Divider lineStyle="big" />}<ListSection title="Danh bạ">
      {access === "full" && sync === "error" ? <EmptyState emptyKind="load-error" title="Chưa thể đồng bộ danh bạ" description="Vui lòng thử lại để tìm bạn bè đang dùng VinPay." actionLabel="Thử lại" actionProps={{ onClick: runSync }} />
        : access === "full" && sync === "empty" ? <><EmptyState emptyKind="contacts-empty" title="Danh bạ chưa có người nhận" description="Mời bạn bè cùng dùng VinPay để chuyển tiền cho nhau." /><p className="vp-type-body-s text-foreground-tertiary pt-[var(--vp-space-stack-lg)]" data-non-users>Chưa dùng VinPay</p>{NON_USERS.map(person => <PersonRow key={person.phone} person={person} suffix={<Button variant="secondary" size="32" onClick={() => invite(person)}>Mời</Button>} />)}</>
        : <>{[...groupByInitial(contacts)].map(([letter, people]) => <React.Fragment key={letter}><p className="vp-type-body-s text-foreground-tertiary pt-[var(--vp-space-stack-sm)]">{letter}</p>{people.map(person => <PersonRow key={person.phone} person={person} onPress={() => pick(person)} />)}</React.Fragment>)}
          {(access === "limited" || access === "later") && <div className="pt-[var(--vp-space-stack-lg)]"><ContactsBanner lead="Thêm người nhận mới từ danh bạ" action="Cho phép truy cập danh bạ" onPress={askAgain} /></div>}
          {nonUsers.length > 0 && <><p className="vp-type-body-s text-foreground-tertiary pt-[var(--vp-space-stack-lg)]" data-non-users>Chưa dùng VinPay</p>
          {nonUsers.map(person => <PersonRow key={person.phone} person={person} suffix={<Button variant="secondary" size="32" onClick={() => invite(person)}>Mời</Button>} />)}</>}</>}
    </ListSection></>}
  </Phone>
}

/** Figma Chọn ngân hàng (40027734:172125): mã ngân hàng in hoa + tên đầy đủ, theo thứ tự Figma. */
const BANK_INFO: Record<string, { code: string; full: string }> = {
  Techcombank: { code: "TECHCOMBANK", full: "NHTMCP Kỹ Thương Việt Nam" },
  Vietcombank: { code: "VIETCOMBANK", full: "NH TMCP Ngoại Thương" },
  BIDV: { code: "BIDV", full: "NHTMCP Đầu tư và Phát triển Việt Nam" },
  VietinBank: { code: "VIETINBANK", full: "NHTMCP Công Thương" },
  "MB Bank": { code: "MB", full: "NHTMCP Quân Đội" },
  VPBank: { code: "VPBANK NEO", full: "NHTMCP VN Thịnh Vượng" },
  ACB: { code: "ACB", full: "NHTMCP Á Châu" },
  Sacombank: { code: "SACOMBANK", full: "NHTMCP Sài Gòn Thương Tín" },
  Agribank: { code: "AGRIBANK", full: "NH Nông nghiệp và Phát triển Nông thôn VN" },
  /* Chỉ dùng ở danh sách Liên kết (không nằm trong BANKS nên thứ tự Chuyển tiền không đổi). */
  LPBank: { code: "LPBANK", full: "NHTMCP Lộc Phát Việt Nam" },
}
const BANK_ORDER = [...Object.keys(BANK_INFO).filter(b => BANKS.includes(b)), ...BANKS.filter(b => !BANK_INFO[b])]

/** One bank picker for Chuyển tiền (flow F07 + live /transfer): SearchBar + list / skeleton / empty — Figma 40027734:172125. */
export function BankPicker({ query, onQuery, loading = false, selected, onPick, autoFocus, onSearchFocus, banks: list, hidden, maintenance, after }: { query: string; onQuery: (q: string) => void; loading?: boolean; selected?: string; onPick: (bank: string) => void; autoFocus?: boolean; onSearchFocus?: () => void
  /* Chế độ liên kết (phiếu link, mặc định tắt — Chuyển tiền không đổi): danh sách NH riêng · ẩn NH đã liên kết · NH bảo trì (xám + nhãn, không bấm) · khối sau danh sách (Thẻ nội địa Napas, Mở tài khoản). */
  banks?: string[]; hidden?: string[]; maintenance?: string[]; after?: React.ReactNode }) {
  const banks = (list ?? BANK_ORDER).filter(bank => !hidden?.includes(bank) && normalize(bank + (BANK_INFO[bank]?.code ?? "") + (BANK_INFO[bank]?.full ?? "")).includes(normalize(query)))
  return <>
    <SearchBar value={query} onChange={onQuery} placeholder="Tìm kiếm ngân hàng" aria-label="Tìm ngân hàng" autoFocus={autoFocus} onFocus={onSearchFocus} />
    {loading ? <LoadingRows count={2} />
      : !banks.length ? <EmptyState emptyKind="search" title="Không tìm thấy ngân hàng" description="Vui lòng thử tìm kiếm với từ khoá khác" />
      : <div className="flex flex-col">{banks.map(bank => { const down = !!maintenance?.includes(bank); return <ItemListItem key={bank} prefix={<Identity name={bank} bank />} label={BANK_INFO[bank]?.code ?? bank} subtitle={BANK_INFO[bank]?.full ?? `Ngân hàng ${bank}`} disabled={down} suffix={down ? <Badge>Bảo trì</Badge> : bank === selected ? <span className="vp-type-caption-m text-foreground-brand">Đang chọn</span> : undefined} onPress={down ? undefined : () => onPick(bank)} /> })}</div>}
    {!loading && after}
  </>
}

/** Tra tên chủ tài khoản (mock): tên in hoa không dấu theo định dạng ngân hàng; số toàn 0 = không tồn tại (Figma 40027734:195267). */
const KNOWN_ACCOUNTS: Record<string, string> = { "190033282393": "NGUYEN VAN MANH", "1023456789": "TRAN THI LAN", "0451000276018": "LE HOANG NAM", "3141592653": "PHAM THU HA", "8288812121": "NGUYEN VAN MANH" }
const LOOKUP_NAMES = ["NGUYEN MINH KHOA", "TRAN BAO NGOC", "VU DUC ANH", "HOANG THI MAI"]
/** Số tài khoản: 8–16 chữ số (ô nhập không nhận thêm sau 16). */
export const ACCOUNT_MIN = 8
export const ACCOUNT_MAX = 16
export function lookupAccountName(account: string): string | null {
  if (account.length < ACCOUNT_MIN || /^0+$/.test(account)) return null
  return KNOWN_ACCOUNTS[account] ?? LOOKUP_NAMES[[...account].reduce((sum, d) => sum + Number(d), 0) % LOOKUP_NAMES.length]
}
type Lookup = "idle" | "loading" | "found" | "missing"

/* Figma Thông tin người nhận (40027734:172580 trống · 195267 không tồn tại · 195117 có tên · 214093 bật Lưu):
   ô Ngân hàng (chọn, mũi tên xuống) đúng ngân hàng vừa chọn, ô Số tài khoản + bàn phím số, Tên người nhận chỉ đọc,
   công tắc "Lưu thông tin người nhận", CTA Tiếp tục. Một bản dựng cho flow F07 và hub /transfer (R17). */
export function AccountScreen(p: ScreenProps & { initialAccount?: string }) {
  const v = p.scenario.variant
  const bank = !p.draft.bank || p.draft.bank === "VinPay" ? "Techcombank" : p.draft.bank
  const preset = p.initialAccount ?? (v === "empty" ? "" : v === "error" ? "00000000" : "190033282393")
  const [account, setAccount] = React.useState(preset.replace(/\D/g, "").slice(0, ACCOUNT_MAX))
  const [saved, setSaved] = React.useState(v === "saved")
  const resolve = (value: string): Lookup => value.length < ACCOUNT_MIN ? "idle" : lookupAccountName(value) ? "found" : "missing"
  const [lookup, setLookup] = React.useState<Lookup>(() => p.initialAccount === undefined ? resolve(account) : account.length >= ACCOUNT_MIN ? "loading" : "idle")
  const [typing, setTyping] = React.useState(v === "empty" || v === "error" || (p.initialAccount !== undefined && account.length < ACCOUNT_MIN))
  const first = React.useRef(p.initialAccount === undefined)
  React.useEffect(() => {
    if (first.current) { first.current = false; return }
    if (account.length < ACCOUNT_MIN) { setLookup("idle"); return }
    setLookup("loading")
    /* Tra tên không đóng bàn phím: người dùng có thể vẫn đang gõ tiếp số tài khoản dài hơn. */
    const timer = setTimeout(() => setLookup(resolve(account)), 600)
    return () => clearTimeout(timer)
  }, [account])
  const name = lookup === "found" ? lookupAccountName(account) : null
  const edit = (next: string) => setAccount(next.replace(/\D/g, "").slice(0, ACCOUNT_MAX))
  const next = () => {
    if (!name) return
    p.update({ account, beneficiary: name, contactName: undefined, bank, purpose: "transfer", origin: "F07", amount: "", fee: 1100, source: "wallet" })
    p.show("amount", "empty")
    if (saved) p.toast("Đã lưu thông tin người nhận")
  }
  return <Phone title="Thông tin người nhận" transferTo={bank} onTransferToChange={() => p.show("banks")} scenarioId={p.scenario.id} onBack={p.back}
    footer={<Footer label="Tiếp tục" disabled={!name} onAction={next} systemKeypad={typing} onKey={key => edit(key === "del" ? account.slice(0, -1) : account + key)} />}>
    <ContentSection>
      {/* user 2026-11-17: no "Ngân hàng" dropdown here — the header chip "Chuyển tiền [◉ Techcombank ⌄]" already shows and changes it. */}
      <TextField label="Số tài khoản" aria-label="Số tài khoản" inputMode="none" autoFocus={typing} value={account} maxLength={ACCOUNT_MAX} onFocus={() => setTyping(true)} onChange={e => edit(e.target.value)}
        error={lookup === "missing" ? "Số tài khoản không tồn tại" : undefined}
        /* user 2026-11-16: ô trống có nút Dán (cùng PasteAction với ô tìm người nhận); đã nhập thì thành nút xoá. */
        trailingIcon={account ? (typing ? <IconButton icon={CancelCircleSolidIcon} size="24" iconSize={16} strokeWidth={0} className="text-foreground-tertiary" label="Xoá số tài khoản" onClick={() => edit("")} /> : undefined)
          : <span className="w-full flex justify-end whitespace-nowrap"><PasteAction onClick={async () => { let text = ""; try { text = await navigator.clipboard.readText() } catch { /* iframe / permission: use the prototype sample */ } const digits = text.replace(/\D/g, ""); edit(digits || "190033282393"); setTyping(true) }} /></span>} />
      {lookup === "loading" && <Skeleton height={58} className="w-full rounded-[var(--vp-radius-skeleton-rect)]" />}
      {name && <><TextField label="Tên người nhận" value={name} disabled readOnly />
        <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-xs)]"><label htmlFor="save-recipient" className="vp-type-body-m text-foreground">Lưu thông tin người nhận</label><Toggle id="save-recipient" checked={saved} onChange={setSaved} aria-label="Lưu thông tin người nhận" /></div></>}
    </ContentSection>
  </Phone>
}

/* Figma 40027148:47487 (Cài đặt › V-Smart Pay) → Danh bạ → 47483 (Cài đặt › Danh bạ: Không có / Truy cập giới hạn / Truy cập đầy đủ).
   Ghi chú 47492 "User chọn lại và quay về app": chọn đầy đủ → danh bạ đã đồng bộ (F08-S05), giới hạn → danh bạ giới hạn (F08-S08). */
function SystemSettings(p: ScreenProps) {
  const contacts = p.scenario.variant === "system-contacts"
  return <IosSettingsArtwork contacts={contacts} onBack={contacts ? () => p.go("F08", 14, true) : p.back} onContacts={() => p.go("F08", 15, true)} onLimited={() => p.go("F08", 7, true)} onFull={() => p.go("F08", 4, true)} />
}

/* F08 / F09: không còn trang riêng "Đồng bộ danh bạ" / "Danh bạ của bạn" / "Mời bạn bè" (không có trong Figma).
   Mọi state quyền danh bạ và mời bạn là màn Người nhận với hộp thoại / banner / share sheet tương ứng; Cài đặt iOS giữ trang hệ thống. */
export function ContactsScreen(p: ScreenProps) {
  return p.scenario.variant.startsWith("system-") ? <SystemSettings {...p} /> : <RecipientScreen {...p} />
}

export function InviteScreen(p: ScreenProps) {
  return <RecipientScreen {...p} />
}
