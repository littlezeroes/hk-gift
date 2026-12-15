"use client"
/* Mini app Ô tô VinFast (user 02/12): Mua sắm › ô "Ô tô" → mini app riêng.
   Bottom bar cả mini app: Xe · Đại lý · Đặt lịch. Xe = 2 tab Xe cá nhân / Xe dịch vụ (thẻ xe lớn kiểu showroom),
   bấm xe → chi tiết kiểu studio sáng (tên mẫu chữ mờ sau xe, đổi màu, thông số, thao tác nhanh).
   Đặt lịch: Lái thử · Tư vấn · Bảo dưỡng → chọn xe, đại lý, ngày giờ, xác nhận → thành công.
   Chỉ DLS (component + token). Data xe: vinfast-car-data.ts. Điều hướng nội bộ (stack), không đổi URL. */
import * as React from "react"
import { createPortal, flushSync } from "react-dom"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Car01Icon, Store01Icon, Calendar03Icon, SteeringIcon, CustomerService01Icon, Wrench01Icon, 
  Shield01Icon, CallIcon, Navigation03Icon, Clock01Icon, CheckmarkCircle02Icon, ArrowRight01Icon, ArrowLeft01Icon,
  Location01Icon, ArrowDown01Icon, ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons"
import { Text } from "@vsp/design-system/components/base/text/text"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { Section } from "@vsp/design-system/components/composite/section/section"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { HomeIndicator } from "@vsp/design-system/components/composite/screen/screen"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { HomeBottomBar } from "@vsp-dls/home-bottom-bar"
import { CarSolidIcon, StoreSolidIcon, CalendarSolidIcon } from "./vinfast-car-icons"
import { CAR_SPECS } from "./vinfast-car-specs"
import { galleryOf, type GalleryShot } from "./vinfast-car-gallery"
import { EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import {
  CARS, COLOR_META, DEALERS, DEALERS_BY_KM, SERVICE_LABEL, MY_CAR, carOf, carImage, carSide, heroColor, carWeb, paintOf, priceLabel,
  type Car, type CarGroup, type ColorId, type Booking, type Service, type Dealer,
} from "./vinfast-car-data"
import { relBox, wait, frames, reducedMotion } from "./vinfast-car-transition"
import { getCarGL, hasModel, S0, S1, CW, CH } from "./vinfast-car-3d"
import { DepositScreen, DepositResult, OrderScreen, PlanScreen, PayScreen, PayCarResult, DeliverScreen, type CarOrder, type PayOutcome } from "./miniapp-vinfast-order"
import { TopBar } from "./vinfast-car-chrome"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar"
import { Header, StatusBar } from "@vsp/design-system/components/composite/header/header"
import { TryScreen, TestDriveScreen, DriveView, ConfigScreen } from "./miniapp-vinfast-o2o"
import { ChatTitle, ChatContext, AgentCard, AgentChat, type Agent } from "./o2o-chat"
import { DEPOSIT as CAR_DEPOSIT } from "./miniapp-vinfast-order"
import { vnd } from "./o2o-pay"

/* Tờ trình QHSP PL2 bước 3, 5: để lại thông tin → giao ngay chuyên viên VinFast (hiện rõ), trao đổi qua Duhat; cọc VinPay ngay trong cuộc trao đổi (minh hoạ) */
const VF_AGENT: Agent = { name: "Lê Quang Huy", initials: "QH", code: "VF-1147", role: "Chuyên viên VinFast", brand: "VinFast" }
import "./miniapp-vinfast-car.css"

type RootTab = "cars" | "dealers" | "bookings"
type Route =
  | { s: "root" }
  | { s: "car"; id: string }
  | { s: "dealer"; id: string }
  | { s: "book"; kind: Service; carId?: string; dealerId?: string }
  | { s: "done"; id: string }
  | { s: "booking"; id: string }
  /* Huy 07/12 (O2O xe điện): đặt cọc → xe của tôi → giao tận nhà */
  | { s: "deposit" }
  | { s: "result"; outcome: PayOutcome }
  | { s: "order" }
  | { s: "pay" }
  | { s: "paid"; outcome: PayOutcome }
  | { s: "plan" }
  | { s: "try" }
  | { s: "custom" }
  | { s: "test" }
  | { s: "drive" }
  | { s: "deliver" }
  | { s: "agent" }
  | { s: "chat" }

const STORE = "vinclub:vinfast-car:bookings:v1"
const GUEST = { name: "Nguyễn Hoàng Phát", phone: "0328391111" }
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
const day0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d }
const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }
const WEEKDAY = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"]
const dateLabel = (s: string) => { const d = new Date(s + "T00:00:00"); return `${WEEKDAY[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}` }
const dealerOf = (id: string) => DEALERS.find(d => d.id === id) ?? DEALERS[0]
const KIND_ICON: Record<Service, typeof Car01Icon> = { test: SteeringIcon, consult: CustomerService01Icon, service: Wrench01Icon }
const KIND_NOTE: Record<Service, string> = { test: "Trải nghiệm xe cùng chuyên viên tại đại lý", consult: "Tư vấn giá, trả góp, ưu đãi", service: "Bảo dưỡng định kỳ, kiểm tra xe" }

function seed(): Booking[] {
  return [{ id: "b-seed", kind: "service", carId: MY_CAR.carId, plate: MY_CAR.plate, dealerId: "ocean-park", date: iso(addDays(day0(), -38)), time: "09:30", status: "done", code: "VF2611038" }]
}
function Ico({ icon, size = 20 }: { icon: typeof Car01Icon; size?: number }) { return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} aria-hidden /> }

/* Lớp phủ toàn màn của mini app (xem ảnh gallery): portal vào khung .vf, không thoát ra ngoài khung điện thoại */
const OverlayCtx = React.createContext<HTMLDivElement | null>(null)

