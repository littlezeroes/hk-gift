"use client"
/* VinWonders mini app — Figma VCL 1rS77miyXSu0uIkCgZThX3 › ⭐️ Mini App ⭐️ › [Vinwonder] Mini app bán vé (33046:25281).
   Màn: Trang chủ 33237:16570 / Vé của tôi 33270:35258 · Danh sách địa điểm 33080:3186 · Tìm kiếm 33068:5241, 33076:5284 ·
   Chi tiết địa điểm 33082:4101 (+ sheet Giới thiệu 33116:20209, Chọn ngày 33122:15325, Chi tiết vé 33132:16456, Tùy chọn đặt vé 33135:17968) ·
   Kiểm tra thông tin 33139:25820 · Thanh toán 33173:24990 / 33177:30718 · Successfully 33224:24182 · Order 33282:16534 · Tickets 33282:16802.
   Chỉ DLS (component + token). Ảnh: asset repo + Codex gen (docs/imagegen/vinwonders-miniapp-v1.md) — không dùng ảnh Figma.
   Giá theo Figma là VPoint (không phải tiền đồng) → hiển thị "1.000 VPoint". Điều hướng nội bộ (stack), không đổi URL. */
import * as React from "react"
import { vi } from "react-day-picker/locale"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Search01Icon, Location01Icon, Clock01Icon, MapsIcon, Ticket01Icon, Building03Icon, Calendar03Icon, Album02Icon, Tick02Icon,
  ArrowDown01Icon, ArrowUp01Icon, Copy01Icon, CheckmarkCircle02Icon, UserCircleIcon, CallIcon, Mail01Icon, HelpCircleIcon,
  SquareLock02Icon, MinusSignIcon, PlusSignIcon, Clock04Icon, FerrisWheelIcon, Coins01Icon, InformationCircleIcon,
} from "@hugeicons/core-free-icons"
import { Text } from "@vsp/design-system/components/base/text/text"
import { Button } from "@vsp/design-system/components/base/button/button"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { Section } from "@vsp/design-system/components/composite/section/section"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Calendar } from "@vsp/design-system/components/composite/calendar/calendar"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"
import { QRGraphic } from "@vsp/design-system/components/composite/qr-graphic/qr-graphic"
import { VPOINT_AVAILABLE } from "@registry/features/utilities/voucher/_data"
import "./miniapp-vinwonders.css"