export function VinFastCarMiniApp({ onExit, ready = true, start }: { onExit: () => void; ready?: boolean; start?: string }) {
  /* Mở thẳng một màn (Design Engine): start = deposit | order | deliver, xe mẫu VF 8 */
  /* Mở thẳng một màn (Design Engine): ?vf=deposit | deposit-low | result | result-failed | order | pay | pay-low | paid | paid-failed | order-paid | deliver, xe mẫu VF 8 */
  const [stack, setStack] = React.useState<Route[]>(() => start?.startsWith("deposit") ? [{ s: "root" }, { s: "car", id: "vf8" }, { s: "deposit" }]
    : start?.startsWith("result") ? [{ s: "root" }, { s: "result", outcome: start === "result-failed" ? "failed" : "success" }]
    : start?.startsWith("pay-") || start === "pay" ? [{ s: "root" }, { s: "order" }, { s: "pay" }]
    : start?.startsWith("paid") ? [{ s: "root" }, { s: "order" }, { s: "paid", outcome: start === "paid-failed" ? "failed" : "success" }]
    : start === "plan" ? [{ s: "root" }, { s: "order" }, { s: "plan" }]
    : start === "car" ? [{ s: "root" }, { s: "car", id: "vf8" }]
    : start === "try" ? [{ s: "root" }, { s: "car", id: "vf8" }, { s: "try" }] : start === "custom" ? [{ s: "root" }, { s: "car", id: "vf8" }, { s: "custom" }] /* Huy 07/12: chọn màu, option dùng đúng model 3D ở trang xe, không dùng màn ảnh tự dựng */ : start === "test" ? [{ s: "root" }, { s: "car", id: "vf8" }, { s: "test" }] : start === "drive" ? [{ s: "root" }, { s: "car", id: "vf8" }, { s: "drive" }] /* Huy 07/12: sa bàn ảo đổi màu xe (Tờ trình PL2 bước 2) */
    : start === "order" || start === "order-paid" || start === "order-scheduled" ? [{ s: "root" }, { s: "order" }] : start === "deliver" ? [{ s: "root" }, { s: "order" }, { s: "deliver" }]
    : start === "agent" ? [{ s: "root" }, { s: "car", id: "vf8" }, { s: "agent" }] : start === "chat" ? [{ s: "root" }, { s: "car", id: "vf8" }, { s: "chat" }] : [{ s: "root" }])
  const [order, setOrder] = React.useState<CarOrder>({ carId: "vf8", color: "white", plan: start === "pay" || start === "pay-low" ? null : "loan", paid: start === "order-paid" || start === "order-scheduled" || start === "deliver" || start?.startsWith("paid"), delivery: start === "order-scheduled" ? { day: "CN, 13/12/2026", slot: "09:00 – 11:00" } : undefined })
  const [tab, setTab] = React.useState<RootTab>("cars")
  const [group, setGroup] = React.useState<CarGroup>("personal")
  const [bookings, setBookings] = React.useState<Booking[]>(seed)
  const [toast, setToast] = React.useState("")
  const scroller = React.useRef<HTMLDivElement>(null)
  const [footSlot, setFootSlot] = React.useState<HTMLDivElement | null>(null)
  const [overlaySlot, setOverlaySlot] = React.useState<HTMLDivElement | null>(null)
  const [scrolled, setScrolled] = React.useState(false)
  /* Hiệu ứng vào chỉ chạy một lần khi mini app vừa mở (sau loading); quay lại từ chi tiết xe không chạy lại */
  /* Lần đầu mở còn màn xin quyền đè lên → chờ shell "ready" mới chạy, để user thấy hiệu ứng */
  const [intro, setIntro] = React.useState<"wait" | "run" | "done">("wait")
  React.useEffect(() => { if (!ready || intro !== "wait") return; setIntro("run"); const t = window.setTimeout(() => setIntro("done"), 800); return () => window.clearTimeout(t) }, [ready]) // eslint-disable-line react-hooks/exhaustive-deps
  React.useEffect(() => { try { const raw = localStorage.getItem(STORE); if (raw) setBookings(JSON.parse(raw)) } catch {} }, [])
  const save = (next: Booking[]) => { setBookings(next); try { localStorage.setItem(STORE, JSON.stringify(next)) } catch {} }
  React.useEffect(() => { if (!toast) return; const t = window.setTimeout(() => setToast(""), 1800); return () => window.clearTimeout(t) }, [toast])
  const route = stack[stack.length - 1]
  /* quay lại từ chi tiết xe: giữ vị trí cuộn danh sách để xe hạ đúng về thẻ cũ */
  const restoreTop = React.useRef<number | null>(null)
  React.useLayoutEffect(() => { const t = restoreTop.current; restoreTop.current = null; scroller.current?.scrollTo({ top: t ?? 0 }) }, [stack.length, route.s, tab])
  const push = (r: Route) => setStack(s => [...s, r])
  const back = () => { if (stack.length <= 1) onExit(); else setStack(s => s.slice(0, -1)) }
  const goTab = (t: RootTab) => { setTab(t); setStack([{ s: "root" }]) }
  const book = (kind: Service, carId?: string, dealerId?: string) => push({ s: "book", kind, carId, dealerId })
  /* user 04/12: nút dưới trang chi tiết → "Đăng ký tư vấn", mở form ngay trên trang (như vinfastauto.com) */
  const [consult, setConsult] = React.useState<string | null>(null)

  /* ── Chuyển cảnh shared element danh sách ↔ chi tiết (user 03/12) ──
     out: mọi thứ quanh xe mờ đi, xe đứng yên · fly: xe xoay sang góc 3/4, bay lên + phóng to vào chỗ của trang chi tiết
     reveal: tên mẫu mờ trồi lên sau xe, rồi tên xe, màu sơn, CTA hiện lần lượt · hide/back/in: chạy ngược khi quay lại */
  const vfRef = React.useRef<HTMLDivElement>(null)
  /* user 04/12: xe 3D (vẽ bằng code, chờ file 3D thật) — một canvas WebGL dùng chung: nổi trên lớp phủ khi bay, gắn vào sân khấu khi ở chi tiết */
  const glLayer = React.useRef<HTMLDivElement>(null)
  const [xfer, setXfer] = React.useState<"" | "out" | "fly" | "reveal" | "hide" | "back" | "in">("")
  const listTop = React.useRef(0)
  const busy = React.useRef(false)
  const openCar = async (id: string, cardImg?: HTMLImageElement | null) => {
    const root = vfRef.current
    if (busy.current) return
    const gl = getCarGL(), layer = glLayer.current
    listTop.current = scroller.current?.scrollTop ?? 0
    if (!root || !cardImg || !gl || !layer || reducedMotion()) { push({ s: "car", id }); return }
    busy.current = true
    const car = carOf(id), from = relBox(root, cardImg)
    /* xe 3D thế chỗ ảnh trên thẻ (cùng tư thế S0, khớp từng điểm ảnh), quanh xe mờ đi */
    gl.load(id, paintOf(car, heroColor(car)).gl, S0); gl.float(layer, from); cardImg.style.visibility = "hidden"
    setXfer("out"); await wait(320)
    flushSync(() => { push({ s: "car", id }); setXfer("fly") })
    await frames(2)
    const dock = root.querySelector<HTMLElement>(".vf-car-stack")
    /* xe quay từ nghiêng sang 3/4 trước, bay lên + phóng to vào sân khấu (1,15s, in-out như ref) */
    if (dock) await gl.fly(from, relBox(root, dock), S1, 1.15)
    flushSync(() => setXfer("reveal"))
    if (dock && scroller.current) gl.dock(dock, scroller.current)
    await wait(1100); setXfer(""); busy.current = false
  }
  const closeCar = async () => {
    const root = vfRef.current, id = route.s === "car" ? route.id : "", gl = getCarGL(), layer = glLayer.current
    const dock = root?.querySelector<HTMLElement>(".vf-car-stack")
    if (busy.current) return
    if (!root || !id || !gl || !layer || !dock || !gl.docked() || reducedMotion()) { gl?.hide(); restoreTop.current = listTop.current; back(); return }
    busy.current = true
    scroller.current?.scrollTo({ top: 0 }); await frames(1)
    const car = carOf(id)
    gl.undock(); const from = relBox(root, dock); gl.float(layer, from)
    gl.setColor(paintOf(car, heroColor(car)).gl) /* về màu của thẻ trong lúc bay */
    flushSync(() => setXfer("hide"))
    await wait(250)
    restoreTop.current = listTop.current
    flushSync(() => { setStack(s => s.slice(0, -1)); setXfer("back") })
    await frames(2)
    const card = root.querySelector<HTMLImageElement>(`.vf-card[data-car="${id}"] .vf-card-stage img`)
    if (card) { card.style.visibility = "hidden"; await gl.fly(from, relBox(root, card), S0, 1) }
    setXfer("in"); await wait(380)
    gl.hide(); if (card) card.style.visibility = ""
    flushSync(() => setXfer("")); busy.current = false
  }

  let body: React.ReactNode, footer: React.ReactNode = null, bar = true
  if (route.s === "root") body = tab === "cars" ? <CarsHome intro={intro} group={group} setGroup={setGroup} onExit={onExit} onCar={openCar} onConsult={setConsult} />
    : tab === "dealers" ? <DealersHome onBack={() => goTab("cars")} onDealer={id => push({ s: "dealer", id })} onBook={id => book("test", undefined, id)} />
    : <BookingsHome bookings={bookings} onBack={() => goTab("cars")} onNew={k => book(k)} onOpen={id => push({ s: "booking", id })} />
  else if (route.s === "car") {
    const car = carOf(route.id)
    body = <CarDetail car={car} onBack={closeCar} onBook={k => book(k, route.id)} onDealers={() => goTab("dealers")} toast={setToast} onColor={c => setOrder(o => ({ ...o, carId: car.id, color: c }))} />
    /* user 03/12: nút cố định dưới trang chi tiết. Huy 07/12 (O2O): Đặt cọc ngay trong mini app; Tải Brochure nhường chỗ, tư vấn thành nút phụ */
    footer = <div className="vf-foot-row">
      <Button variant="secondary" size="48" onClick={() => setConsult(route.id)}>Đăng ký tư vấn</Button>
      {car.price == null ? <Button size="48" onClick={() => setToast(`Đã tải brochure ${car.name} (PDF)`)}>Tải Brochure</Button> : <Button size="48" onClick={() => { setOrder(o => o.carId === car.id ? o : { ...o, carId: car.id, color: heroColor(car) }); push({ s: "deposit" }) }}>Đặt cọc</Button>}
    </div>
  }
  else if (route.s === "deposit") body = <DepositScreen order={order} funds={start === "deposit-low" ? "low" : undefined} slot={footSlot} onBack={back} onDone={outcome => { if (outcome !== "failed") setStack([{ s: "root" }, { s: "order" }]) }} /* Huy 07/12 không cần màn kết quả */ />
  else if (route.s === "result") { bar = false; body = <DepositResult order={order} outcome={route.outcome} onOrder={() => setStack([{ s: "root" }, { s: "order" }])} onRetry={back} onClose={() => goTab("cars")} /> }
  else if (route.s === "order") body = <OrderScreen order={order} slot={footSlot} onBack={() => goTab("cars")} onPay={() => push({ s: "plan" })} onDeliver={() => push({ s: "deliver" })} />
  else if (route.s === "try") { bar = false; body = <TryScreen carId={order.carId} onBack={back} onNext={() => push({ s: "custom" })} onChat={() => push({ s: "chat" })} /> }
  else if (route.s === "custom") { const car = carOf(order.carId); body = <ConfigScreen carId={car.id} color={order.carId === car.id ? order.color : heroColor(car)} slot={footSlot} onBack={back} onColor={c => setOrder(o => ({ ...o, carId: car.id, color: c }))} onConsult={() => setConsult(car.id)} onDeposit={() => push({ s: "deposit" })} /> }
  else if (route.s === "drive") { bar = false; body = <DriveView carId={order.carId} onBack={back} onBook={() => push({ s: "test" })} onChat={() => push({ s: "chat" })} /> }
  else if (route.s === "test") body = <TestDriveScreen carId={order.carId} slot={footSlot} onBack={back} onDone={() => { setToast("Đã đặt lịch lái thử"); back() }} />
  else if (route.s === "plan") body = <PlanScreen order={order} slot={footSlot} onBack={back} onOrder={p => setOrder(o => ({ ...o, ...p }))} onNext={() => push({ s: "pay" })} />
  else if (route.s === "pay") body = <PayScreen order={order} funds={start === "pay-low" ? "low" : undefined} slot={footSlot} onBack={back} onPlan={plan => setOrder(o => ({ ...o, plan }))} onDone={outcome => { if (outcome !== "failed") { setOrder(o => ({ ...o, paid: true })); setStack([{ s: "root" }, { s: "order" }, { s: "deliver" }]) } }} /* Huy 07/12 "phương án rồi nhận xe thì ship đến nơi" */ />
  else if (route.s === "paid") { bar = false; body = <PayCarResult order={order} outcome={route.outcome} onOrder={() => setStack([{ s: "root" }, { s: "order" }])} onRetry={back} onClose={() => goTab("cars")} /> }
  else if (route.s === "deliver") body = <DeliverScreen order={order} slot={footSlot} onBack={back} onConfirm={delivery => { setOrder(o => ({ ...o, delivery })); setStack(s => [...s.slice(0, -1)]); setToast("Đã đặt lịch giao xe") }} />
  else if (route.s === "agent") body = <><TopBar title="Chuyên viên của bạn" onBack={back} /><div className="vf-top"><AgentCard agent={VF_AGENT} onChat={() => push({ s: "chat" })} /></div></>
  else if (route.s === "chat") {
    bar = false
    const car = carOf(order.carId)
    body = <AgentChat agent={VF_AGENT} top={<Header hostTypography background={false} centerControl={<ChatTitle name={VF_AGENT.name} phone="0987 654 321" />} leading={<IconButton icon="back" label="Quay lại" onClick={back} />} />} context={<ChatContext img={carImage(car, order.color)} title={car.name} note={`${paintOf(car, order.color).name} · ${vnd(CAR_DEPOSIT)} đặt cọc`} />} items={[
      { text: `Chào anh, em là ${VF_AGENT.name.split(" ").pop()}, chuyên viên VinFast được giao hỗ trợ anh về xe ${car.name}. Anh muốn lái thử hay đặt cọc luôn ạ?` },
      { card: { img: carImage(car, order.color), title: "Lái thử gần nhà", note: "Chọn địa điểm, xe đến tận khu anh ở", action: "Đặt lịch lái thử", onPress: () => push({ s: "test" }) } },
      { me: true, text: "Anh đặt cọc luôn, màu như anh đã chọn." },
      { card: { img: carImage(car, order.color), title: `Đặt cọc ${car.name} · ${vnd(CAR_DEPOSIT)}`, note: "Qua VinPay, xác nhận ngay", action: "Đặt cọc", onPress: () => push({ s: "deposit" }) } /* Huy 07/12: CTA vàng → secondary */ },
    ]} />
  }
  else if (route.s === "dealer") body = <DealerDetail dealer={dealerOf(route.id)} onBack={back} onBook={k => book(k, undefined, route.id)} toast={setToast} />
  else if (route.s === "book") {
    bar = false
    body = <BookForm key={stack.length} init={route} bookings={bookings} onBack={back} slot={footSlot}
      onSubmit={b => { save([b, ...bookings]); setStack(s => [...s.filter(r => r.s !== "book"), { s: "done", id: b.id }]) }} />
  } else if (route.s === "done" || route.s === "booking") {
    const b = bookings.find(x => x.id === route.id)
    if (!b) body = <><TopBar title="Lịch hẹn" onBack={back} /><EmptyState emptyKind="link-invalid" title="Không tìm thấy lịch hẹn" description="Lịch hẹn có thể đã bị huỷ." actionLabel="Về Đặt lịch" onAction={() => goTab("bookings")} /></>
    else {
      bar = route.s === "booking"
      body = <BookingDetail booking={b} success={route.s === "done"} onBack={route.s === "done" ? () => goTab("bookings") : back}
        onCancel={() => { save(bookings.map(x => x.id === b.id ? { ...x, status: "cancelled" } : x)); setToast(b.lead ? "Đã huỷ đăng ký" : "Đã huỷ lịch hẹn") }}
        onReschedule={() => { save(bookings.filter(x => x.id !== b.id)); setStack(s => [...s.slice(0, -1), { s: "book", kind: b.kind, carId: b.carId, dealerId: b.dealerId }]) }} />
      if (route.s === "done") footer = <div className="vf-foot-col"><Button size="48" onClick={() => goTab("bookings")}>Xem đăng ký của tôi</Button><Button variant="secondary" size="48" onClick={() => goTab("cars")}>Khám phá thêm xe</Button></div>
    }
  }
  /* user 03/12: trang con (chi tiết xe, chi tiết đại lý, lịch hẹn…) không hiện bottom bar — chỉ 3 trang gốc có */
  if (route.s !== "root") bar = false
  /* user 04/12: danh sách xe tạm bỏ bottom bar (không cần Đại lý / Đặt lịch ở đây) */
  if (route.s === "root" && tab === "cars") bar = false
  const activeTab = route.s === "dealer" ? "dealers" : route.s === "booking" ? "bookings" : route.s === "car" ? "cars" : tab

  return <OverlayCtx.Provider value={overlaySlot}><div className="vf" ref={vfRef} data-screen={route.s === "root" ? tab : route.s} data-xfer={xfer || undefined}>
    <div className="vf-scroll" ref={scroller} data-bar={bar ? "" : undefined} data-scrolled={scrolled ? "" : undefined} onScroll={e => setScrolled(e.currentTarget.scrollTop > 4)}>{body}</div>
    {footer && <FixedBottom placement="payment" className="vf-foot">{footer}</FixedBottom>}
    <div ref={setFootSlot} className="vf-foot-slot" />
    {/* Huy 07/12 "thiếu cái gạch chân dưới button": thanh home dưới cụm nút của mọi màn trong mini app */}
    {bar !== false && <div className="vf-home-ind" aria-hidden="true"><HomeIndicatorBar /></div>}
    <div ref={setOverlaySlot} className="vf-overlay-slot" />
    {/* user 02/12: thanh dưới giống thanh VinClub — cùng HomeBottomBar (viên nền mục đang chọn, icon tô đặc), vừa khung màn hình */}
    {bar && !footer && <HomeBottomBar look="labels" className="vf-bar" homeIndicator="auto" value={activeTab} onChange={v => goTab(v as RootTab)} items={[
      { value: "cars", label: "Xe", icon: <Ico icon={Car01Icon} size={24} />, activeIcon: <CarSolidIcon /> },
      { value: "dealers", label: "Đại lý", icon: <Ico icon={Store01Icon} size={24} />, activeIcon: <StoreSolidIcon /> },
      { value: "bookings", label: "Đặt lịch", icon: <Ico icon={Calendar03Icon} size={24} />, activeIcon: <CalendarSolidIcon /> },
    ]} />}
    <div ref={glLayer} className="vf-gl-layer" aria-hidden />
    {toast && <div className="vf-toast" role="status"><Ico icon={CheckmarkCircle02Icon} />{toast}</div>}
    {/* Huy 07/12 "tương tự, không hiện màn chuyên viên, vào chat luôn" */}<ConsultSheet carId={consult} onClose={() => setConsult(null)} onSubmit={b => { save([b, ...bookings]); setConsult(null); setOrder(o => b.carId && o.carId !== b.carId ? { ...o, carId: b.carId, color: heroColor(carOf(b.carId)) } : o); push({ s: "chat" }) }} />
  </div></OverlayCtx.Provider>
}


/* ───────────── Xe: danh sách ───────────── */
const TOP = ["vf5", "vf3", "vf6"], rank = (id: string) => TOP.includes(id) ? TOP.indexOf(id) : hasModel(id) ? TOP.length : TOP.length + 1
/* user 07/12: bỏ tab Xe cá nhân / Xe dịch vụ + chip số chỗ; liệt kê đúng các xe trên vinfastauto.com/vn_vi theo nhóm, giữ thẻ xe cũ */
const HOME_GROUPS: { g: CarGroup; title: string }[] = [{ g: "personal", title: "Ô tô điện" }, { g: "service", title: "Xe dịch vụ" }, { g: "gas", title: "Ô tô xăng" }, { g: "bike", title: "Xe máy điện" }]
function CarsHome({ onExit, onCar, onConsult, intro }: { group?: CarGroup; setGroup?: (g: CarGroup) => void; onExit: () => void; onCar: (id: string, img?: HTMLImageElement | null) => void; onConsult: (id: string) => void; intro: "wait" | "run" | "done" }) {
  /* user 04/12: xe có model 3D lên đầu danh sách, VF 5 trước tiên */
  let n = 0
  return <>
    {/* user 02/12: header cố định khi cuộn, không nền riêng; đã cuộn thì đổ bóng nhẹ. Logo VinFast giữa */}
    <header className="vf-homehead"><StatusBar /><div className="vf-brandbar">{/* user 02/12: tạm bỏ cụm ··· / ✕, trở lại nút back (thoát mini app) */}<IconButton icon="back" label="Quay lại" className="vf-brandbar-back" onClick={onExit} /><img src="/vinclub-car/vinfast-logo.webp" alt="VinFast" /></div></header>
    {/* user 02/12: lần đầu vào từ màn loading → thẻ xe lần lượt trồi lên, xe chạy vào từ bên phải (xe quay đầu trái) */}
    <div className="vf-list" data-intro={intro === "done" ? undefined : intro}>{HOME_GROUPS.map(({ g, title }) => {
      const list = CARS.filter(c => c.group === g).sort((a, b) => rank(a.id) - rank(b.id))
      return <React.Fragment key={g}><Text as="h2" variant="titleM" className="vf-home-sec">{title}</Text>
        {list.map(c => <CarCard key={c.id} car={c} index={n++} onPress={img => c.range > 0 ? onCar(c.id, img) : onConsult(c.id)} />)}</React.Fragment>
    })}</div>
  </>
}
function CarCard({ car, index, onPress }: { car: Car; index: number; onPress: (img: HTMLImageElement | null) => void }) {
  const shot = useCarShot(car)
  return <button type="button" className="vf-card" data-car={car.id} style={{ "--i": Math.min(index, 4) } as React.CSSProperties} onClick={e => onPress(e.currentTarget.querySelector(".vf-card-stage img"))} aria-label={`${car.name}, giá niêm yết ${priceLabel(car)}`}>
    <span className="vf-card-stage"><span className="vf-ghost" aria-hidden>{ghost(car)}</span>{shot && <img src={shot} alt="" />}</span>
    <span className="vf-card-body">
      <Text variant="captionM" color="foregroundSecondary">{car.segment}</Text>
      <span className="vf-card-title"><Text variant="titleL">{car.name}</Text><Ico icon={ArrowRight01Icon} /></span>
      <span className="vf-facts">
        <Fact label={car.priceFrom ? "Giá" : "Giá niêm yết"} value={priceLabel(car)} />
        {car.range > 0 ? <Fact label="Quãng đường" value={`${car.range}km`} sub="/1 lần sạc" /> : car.group !== "bike" && <Fact label="Số chỗ" value={`${car.seats} chỗ`} />}
      </span>
    </span>
  </button>
}
/* Ảnh tĩnh xe 3D tư thế nghiêng (S0) cho thẻ danh sách / thẻ thông tin: dựng lần lượt mỗi khung hình một xe để không giật,
   nhớ đệm theo xe + màu. Không có WebGL → dùng ảnh nghiêng thật. */