/* ───────────── Dữ liệu (địa điểm theo VINWONDERS_STORES + Figma) ───────────── */
const IMG = "/shopping/vinwonders"
const LOGO = "/vinclub-vouchers/logos-cut/vinwonders.png"
type PlaceId = "nha-trang" | "phu-quoc" | "ha-noi" | "hung-yen"
const PLACES: { id: PlaceId; name: string; img: string }[] = [
  { id: "nha-trang", name: "Nha Trang", img: `${IMG}/island-park.webp` },
  { id: "phu-quoc", name: "Phú Quốc", img: `${IMG}/castle.webp` },
  { id: "ha-noi", name: "Hà Nội", img: `${IMG}/aquarium.webp` },
  { id: "hung-yen", name: "Hưng Yên", img: "/shopping/editorial/park-v1.webp" },
]
type Venue = { id: string; name: string; place: PlaceId; address: string; img: string; from: number; photos: number; intro: string[]; why: string; notes: string[] }
const HOURS = "Thứ 2 - Chủ nhật: 09:00 - 20:00"
const VENUES: Venue[] = [
  { id: "vw-pq", name: "VinWonders Phú Quốc", place: "phu-quoc", address: "Bãi Dài, Phú Quốc, Kiên Giang", img: `${IMG}/castle.webp`, from: 450, photos: 212,
    intro: ["Khám phá 6 phân khu chủ đề với hơn 100 trò chơi và show diễn.", "Lâu đài cổ tích và quảng trường lễ hội bừng sáng khi đêm xuống.", "Công viên nước và thủy cung hình rùa biển lớn bậc nhất Việt Nam."],
    why: "VinWonders Phú Quốc là công viên chủ đề lớn hàng đầu Việt Nam, phù hợp cho mọi lứa tuổi với trò chơi cảm giác mạnh, công viên nước và các show diễn đặc sắc mỗi tối.",
    notes: ["Nên mang nón, giày đi bộ thoải mái và kem chống nắng.", "Show diễn buổi tối có thể thay đổi theo thời tiết."] },
  { id: "vw-nt", name: "VinWonders Nha Trang", place: "nha-trang", address: "Đảo Hòn Tre, Nha Trang, Khánh Hòa", img: `${IMG}/island-park.webp`, from: 400, photos: 154,
    intro: ["Chinh phục những trò chơi cực vui tại Water Park Beach với Vịnh Phao Nổi, The Adventure Land, Underwater World và hơn thế nữa.", "Tận hưởng một ngày thật vui cùng gia đình và bạn bè tại công viên giải trí với vô số trò chơi cảm giác mạnh và công viên nước cực đỉnh.", "Khám phá bánh xe bầu trời với chiều cao 120m cho vòng quay lớn nhất Việt Nam.", "Trải nghiệm tuyến cáp treo vượt biển, cửa ngõ đến những trải nghiệm khó quên cho nhiều du khách."],
    why: "VinWonders Nha Trang mang đến cho du khách những niềm vui bất tận với hàng trăm hoạt động giải trí hấp dẫn phù hợp cho mọi lứa tuổi, từ những trò chơi cảm giác mạnh, công viên nước mát lạnh đến thủy cung và vườn thú.",
    notes: ["Bạn nên mang nón, giày đi bộ thoải mái và thoa kem chống nắng trước khi đi.", "Nếu bạn có dự định đến công viên nước, hãy mang theo đồ bơi và quần áo để thay.", "Có khá nhiều nhà hàng với các hương vị khác nhau bên trong VinWonders Nha Trang, bạn có thể thưởng thức với chi phí hợp lý."] },
  { id: "vw-aq", name: "VinKE & Thủy cung Times City", place: "ha-noi", address: "458 Minh Khai, Hai Bà Trưng, Hà Nội", img: `${IMG}/aquarium.webp`, from: 250, photos: 86,
    intro: ["Thủy cung trong nhà với hàng nghìn sinh vật biển.", "Khu vui chơi hướng nghiệp VinKE dành cho trẻ em.", "Mở cửa cả ngày, không phụ thuộc thời tiết."],
    why: "Điểm vui chơi trong nhà lý tưởng giữa lòng Hà Nội: thủy cung, show nàng tiên cá và khu hướng nghiệp cho bé.",
    notes: ["Không mang đồ ăn, thức uống từ bên ngoài vào thủy cung.", "Trẻ em dưới 100cm được miễn phí vé vào cổng."] },
  { id: "vw-wp", name: "VinWonders Wave Park", place: "hung-yen", address: "Vinhomes Ocean Park 2, Văn Giang, Hưng Yên", img: "/shopping/editorial/park-v1.webp", from: 300, photos: 64,
    intro: ["Biển tạo sóng nhân tạo lớn cho cả gia đình.", "Khu trượt nước và sân khấu nhạc nước buổi tối."],
    why: "Công viên nước và biển tạo sóng ngay cạnh Hà Nội, phù hợp cho chuyến đi trong ngày.",
    notes: ["Mang đồ bơi đúng quy định khi xuống khu nước."] },
  { id: "vp-harbour", name: "Vinpearl Harbour", place: "nha-trang", address: "Đảo Hòn Tre, Nha Trang, Khánh Hòa", img: `${IMG}/harbour.webp`, from: 400, photos: 72,
    intro: ["Phố cảng phong cách châu Âu bên vịnh Nha Trang.", "Show diễn Tata và nhạc nước mỗi tối."],
    why: "Không gian phố cảng rực rỡ để dạo chơi, mua sắm và thưởng thức show diễn về đêm.",
    notes: ["Show Tata diễn ra vào buổi tối, nên đến sớm để chọn chỗ."] },
  { id: "aquafield-nt", name: "Aquafield Nha Trang", place: "nha-trang", address: "Đảo Hòn Tre, Nha Trang, Khánh Hòa", img: "/shopping/editorial/resort-v1.webp", from: 400, photos: 40,
    intro: ["Tổ hợp spa, xông hơi và bể khoáng theo phong cách Hàn Quốc.", "Hồ bơi vô cực nhìn ra biển."],
    why: "Nơi thư giãn trọn vẹn sau một ngày vui chơi với bể khoáng, xông hơi và hồ bơi vô cực.",
    notes: ["Vui lòng mặc đồ bơi khi sử dụng khu hồ bơi."] },
  { id: "mud-hontam", name: "Tắm Bùn Hòn Tằm", place: "nha-trang", address: "Đảo Hòn Tằm, Nha Trang, Khánh Hòa", img: `${IMG}/mud-bath.webp`, from: 400, photos: 58,
    intro: ["Tắm bùn khoáng thiên nhiên giữa rừng nhiệt đới.", "Hồ khoáng nóng và bể sục thư giãn."],
    why: "Trải nghiệm tắm bùn khoáng nổi tiếng Nha Trang trong không gian xanh yên tĩnh.",
    notes: ["Nên mang theo quần áo để thay sau khi tắm bùn."] },
]
type Audience = "adult" | "child" | "senior"
const AUD: { id: Audience; label: string; sub: string; ticket: string }[] = [
  { id: "adult", label: "Người lớn", sub: "Cao từ 140cm", ticket: "Vé người lớn" },
  { id: "child", label: "Trẻ em", sub: "Cao từ 100-139cm", ticket: "Vé trẻ em" },
  { id: "senior", label: "Người cao tuổi", sub: "Từ 60 tuổi", ticket: "Vé người cao tuổi" },
]
type TicketType = { id: string; name: string; img: string; tags: string[]; perks: string[]; desc: string[]; prices: Record<Audience, number>; terms: string[]; facilities: string[]; slots: string[] }
function ticketsOf(v: Venue): TicketType[] {
  const short = v.name.replace("VinWonders ", "")
  return [
    { id: `${v.id}-zoo`, name: `[${v.name}] - Vé trải nghiệm làm "Nhân viên vườn thú nhí"`, img: `${IMG}/zookeeper.webp`, tags: ["Ưu đãi cho Trẻ em", "Giảm 50%"],
      perks: ["Bé hóa thân thành nhân viên sở thú nhí", "Trải nghiệm chăm sóc, tương tác với động vật", "Lớp học diễn ra trong 01 tiếng"],
      desc: [`Vé vào cổng tham quan ${v.name}`, `Cáp treo 2 chiều đến ${v.name}`, "Bộ đồng phục nhân viên vườn thú nhí mang về"],
      prices: { adult: v.from, child: v.from, senior: v.from }, terms: ["Trẻ em có chiều cao từ 99cm trở xuống có thể vào miễn phí.", "Có thể ra vào không giới hạn trong ngày sử dụng."],
      facilities: [`ZooKeeper ${short}`, `ZooKeeper ${short} 2`], slots: ["09:00", "14:00", "15:30"] },
    { id: `${v.id}-gate`, name: `[${v.name}] - Vé vào cổng 1 ngày`, img: v.img, tags: ["Vào cổng nhanh"],
      perks: ["Vui chơi không giới hạn các trò chơi trong công viên", "Xem show diễn theo lịch trong ngày", "Áp dụng cả ngày lễ, cuối tuần"],
      desc: [`Vé vào cổng tham quan ${v.name}`, "Sử dụng toàn bộ trò chơi, trừ trò chơi tính phí riêng"],
      prices: { adult: v.from + 200, child: v.from + 50, senior: v.from + 50 }, terms: ["Vé chỉ có giá trị trong ngày sử dụng đã chọn.", "Không hoàn, hủy sau khi đã thanh toán."],
      facilities: ["Cổng chính"], slots: ["Cả ngày"] },
  ]
}
const venueOf = (id: string) => VENUES.find(v => v.id === id) ?? VENUES[1]
const ticketOf = (id: string) => VENUES.flatMap(ticketsOf).find(t => t.id === id)
const fmt = (n: number) => n.toLocaleString("vi-VN")
const pts = (n: number) => `${fmt(n)} VPoint`
const dd = (d: Date) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`
const ddmmyyyy = (d: Date) => `${dd(d)}/${d.getFullYear()}`
const WEEK = ["Chủ nhật", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"]
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const feeOf = (sub: number) => Math.round(sub * 0.1)

type Qty = Record<Audience, number>
type Guest = { name: string; email: string; phone: string }
type Status = "confirmed" | "done" | "cancelled"
type Order = { id: string; code: string; venueId: string; ticketId: string; date: Date; facility: string; slot: string; qty: Qty; subtotal: number; fee: number; status: Status; createdAt: Date; guest: Guest }
const STATUS: Record<Status, { label: string; badge: "success" | "default" | "danger" }> = {
  confirmed: { label: "Đã xác nhận", badge: "success" }, done: { label: "Đã hoàn thành", badge: "default" }, cancelled: { label: "Đã hủy", badge: "danger" },
}
const GUEST: Guest = { name: "Nguyễn Hoàng Phát", email: "hoangphat@gmail.com", phone: "0328391111" }
function seedOrders(): Order[] {
  const today = startOfDay(new Date())
  const mk = (i: number, status: Status, created: number, use: number): Order => {
    const v = VENUES[1], t = ticketsOf(v)[0]; const qty = { adult: 0, child: 2, senior: 0 }; const subtotal = t.prices.child * 2
    return { id: `seed-${i}`, code: `VW${1234560 + i}`, venueId: v.id, ticketId: t.id, date: addDays(today, use), facility: t.facilities[0], slot: t.slots[1], qty, subtotal, fee: feeOf(subtotal), status, createdAt: new Date(addDays(today, created).getTime() + (9 * 60 + 12 * i) * 60e3), guest: GUEST }
  }
  return [mk(1, "confirmed", 0, 3), mk(2, "cancelled", 0, 5), mk(3, "done", -1, -1), mk(4, "done", -9, -8)]
}

type Route =
  | { s: "home" } | { s: "place"; place: PlaceId } | { s: "search" } | { s: "detail"; venue: string }
  | { s: "review" } | { s: "pay" } | { s: "success"; order: string } | { s: "order"; order: string } | { s: "tickets"; order: string }
type Draft = { venueId: string; ticketId: string; date: Date; facility: string; slot: string; qty: Qty }
type SheetId = "" | "intro" | "date" | "ticket" | "options"

function Ico({ icon, size = 20 }: { icon: typeof Search01Icon; size?: number }) { return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} aria-hidden /> }
function Price({ value, variant = "titleXs" }: { value: number; variant?: "titleXs" | "titleS" | "titleM" }) {
  return <span className="vw-price"><Ico icon={Coins01Icon} size={16} /><Text variant={variant}>{pts(value)}</Text></span>
}

/* Nhóm nội dung trong sheet: sheet DLS đã có lề màn hình nên không lồng Section (tránh lề kép). */
function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="vw-group"><Text as="h3" variant="titleS">{title}</Text>{children}</div>
}

/* ───────────── Mini app ───────────── */
export function VinWondersMiniApp({ onExit }: { onExit: () => void }) {
  const [stack, setStack] = React.useState<Route[]>([{ s: "home" }])
  const [homeTab, setHomeTab] = React.useState<"explore" | "mine">("explore")
  const [orders, setOrders] = React.useState<Order[]>(seedOrders)
  const [draft, setDraft] = React.useState<Draft | null>(null)
  const [guest, setGuest] = React.useState<Guest>(GUEST)
  const [sheet, setSheet] = React.useState<SheetId>("")
  const [toast, setToast] = React.useState("")
  const scroller = React.useRef<HTMLDivElement>(null)
  const route = stack[stack.length - 1]
  const push = (r: Route) => { setSheet(""); setStack(s => [...s, r]) }
  const back = () => { setSheet(""); if (stack.length <= 1) onExit(); else setStack(s => s.slice(0, -1)) }
  const home = (tab: "explore" | "mine" = "explore") => { setSheet(""); setHomeTab(tab); setStack([{ s: "home" }]) }
  React.useEffect(() => { scroller.current?.scrollTo({ top: 0 }) }, [stack.length, route.s])
  React.useEffect(() => { if (!toast) return; const t = window.setTimeout(() => setToast(""), 1800); return () => window.clearTimeout(t) }, [toast])

  const openVenue = (id: string) => push({ s: "detail", venue: id })
  const startDraft = (venueId: string, ticketId: string) => {
    const t = ticketOf(ticketId)!
    setDraft(d => d && d.ticketId === ticketId ? d : { venueId, ticketId, date: d?.date ?? startOfDay(new Date()), facility: t.facilities[0], slot: t.slots[0], qty: { adult: 0, child: 1, senior: 0 } })
  }
  const placeOrder = () => {
    if (!draft) return
    const t = ticketOf(draft.ticketId)!
    const subtotal = AUD.reduce((s, a) => s + t.prices[a.id] * draft.qty[a.id], 0)
    const o: Order = { ...draft, id: `o-${Date.now()}`, code: `VW${String(Date.now()).slice(-7)}`, subtotal, fee: feeOf(subtotal), status: "confirmed", createdAt: new Date(), guest }
    setOrders(list => [o, ...list])
    setStack(s => [...s.filter(r => r.s === "home"), { s: "success", order: o.id }])
  }

  let body: React.ReactNode
  let footer: React.ReactNode = null
  if (route.s === "home") body = <HomeScreen tab={homeTab} setTab={setHomeTab} orders={orders} onBack={back} onSearch={() => push({ s: "search" })} onPlace={p => push({ s: "place", place: p })} onVenue={openVenue} onOrder={id => push({ s: "order", order: id })} />
  else if (route.s === "place") {
    const p = PLACES.find(x => x.id === route.place)!
    body = <><TopBar title={p.name} onBack={back} /><div className="vw-pad vw-stack vw-gap-top">{VENUES.filter(v => v.place === p.id).map(v => <VenueRow key={v.id} venue={v} onPress={() => openVenue(v.id)} />)}</div></>
  } else if (route.s === "search") body = <SearchScreen onBack={back} onPlace={p => push({ s: "place", place: p })} onVenue={openVenue} />
  else if (route.s === "detail") {
    const v = venueOf(route.venue); const list = ticketsOf(v)
    body = <DetailScreen venue={v} tickets={list} draft={draft} onBack={back} sheet={sheet} setSheet={setSheet} scroller={scroller}
      onPickDate={d => setDraft(x => x ? { ...x, date: d } : { venueId: v.id, ticketId: list[0].id, date: d, facility: list[0].facilities[0], slot: list[0].slots[0], qty: { adult: 0, child: 1, senior: 0 } })}
      onTicket={(id, next) => { startDraft(v.id, id); setSheet(next) }} setDraft={setDraft} onContinue={() => push({ s: "review" })} toast={setToast} />
    footer = <div className="vw-foot-row"><span className="vw-foot-total"><Text variant="bodyXs" color="foregroundSecondary">Giá chỉ từ</Text><Price value={v.from} variant="titleS" /></span><Button size="48" onClick={() => { startDraft(v.id, (draft?.venueId === v.id ? draft.ticketId : list[0].id)); setSheet("options") }}>Chọn vé mua</Button></div>
  } else if (route.s === "review" && draft) {
    const t = ticketOf(draft.ticketId)!; const sub = AUD.reduce((s, a) => s + t.prices[a.id] * draft.qty[a.id], 0)
    body = <ReviewScreen draft={draft} guest={guest} setGuest={setGuest} onBack={back} onEdit={() => { back(); setSheet("options") }} />
    footer = <ReviewFooter total={sub + feeOf(sub)} guest={guest} onConfirm={() => push({ s: "pay" })} />
  } else if (route.s === "pay" && draft) body = <PayScreen draft={draft} onBack={back} onPaid={placeOrder} />
  else if ((route.s === "success" || route.s === "order") && orders.find(o => o.id === route.order)) {
    const o = orders.find(x => x.id === route.order)!
    body = <OrderScreen order={o} success={route.s === "success"} onBack={back} onTickets={() => push({ s: "tickets", order: o.id })} toast={setToast} />
    if (route.s === "success") footer = <Button size="48" onClick={() => home("mine")}>Về trang chủ</Button>
  } else if (route.s === "tickets" && orders.find(o => o.id === route.order)) body = <TicketsScreen order={orders.find(o => o.id === route.order)!} onBack={back} />
  else body = <><TopBar title="VinWonders" onBack={() => home()} /><EmptyState emptyKind="tickets-empty" title="Không tìm thấy đơn" description="Vui lòng quay lại trang chủ để tiếp tục." actionLabel="Về trang chủ" onAction={() => home()} /></>

  return <div className="vw" data-screen={route.s}>
    <div className="vw-scroll" ref={scroller}>{body}</div>
    {footer && <FixedBottom placement="payment" className="vw-foot">{footer}</FixedBottom>}
    {toast && <div className="vw-toast" role="status"><Ico icon={CheckmarkCircle02Icon} />{toast}</div>}
  </div>
}

/* Thanh tiêu đề: chừa status bar + cụm [··· | ✕] của shell bên phải. */
function TopBar({ title, onBack }: { title: string; onBack: () => void }) {
  return <Header onBack={onBack} title={title} background={false} statusChrome={<div className="vw-status" aria-hidden />} className="vw-topbar" />
}

/* ───────────── Trang chủ (Khám phá đặt vé / Vé của tôi) ───────────── */
function HomeScreen({ tab, setTab, orders, onBack, onSearch, onPlace, onVenue, onOrder }: {
  tab: "explore" | "mine"; setTab: (t: "explore" | "mine") => void; orders: Order[]; onBack: () => void; onSearch: () => void
  onPlace: (p: PlaceId) => void; onVenue: (id: string) => void; onOrder: (id: string) => void
}) {
  return <>
    <div className="vw-hero">
      <img src={`${IMG}/hero-swing.webp`} alt="Trò chơi đu quay tại VinWonders" />
      <div className="vw-hero-bar"><IconButton icon="back" label="Thoát mini app" tone="white" onClick={onBack} /><Text as="h1" variant="titleM" color="foregroundWhite">Trải nghiệm</Text></div>
    </div>
    <div className="vw-sheet">
      <Tab layout="fill" tabs={[{ value: "explore", label: "Khám phá đặt vé" }, { value: "mine", label: "Vé của tôi" }]} activeTab={tab} onTabChange={v => setTab(v as "explore" | "mine")} />
      {tab === "explore" ? <div className="vw-sections">
        <button type="button" className="vw-search-trigger" onClick={onSearch} aria-label="Tìm kiếm địa điểm hoặc hoạt động"><Ico icon={Search01Icon} /><Text variant="bodyM" color="foregroundPlaceholder">Tìm kiếm địa điểm / hoạt động</Text></button>
        <Section title="Địa điểm" paddingTop={false} paddingBottom={false}>
          <div className="vw-places">{PLACES.map(p => <button type="button" key={p.id} className="vw-place" onClick={() => onPlace(p.id)}>
            <ImageFrame src={p.img} alt="" ratio="square" className="vw-place-img" />
            <Text variant="titleXs">{p.name}</Text><Text variant="bodyXs" color="foregroundSecondary">{VENUES.filter(v => v.place === p.id).length} điểm đến</Text>
          </button>)}</div>
        </Section>
        <Section title="Khám phá các hoạt động" paddingTop={false} paddingBottom={false}>
          <div className="vw-stack">{VENUES.map(v => <VenueRow key={v.id} venue={v} onPress={() => onVenue(v.id)} />)}</div>
        </Section>
      </div> : <MyTickets orders={orders} onOrder={onOrder} onExplore={() => setTab("explore")} />}
    </div>
  </>
}

function VenueRow({ venue, onPress }: { venue: Venue; onPress: () => void }) {
  return <button type="button" className="vw-card vw-venue" onClick={onPress}>
    <ImageFrame src={venue.img} alt="" ratio="square" className="vw-thumb" />
    <span className="vw-venue-copy"><Text variant="titleS">{venue.name}</Text><span><Text as="p" variant="bodyXs" color="foregroundSecondary">Giá chỉ từ</Text><Price value={venue.from} /></span></span>
  </button>
}

const FILTERS: { id: "all" | Status; label: string }[] = [{ id: "all", label: "Tất cả" }, { id: "confirmed", label: "Đã xác nhận" }, { id: "done", label: "Đã hoàn thành" }, { id: "cancelled", label: "Đã hủy" }]
function dayGroup(d: Date) { const diff = Math.round((startOfDay(new Date()).getTime() - startOfDay(d).getTime()) / 864e5); return diff <= 0 ? "Hôm nay" : diff === 1 ? "Hôm qua" : "Trước đó" }
function MyTickets({ orders, onOrder, onExplore }: { orders: Order[]; onOrder: (id: string) => void; onExplore: () => void }) {
  const [filter, setFilter] = React.useState<"all" | Status>("all")
  const list = orders.filter(o => filter === "all" || o.status === filter)
  const groups = ["Hôm nay", "Hôm qua", "Trước đó"].map(g => [g, list.filter(o => dayGroup(o.createdAt) === g)] as const).filter(([, l]) => l.length)
  return <div className="vw-sections">
    <div className="vw-chips" role="group" aria-label="Lọc trạng thái vé">{FILTERS.map(f => <Chip key={f.id} variant="outline" presentation="surface" selected={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</Chip>)}</div>
    {groups.length ? groups.map(([g, l]) => <Section key={g} title={g} paddingTop={false} paddingBottom={false}><div className="vw-stack">{l.map(o => {
      const v = venueOf(o.venueId)
      return <button type="button" key={o.id} className="vw-card vw-order-card" onClick={() => onOrder(o.id)}>
        <span className="vw-order-copy">
          <Text variant="titleS">{v.name}</Text>
          <Badge variant={STATUS[o.status].badge}>{STATUS[o.status].label}</Badge>
          <Text variant="bodyXs" color="foregroundSecondary">Mã đơn hàng: {o.code}</Text>
          <Text variant="bodyXs" color="foregroundSecondary">Ngày sử dụng: {ddmmyyyy(o.date)}</Text>
          <span className="vw-inline"><Text variant="bodyXs" color="foregroundSecondary">Tổng thanh toán:</Text><Price value={o.subtotal + o.fee} /></span>
        </span>
        <ImageFrame src={v.img} alt="" ratio="square" className="vw-thumb" />
      </button>
    })}</div></Section>) : <EmptyState emptyKind="tickets-empty" title="Chưa có vé" description="Vé bạn đặt sẽ được lưu tại đây." actionLabel="Khám phá đặt vé" onAction={onExplore} />}
  </div>
}

/* ───────────── Tìm kiếm (Focus / Typing) ───────────── */
function SearchScreen({ onBack, onPlace, onVenue }: { onBack: () => void; onPlace: (p: PlaceId) => void; onVenue: (id: string) => void }) {
  const [q, setQ] = React.useState("")
  const [place, setPlace] = React.useState<"all" | PlaceId>("all")
  const [recent] = React.useState(["Nha Trang", "VinWonders Phú Quốc"])
  const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase()
  const k = norm(q.trim())
  const places = k ? PLACES.filter(p => norm(p.name).includes(k)) : []
  const venues = k ? VENUES.filter(v => norm(v.name).includes(k) || norm(PLACES.find(p => p.id === v.place)!.name).includes(k)) : []
  return <>
    <TopBar title="Tìm kiếm" onBack={onBack} />
    <div className="vw-pad"><SearchBar autoFocus value={q} onChange={setQ} onClear={() => setQ("")} placeholder="Tìm kiếm điểm đến" aria-label="Tìm kiếm điểm đến" /></div>
    {!k ? <div className="vw-sections vw-gap-top">
      <Section title="Tìm kiếm gần đây" paddingTop={false} paddingBottom={false}>
        <div>{recent.map(r => <ItemListItem key={r} prefix={<Ico icon={Clock04Icon} size={24} />} prefixType="icon" label={r} onPress={() => setQ(r)} />)}</div>
      </Section>
      <Section title="Khám phá các hoạt động" paddingTop={false} paddingBottom={false}>
        <div className="vw-chips">{[{ id: "all" as const, name: "Tất cả" }, ...PLACES].map(p => <Chip key={p.id} variant="outline" presentation="surface" selected={place === p.id} onClick={() => setPlace(p.id)}>{p.name}</Chip>)}</div>
        <div className="vw-stack">{VENUES.filter(v => place === "all" || v.place === place).map(v => <VenueRow key={v.id} venue={v} onPress={() => onVenue(v.id)} />)}</div>
      </Section>
    </div> : places.length + venues.length ? <div className="vw-pad vw-gap-top">
      {places.map(p => <ItemListItem key={p.id} prefix={<Ico icon={Location01Icon} size={24} />} prefixType="icon" label={p.name} sublabel={`${VENUES.filter(v => v.place === p.id).length} điểm tham quan, hoạt động`} onPress={() => onPlace(p.id)} />)}
      {venues.map(v => <ItemListItem key={v.id} prefix={<Ico icon={FerrisWheelIcon} size={24} />} prefixType="icon" label={v.name} sublabel={PLACES.find(p => p.id === v.place)!.name} onPress={() => onVenue(v.id)} />)}
    </div> : <EmptyState emptyKind="search" title="Không tìm thấy kết quả" description={`Không có địa điểm hoặc hoạt động phù hợp với "${q.trim()}".`} />}
  </>
}

/* ───────────── Chi tiết địa điểm + sheet ───────────── */
const DETAIL_TABS = [{ value: "tickets", label: "Các loại vé" }, { value: "about", label: "Về VinWonders" }, { value: "notes", label: "Những điểm cần lưu ý" }]
function DetailScreen({ venue, tickets, draft, onBack, sheet, setSheet, scroller, onPickDate, onTicket, setDraft, onContinue, toast }: {
  venue: Venue; tickets: TicketType[]; draft: Draft | null; onBack: () => void; sheet: SheetId; setSheet: (s: SheetId) => void
  scroller: React.RefObject<HTMLDivElement | null>; onPickDate: (d: Date) => void; onTicket: (id: string, next: SheetId) => void
  setDraft: React.Dispatch<React.SetStateAction<Draft | null>>; onContinue: () => void; toast: (s: string) => void
}) {
  const [tab, setTab] = React.useState("tickets")
  const refs = { tickets: React.useRef<HTMLDivElement>(null), about: React.useRef<HTMLDivElement>(null), notes: React.useRef<HTMLDivElement>(null) }
  const today = startOfDay(new Date())
  const picked = draft?.date ?? today
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, i))
  const jump = (v: string) => { setTab(v); const el = refs[v as keyof typeof refs].current, sc = scroller.current; if (el && sc) sc.scrollTo({ top: el.offsetTop - sc.offsetTop - 56, behavior: "smooth" }) }
  const ticket = draft ? ticketOf(draft.ticketId) : undefined
  const map = () => toast("Đang mở bản đồ…")
  return <>
    <div className="vw-cover">
      <img src={venue.img} alt={venue.name} />
      <div className="vw-cover-bar"><IconButton icon="back" label="Quay lại" shape="circle" onClick={onBack} /></div>
      <span className="vw-cover-count"><Ico icon={Album02Icon} size={16} /><Text variant="captionM" color="foregroundWhite">{venue.photos}</Text></span>
    </div>
    <div className="vw-paper">
      <div className="vw-pad vw-head">
        <Text as="h1" variant="titleL">{venue.name}</Text>
        <span className="vw-meta"><Ico icon={MapsIcon} size={16} /><Text variant="bodyS" color="foregroundSecondary">{venue.address}</Text><TextButton size={20} onClick={map}>Xem bản đồ</TextButton></span>
        <span className="vw-meta"><Ico icon={Clock01Icon} size={16} /><Text variant="bodyS" color="foregroundSecondary">Giờ hoạt động: {HOURS}</Text></span>
        <span className="vw-meta"><Ico icon={Coins01Icon} size={16} /><Text variant="bodyS" color="foregroundSecondary">Giá vé: Chỉ từ {pts(venue.from)}</Text></span>
        <div className="vw-intro-card">
          <Text variant="titleXs">Giới thiệu</Text>
          <ul className="vw-bullets vw-clamp"><li><Text variant="bodyS">{venue.intro[0]}</Text></li></ul>
          <TextButton size={20} onClick={() => setSheet("intro")}>Xem thêm</TextButton>
        </div>
      </div>
      <div className="vw-tabs-sticky"><Tab layout="scroll" inset="screen" tabs={DETAIL_TABS} activeTab={tab} onTabChange={jump} /></div>

      <div ref={refs.tickets} className="vw-block">
        <Section title="Các loại vé" paddingTop={false} paddingBottom={false}>
          <div className="vw-days" role="listbox" aria-label="Chọn ngày sử dụng">
            <button type="button" className="vw-day" onClick={() => setSheet("date")}><Text variant="bodyXs">Chọn ngày</Text><Ico icon={Calendar03Icon} /></button>
            {days.map((d, i) => { const on = startOfDay(picked).getTime() === d.getTime(); return <button type="button" role="option" aria-selected={on} key={i} data-on={on || undefined} className="vw-day" onClick={() => onPickDate(d)}>
              <Text variant="bodyXs" color="foregroundSecondary">{i === 0 ? "Hôm nay" : WEEK[d.getDay()]}</Text><Text variant="titleXs">{dd(d)}</Text><Text variant="caption2xs" color="foregroundSecondary">Từ {fmt(venue.from)}</Text>
            </button> })}
            {!days.some(d => d.getTime() === startOfDay(picked).getTime()) && <button type="button" role="option" aria-selected className="vw-day" data-on onClick={() => setSheet("date")}><Text variant="bodyXs" color="foregroundSecondary">{WEEK[picked.getDay()]}</Text><Text variant="titleXs">{dd(picked)}</Text><Text variant="caption2xs" color="foregroundSecondary">Từ {fmt(venue.from)}</Text></button>}
          </div>
          <div className="vw-stack">{tickets.map(t => <div key={t.id} className="vw-card vw-ticket">
            <Text as="h3" variant="titleS">{t.name}</Text>
            <div className="vw-tags">{t.tags.map((g, i) => <Badge key={g} variant={i === 0 ? "success" : "info"}>{g}</Badge>)}</div>
            <ul className="vw-checks">{t.perks.map(p => <li key={p}><Ico icon={Tick02Icon} size={16} /><Text variant="bodyS">{p}</Text></li>)}</ul>
            <TextButton size={20} onClick={() => onTicket(t.id, "ticket")}>Xem chi tiết</TextButton>
            <Divider />
            <div className="vw-ticket-foot"><span><Text as="p" variant="bodyXs" color="foregroundSecondary">Giá chỉ từ</Text><Price value={Math.min(...Object.values(t.prices))} /></span><Button size="40" onClick={() => onTicket(t.id, "options")}>Mua vé</Button></div>
          </div>)}</div>
        </Section>
      </div>
      <div ref={refs.about} className="vw-block">
        <Section title={`Về ${venue.name}`} paddingTop={false} paddingBottom={false}>
          <div className="vw-card vw-text-card"><Text variant="titleXs">Tại sao nên đến {venue.name}</Text><Text as="p" variant="bodyS" className="vw-clamp">{venue.why}</Text><TextButton size={20} onClick={() => setSheet("intro")}>Xem thêm</TextButton></div>
        </Section>
      </div>
      <div ref={refs.notes} className="vw-block">
        <Section title="Lưu ý" paddingTop={false} paddingBottom={false}>
          <div className="vw-card vw-text-card">{venue.notes.map(n => <Text as="p" key={n} variant="bodyS">{n}</Text>)}</div>
        </Section>
      </div>
    </div>

    {/* Figma Giới thiệu 33116:20209 */}
    <BottomSheet open={sheet === "intro"} onClose={() => setSheet("")} onBack={() => setSheet("")} title="Giới thiệu" closeIcon="x" height="hug">
      <div className="vw-sheet-body"><ul className="vw-bullets">{venue.intro.map(i => <li key={i}><Text variant="bodyM">{i}</Text></li>)}</ul><Text as="p" variant="bodyM" color="foregroundSecondary">{venue.why}</Text></div>
    </BottomSheet>
    {/* Figma Chọn ngày 33122:15325 */}
    <BottomSheet open={sheet === "date"} onClose={() => setSheet(ticket ? "options" : "")} onBack={() => setSheet(ticket ? "options" : "")} title="Chọn ngày" closeIcon="x" height="max">
      <div className="vw-sheet-body vw-calendar">
        <Calendar mode="single" locale={vi} numberOfMonths={2} showOutsideDays={false} selected={picked} defaultMonth={picked} disabled={{ before: today }} onSelect={d => { if (d) { onPickDate(d); setSheet(ticket ? "options" : "") } }} />
        <span className="vw-inline"><Ico icon={InformationCircleIcon} size={16} /><Text variant="bodyXs" color="foregroundSecondary">Giá vé từ {pts(venue.from)} cho mọi ngày mở cửa.</Text></span>
      </div>
    </BottomSheet>
    {/* Figma Chi tiết vé 33132:16456 */}
    <BottomSheet open={sheet === "ticket" && !!ticket} onClose={() => setSheet("")} onBack={() => setSheet("")} title="Chi tiết vé" closeIcon="x" height="max">
      {ticket && <TicketDetail ticket={ticket} onBuy={() => setSheet("options")} />}
    </BottomSheet>
    {/* Figma Tùy chọn đặt vé 33135:17968 */}
    <BottomSheet open={sheet === "options" && !!ticket && !!draft} onClose={() => setSheet("")} onBack={() => setSheet("")} title="Tùy chọn đặt vé" closeIcon="x" height="hug">
      {ticket && draft && <Options ticket={ticket} draft={draft} setDraft={setDraft} onDate={() => setSheet("date")} onContinue={onContinue} />}
    </BottomSheet>
  </>
}

function TicketDetail({ ticket, onBuy }: { ticket: TicketType; onBuy: () => void }) {
  const [open, setOpen] = React.useState<string>("hours")
  const guide = [
    { id: "hours", label: "Giờ hoạt động", body: HOURS },
    { id: "show", label: "Lịch biểu diễn", body: "Show diễn chính lúc 19:30 hằng ngày, có thể thay đổi theo thời tiết." },
    { id: "redeem", label: "Cách đổi", body: "Xuất trình mã QR vé điện tử tại cổng soát vé, không cần đổi vé giấy." },
    { id: "address", label: "Địa chỉ", body: "Xem địa chỉ chi tiết trong thông tin địa điểm." },
  ]
  return <div className="vw-sheet-body vw-sheet-scroll">
    <ImageFrame src={ticket.img} alt={ticket.name} ratio="wide" className="vw-ticket-img" />
    <Text as="h3" variant="titleM">{ticket.name}</Text>
    <div className="vw-tags">{ticket.tags.map((g, i) => <Badge key={g} variant={i === 0 ? "success" : "info"}>{g}</Badge>)}</div>
    <ul className="vw-checks">{ticket.perks.map(p => <li key={p}><Ico icon={Tick02Icon} size={16} /><Text variant="bodyS">{p}</Text></li>)}</ul>
    <Divider />
    <Group title="Mô tả"><ul className="vw-bullets">{ticket.desc.map(d => <li key={d}><Text variant="bodyS">{d}</Text></li>)}</ul></Group>
    <Divider />
    <Group title="Giá vé"><div>{AUD.map(a => <ItemListItem key={a.id} label={a.label} sublabel={a.sub} suffix={<Price value={ticket.prices[a.id]} />} />)}</div></Group>
    <Divider />
    <Group title="Điều kiện - điều khoản"><ul className="vw-bullets">{ticket.terms.map(d => <li key={d}><Text variant="bodyS">{d}</Text></li>)}</ul></Group>
    <Divider />
    <Group title="Hướng dẫn sử dụng">
      <div className="vw-card vw-accordion">{guide.map((g, i) => <div key={g.id}>
        <ItemListItem label={g.label} divider={i < guide.length - 1 && open !== g.id} suffix={<Ico icon={open === g.id ? ArrowUp01Icon : ArrowDown01Icon} />} onPress={() => setOpen(open === g.id ? "" : g.id)} />
        {open === g.id && <ul className="vw-bullets vw-accordion-body"><li><Text variant="bodyS">{g.body}</Text></li></ul>}
      </div>)}</div>
    </Group>
    <Button size="48" onClick={onBuy}>Mua vé</Button>
  </div>
}

function Options({ ticket, draft, setDraft, onDate, onContinue }: { ticket: TicketType; draft: Draft; setDraft: React.Dispatch<React.SetStateAction<Draft | null>>; onDate: () => void; onContinue: () => void }) {
  const set = (patch: Partial<Draft>) => setDraft(d => d ? { ...d, ...patch } : d)
  const total = AUD.reduce((s, a) => s + ticket.prices[a.id] * draft.qty[a.id], 0)
  const count = AUD.reduce((s, a) => s + draft.qty[a.id], 0)
  return <div className="vw-options">
    <div className="vw-sheet-body">
      <Text as="h3" variant="titleM">{ticket.name}</Text>
      <span className="vw-inline vw-between"><span className="vw-inline"><Ico icon={Calendar03Icon} size={16} /><Text variant="bodyS">Ngày sử dụng: {WEEK[draft.date.getDay()]}, {ddmmyyyy(draft.date)}</Text></span><TextButton size={20} onClick={onDate}>Đổi ngày</TextButton></span>
      <Divider />
      <Group title="Chọn cơ sở"><div className="vw-chips vw-wrap">{ticket.facilities.map(f => <Chip key={f} variant="outline" presentation="surface" selected={draft.facility === f} onClick={() => set({ facility: f })}>{f}</Chip>)}</div></Group>
      <Divider />
      <Group title="Chọn khung giờ"><div className="vw-chips vw-wrap">{ticket.slots.map(f => <Chip key={f} variant="outline" presentation="surface" selected={draft.slot === f} onClick={() => set({ slot: f })}>{f}</Chip>)}</div></Group>
      <Divider />
      <Group title="Số lượng vé"><div className="vw-stack">{AUD.map(a => <div key={a.id} className="vw-qty">
        <span><Text as="p" variant="titleXs">{a.label}</Text><Text as="p" variant="bodyXs" color="foregroundSecondary">{a.sub}</Text><Price value={ticket.prices[a.id]} /></span>
        <span className="vw-stepper">
          <IconButton icon={MinusSignIcon} label={`Bớt vé ${a.label.toLowerCase()}`} shape="circle" disabled={!draft.qty[a.id]} onClick={() => set({ qty: { ...draft.qty, [a.id]: Math.max(0, draft.qty[a.id] - 1) } })} />
          <Text variant="titleS" aria-live="polite">{draft.qty[a.id]}</Text>
          <IconButton icon={PlusSignIcon} label={`Thêm vé ${a.label.toLowerCase()}`} shape="circle" disabled={draft.qty[a.id] >= 10} onClick={() => set({ qty: { ...draft.qty, [a.id]: draft.qty[a.id] + 1 } })} />
        </span>
      </div>)}</div></Group>
    </div>
    <div className="vw-foot-row vw-sheet-foot"><span className="vw-foot-total"><Text variant="bodyXs" color="foregroundSecondary">Tổng giá vé</Text><Price value={total} variant="titleS" /></span><Button size="48" disabled={!count} onClick={onContinue}>Tiếp tục</Button></div>
  </div>
}

/* ───────────── Kiểm tra thông tin (33139:25820) ───────────── */
function VenueInfo({ venue }: { venue: Venue }) {
  return <div className="vw-card vw-text-card">
    <Text variant="titleS">{venue.name}</Text>
    <span className="vw-meta"><Ico icon={MapsIcon} size={16} /><Text variant="bodyS" color="foregroundSecondary">{venue.address}</Text></span>
    <span className="vw-meta"><Ico icon={Clock01Icon} size={16} /><Text variant="bodyS" color="foregroundSecondary">Giờ hoạt động: {HOURS}</Text></span>
  </div>
}
function ChosenTicket({ ticketId, facility, slot, date, qty, onEdit }: { ticketId: string; facility: string; slot: string; date: Date; qty: Qty; onEdit?: () => void }) {
  const t = ticketOf(ticketId)!
  return <div className="vw-card vw-text-card">
    <span className="vw-inline"><Ico icon={Ticket01Icon} /><Text variant="titleXs">Vé đã chọn</Text></span>
    <Divider />
    <Text variant="titleS">{t.name}</Text>
    <div className="vw-tags">{t.tags.map((g, i) => <Badge key={g} variant={i === 0 ? "success" : "info"}>{g}</Badge>)}</div>
    <span className="vw-meta"><Ico icon={Building03Icon} size={16} /><Text variant="bodyS" color="foregroundSecondary">Cơ sở: {facility}</Text></span>
    <span className="vw-meta"><Ico icon={Clock01Icon} size={16} /><Text variant="bodyS" color="foregroundSecondary">{slot}, {ddmmyyyy(date)}</Text></span>
    {AUD.filter(a => qty[a.id]).map(a => <span key={a.id} className="vw-meta"><Ico icon={Ticket01Icon} size={16} /><Text variant="bodyS" color="foregroundSecondary">{a.ticket} x {qty[a.id]}</Text></span>)}
    {onEdit && <TextButton size={20} onClick={onEdit}>Chỉnh sửa</TextButton>}
  </div>
}
function CostSummary({ ticketId, qty, totalLabel }: { ticketId: string; qty: Qty; totalLabel: string }) {
  const t = ticketOf(ticketId)!
  const sub = AUD.reduce((s, a) => s + t.prices[a.id] * qty[a.id], 0)
  return <div className="vw-card vw-text-card">
    <div className="vw-row"><Text variant="bodyS">{t.name}</Text><Price value={sub} /></div>
    {AUD.filter(a => qty[a.id]).map(a => <div key={a.id} className="vw-row vw-row-sub"><Text variant="bodyXs" color="foregroundSecondary">{a.ticket} x {qty[a.id]}</Text><Text variant="bodyXs" color="foregroundSecondary">{pts(t.prices[a.id] * qty[a.id])}</Text></div>)}
    <div className="vw-row"><span className="vw-inline"><Text variant="bodyS">Phí</Text><Ico icon={HelpCircleIcon} size={16} /></span><Price value={feeOf(sub)} /></div>
    <Divider lineStyle="dash" />
    <div className="vw-row"><Text variant="titleXs">{totalLabel}</Text><Price value={sub + feeOf(sub)} variant="titleS" /></div>
  </div>
}
const validEmail = (e: string) => /^\S+@\S+\.\S+$/.test(e)
const validPhone = (p: string) => /^0\d{9}$/.test(p.replace(/\s/g, ""))
function ReviewScreen({ draft, guest, setGuest, onBack, onEdit }: { draft: Draft; guest: Guest; setGuest: React.Dispatch<React.SetStateAction<Guest>>; onBack: () => void; onEdit: () => void }) {
  const v = venueOf(draft.venueId)
  const [touched, setTouched] = React.useState<Record<string, boolean>>({})
  const err = { name: !guest.name.trim() ? "Vui lòng nhập họ và tên" : "", email: !validEmail(guest.email) ? "Email chưa đúng định dạng" : "", phone: !validPhone(guest.phone) ? "Số điện thoại gồm 10 chữ số" : "" }
  const field = (k: keyof Guest, label: string, type: string) => <TextField variant="vinclub" label={label} type={type} value={guest[k]} placeholder={label.replace(" *", "")} inputMode={k === "phone" ? "numeric" : undefined}
    error={touched[k] ? err[k] || undefined : undefined} onBlur={() => setTouched(t => ({ ...t, [k]: true }))} onChange={e => setGuest(g => ({ ...g, [k]: e.target.value }))} />
  return <>
    <TopBar title="Kiểm tra thông tin" onBack={onBack} />
    <div className="vw-sections">
      <VenueInfo venue={v} />
      <ChosenTicket {...draft} onEdit={onEdit} />
      <div className="vw-card vw-text-card vw-form"><Text variant="titleXs">Thông tin người đặt vé</Text>{field("name", "Họ và tên *", "text")}{field("email", "Email (Nhận đơn hàng) *", "email")}{field("phone", "Số điện thoại *", "tel")}</div>
      <div className="vw-stack"><Text variant="titleXs">Tóm tắt chi phí</Text><CostSummary ticketId={draft.ticketId} qty={draft.qty} totalLabel="Tổng thanh toán" /></div>
    </div>
  </>
}
function ReviewFooter({ total, guest, onConfirm }: { total: number; guest: Guest; onConfirm: () => void }) {
  const [agree, setAgree] = React.useState(true)
  const ok = agree && guest.name.trim() && validEmail(guest.email) && validPhone(guest.phone)
  return <div className="vw-foot-col">
    <label className="vw-consent"><Checkbox checked={agree} onChange={setAgree} aria-label="Đồng ý điều khoản" /><Text variant="bodyXs">Tôi xác nhận rằng đã đọc và đồng ý với Điều khoản dịch vụ và Chính sách bảo vệ DLCN</Text></label>
    <div className="vw-foot-row"><span className="vw-foot-total"><Text variant="bodyXs" color="foregroundSecondary">Tổng thanh toán</Text><Price value={total} variant="titleS" /></span><Button size="48" disabled={!ok} onClick={onConfirm}>Xác nhận</Button></div>
  </div>
}

/* ───────────── Thanh toán (33173:24990 thiếu VPoint / 33177:30718 đủ) ───────────── */
function PayScreen({ draft, onBack, onPaid }: { draft: Draft; onBack: () => void; onPaid: () => void }) {
  const t = ticketOf(draft.ticketId)!
  const sub = AUD.reduce((s, a) => s + t.prices[a.id] * draft.qty[a.id], 0), total = sub + feeOf(sub)
  const [left, setLeft] = React.useState(15 * 60)
  const [paying, setPaying] = React.useState(false)
  React.useEffect(() => { const i = window.setInterval(() => setLeft(s => Math.max(0, s - 1)), 1000); return () => window.clearInterval(i) }, [])
  const enough = VPOINT_AVAILABLE >= total
  const clock = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`
  return <div className="vw-pay">
    <div>
      <TopBar title="Thanh toán" onBack={onBack} />
      <div className="vw-sections">
        <div><InformMessage presentation="payment" hierarchy={left ? "warning" : "error"} icon={<Ico icon={Clock01Icon} />} body={left ? <span className="vw-inline vw-between"><span>Thời gian thanh toán còn lại</span><b>{clock}</b></span> : "Đã hết thời gian thanh toán. Vui lòng đặt lại vé."} /></div>
        <div className="vw-card vw-text-card"><Text variant="titleS">{t.name}</Text><Text variant="bodyS" color="foregroundSecondary">Tổng thanh toán:</Text><Price value={total} variant="titleM" /><TextButton size={20} onClick={onBack}>Xem chi tiết</TextButton></div>
        <div className="vw-card vw-text-card"><Text variant="titleS">Thanh toán bằng VPoint</Text><Divider />
          <Text variant="bodyS" color="foregroundSecondary">VPoint khả dụng của bạn</Text><Price value={VPOINT_AVAILABLE} variant="titleM" />
          {!enough && <Text as="p" variant="bodyS" color="foregroundDanger">VPoint của bạn chưa đủ để thanh toán cho hóa đơn này. Vui lòng nạp thêm VPoint.</Text>}
        </div>
      </div>
    </div>
    <FixedBottom placement="payment" className="vw-foot"><Button size="48" leftIcon={<Ico icon={SquareLock02Icon} />} isLoading={paying} disabled={!enough || !left} onClick={() => { setPaying(true); window.setTimeout(onPaid, 900) }}>Thanh toán</Button></FixedBottom>
  </div>
}

/* ───────────── Successfully (33224:24182) / Chi tiết đơn hàng (33282:16534) ───────────── */
function OrderScreen({ order, success, onBack, onTickets, toast }: { order: Order; success: boolean; onBack: () => void; onTickets: () => void; toast: (s: string) => void }) {
  const v = venueOf(order.venueId)
  const c = order.createdAt
  const bought = `${String(c.getHours()).padStart(2, "0")}:${String(c.getMinutes()).padStart(2, "0")} - ${ddmmyyyy(c)}`
  const copy = () => { try { void navigator.clipboard?.writeText(order.code) } catch {} toast("Đã sao chép mã đơn hàng") }
  const status = STATUS[order.status]
  return <>
    {success ? <div className="vw-status" aria-hidden /> : <TopBar title="Chi tiết đơn hàng" onBack={onBack} />}
    <div className="vw-sections">
      <div className="vw-result">
        <span className="vw-result-icon" data-status={order.status}><Ico icon={order.status === "cancelled" ? InformationCircleIcon : CheckmarkCircle02Icon} size={40} /></span>
        <Text as="h1" variant="titleM">{order.status === "cancelled" ? "Đơn đặt vé đã hủy" : "Xác nhận đặt vé thành công"}</Text>
        <Text variant="bodyS" color="foregroundSecondary">Ngày mua: {bought}</Text>
        {!success && <Badge variant={status.badge}>{status.label}</Badge>}
      </div>
      <div className="vw-card vw-text-card">
        <div className="vw-row"><Text variant="bodyS" color="foregroundSecondary">Mã đơn hàng:</Text><span className="vw-inline"><Text variant="titleXs">{order.code}</Text><IconButton icon={Copy01Icon} label="Sao chép mã đơn hàng" size="24" onClick={copy} /></span></div>
        {order.status !== "cancelled" && <Button variant="secondary" size="40" leftIcon={<Ico icon={Ticket01Icon} />} onClick={onTickets}>Xem vé điện tử</Button>}
      </div>
      <Section title="Thông tin vé" paddingTop={false} paddingBottom={false}><div className="vw-stack"><VenueInfo venue={v} /><ChosenTicket {...order} /></div></Section>
      <Section title="Thông tin thanh toán" paddingTop={false} paddingBottom={false}><CostSummary ticketId={order.ticketId} qty={order.qty} totalLabel={order.status === "cancelled" ? "Đã hoàn" : "Đã thanh toán"} /></Section>
      <Section title="Thông tin khách" paddingTop={false} paddingBottom={false}><div>
        <ItemListItem prefix={<Ico icon={UserCircleIcon} size={24} />} prefixType="icon" label="Khách" sublabel={order.guest.name} />
        <ItemListItem prefix={<Ico icon={CallIcon} size={24} />} prefixType="icon" label="Số điện thoại" sublabel={order.guest.phone} />
        <ItemListItem prefix={<Ico icon={Mail01Icon} size={24} />} prefixType="icon" label="Email nhận đơn hàng" sublabel={order.guest.email} />
      </div></Section>
      <Section title="Thông tin điểm tham quan/ hoạt động" paddingTop={false} paddingBottom={false}><div>
        <ItemListItem prefix={<Ico icon={Location01Icon} size={24} />} prefixType="icon" label="Địa chỉ" sublabel={v.address} suffix={<TextButton size={20} onClick={() => toast("Đang mở bản đồ…")}>Xem bản đồ</TextButton>} />
        <ItemListItem prefix={<Ico icon={CallIcon} size={24} />} prefixType="icon" label="Liên hệ hỗ trợ" sublabel="1900 23 23 89" suffix={<TextButton size={20} onClick={() => { window.location.href = "tel:1900232389" }}>Gọi</TextButton>} />
      </div></Section>
      <Button variant="secondary" size="48" onClick={() => { window.location.href = "tel:1900232389" }}>Liên hệ đổi/ hủy vé</Button>
    </div>
  </>
}