const shotQueue: (() => void)[] = []
let shotPump = 0
const pumpShots = () => { shotPump = 0; shotQueue.shift()?.(); if (shotQueue.length) shotPump = requestAnimationFrame(pumpShots) }
function useCarShot(car: Car, _color: ColorId = heroColor(car)) {
  /* Huy 07/12 "chưa giống xe trên web": thẻ danh sách dùng đúng ảnh menu vinfastauto.com, không dùng ảnh dựng từ model */
  void shotQueue; void pumpShots
  return carSide(car)
}
/* xe trên thẻ thông tin: thân + bánh tách lớp để bánh lăn khi xe chạy (user 04/12) */
type CarParts = { body: string; wheels: { url: string; x: number; y: number; r: number }[] }
function useCarParts(car: Car, color: ColorId) {
  const hex = paintOf(car, color).gl
  const [parts, setParts] = React.useState<CarParts | null>(() => getCarGL()?.peekParts(car.id, hex) ?? null)
  React.useEffect(() => {
    const gl = getCarGL(); if (!gl) { setParts(null); return }
    const hit = gl.peekParts(car.id, hex); if (hit) { setParts(hit); return }
    let live = true
    gl.ready(car.id).then(() => { if (!live) return; shotQueue.push(() => { if (live) setParts(gl.shotParts(car.id, hex)) }); if (!shotPump) shotPump = requestAnimationFrame(pumpShots) })
    if (!shotPump) shotPump = requestAnimationFrame(pumpShots)
    return () => { live = false }
  }, [car, hex])
  return parts
}
/* Tên mẫu chữ mờ sau xe: bỏ hậu tố để vừa khung (Minio Green → Minio, VF 8 Thế hệ mới → VF 8) */
const ghost = (c: Car) => c.name.replace(/ (Green|Premium|Thế hệ mới|Mới)$/, "")
/* user 02/12: phân cấp typo — nhãn nhỏ thường màu phụ, giá trị lớn đậm; phần đơn vị phụ (vd "/1 lần sạc") nhỏ hơn */
function Fact({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return <span className="vf-fact"><Text variant="bodyXs" color="foregroundSecondary">{label}</Text>
    <span className="vf-fact-value"><Text as="span" variant="titleS">{value}</Text>{sub && <Text as="span" variant="bodyXs" color="foregroundSecondary">{sub}</Text>}</span></span>
}

/* ───────────── Xe: chi tiết (studio sáng) ───────────── */
/* Trang chi tiết xe kiểu "showroom cuộn" (user 03/12, ref vinfast-flow-review-v2.html): giữ cấu trúc và các mốc cuộn của ref,
   thay số liệu bằng dữ liệu VinFast đang có. Lớp sân khấu (header, tên mẫu mờ, xe, trụ sạc, khối quãng đường) dính trên cùng,
   nội dung cuộn chạy bên dưới:
   · 0–110px: tên mẫu mờ trôi lên biến mất · 110–620px: khối "Quãng đường mỗi lần sạc" (số đếm lên, vạch chạy, 3 ô sạc),
     xe lùi xuống + nhỏ lại, trụ sạc mọc lên, nối dây · 420–620px: xe chạy ra khỏi khung, mờ dần
   · ≥620px: thẻ trắng — xe lăn vào đậu trên mép thẻ, giá niêm yết, ưu đãi VPoint, tab thông số / Gallery */
const SNAPS = [0, 300, 720, 1130, 1760] /* px cuộn: tư thế chính từng cảnh trang chi tiết */
const cl01 = (v: number) => Math.max(0, Math.min(1, v)), smooth = (v: number) => v * v * (3 - 2 * v)
/* độ sáng tương đối của màu — dấu ✓ trên ô màu sáng dùng màu tối */
const lum = (hex: string) => { const n = parseInt(hex.slice(1), 16); return (.2126 * (n >> 16 & 255) + .7152 * (n >> 8 & 255) + .0722 * (n & 255)) / 255 }
function CarDetail({ car, onBack, onBook, onColor }: { car: Car; onBack: () => void; onBook: (k: Service) => void; onDealers: () => void; toast: (m: string) => void; onColor?: (c: ColorId) => void }) {
  const [color, setColor] = React.useState<ColorId>(heroColor(car))
  React.useEffect(() => { onColor?.(color) }, [color]) // eslint-disable-line react-hooks/exhaustive-deps
  const [sec, setSec] = React.useState(0)
  const pwrap = React.useRef<HTMLDivElement>(null), stage = React.useRef<HTMLDivElement>(null), flow = React.useRef<HTMLDivElement>(null), dock = React.useRef<HTMLDivElement>(null), pad = React.useRef<HTMLDivElement>(null)
  /* Huy 07/12 "sai xe": xe chưa có model 3D thật (VF 8…) thì dùng ảnh thật đúng màu, không dựng xe bằng code */
  const [gl] = React.useState(() => hasModel(car.id) ? getCarGL() : null)
  /* user 04/12: đổi màu — màu mới chảy trong nét chữ logo chìm từ trên xuống, tới đáy logo thì quét xuống xe, rồi lan ra mặt đất */
  const [tint, setTint] = React.useState<{ hex: string; n: number } | null>(null)
  const tintTimer = React.useRef(0)
  React.useEffect(() => () => window.clearTimeout(tintTimer.current), [])
  const pickColor = (c: ColorId) => {
    setColor(c); const hex = paintOf(car, c).gl
    window.clearTimeout(tintTimer.current)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { gl?.setColor(hex); return }
    setTint(t => ({ hex: paintOf(car, c).hex, n: (t?.n ?? 0) + 1 }))
    tintTimer.current = window.setTimeout(() => gl?.setColor(hex), 380)
  }
  const pshot = useCarShot(car, color)
  const pparts = useCarParts(car, color)
  /* xe trên thẻ thông tin (user 04/12): vào thì lăn từ trái sang; rời thẻ (cuộn lên) thì chạy tiếp về phía trước ra bên phải,
     không lùi lại; sau đó âm thầm về lại bên trái cho lần vào sau */
  const [pcar, setPcar] = React.useState<"off" | "in" | "exit">("off")
  React.useEffect(() => {
    if (sec === 5) { setPcar("in"); return }
    setPcar(p => p === "in" ? "exit" : p)
    const t = window.setTimeout(() => setPcar(p => p === "exit" ? "off" : p), 800)
    return () => window.clearTimeout(t)
  }, [sec])
  /* mở thẳng (không qua chuyển cảnh): gắn xe 3D ngay; khi đang bay thì openCar tự gắn sau khi hạ cánh */
  React.useLayoutEffect(() => {
    const d = dock.current, sc = d?.closest<HTMLElement>(".vf-scroll"), flying = d?.closest(".vf")?.getAttribute("data-xfer") === "fly"
    if (gl && d && sc && !flying) { gl.load(car.id, paintOf(car, heroColor(car)).gl, S1); gl.dock(d, sc) }
    const off = gl && pad.current ? gl.bindDrag(pad.current) : undefined
    return () => { off?.(); if (gl?.docked() && d?.contains(gl.canvas)) gl.hide() }
  }, [gl, car])
  React.useLayoutEffect(() => {
    const st = stage.current, fl = flow.current, sc = st?.closest<HTMLElement>(".vf-scroll")
    if (!st || !fl || !sc) return
    let raf = 0, cur = -1, top = 0, drive = 0
    const size = () => st.style.setProperty("--vh", `${sc.clientHeight}px`)
    const apply = () => {
      raf = 0; const y = sc.scrollTop
      const p1 = smooth(cl01(y / 220)), pc = smooth(cl01((y - 110) / 190)), p2 = cl01((y - 420) / 170), fade = smooth(cl01((y - 540) / 80)), mk = cl01(y / 110)
      const v: Record<string, string> = { "--p1": `${p1}`, "--pc": `${pc}`, "--off": `${(p2 * p2 * 130).toFixed(2)}%`, "--fade": `${1 - fade}`, "--mk": `${mk}` }
      for (const k in v) st.style.setProperty(k, v[k])
      if (pc > .98 && p2 === 0) st.dataset.cable = ""; else delete st.dataset.cable
      /* cụm chọn màu mờ dần khi bắt đầu cuộn (thay mask của ref); thẻ thông tin trồi lên nằm trên trụ sạc + xe */
      fl.style.setProperty("--colors", `${1 - cl01((y - 15) / 70)}`)
      /* user 04/12 (như ref): xe hạ xuống thì hàng chọn màu khuất dần dưới gầm xe — mask theo mép dưới xe, không để chấm màu lộ xuyên qua xe */
      const cv = gl?.canvas, cs = fl.querySelector<HTMLElement>(".vf-colors")
      /* user 04/12 (lỗi mất hàng màu lần đầu vào): ở đầu trang không cắt — lúc mount xe còn đang bay từ thẻ danh sách nên vị trí canvas sai */
      if (cs && y < 2) cs.style.removeProperty("--cut")
      else if (cv && cs && cv.isConnected) { const b = cv.getBoundingClientRect(), t = cs.getBoundingClientRect(), k = t.height ? cs.offsetHeight / t.height : 1; cs.style.setProperty("--cut", `${((b.top + b.height * .8 - t.top) * k).toFixed(1)}px`) }
      /* user 04/12 (ref ý tưởng): 0 đầu trang · 1 sạc · 2 kích thước (nhìn từ trên) · 3 sức mạnh (3/4 trước) · 6 xe chạy đi · 5 thẻ giá (mốc khớp vinfast-car-3d) */
      const n = y < 110 ? 0 : y < 520 ? 1 : y < 930 ? 2 : y < 1360 ? 3 : y < 1640 ? 6 : 5
      /* user 04/12: đang ở thẻ thông tin mà cuộn lên thì xe trên thẻ từ từ chạy tới (sang phải) theo quãng cuộn; không chạy lui khi cuộn xuống lại */
      const pw = pwrap.current
      if (n === 5) {
        if (cur !== 5) { top = y; drive = 0 }
        top = Math.max(top, y); drive = Math.max(drive, top - y)
        pw?.style.setProperty("--pdrive", `${Math.min(115, drive * .22).toFixed(2)}%`); pw?.style.setProperty("--pd", `${(Math.min(115, drive * .22) / 100).toFixed(4)}`)
        if (pw) { if (drive > 0) pw.dataset.drive = ""; else delete pw.dataset.drive }
      }
      if (n !== cur) { cur = n; setSec(n) }
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(apply) }
    size(); apply()
    const ro = new ResizeObserver(size); ro.observe(sc)
    sc.addEventListener("scroll", on, { passive: true })
    /* user 04/12: mỗi cử chỉ cuộn (lăn chuột / trackpad / vuốt) đi đúng một cảnh — tới tư thế chính của cảnh kế tiếp, không bật về khi cuộn nhẹ,
       quán tính trackpad không nhảy cóc; từ thẻ giá trở xuống cuộn tự do (cuộn lên ở đầu thẻ giá thì về cảnh 3/4) */
    const last = SNAPS[SNAPS.length - 1]
    let lockUntil = 0, quietT = 0, ty0 = 0, tTop = 0
    const inZone = (dir: number) => sc.scrollTop < last - 2 || (dir < 0 && sc.scrollTop <= last + 2)
    /* user 04/12: chuyển cảnh mượt — tự cuộn bằng tween (dài theo quãng, in-out êm) thay cho smooth mặc định (~0,4s, xe rớt quá nhanh) */
    let tw = 0
    const glide = (to: number) => {
      cancelAnimationFrame(tw)
      const from = sc.scrollTop, d = to - from
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { sc.scrollTop = to; lockUntil = performance.now() + 200; return }
      const dur = Math.min(1700, 800 + Math.abs(d) * 1.2), t0 = performance.now()
      lockUntil = t0 + dur + 150
      const step = (t: number) => { const u = Math.min(1, (t - t0) / dur), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2
        sc.scrollTop = from + d * e; if (u < 1) tw = requestAnimationFrame(step) }
      tw = requestAnimationFrame(step)
    }
    const go = (dir: number) => {
      const y = sc.scrollTop, to = dir > 0 ? SNAPS.find(v => v > y + 2) : [...SNAPS].reverse().find(v => v < y - 2)
      if (to != null) glide(to)
    }
    const wheel = (e: WheelEvent) => {
      const dir = Math.sign(e.deltaY)
      /* cuộn lên tự do trong thẻ giá: không trượt quá mốc thẻ giá vào giữa đoạn xe chạy đi */
      if (dir < 0 && sc.scrollTop > last + 2 && sc.scrollTop + e.deltaY < last) { e.preventDefault(); sc.scrollTo({ top: last }); return }
      if (!dir || !inZone(dir) && performance.now() > lockUntil) return
      e.preventDefault()
      /* còn trong một cử chỉ (sự kiện dồn dập / quán tính) thì không đi tiếp */
      const busy = performance.now() < lockUntil || quietT; window.clearTimeout(quietT); quietT = window.setTimeout(() => { quietT = 0 }, 180)
      if (!busy) go(dir)
    }
    const tStart = (e: TouchEvent) => { ty0 = e.touches[0].clientY; tTop = sc.scrollTop }
    const tMove = (e: TouchEvent) => { const dir = Math.sign(ty0 - e.touches[0].clientY); if (dir && inZone(dir) && tTop < last + 2) e.preventDefault() }
    const tEnd = (e: TouchEvent) => { const dy = ty0 - e.changedTouches[0].clientY, dir = Math.sign(dy); if (Math.abs(dy) > 12 && inZone(dir) && tTop < last + 2 && performance.now() > lockUntil) go(dir) }
    sc.addEventListener("wheel", wheel, { passive: false })
    /* lỡ dừng giữa hai cảnh (vuốt dở, kéo thanh cuộn) thì về cảnh gần nhất */
    const settle = () => { const y = sc.scrollTop; if (performance.now() < lockUntil || y >= last - 2 || SNAPS.some(v => Math.abs(v - y) < 3)) return
      const to = SNAPS.reduce((a, v) => Math.abs(v - y) < Math.abs(a - y) ? v : a, SNAPS[0]); glide(to) }
    sc.addEventListener("scrollend", settle)
    sc.addEventListener("touchstart", tStart, { passive: true }); sc.addEventListener("touchmove", tMove, { passive: false }); sc.addEventListener("touchend", tEnd, { passive: true })
    return () => { sc.removeEventListener("scroll", on); sc.removeEventListener("wheel", wheel); sc.removeEventListener("scrollend", settle); sc.removeEventListener("touchstart", tStart); sc.removeEventListener("touchmove", tMove); sc.removeEventListener("touchend", tEnd); window.clearTimeout(quietT); cancelAnimationFrame(tw); ro.disconnect(); cancelAnimationFrame(raf) }
  }, [])
  const spec = CAR_SPECS[car.id] ?? {}
  /* user 04/12: cảnh 1 (sạc) — 3 ô về pin & sạc; công suất / kích thước / không gian sang các cảnh sau */
  const fast = spec.fast ?? car.fastCharge
  const acMax = spec.ac?.match(/[\d,]+(?=\s*kW)/g)?.sort((x, y) => parseFloat(y.replace(",", ".")) - parseFloat(x.replace(",", ".")))[0]
  const charge: [string | undefined, string, string, React.ReactNode][] = [
    [spec.battery, "kWh", "Pin khả dụng", <svg key="b" viewBox="0 0 24 24"><rect x="3" y="7" width="16" height="10" rx="2" /><path d="M21 10.5v3M7 10v4M10.5 10v4" /></svg>],
    [spec.dc?.replace(/\s*kW$/, ""), "kW", "Sạc nhanh DC", <svg key="p" viewBox="0 0 24 24"><path d="M13 2L5 14h6l-1 8 8-12h-6z" /></svg>],
    /* user 04/12 (ref tab Pin & Sạc VinFast): sạc chậm AC tối đa; mẫu VinFast không công bố AC thì dùng thời gian sạc nhanh 10–70% */
    acMax ? [acMax, "kW", "Sạc chậm AC", <svg key="a" viewBox="0 0 24 24"><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4" /></svg>]
      : [fast ? `${fast}` : undefined, "phút", "Sạc nhanh 10–70%", <svg key="f" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>],
  ]
  const tech = spec.tech ?? [...(spec.airbags ? [[`${spec.airbags}`, "túi khí", "Hệ thống túi khí"]] : []), ...(spec.screen ? [[spec.screen, "inch", "Màn hình"]] : [])] as [string, string, string][]
  const techHero = tech.find(t => t[1] === "túi khí"), techRest = tech.filter(t => t !== techHero).slice(0, 3)
  return <>
    {/* header tách riêng, nằm trên cùng; sân khấu (xe, trụ sạc, khối quãng đường) ở dưới; nội dung cuộn chạy giữa hai lớp */}
    <div className="vf-head" data-sec={sec}><TopBar title={car.name} onBack={onBack} /></div>
    <div ref={stage} className="vf-stage" data-sec={sec}>
      <div className="vf-mark" aria-hidden><span className="vf-studio-ghost">{ghost(car)}</span>
        {tint && <span key={tint.n} className="vf-studio-ghost vf-ghost-tint" style={{ color: tint.hex }}>{ghost(car)}</span>}</div>
      {/* khối quãng đường mỗi lần sạc (ref: QUÃNG ĐƯỜNG MỖI LẦN SẠC) */}
      <section className="vf-range" data-on={sec === 1 ? "" : undefined} aria-label="Quãng đường mỗi lần sạc">
        <Text as="p" variant="captionM" color="foregroundSecondary" className="vf-range-label">QUÃNG ĐƯỜNG MỖI LẦN SẠC</Text>
        <div className="vf-range-value"><span className="vf-range-num"><CountUp to={car.range} run={sec === 1} delay={150} dur={1400} /></span>
          <span className="vf-range-unit"><Text as="span" variant="titleM">km</Text><Text as="span" variant="captionM" color="foregroundSecondary">{car.rangeStd}</Text></span></div>
        {car.rangeNote && <Text as="p" variant="bodyXs" color="foregroundSecondary">{car.rangeNote}</Text>}
        <div className="vf-range-line"><span><i /></span></div>
        <div className="vf-charge">{charge.map(([v, u, l, ic]) => <div key={l} className="vf-charge-cell">
          <span className="vf-charge-ic">{ic}</span>
          <span className="vf-charge-v" data-na={v ? undefined : ""}>{v ?? "—"}<small>{u}</small></span>
          <Text as="span" variant="bodyXs" color="foregroundSecondary">{l}</Text></div>)}</div>
      </section>
      {/* cảnh 2 · nhìn từ trên (xe dựng dọc). user 04/12: công suất là số lớn nhất ở đầu cảnh; mô-men + dẫn động + số chỗ bên dưới (bỏ hàng kích thước — đã có ở tab Kích thước trên thẻ giá) */}
      <section className="vf-scene vf-scene-top" data-on={sec === 2 ? "" : undefined} aria-label="Vận hành">
        <Text as="p" variant="captionM" color="foregroundSecondary" className="vf-range-label">VẬN HÀNH</Text>
        <div className="vf-scene-big"><span className="vf-range-num"><CountUp to={car.power} run={sec === 2} delay={150} dur={1100} /></span><span className="vf-range-unit"><Text as="span" variant="titleM">kW</Text><Text as="span" variant="captionM" color="foregroundSecondary">CÔNG SUẤT</Text></span></div>
        {(spec.torque || spec.drive) && <div className="vf-scene-row">
          {spec.torque && <div><span className="vf-charge-v"><CountUp to={spec.torque} run={sec === 2} delay={450} /><small>Nm</small></span><Text as="span" variant="bodyXs" color="foregroundSecondary">Mô-men xoắn</Text></div>}
          {spec.drive && <div data-text=""><span className="vf-charge-v">{spec.drive.replace(/\s*\((\w+)\)$/, "")}<small>{spec.drive.match(/\((\w+)\)$/)?.[1]}</small></span><Text as="span" variant="bodyXs" color="foregroundSecondary">Hệ dẫn động</Text></div>}
          <div><span className="vf-charge-v"><CountUp to={car.seats} run={sec === 2} delay={650} /><small>chỗ</small></span><Text as="span" variant="bodyXs" color="foregroundSecondary">Số chỗ ngồi</Text></div>
        </div>}
      </section>
      {/* cảnh 3 · góc 3/4 trước (đèn pha bừng sáng): công nghệ trang bị — đúng các mục VinFast công bố cho từng mẫu (user 04/12) */}
      <section className="vf-scene vf-scene-front" data-on={sec === 3 ? "" : undefined} aria-label="Công nghệ trang bị">
        <Text as="p" variant="captionM" color="foregroundSecondary" className="vf-range-label">CÔNG NGHỆ TRANG BỊ</Text>
        {techHero && <div className="vf-scene-big"><span className="vf-range-num"><CountUp to={Number(techHero[0])} run={sec === 3} delay={200} dur={900} /></span><span className="vf-range-unit"><AirbagIcon /><Text as="span" variant="captionM" color="foregroundSecondary">HỆ THỐNG TÚI KHÍ</Text></span></div>}
        {techRest.length > 0 && <div className="vf-scene-row">
          {techRest.map(([v, u, l]) => <div key={l}><SpecIc l={l} /><span className="vf-charge-v">{v}{u && <small>{u}</small>}</span><Text as="span" variant="bodyXs" color="foregroundSecondary">{l}</Text></div>)}
        </div>}
        {!tech.length && <Text as="p" variant="titleM" color="foregroundSecondary" className="vf-scene-big">Đang cập nhật</Text>}
      </section>
      {/* xe 3D (trụ sạc, dây sạc, xe chạy đi đều nằm trong cảnh 3D); không có WebGL thì dùng ảnh */}
      <div ref={dock} className="vf-car-stack" role="img" aria-label={`${car.name} màu ${paintOf(car, color).name}`}>
        {/* user 04/12: giữ vòng cung + "360°" dưới xe (gợi ý xoay được) */}
        <svg className="vf-studio-arc" viewBox="0 0 340 40" preserveAspectRatio="none" aria-hidden>
          <defs><linearGradient id="vf-arc-fade" x1="0" x2="1"><stop offset="0" stopColor="currentColor" stopOpacity="0" /><stop offset=".3" stopColor="currentColor" stopOpacity="1" /><stop offset=".7" stopColor="currentColor" stopOpacity="1" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
          <path d="M2 4 Q170 52 338 4" fill="none" stroke="url(#vf-arc-fade)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="vf-studio-360" aria-hidden>360°</span>
        {!gl && <img className="vf-car-first" src={carImage(car, color)} alt="" />}
      </div>
      <div ref={pad} className="vf-drag" aria-hidden />
    </div>

    <div ref={flow} className="vf-flow">
      <div className="vf-flow-gap" />
      <div className="vf-colors">
        {car.colors.length > 1 && <div className="vf-swatch-row" role="radiogroup" aria-label="Màu xe">{car.colors.map(c => <button type="button" key={c} role="radio" aria-checked={c === color} aria-label={paintOf(car, c).name}
          className="vf-swatch" data-light={lum(paintOf(car, c).hex) > .6 ? "" : undefined} style={{ "--swatch": paintOf(car, c).hex } as React.CSSProperties} onClick={() => pickColor(c)} />)}</div>}
        <Text variant="titleXs">{paintOf(car, color).name}</Text>
        <Text as="p" variant="bodyXs" color="foregroundSecondary" className="vf-scroll-hint">Cuộn để xem thông tin xe <Ico icon={ArrowDown01Icon} size={14} /></Text>
      </div>
      <div className="vf-flow-gap vf-flow-gap-2" />
      <div ref={pwrap} className="vf-pcard-wrap" data-on={sec === 5 ? "" : undefined} data-car={pcar}>
        <div className="vf-pcard">
          {false && pparts ? <div className="vf-pcard-car vf-pcard-rig" aria-hidden>
            <img src={pparts!.body} alt="" />
            {pparts!.wheels.map((w, k) => <img key={k} className="vf-pcard-wheel" src={w.url} alt="" style={{ left: `${(w.x - w.r) * 100}%`, top: `${(w.y - w.r * CW / CH) * 100}%`, width: `${w.r * 200}%`, ["--r" as string]: w.r }} />)}
          </div> : pshot && <img className="vf-pcard-car" src={pshot} alt="" />}
          {/* user 04/12: layout theo mẫu — giá một dòng, tab thông số 2 cột, ghi chú, link web ở cuối thẻ */}
          <div className="vf-t2 vf-pcard-price">
            <Text variant="bodyS" color="foregroundSecondary">Giá niêm yết</Text>
            <span className="vf-price-line">{car.price == null ? "Liên hệ" : car.price >= 1000 ? `${(car.price / 1000).toLocaleString("vi-VN", { maximumFractionDigits: 3 })} tỷ đồng` : `${car.price} triệu đồng`}</span>
          </div>
          <div className="vf-t2"><CarSpecs car={car} /></div>
          <Text as="p" variant="bodyXs" color="foregroundSecondary" className="vf-t2 vf-pcard-note">*Quãng đường công bố theo chuẩn {car.rangeStd}, thực tế phụ thuộc điều kiện vận hành. Giá niêm yết tham khảo, chưa gồm ưu đãi và chi phí lăn bánh. Thông số phiên bản cơ sở, theo vinfastauto.com.</Text>
          <a className="vf-t2 vf-web-link" href={carWeb(car)} target="_blank" rel="noopener noreferrer">
            <Text as="span" variant="titleS">Xem thông tin {car.name} trên web</Text><Ico icon={ArrowUpRight01Icon} size={20} />
          </a>
        </div>
      </div>
    </div>
  </>
}
/* Huy 07/12 "thiếu các lựa chọn khác" (Tờ trình PL2 bước 2): phiên bản, mâm, nội thất, phụ kiện cá nhân hoá qua đối tác */
type Opt = { label: string; items: string[]; multi?: boolean }
const OPTS: Record<string, Opt[]> = {
  vf8: [
    /* nguồn: vinfastauto.com/vn_vi/dat-coc-xe-vf8 (07/12): "VF 8 có 2 phiên bản: VF 8 Eco 898.000.000 VNĐ; VF 8 Plus 1.079.000.000 VNĐ" */
    { label: "Phiên bản", items: ["Eco · 898.000.000đ", "Plus · 1.079.000.000đ"] },
    /* nguồn: Tờ trình QHSP PL2 bước 2 — phụ kiện cá nhân hoá qua đối tác */
    { label: "Phụ kiện cá nhân hoá", items: ["Cánh gió", "Vành xe", "Mặt calang"], multi: true },
  ],
}
function CarOptions({ opts }: { opts: Opt[] }) {
  const [pick, setPick] = React.useState<Record<string, string[]>>(() => Object.fromEntries(opts.map(o => [o.label, o.multi ? [] : [o.items[0]]])))
  const tap = (o: Opt, v: string) => setPick(p => ({ ...p, [o.label]: o.multi ? (p[o.label].includes(v) ? p[o.label].filter(x => x !== v) : [...p[o.label], v]) : [v] }))
  return <div className="vf-opts">{opts.map(o => <div key={o.label} className="vf-opt">
    <Text variant="titleXs">{o.label}</Text>
    <div className="vf-opt-chips" role={o.multi ? "group" : "radiogroup"} aria-label={o.label}>{o.items.map(v => <Chip key={v} size="md" variant="outline" selected={pick[o.label].includes(v)} onClick={() => tap(o, v)}>{v}</Chip>)}</div>
  </div>)}</div>
}
/* Số chạy từ 0 lên khi khối hiện ra (bỏ qua nếu người dùng tắt chuyển động) */
/* user 04/12: icon cho từng ô thông số (cùng kiểu ô Pin & Sạc: nét 1,5, 24×24) — theo nhãn */
const SPEC_IC: Record<string, React.ReactNode> = {
  "Màn hình": <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>,
  "Màn hình sau vô lăng": <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>,
  "Chống bó cứng phanh": <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6" /><path d="M4.5 7.5a9 9 0 0 0 0 9M19.5 7.5a9 9 0 0 1 0 9" /></svg>,
  "Hỗ trợ ngang dốc": <svg viewBox="0 0 24 24"><path d="M3 20h18V9z" /><path d="M10 13.5l5-2.8" /></svg>,
  "Lọc không khí": <svg viewBox="0 0 24 24"><path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7" /></svg>,
  "Điều hoà chỉnh cơ": <svg viewBox="0 0 24 24"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" /></svg>,
  "Điều hoà tự động": <svg viewBox="0 0 24 24"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" /></svg>,
  "Hệ thống âm thanh": <svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11" /></svg>,
  "Hệ thống đèn": <svg viewBox="0 0 24 24"><path d="M12 6C7 6 4 8.5 4 12s3 6 8 6zM15 8h6M15 12h6M15 16h6" /></svg>,
  "Phanh tái sinh": <svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4M12.5 8.5 10 12.5h4l-2.5 4" /></svg>,
  "Mô-men xoắn": <svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-3-6.7M21 3v6h-6" /></svg>,
  "Hệ dẫn động": <svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="3" /><circle cx="18" cy="12" r="3" /><path d="M9 12h6" /></svg>,
  "Số chỗ ngồi": <svg viewBox="0 0 24 24"><path d="M8 3h4a1 1 0 0 1 1 1l-1 9H7L7 4a1 1 0 0 1 1-1zM5 13h11l2 4H5zM7 17v4M16 17v4" /></svg>,
  "Chiều dài": <svg viewBox="0 0 24 24"><path d="M3 12h18M6 9l-3 3 3 3M18 9l3 3-3 3" /></svg>,
  "Chiều rộng": <svg viewBox="0 0 24 24"><path d="M4 7v10M20 7v10M7 12h10M9 10l-2 2 2 2M15 10l2 2-2 2" /></svg>,
  "Chiều cao": <svg viewBox="0 0 24 24"><path d="M12 3v18M9 6l3-3 3 3M9 18l3 3 3-3" /></svg>,
}
const SpecIc = ({ l }: { l: string }) => SPEC_IC[l] ? <span className="vf-charge-ic">{SPEC_IC[l]}</span> : null
/* user 04/12: icon túi khí thay chữ "túi khí" — Hugeicons bản free không có, vẽ theo ký hiệu túi khí trên xe (người ngồi + túi bung phía trước), nét 1,5 như Hugeicons */
function AirbagIcon() {
  return <svg className="vf-airbag" viewBox="0 0 24 24" width={28} height={28} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="túi khí">
    <circle cx="6.5" cy="4.5" r="2" /><path d="M5 8.5v6a1.5 1.5 0 0 0 1.5 1.5H11l2 4.5" /><path d="M5.5 10.5 9 12" /><circle cx="15.5" cy="8.5" r="4.5" /></svg>
}
function CountUp({ to, run, delay, dur = 900 }: { to: number; run: boolean; delay: number; dur?: number }) {
  const [n, setN] = React.useState(to)
  React.useEffect(() => {
    /* tắt (đang mờ đi sang cảnh khác) thì giữ nguyên số, không tụt về 0; lần chạy sau mới đếm lại từ 0 */
    if (!run) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(to); return }
    let raf = 0; const t0 = performance.now() + delay
    const tick = (t: number) => { const k = Math.min(1, Math.max(0, (t - t0) / dur)); setN(Math.round(to * (1 - Math.pow(1 - k, 4)))); if (k < 1) raf = requestAnimationFrame(tick) }
    setN(0); raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [run, to, delay, dur])
  /* user 04/12 (chữ số giật): giữ chỗ bằng độ rộng số cuối — số đếm lên không đẩy đơn vị / ô bên cạnh */
  return <span className="vf-cu"><span aria-hidden className="vf-cu-ghost">{to.toLocaleString("vi-VN")}</span><span>{n.toLocaleString("vi-VN")}</span></span>
}

/* Thông số sản phẩm: 3 nhóm như trang VinFast (Kích thước · Pin & Sạc · Vận hành), mỗi dòng nhãn nhỏ trên, giá trị đậm dưới */
type SpecGroup = "size" | "battery" | "drive" | "gallery"
const nf = (n: number) => n.toLocaleString("vi-VN")
function specRows(car: Car, g: SpecGroup): [string, string][] {
  const s = CAR_SPECS[car.id] ?? {}
  const rows: [string, string | 0 | undefined][] = g === "size" ? [
    ["Dài × Rộng × Cao", s.dim && `${s.dim} mm`], ["Chiều dài cơ sở", s.wheelbase && `${nf(s.wheelbase)} mm`],
    ["Khoảng sáng gầm", s.clearance && `${s.clearance} mm`], ["Đường kính quay đầu tối thiểu", s.turn], ["Số chỗ ngồi", `${car.seats} chỗ`],
  ] : g === "battery" ? [
    [`Quãng đường di chuyển (${car.rangeStd})`, `${car.range}km/1 lần sạc`], ["Dung lượng pin khả dụng", s.battery && `${s.battery} kWh`],
    ["Sạc nhanh 10% – 70%", (s.fast ?? car.fastCharge) ? `${s.fast ?? car.fastCharge} phút` : undefined],
    ["Công suất sạc nhanh DC tối đa", s.dc], ["Công suất sạc chậm AC tối đa", s.ac],
  ] : [
    ["Công suất tối đa", `${car.power} kW`], ["Mô-men xoắn cực đại", s.torque && `${s.torque} Nm`], ["Dẫn động", s.drive], ["Bảo hành", car.warranty],
  ]
  return rows.filter((r): r is [string, string] => !!r[1])
}
/* Gallery: lưới ảnh (ảnh đầu to), lọc Ngoại thất / Nội thất; bấm ảnh → xem toàn màn, vuốt ngang */
const KIND_LABEL = { exterior: "Ngoại thất", interior: "Nội thất" } as const
function CarGallery({ car, shots }: { car: Car; shots: GalleryShot[] }) {
  const [kind, setKind] = React.useState<"all" | GalleryShot["kind"]>("all")
  const [open, setOpen] = React.useState<number | null>(null)
  const list = kind === "all" ? shots : shots.filter(s => s.kind === kind)
  const both = shots.some(s => s.kind === "exterior") && shots.some(s => s.kind === "interior")
  return <div className="vf-gallery">
    {both && <div className="vf-gallery-chips" role="group" aria-label="Lọc ảnh">{(["all", "exterior", "interior"] as const).map(k =>
      <Chip key={k} size="sm" selected={kind === k} onClick={() => setKind(k)}>{k === "all" ? `Tất cả (${shots.length})` : KIND_LABEL[k]}</Chip>)}</div>}
    <div className="vf-gallery-grid">{list.map((s, i) => <button type="button" key={s.src} className="vf-gallery-item" aria-label={`Xem ảnh ${KIND_LABEL[s.kind].toLowerCase()} ${i + 1}`} onClick={() => setOpen(i)}>
      <img src={s.thumb} alt="" loading="lazy" /></button>)}</div>
    {open != null && <GalleryViewer car={car} shots={list} start={open} onClose={() => setOpen(null)} />}
  </div>
}
function GalleryViewer({ car, shots, start, onClose }: { car: Car; shots: GalleryShot[]; start: number; onClose: () => void }) {
  const slot = React.useContext(OverlayCtx)
  const track = React.useRef<HTMLDivElement>(null)
  const strip = React.useRef<HTMLDivElement>(null)
  const [i, setI] = React.useState(start)
  React.useLayoutEffect(() => { const t = track.current; if (t) t.scrollLeft = start * t.clientWidth }, [start, slot])
  const goTo = (k: number) => { const t = track.current; if (t) t.scrollTo({ left: k * t.clientWidth, behavior: "smooth" }) }
  React.useEffect(() => { strip.current?.children[i]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }) }, [i])
  React.useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k) }, [onClose])
  React.useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") goTo(Math.min(shots.length - 1, i + 1)); if (e.key === "ArrowLeft") goTo(Math.max(0, i - 1)) }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k) })
  if (!slot) return null
  return createPortal(<div className="vf-viewer" role="dialog" aria-modal="true" aria-label={`Ảnh ${car.name}`}>
    <div className="vf-viewer-top">
      <IconButton icon="close" tone="white" label="Đóng" onClick={onClose} />
      <Text variant="titleXs" color="foregroundWhite" className="vf-viewer-count">{i + 1} / {shots.length}</Text>
      <span className="vf-viewer-spacer" />
    </div>
    <div className="vf-viewer-stage">
      <div className="vf-viewer-track" ref={track} onScroll={e => { const t = e.currentTarget; setI(Math.round(t.scrollLeft / t.clientWidth)) }}>
        {shots.map((s, k) => <figure key={s.src} className="vf-viewer-slide"><img src={s.src} alt={`${car.name} · ${KIND_LABEL[s.kind]}`} loading={Math.abs(k - start) < 2 ? "eager" : "lazy"} /></figure>)}
      </div>
      {/* user 02/12: đang xem ảnh vẫn bấm tiếp ảnh khác — nút trước/sau + dải ảnh nhỏ */}
      {i > 0 && <button type="button" className="vf-viewer-nav" data-dir="prev" aria-label="Ảnh trước" onClick={() => goTo(i - 1)}><Ico icon={ArrowLeft01Icon} size={24} /></button>}
      {i < shots.length - 1 && <button type="button" className="vf-viewer-nav" data-dir="next" aria-label="Ảnh sau" onClick={() => goTo(i + 1)}><Ico icon={ArrowRight01Icon} size={24} /></button>}
    </div>
    <Text variant="bodyS" color="foregroundWhite" className="vf-viewer-cap">{car.name} · {KIND_LABEL[shots[i]?.kind ?? "exterior"]}</Text>
    <div className="vf-viewer-thumbs" ref={strip} role="tablist" aria-label="Chọn ảnh">
      {shots.map((s, k) => <button type="button" key={s.src} role="tab" aria-selected={k === i} aria-label={`Ảnh ${k + 1}`} className="vf-viewer-thumb" onClick={() => goTo(k)}><img src={s.thumb} alt="" /></button>)}
    </div>
  </div>, slot)
}