/* ───────────── Vé điện tử (33282:16802) ───────────── */
function TicketsScreen({ order, onBack }: { order: Order; onBack: () => void }) {
  const t = ticketOf(order.ticketId)!
  const passes = AUD.flatMap(a => Array.from({ length: order.qty[a.id] }, (_, i) => ({ a, i })))
  return <>
    <TopBar title="Vé điện tử" onBack={onBack} />
    <div className="vw-pad vw-stack vw-gap-bottom">{passes.map(({ a, i }, n) => {
      const serial = `${order.code.replace(/\D/g, "")}${a.id.length}${n}${i}`
      return <article key={`${a.id}-${i}`} className="vw-pass" aria-label={`Vé ${n + 1}: ${a.ticket}`}>
        <div className="vw-pass-main">
          <img className="vw-pass-logo" src={LOGO} alt="VinWonders" />
          <div className="vw-pass-qr"><QRGraphic payload={JSON.stringify({ prototype: true, order: order.code, serial })} label={`Mã QR vé ${n + 1}`} /></div>
          <Text variant="bodyS" color="foregroundSecondary">S/N: {serial}</Text>
          <Text as="h2" variant="titleL">VÉ VÀO CỬA</Text>
          <Text variant="bodyS" color="foregroundSecondary">Entrance Ticket</Text>
          <Text as="p" variant="bodyM">{t.name}</Text>
          <Text variant="titleM">{order.code}</Text>
          <Text variant="bodyS">{ddmmyyyy(order.date)} · {order.slot} · {order.facility}</Text>
          <span className="vw-pass-aud"><Text variant="titleXs">{a.ticket.toUpperCase()}</Text><Text variant="bodyXs" color="foregroundSecondary">Dành cho khách {a.sub.toLowerCase()}</Text></span>
        </div>
        <Divider lineStyle="dash" />
        <div className="vw-pass-notes"><Text variant="captionMCaps" color="foregroundSecondary">Lưu ý</Text><ul className="vw-bullets">
          {["Không mang đồ ăn, thức uống, động vật vào khu vui chơi.", "Vé chỉ có giá trị sử dụng cho 1 người và 1 lần vào cổng.", "Vé sẽ không được hoàn lại tiền trong bất kỳ trường hợp nào.", "Quý khách vui lòng tự bảo quản mã QR trên vé."].map(x => <li key={x}><Text variant="bodyXs">{x}</Text></li>)}
        </ul><span className="vw-inline"><Ico icon={CallIcon} size={16} /><Text variant="titleXs">1900 6677</Text></span></div>
      </article>
    })}</div>
  </>
}