function CarSpecs({ car }: { car: Car }) {
  const [g, setG] = React.useState<SpecGroup>("size")
  const shots = galleryOf(car.id)
  const rows = g === "gallery" ? [] : specRows(car, g)
  return <section className="vf-specs" aria-label="Thông số sản phẩm">
    <Tab layout="fill" tabs={[{ value: "size", label: "Kích thước" }, { value: "battery", label: "Pin & Sạc" }, { value: "drive", label: "Vận hành" }, ...(shots.length ? [{ value: "gallery", label: "Gallery" }] : [])]} activeTab={g} onTabChange={v => setG(v as SpecGroup)} />
    {g === "gallery" ? <CarGallery car={car} shots={shots} /> : <dl className="vf-panel vf-spec-list vf-spec-grid">{rows.map(([k, v]) => <div key={k} className="vf-spec-item" data-wide={String(v).length > 16 || k.length > 20 ? "" : undefined}>
      <Text as="dt" variant="bodyS" color="foregroundSecondary">{k}</Text><Text as="dd" variant="titleS">{v}</Text>
    </div>)}</dl>}
  </section>
}


/* ───────────── Đại lý ───────────── */
/* Bản đồ đại lý (user 03/12, ref bản đồ vinfastauto.com): nền xám nhạt, đường trắng, sông,
   tên khu vực in hoa mờ; mỗi đại lý là chấm tròn xanh có chữ V. Bản đồ minh họa, chưa gắn bản đồ thật. */
const MAP_AREAS = [
  { t: "Tây Hồ", x: 44, y: 26 }, { t: "Ba Đình", x: 34, y: 42 }, { t: "Hoàn Kiếm", x: 52, y: 48 }, { t: "Long Biên", x: 70, y: 30 },
  { t: "Cầu Giấy", x: 22, y: 46 }, { t: "Thanh Xuân", x: 32, y: 62 }, { t: "Hoàng Mai", x: 56, y: 72 }, { t: "Gia Lâm", x: 84, y: 56 },
  { t: "Nam Từ Liêm", x: 10, y: 66 }, { t: "Hà Đông", x: 14, y: 92 }, { t: "Đông Anh", x: 70, y: 12 },
]
const VMark = () => <svg viewBox="0 0 24 24" width="55%" height="55%" aria-hidden><path d="M3.5 6h3.4L12 15.4 17.1 6h3.4L13.4 19h-2.8z M8.6 6h1.9L12 8.9 13.5 6h1.9L12 12.4z" fill="currentColor" /></svg>
function MapView({ dealers, active, onPin, size = "m" }: { dealers: Dealer[]; active?: string; onPin?: (id: string) => void; size?: "m" | "l" }) {
  return <div className="vf-map" data-size={size} role="group" aria-label="Bản đồ đại lý VinFast">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      <path d="M-2 22 C18 30 30 20 46 34 S62 58 72 52 S88 34 104 40" className="vf-map-river" />
      <path d="M0 50 L100 46 M0 80 C30 76 60 84 100 78 M30 0 L36 100 M62 0 C58 40 66 70 60 100 M0 30 C20 34 40 28 60 30 M80 0 L90 100" className="vf-map-road vf-map-road-major" />
      <path d="M0 62 L48 60 M14 0 L22 100 M46 40 L100 64 M48 0 L52 46 M0 92 L100 94 M72 60 L96 20 M8 14 L60 18" className="vf-map-road" />
    </svg>
    {MAP_AREAS.map(a => <span key={a.t} className="vf-map-area" style={{ left: `${a.x}%`, top: `${a.y}%` }} aria-hidden>{a.t}</span>)}
    <span className="vf-map-me" style={{ left: "72%", top: "58%" }} aria-label="Vị trí của bạn" />
    {dealers.map(d => <button type="button" key={d.id} className="vf-pin" data-on={active === d.id ? "" : undefined} style={{ left: `${d.x}%`, top: `${d.y}%` }} aria-label={d.name} onClick={() => onPin?.(d.id)}><VMark /></button>)}
  </div>
}
function DealersHome({ onBack, onDealer, onBook }: { onBack: () => void; onDealer: (id: string) => void; onBook: (id: string) => void }) {
  /* user 03/12: bỏ tab lọc dịch vụ, bản đồ to; danh sách xếp theo khoảng cách */
  return <>
    <TopBar title="Đại lý VinFast" onBack={onBack} />
    <MapView dealers={DEALERS} onPin={onDealer} size="l" />
    <div className="vf-list-head"><Text variant="titleM">{DEALERS.length} đại lý gần bạn</Text></div>
    <div className="vf-list vf-list-dealers">{DEALERS_BY_KM.map(d => <DealerCard key={d.id} dealer={d} onPress={() => onDealer(d.id)} onBook={() => onBook(d.id)} />)}</div>
  </>
}
function DealerCard({ dealer, onPress, onBook }: { dealer: Dealer; onPress: () => void; onBook?: () => void }) {
  return <div className="vf-dealer">
    <button type="button" className="vf-dealer-main" onClick={onPress}>
      <span className="vf-dealer-top"><Text variant="titleS">{dealer.name}</Text><Text variant="bodyS" color="foregroundSecondary">{dealer.km.toLocaleString("vi-VN")} km</Text></span>
      <Text variant="bodyS" color="foregroundSecondary">{dealer.address}</Text>
      <span className="vf-meta"><Ico icon={Clock01Icon} size={16} /><Text variant="bodyXs">Mở cửa {dealer.hours}</Text></span>
      <span className="vf-tags">{dealer.services.map(s => <Badge key={s}>{SERVICE_LABEL[s]}</Badge>)}</span>
    </button>
    {onBook && dealer.services.includes("test") && <Button variant="secondary" size="32" onClick={onBook}>Đăng ký tại đây</Button>}
  </div>
}
function DealerDetail({ dealer, onBack, onBook, toast }: { dealer: Dealer; onBack: () => void; onBook: (k: Service) => void; toast: (s: string) => void }) {
  return <>
    <TopBar title={dealer.name} onBack={onBack} />
    <MapView dealers={[dealer]} active={dealer.id} />
    <div className="vf-sections">
      <div className="vf-panel vf-list-panel">
        <ItemListItem prefix={<Ico icon={Location01Icon} size={24} />} prefixType="icon" label={dealer.address} sublabel={`Cách bạn ${dealer.km.toLocaleString("vi-VN")} km`} divider />
        <ItemListItem prefix={<Ico icon={Clock01Icon} size={24} />} prefixType="icon" label={`Mở cửa ${dealer.hours}`} sublabel="Tất cả các ngày trong tuần" divider />
        <ItemListItem prefix={<Ico icon={CallIcon} size={24} />} prefixType="icon" label={dealer.phone} sublabel="Tổng đài VinFast" />
      </div>
      <div className="vf-two"><Button variant="secondary" size="48" leftIcon={<Ico icon={CallIcon} />} onClick={() => { window.location.href = "tel:1900232389" }}>Gọi</Button>
        <Button variant="secondary" size="48" leftIcon={<Ico icon={Navigation03Icon} />} onClick={() => toast("Đang mở Bản đồ")}>Chỉ đường</Button></div>
      <Section title="Đăng ký tại đại lý" paddingTop={false} paddingBottom={false}>
        <div className="vf-kinds">{dealer.services.map(k => <KindRow key={k} kind={k} onPress={() => onBook(k)} />)}</div>
      </Section>
    </div>
  </>
}
function KindRow({ kind, onPress, selected }: { kind: Service; onPress: () => void; selected?: boolean }) {
  return <button type="button" className="vf-kind" data-on={selected ? "" : undefined} aria-pressed={selected} onClick={onPress}>
    <span className="vf-kind-icon"><Ico icon={KIND_ICON[kind]} size={24} /></span>
    <span className="vf-kind-copy"><Text variant="titleXs">{SERVICE_LABEL[kind]}</Text><Text variant="bodyXs" color="foregroundSecondary">{KIND_NOTE[kind]}</Text></span>
    {selected === undefined && <Ico icon={ArrowRight01Icon} />}
  </button>
}

/* ───────────── Đặt lịch: danh sách ───────────── */
function BookingsHome({ bookings, onBack, onNew, onOpen }: { bookings: Booking[]; onBack: () => void; onNew: (k: Service) => void; onOpen: (id: string) => void }) {
  const [view, setView] = React.useState<"upcoming" | "past">("upcoming")
  const list = bookings.filter(b => view === "upcoming" ? b.status === "upcoming" : b.status !== "upcoming")
  return <>
    <TopBar title="Đặt lịch" onBack={onBack} />
    <div className="vf-sections vf-top">
      <Section title="Đăng ký mới" paddingTop={false} paddingBottom={false}>
        <div className="vf-kinds">{(["test", "consult", "service"] as Service[]).map(k => <KindRow key={k} kind={k} onPress={() => onNew(k)} />)}</div>
      </Section>
      <Section title="Đăng ký của tôi" paddingTop={false} paddingBottom={false}>
        <div className="vf-chips vf-chips-flat" role="group" aria-label="Lọc lịch hẹn"><Chip size="sm" selected={view === "upcoming"} onClick={() => setView("upcoming")}>Đang xử lý</Chip><Chip size="sm" selected={view === "past"} onClick={() => setView("past")}>Đã qua</Chip></div>
        <div className="vf-list vf-list-tight">{list.length ? list.map(b => <BookingCard key={b.id} booking={b} onPress={() => onOpen(b.id)} />)
          : <EmptyState emptyKind="history-empty" title={view === "upcoming" ? "Chưa có đăng ký nào" : "Chưa có lịch hẹn đã qua"} description={view === "upcoming" ? "Đăng ký lái thử, chuyên viên VinFast sẽ gọi hẹn lịch với bạn." : "Lịch hẹn đã hoàn thành hoặc đã huỷ sẽ hiện ở đây."} actionLabel={view === "upcoming" ? "Đăng ký lái thử" : undefined} onAction={() => onNew("test")} />}</div>
      </Section>
    </div>
  </>
}
const statusOf = (b: Booking) => b.lead && b.status === "upcoming" ? { label: "Chờ liên hệ", variant: "info" as const } : STATUS[b.status]
const dealerName = (b: Booking) => b.dealerId ? dealerOf(b.dealerId).name : "Đại lý gần bạn nhất"
const STATUS: Record<Booking["status"], { label: string; variant: "info" | "success" | "default" }> = { upcoming: { label: "Sắp tới", variant: "info" }, done: { label: "Đã hoàn thành", variant: "success" }, cancelled: { label: "Đã huỷ", variant: "default" } }
function BookingCard({ booking: b, onPress }: { booking: Booking; onPress: () => void }) {
  const car = carOf(b.carId)
  return <button type="button" className="vf-booking" onClick={onPress}>
    <img src={carImage(car, b.plate ? MY_CAR.color : heroColor(car))} alt="" />
    <span className="vf-booking-copy">
      <span className="vf-dealer-top"><Text variant="titleXs">{SERVICE_LABEL[b.kind]} {car.name}</Text><Badge variant={statusOf(b).variant}>{statusOf(b).label}</Badge></span>
      <Text variant="bodyS" color="foregroundSecondary">{b.lead ? `Gửi ngày ${dateLabel(b.date)}` : `${b.time} · ${dateLabel(b.date)}`}</Text>
      <Text variant="bodyXs" color="foregroundSecondary">{b.mode === "call" ? "Tư vấn qua điện thoại" : dealerName(b)}</Text>
    </span>
  </button>
}

/* ───────────── Đặt lịch: form ───────────── */
/* Đăng ký (user 03/12): chưa vận hành được hệ thống chọn khung giờ → chỉ để lại thông tin, sale VinFast liên hệ lại.
   Chọn dịch vụ + mẫu xe, đại lý không bắt buộc, họ tên + số điện thoại, ghi chú tuỳ chọn. */
function BookForm({ init, onBack, onSubmit, slot }: {
  init: { kind: Service; carId?: string; dealerId?: string }; bookings: Booking[]; onBack: () => void; onSubmit: (b: Booking) => void; slot: HTMLDivElement | null
}) {
  const [kind, setKind] = React.useState<Service>(init.kind)
  const [carId, setCarId] = React.useState(init.carId ?? (init.kind === "service" ? MY_CAR.carId : ""))
  const [mine, setMine] = React.useState(true)
  const [plate, setPlate] = React.useState("")
  const [dealerId, setDealerId] = React.useState(init.dealerId ?? "")
  const [name, setName] = React.useState(GUEST.name), [phone, setPhone] = React.useState(GUEST.phone)
  const [note, setNote] = React.useState("")
  const [sheet, setSheet] = React.useState<"" | "car" | "dealer">("")
  const [tried, setTried] = React.useState(false)
  const dealers = DEALERS_BY_KM.filter(d => d.services.includes(kind))
  const dealer = dealers.find(d => d.id === dealerId)
  const car = carId ? carOf(carId) : null
  const vehicleOk = kind === "service" ? (mine || /^\d{2}[A-Z]{1,2}-?\d{3}\.?\d{2}$/i.test(plate.replace(/\s/g, ""))) : !!car
  const phoneOk = /^0\d{9}$/.test(phone.replace(/\s/g, ""))
  const ready = vehicleOk && !!name.trim() && phoneOk
  React.useEffect(() => { if (dealerId && !dealers.some(d => d.id === dealerId)) setDealerId("") }, [kind]) // eslint-disable-line react-hooks/exhaustive-deps
  const submit = () => {
    setTried(true); if (!ready) return
    onSubmit({ id: `b-${Date.now()}`, kind, carId: kind === "service" && mine ? MY_CAR.carId : car?.id ?? MY_CAR.carId, plate: kind === "service" ? (mine ? MY_CAR.plate : plate.toUpperCase()) : undefined,
      dealerId: dealer?.id ?? "", date: iso(day0()), time: "", status: "upcoming", code: `VF${String(Date.now()).slice(-7)}`, lead: true, note: note.trim() || undefined })
  }

  return <>
    <TopBar title={`Đăng ký ${SERVICE_LABEL[kind].toLowerCase()}`} onBack={onBack} />
    <div className="vf-sections vf-top">
      <Text as="p" variant="bodyS" color="foregroundSecondary" className="vf-inset">Để lại thông tin, chuyên viên VinFast sẽ gọi cho bạn trong vòng 24 giờ làm việc để hẹn lịch phù hợp.</Text>
      <Section title="Bạn cần" paddingTop={false} paddingBottom={false}>
        <div className="vf-chips vf-chips-flat" role="radiogroup" aria-label="Dịch vụ">{(["test", "consult", "service"] as Service[]).map(k =>
          <Chip key={k} selected={kind === k} onClick={() => { setKind(k); if (k === "service" && !carId) setCarId(MY_CAR.carId) }}>{SERVICE_LABEL[k]}</Chip>)}</div>
      </Section>

      <Section title={kind === "service" ? "Xe cần bảo dưỡng" : "Mẫu xe quan tâm"} paddingTop={false} paddingBottom={false}>
        {kind === "service" ? <div className="vf-stack">
          <button type="button" className="vf-pick" data-on={mine ? "" : undefined} aria-pressed={mine} onClick={() => setMine(true)}>
            <img src={carImage(carOf(MY_CAR.carId), MY_CAR.color)} alt="" />
            <span><Text variant="titleXs">{carOf(MY_CAR.carId).name} · {MY_CAR.plate}</Text><Text variant="bodyXs" color="foregroundSecondary">Xe của tôi · {MY_CAR.km.toLocaleString("vi-VN")} km</Text></span>
          </button>
          <button type="button" className="vf-pick" data-on={!mine ? "" : undefined} aria-pressed={!mine} onClick={() => setMine(false)}>
            <span className="vf-kind-icon"><Ico icon={Car01Icon} size={24} /></span><span><Text variant="titleXs">Xe khác</Text><Text variant="bodyXs" color="foregroundSecondary">Nhập biển số xe VinFast</Text></span>
          </button>
          {!mine && <TextField variant="vinclub" label="Biển số xe *" placeholder="VD: 30K-688.25" value={plate} onChange={e => setPlate(e.target.value)} error={tried && !vehicleOk ? "Biển số chưa đúng định dạng, ví dụ 30K-688.25" : undefined} />}
        </div>
          : <button type="button" className="vf-pick" data-on={car ? "" : undefined} onClick={() => setSheet("car")}>
            {car ? <img src={carSide(car)} alt="" /> : <span className="vf-kind-icon"><Ico icon={Car01Icon} size={24} /></span>}
            <span><Text variant="titleXs">{car ? car.name : "Chọn mẫu xe"}</Text><Text variant="bodyXs" color={tried && !car ? "foregroundDanger" : "foregroundSecondary"}>{car ? `${car.segment} · ${priceLabel(car)}` : tried ? "Vui lòng chọn mẫu xe" : "Xe cá nhân hoặc xe dịch vụ"}</Text></span>
            <Ico icon={ArrowRight01Icon} />
          </button>}
      </Section>

      <Section title="Đại lý (không bắt buộc)" paddingTop={false} paddingBottom={false}>
        <button type="button" className="vf-pick" data-on={dealer ? "" : undefined} onClick={() => setSheet("dealer")}>
          <span className="vf-kind-icon"><Ico icon={Store01Icon} size={24} /></span>
          <span><Text variant="titleXs">{dealer ? dealer.name : "Đại lý gần tôi nhất"}</Text><Text variant="bodyXs" color="foregroundSecondary">{dealer ? `${dealer.km.toLocaleString("vi-VN")} km · ${dealer.address}` : "VinFast sẽ chọn giúp bạn"}</Text></span>
          <Ico icon={ArrowRight01Icon} />
        </button>
      </Section>

      <Section title="Thông tin liên hệ" paddingTop={false} paddingBottom={false}>
        <div className="vf-stack">
          <TextField variant="vinclub" label="Họ và tên *" value={name} onChange={e => setName(e.target.value)} error={tried && !name.trim() ? "Vui lòng nhập họ và tên" : undefined} />
          <TextField variant="vinclub" label="Số điện thoại *" inputMode="numeric" value={phone} onChange={e => setPhone(e.target.value)} error={tried && !phoneOk ? "Số điện thoại gồm 10 số, bắt đầu bằng 0" : undefined} helpText="Lấy từ tài khoản VinClub" />
          <TextField variant="vinclub" label="Ghi chú" placeholder="VD: gọi sau 18h, muốn hỏi trả góp" value={note} onChange={e => setNote(e.target.value)} />
        </div>
      </Section>
      <Text as="p" variant="bodyXs" color="foregroundSecondary" className="vf-note">VinClub chia sẻ họ tên và số điện thoại với VinFast để liên hệ tư vấn.</Text>
    </div>
    {slot && createPortal(<FixedBottom placement="payment" className="vf-foot"><Button size="48" disabled={tried && !ready} onClick={submit}>Gửi đăng ký</Button><HomeIndicator placement="payment" /></FixedBottom>, slot)}

    <BottomSheet open={sheet === "car"} onClose={() => setSheet("")} title="Chọn mẫu xe" height="hug" className="vf-sheet">
      <div className="vf-sheet-list">{(["personal", "service"] as CarGroup[]).map(g => <div key={g} className="vf-stack">
        <Text variant="titleXs" color="foregroundSecondary">{g === "personal" ? "Xe cá nhân" : "Xe dịch vụ"}</Text>
        {CARS.filter(c => c.group === g).map(c => <button type="button" key={c.id} className="vf-pick" data-on={c.id === carId ? "" : undefined} onClick={() => { setCarId(c.id); setSheet("") }}>
          <img src={carSide(c)} alt="" loading="lazy" /><span><Text variant="titleXs">{c.name}</Text><Text variant="bodyXs" color="foregroundSecondary">{c.segment} · từ {priceLabel(c)}</Text></span></button>)}
      </div>)}</div>
    </BottomSheet>
    <BottomSheet open={sheet === "dealer"} onClose={() => setSheet("")} title="Chọn đại lý" height="hug" className="vf-sheet">
      <div className="vf-sheet-list"><button type="button" className="vf-pick" data-on={!dealerId ? "" : undefined} onClick={() => { setDealerId(""); setSheet("") }}>
        <span className="vf-kind-icon"><Ico icon={Location01Icon} size={24} /></span><span><Text variant="titleXs">Đại lý gần tôi nhất</Text><Text variant="bodyXs" color="foregroundSecondary">VinFast sẽ chọn giúp bạn</Text></span></button>
      {dealers.map(d => <button type="button" key={d.id} className="vf-pick" data-on={d.id === dealerId ? "" : undefined} onClick={() => { setDealerId(d.id); setSheet("") }}>
        <span className="vf-kind-icon"><Ico icon={Store01Icon} size={24} /></span><span><Text variant="titleXs">{d.name}</Text><Text variant="bodyXs" color="foregroundSecondary">{d.km.toLocaleString("vi-VN")} km · {d.address}</Text></span></button>)}</div>
    </BottomSheet>
  </>
}

/* ───────────── Lịch hẹn: chi tiết / thành công ───────────── */
function BookingDetail({ booking: b, success, onBack, onCancel, onReschedule }: { booking: Booking; success: boolean; onBack: () => void; onCancel: () => void; onReschedule: () => void }) {
  const [confirm, setConfirm] = React.useState(false)
  const car = carOf(b.carId), dealer = b.dealerId ? dealerOf(b.dealerId) : null
  const what = `${SERVICE_LABEL[b.kind].toLowerCase()} ${car.name}`
  return <>
    <TopBar title={success ? "" : b.lead ? "Chi tiết đăng ký" : "Chi tiết lịch hẹn"} onBack={onBack} />
    <div className="vf-sections vf-top">
      {success && <div className="vf-success"><span className="vf-success-icon"><Ico icon={CheckmarkCircle02Icon} size={40} /></span>
        <Text as="h1" variant="titleL">Đã gửi đăng ký</Text>
        <Text as="p" variant="bodyS" color="foregroundSecondary">Chuyên viên VinFast sẽ gọi cho bạn trong vòng 24 giờ làm việc để hẹn lịch {SERVICE_LABEL[b.kind].toLowerCase()}.</Text></div>}
      <div className="vf-panel vf-ticket">
        <img src={carImage(car, b.plate ? MY_CAR.color : heroColor(car))} alt="" />
        <span className="vf-dealer-top"><Text variant="titleM">{SERVICE_LABEL[b.kind]} {car.name}</Text><Badge variant={statusOf(b).variant}>{statusOf(b).label}</Badge></span>
        <div className="vf-list-panel">
          <ItemListItem label={b.lead ? "Mã đăng ký" : "Mã lịch hẹn"} suffix={<Text variant="titleXs">{b.code}</Text>} divider />
          <ItemListItem label={b.lead ? "Ngày gửi" : "Thời gian"} suffix={<Text variant="bodyM">{b.lead ? dateLabel(b.date) : `${b.time} · ${dateLabel(b.date)}`}</Text>} divider />
          <ItemListItem label={b.mode === "call" ? "Hình thức" : "Đại lý"} suffix={<Text variant="bodyM">{b.mode === "call" ? "Gọi điện" : dealerName(b)}</Text>} divider={!!b.plate || !!b.note} />
          {b.plate && <ItemListItem label="Biển số" suffix={<Text variant="bodyM">{b.plate}</Text>} divider={!!b.note} />}
          {b.note && <ItemListItem label="Ghi chú" suffix={<Text variant="bodyM">{b.note}</Text>} />}
        </div>
      </div>
      {b.lead
        ? b.status === "upcoming" && <Text as="p" variant="bodyS" color="foregroundSecondary" className="vf-inset">Chuyên viên sẽ gọi từ tổng đài 1900 23 23 89. Khi chốt lịch, bạn mang theo CCCD và giấy phép lái xe.</Text>
        : b.mode !== "call" && dealer && <InformMessage presentation="club" body={`${dealer.address}. Mang theo CCCD và giấy phép lái xe${b.kind === "test" ? " hạng B" : ""}.`} />}
      {b.status === "upcoming" && !success && (b.lead
        ? <Button variant="secondary" size="48" onClick={() => setConfirm(true)}>Huỷ đăng ký</Button>
        : <div className="vf-two"><Button variant="secondary" size="48" onClick={() => setConfirm(true)}>Huỷ lịch</Button><Button size="48" onClick={onReschedule}>Đổi lịch</Button></div>)}
    </div>
    <BottomSheet open={confirm} onClose={() => setConfirm(false)} height="hug" className="vf-sheet">
      <div className="vf-confirm"><Text as="h2" variant="titleM">{b.lead ? "Huỷ đăng ký này?" : "Huỷ lịch hẹn này?"}</Text>
        <Text as="p" variant="bodyS" color="foregroundSecondary">{b.lead ? `VinFast sẽ không gọi lại về đăng ký ${what}.` : `${SERVICE_LABEL[b.kind]} ${car.name} lúc ${b.time}, ${dateLabel(b.date)}.`} Bạn có thể đăng ký lại bất cứ lúc nào.</Text>
        <div className="vf-two"><Button variant="secondary" size="48" onClick={() => setConfirm(false)}>Giữ lại</Button><Button size="48" onClick={() => { setConfirm(false); onCancel() }}>Huỷ</Button></div></div>
    </BottomSheet>
  </>
}

/* Form đăng ký tư vấn (user 04/12, theo form trên vinfastauto.com): họ tên, số điện thoại, email, đồng ý xử lý dữ liệu */
function ConsultSheet({ carId, onClose, onSubmit }: { carId: string | null; onClose: () => void; onSubmit: (b: Booking) => void }) {
  const car = carId ? carOf(carId) : null
  const [name, setName] = React.useState(GUEST.name), [phone, setPhone] = React.useState(GUEST.phone), [email, setEmail] = React.useState("")
  const [agree, setAgree] = React.useState(false), [tried, setTried] = React.useState(false)
  React.useEffect(() => { if (carId) { setTried(false); setAgree(false) } }, [carId])
  const phoneOk = /^0\d{9}$/.test(phone.replace(/\s/g, "")), emailOk = !email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  const ready = !!name.trim() && phoneOk && emailOk && agree
  const submit = () => {
    setTried(true); if (!ready || !car) return
    onSubmit({ id: `b-${Date.now()}`, kind: "consult", carId: car.id, dealerId: "", date: iso(day0()), time: "", status: "upcoming", code: `VF${String(Date.now()).slice(-7)}`, lead: true })
  }
  return <BottomSheet open={!!car} onClose={onClose} title={car ? `Đăng ký tư vấn xe VinFast ${car.name}` : ""} height="hug" className="vf-sheet vf-consult">
    <div className="vf-stack">
      <TextField variant="vinclub" label="Họ và tên *" placeholder="Nhập họ và tên" value={name} onChange={e => setName(e.target.value)} error={tried && !name.trim() ? "Vui lòng nhập họ và tên" : undefined} />
      <TextField variant="vinclub" label="Số điện thoại *" placeholder="Nhập số điện thoại" inputMode="numeric" value={phone} onChange={e => setPhone(e.target.value)} error={tried && !phoneOk ? "Số điện thoại gồm 10 số, bắt đầu bằng 0" : undefined} />
      <TextField variant="vinclub" label="Email" placeholder="Nhập email" inputMode="email" value={email} onChange={e => setEmail(e.target.value)} error={tried && !emailOk ? "Email chưa đúng định dạng" : undefined} />
      <label className="vf-consent">
        <Checkbox checked={agree} onChange={setAgree} aria-label="Đồng ý xử lý dữ liệu cá nhân" />
        <Text as="span" variant="bodyXs" color={tried && !agree ? "foregroundDanger" : "foregroundSecondary"}>Tôi đồng ý cho phép Công ty TNHH Kinh doanh Thương mại và Dịch vụ VinFast xử lý dữ liệu cá nhân của tôi và các thông tin khác do tôi cung cấp cho mục đích và theo phương thức được mô tả chi tiết tại <a href="https://vinfastauto.com/vn_vi/chinh-sach-bao-ve-du-lieu-ca-nhan" target="_blank" rel="noopener noreferrer">Chính sách Bảo vệ Dữ liệu cá nhân</a>.</Text>
      </label>
      <Button size="48" onClick={submit}>Đăng ký tư vấn</Button>
    </div>
  </BottomSheet>
}
