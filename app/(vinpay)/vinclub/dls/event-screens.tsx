"use client"

import { useEffect, useState } from "react"
import { CalendarDays, CheckCircle2, Clock3, MapPin, Ticket, XCircle, Info, Search } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import Image from "next/image"
import { TextField } from "@vinpay/components/ui/text-field"
import { Checkbox } from "@vinpay/components/ui/checkbox"
import { Chip } from "@vinpay/components/ui/chip"
import { PaymentTab as Tab } from "@vsp/design-system/components/composite/tab/tab"
import type { Navigate, ScreenProps } from "./types"

type Contact = { name: string; phone: string; email: string }
type Order = Contact & { id: string; seats: string[]; status: "success" | "waiting" | "cancel"; method: string; created: string }
const ORDER_KEY = "vinclub-dls-event-orders"
const CART_KEY = "vinclub-dls-event-cart"
const PRICE = 1000
const MOCK_BALANCE = 300
const CONTACT_KEY = "vinclub-dls-event-contact"
const money = (n: number) => n.toLocaleString("vi-VN")
const blank: Contact = { name: "", phone: "", email: "" }
function read<T,>(key: string, fallback: T): T { try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback } catch { return fallback } }
function save(key: string, value: unknown) { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* Local preview also works without storage. */ } }

function EventSummary({ compact = false }: { compact?: boolean }) {
  return <Section className="flex flex-col gap-[var(--vp-space-stack-md)]">
    <div className="relative aspect-[240/150] overflow-hidden rounded-14"><Image src="/vinclub/dls/event-poster.png" alt="8Wonder Winter Festival — Imagine Dragons" fill sizes="(max-width: 430px) 100vw, 398px" unoptimized className="object-cover" /></div>
    <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">
      {!compact && <span className="typo-caption-m text-foreground-success">Đang mở bán · Theo bản thiết kế</span>}
      <h2 className="typo-title-m">8Wonder Winter Festival</h2>
      <p className="flex items-center gap-[var(--vp-space-inline-md)] typo-body-s text-foreground-secondary"><CalendarDays size={18} />14:00 - 28/06/2024</p>
      <p className="flex items-center gap-[var(--vp-space-inline-md)] typo-body-s text-foreground-secondary"><MapPin size={18} />Hồ Chí Minh</p>
      {!compact && <p className="typo-title-s">500 - 1.000 VPoint</p>}
    </div>
  </Section>
}

function ContactFields({ value, onChange }: { value: Contact; onChange: (value: Contact) => void }) {
  return <div className="flex flex-col gap-[var(--vp-space-stack-lg)]">
    <TextField label="Họ tên" autoComplete="name" required value={value.name} onChange={e => onChange({ ...value, name: e.target.value })} />
    <TextField label="Số điện thoại" autoComplete="tel" type="tel" inputMode="tel" required value={value.phone} pattern="(?:[+]84|0)[0-9]{9}" helpText="Nhập 10 số hoặc số điện thoại bắt đầu bằng +84." onChange={e => onChange({ ...value, phone: e.target.value })} />
    <TextField label="Địa chỉ email" autoComplete="email" type="email" required value={value.email} onChange={e => onChange({ ...value, email: e.target.value })} />
  </div>
}

export function EventScreens({ screen, item, go }: ScreenProps) {
  const [seats, setSeats] = useState<string[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [contact, setContact] = useState<Contact>(blank)
  const [tier, setTier] = useState("B")
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState("all")
  const [tab, setTab] = useState("success")
  const [method, setMethod] = useState("VPoint")
  const [accepted, setAccepted] = useState(false)
  const [error, setError] = useState("")
  const [expanded, setExpanded] = useState(false)
  const [openTicket, setOpenTicket] = useState("")
  const [registered, setRegistered] = useState(false)
  useEffect(() => {
    // Defer browser-only draft hydration until after the first render.
    let active = true
    queueMicrotask(() => {
      if (!active) return
      setContact(read<Contact>(CONTACT_KEY, blank))
      setSeats(read<string[]>(CART_KEY, []))
      setOrders(read<Order[]>(ORDER_KEY, []))
      setRegistered(read<boolean>("vinclub-dls-event-registered", false))
    })
    return () => { active = false }
  }, [screen])
  const total = seats.length * PRICE
  const selectedOrder = item ? orders.find(o => o.id === item) : orders[0]
  const updateContact = (next: Contact) => { setContact(next); save(CONTACT_KEY, next) }
  const updateSeats = (next: string[]) => { setSeats(next); save(CART_KEY, next); setError("") }
  const changeStatus = (status: Order["status"]) => {
    if (!selectedOrder) return
    const next = orders.map(o => o.id === selectedOrder.id ? { ...o, status } : o)
    setOrders(next); save(ORDER_KEY, next); go(`payment-${status}`, { item: selectedOrder.id })
  }
  const navigate: Navigate = (next, params) => { setError(""); go(next, params) }
  const demoNote = <p className="flex items-start gap-[var(--vp-space-inline-md)] typo-body-xs text-foreground-secondary"><Info size={16} className="shrink-0 mt-[var(--vp-space-detail-gap)]" />Bản trải nghiệm local theo thiết kế. Không đặt vé hoặc thanh toán thật; thông tin chỉ lưu trên trình duyệt này.</p>

  if (["events", "event-search"].includes(screen)) {
    const matches = !query || "8wonder winter festival hồ chí minh".includes(query.toLocaleLowerCase("vi"))
    const workshopMatches = !query || "tô tượng câu lạc bộ hồ chí minh".includes(query.toLocaleLowerCase("vi"))
    return <>
      <Section variant="page" title="Khám phá sự kiện" contentClassName="gap-[var(--vp-space-inline-lg)]">
        <TextField label="Tìm kiếm sự kiện" leadingIcon={<Search size={24} />} value={query} onChange={e => setQuery(e.target.value)} />
        <div className="flex gap-[var(--vp-space-inline-md)] overflow-x-auto pb-[var(--vp-space-stack-xs)]">{[["all", "Tất cả"], ["paid", "Có vé"], ["free", "Đăng ký miễn phí"]].map(([value, label]) => <Chip key={value} selected={filter === value} onClick={() => setFilter(value)}>{label}</Chip>)}</div>
        <Button variant="secondary" size="32" className="min-h-[44px]" leftIcon={<Ticket size={16} />} onClick={() => navigate("my-events")}>Sự kiện của bạn</Button>
      </Section>
      <Section variant="page" title="Dành cho bạn" contentClassName="gap-[var(--vp-space-item-gap)]">
        {matches && filter !== "free" && <div className="flex flex-col gap-[var(--vp-space-stack-md)]"><EventSummary /><Button variant="secondary" onClick={() => navigate("event-detail")}>Xem sự kiện</Button></div>}
        {workshopMatches && filter !== "paid" && <Section className="flex flex-col gap-[var(--vp-space-stack-md)]"><span className="typo-caption-m text-foreground-success">Đăng ký miễn phí</span><h2 className="typo-title-m">Tham gia câu lạc bộ tô tượng kích thước siêu lớn</h2><p className="typo-body-s text-foreground-secondary">14:00 - 28/06/2024 · Thành phố Hồ Chí Minh</p><Button variant="secondary" onClick={() => navigate("event-register")}>Đăng ký sự kiện</Button></Section>}
        {!((matches && filter !== "free") || (workshopMatches && filter !== "paid")) && <p className="typo-body-m text-foreground-secondary" role="status">Không tìm thấy sự kiện. Thử từ khóa khác.</p>}
      </Section>
    </>
  }

  if (screen === "event-detail") return <>
    <Section variant="page"><EventSummary /></Section>
    <Section variant="page" title="Địa điểm"><Section><h3 className="typo-title-s">VINHOMES GRAND PARK</h3><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Số 512 đường Nguyễn Xiển, Phường Long Thạnh Mỹ, Quận 9, TP. Hồ Chí Minh</p></Section></Section>
    <Section variant="page" title="Sơ đồ sự kiện"><Image src="/vinclub/dls/event-map.png" alt="Sơ đồ khu vực sự kiện 8Wonder Winter Festival" width={1200} height={1200} unoptimized className="h-auto w-full rounded-14" /></Section>
    <Section variant="page" title="Chọn vé mua" contentClassName="gap-[var(--vp-space-inline-lg)]">
      {["A", "B", "C"].map(t => <Section key={t} className="flex flex-col gap-[var(--vp-space-stack-md)]"><div className="flex items-center justify-between"><h3 className="typo-title-m">VIP {t}</h3><span className="typo-title-s">1.000 VPoint</span></div><p className="typo-body-s text-foreground-secondary">{t === "A" ? "Đã hết vé" : `Chọn chỗ ngồi khu vực VIP ${t}`}</p><Button variant="secondary" size="32" className="min-h-[44px]" disabled={t === "A"} onClick={() => { setTier(t); navigate("ticket-select", { item: t }) }}>{t === "A" ? "Đã hết vé" : "Chọn vé"}</Button></Section>)}
    </Section>
    <Section variant="page" title="Nội dung sự kiện" contentClassName="gap-[var(--vp-space-inline-lg)]"><p className="typo-body-m">Một không gian rực rỡ, lung linh mang tên Phố Hoa Ánh Sáng tái hiện một bức tranh vô cùng thơ mộng của mùa xuân.</p>{expanded && <p className="typo-body-m">Trải nghiệm mua sắm tại các gian hàng đầy ắp màu sắc và hương vị của Tết cổ truyền cùng Phiên chợ Tết tại Vincom Shophouse Royal Park. Không khí Tết ngập tràn với điểm nhấn Vườn Hoa Xuân Tự Nở.</p>}<Button variant="secondary" size="32" className="min-h-[44px]" onClick={() => setExpanded(!expanded)}>{expanded ? "Thu gọn" : "Xem thêm"}</Button></Section>
    <Section variant="page" title="Quy định và hướng dẫn sử dụng vé"><p className="typo-body-s text-foreground-secondary">Bản thiết kế hiện dùng nội dung mẫu cho quy định vé. Bản local giới hạn tối đa 5 vé mỗi đơn, không phát hành vé có giá trị sử dụng.</p></Section>
    <Section variant="page" contentClassName="gap-[var(--vp-space-inline-lg)]">{demoNote}<Button variant="primary" onClick={() => navigate("ticket-select", { item: "B" })}>Chọn vé</Button></Section>
  </>

  if (screen === "ticket-select") {
    const currentTier = ["B", "C"].includes(item) ? item : tier
    return <>
      <Section variant="page" title="Chọn loại vé" contentClassName="gap-[var(--vp-space-inline-lg)]"><div className="flex gap-[var(--vp-space-inline-md)]">{["B", "C"].map(t => <Chip key={t} selected={currentTier === t} onClick={() => { setTier(t); navigate("ticket-select", { item: t }) }}>VIP {t}</Chip>)}</div><p className="typo-title-m">VIP {currentTier} · 1.000 VPoint</p><p className="typo-body-s text-foreground-secondary">Tối đa 5 vé mỗi đơn. Chỗ 1 và 2 đã bán theo bản mẫu.</p></Section>
      <Section variant="page" title="Chỗ ngồi" contentClassName="gap-[var(--vp-space-item-gap)]"><div className="grid grid-cols-4 gap-[var(--vp-space-inline-lg)]">{Array.from({ length: 12 }, (_, i) => i + 1).map(n => { const id = `VIP-${currentTier}${n}`; const selected = seats.includes(id); return <Button key={id} variant="secondary" aria-label={`Chỗ ${id}${n <= 2 ? " đã bán" : ""}`} aria-pressed={selected} disabled={n <= 2} className={selected ? "ring-2 ring-foreground" : ""} onClick={() => { if (selected) updateSeats(seats.filter(s => s !== id)); else if (seats.length < 5) updateSeats([...seats, id]); else setError("Bạn chỉ có thể chọn tối đa 5 vé mỗi đơn.") }}>{n <= 2 ? "×" : n}</Button> })}</div>
        <p className="typo-body-xs text-foreground-secondary">Viền đậm: đang chọn · ×: đã bán</p>
      </Section>
      <Section variant="page" title={`Đang chọn: ${seats.length} vé`} contentClassName="gap-[var(--vp-space-inline-lg)]">{seats.length > 0 && <div className="flex flex-wrap gap-[var(--vp-space-inline-md)]">{seats.map(s => <Chip key={s} onClose={() => updateSeats(seats.filter(v => v !== s))}>{s}</Chip>)}</div>}<p className="typo-title-l">{money(total)} VPoint</p>{error && <p role="alert" className="typo-body-s text-foreground-danger">{error}</p>}<Button variant="primary" disabled={!seats.length} onClick={() => navigate("checkout")}>Xác nhận</Button></Section>
    </>
  }

  if (screen === "checkout") return <form onSubmit={e => {
    e.preventDefault()
    if (!seats.length) { setError("Vui lòng chọn ít nhất một vé."); return }
    if (!contact.name.trim() || !/^(?:\+84|0)[0-9]{9}$/.test(contact.phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) { setError("Kiểm tra họ tên, số điện thoại và email nhận vé."); return }
    if (method === "VPoint" && total > MOCK_BALANCE) { setError("Số dư VPoint không đủ. Chọn phương thức khác."); return }
    if (!accepted) { setError("Vui lòng đồng ý điều khoản trước khi tiếp tục."); return }
    const order: Order = { ...contact, name: contact.name.trim(), id: `VC${Date.now()}`, seats: [...seats], status: "waiting", method, created: new Date().toISOString() }
    const next = [order, ...orders]; setOrders(next); save(ORDER_KEY, next); navigate("payment-waiting", { item: order.id })
  }}>
    <Section variant="page"><EventSummary compact /></Section>
    <Section variant="page" title="Thông tin vé" contentClassName="gap-[var(--vp-space-inline-lg)]"><Section><p className="typo-body-s">Thông tin vé sẽ được gửi qua App VinClub và địa chỉ email được cung cấp.</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-xs text-foreground-secondary">Bản local chỉ tạo đơn mô phỏng.</p></Section><div className="flex flex-wrap gap-[var(--vp-space-inline-md)]">{seats.map(s => <Chip key={s}>{s}</Chip>)}</div>{!seats.length && <Button type="button" variant="secondary" onClick={() => navigate("ticket-select")}>Chọn vé</Button>}</Section>
    <Section variant="page" title="Thông tin khách hàng"><ContactFields value={contact} onChange={updateContact} /></Section>
    <Section variant="page" title="Chi tiết thanh toán"><Section className="flex flex-col gap-[var(--vp-space-stack-md)]"><div className="flex justify-between typo-body-s"><span>Tạm tính</span><span>{money(total)} VPoint</span></div><div className="flex justify-between typo-body-s"><span>Phí dịch vụ</span><span>Miễn phí</span></div><div className="flex justify-between typo-title-s"><span>Tổng thanh toán</span><span>{money(total)} VPoint</span></div></Section></Section>
    <Section variant="page" title="Phương thức thanh toán" contentClassName="gap-[var(--vp-space-inline-lg)]"><div role="radiogroup" aria-label="Phương thức thanh toán" className="flex flex-col gap-[var(--vp-space-stack-sm)]">{["VPoint", "VietQR", "Thẻ nội địa (Napas)", "Thẻ quốc tế", "Ví Zalo Pay"].map(m => <Button type="button" key={m} role="radio" aria-checked={method === m} variant="secondary" className={method === m ? "ring-2 ring-foreground" : ""} onClick={() => setMethod(m)}>{m}{method === m && <CheckCircle2 size={16} />}</Button>)}</div><p className="typo-body-s text-foreground-secondary">VPoint của bạn: 300 (số dư mẫu)</p>{method === "VPoint" && total > MOCK_BALANCE && <p className="typo-body-s text-foreground-danger">Số dư VPoint không đủ.</p>}</Section>
    <Section variant="page" contentClassName="gap-[var(--vp-space-item-gap)]"><div className="flex items-start gap-[var(--vp-space-inline-lg)]"><Checkbox id="event-terms" checked={accepted} onChange={setAccepted} aria-label="Đồng ý điều khoản" /><label htmlFor="event-terms" className="typo-body-s">Tôi đồng ý với điều khoản sử dụng và chính sách bảo mật của VinClub.</label></div>{demoNote}{error && <p role="alert" className="typo-body-s text-foreground-danger">{error}</p>}<Button type="submit" variant="primary" disabled={!seats.length || (method === "VPoint" && total > MOCK_BALANCE)}>Tạo đơn mô phỏng</Button></Section>
  </form>

  if (["payment-success", "payment-waiting", "payment-cancel", "ticket-detail"].includes(screen)) {
    const status = selectedOrder?.status
    const Icon = status === "success" ? CheckCircle2 : status === "waiting" ? Clock3 : XCircle
    return <>
      <Section variant="page" title={screen === "ticket-detail" ? "Vé của bạn" : "Đơn hàng"} contentClassName="gap-[var(--vp-space-item-gap)]">
        {!selectedOrder ? <><p className="typo-body-m">Không tìm thấy đơn hàng trên trình duyệt này.</p><Button variant="primary" onClick={() => navigate("events")}>Khám phá sự kiện</Button></> : <>
          <Section className="flex flex-col gap-[var(--vp-space-stack-lg)]"><Icon size={40} className={status === "success" ? "text-foreground-success" : "text-foreground-secondary"} /><h2 className="typo-title-m">{status === "success" ? "Thanh toán thành công" : status === "waiting" ? "Chờ thanh toán" : "Đã hủy đơn hàng"}</h2><p className="typo-body-xs text-foreground-secondary">Đơn mô phỏng · Không có giá trị sử dụng</p><dl className="flex flex-col gap-[var(--vp-space-stack-md)] typo-body-s"><div className="flex justify-between gap-[var(--vp-space-inline-lg)]"><dt>Mã đơn hàng</dt><dd className="break-all">{selectedOrder.id}</dd></div><div className="flex justify-between"><dt>Số vé</dt><dd>{selectedOrder.seats.length}</dd></div><div className="flex justify-between"><dt>Phương thức</dt><dd>{selectedOrder.method}</dd></div><div className="flex justify-between typo-title-s"><dt>Tổng cộng</dt><dd>{money(selectedOrder.seats.length * PRICE)} VPoint</dd></div></dl></Section>
          <EventSummary compact />
          <Section className="flex flex-col gap-[var(--vp-space-stack-md)]"><h3 className="typo-title-s">{screen === "ticket-detail" ? "Danh sách vé" : "Chỗ ngồi"}</h3>{selectedOrder.seats.map(s => <div key={s} className="flex flex-col gap-[var(--vp-space-stack-sm)]"><p className="typo-title-s">{s}</p>{screen === "ticket-detail" && <><Button variant="secondary" size="32" className="min-h-[44px]" onClick={() => setOpenTicket(openTicket === s ? "" : s)}>Thông tin vé</Button>{openTicket === s && <p className="typo-body-s text-foreground-secondary">{s} · 8Wonder Winter Festival · 14:00 - 28/06/2024. Vé mô phỏng, không dùng để check-in.</p>}</>}</div>)}</Section>
          <Section className="flex flex-col gap-[var(--vp-space-stack-sm)]"><h3 className="typo-title-s">Thông tin khách hàng</h3><p className="typo-body-m break-words">{selectedOrder.name}</p><p className="typo-body-s">{selectedOrder.phone}</p><p className="typo-body-s break-all">{selectedOrder.email}</p></Section>
          {status === "waiting" && <><p className="typo-body-s text-foreground-secondary">Chọn kết quả để kiểm tra luồng thanh toán trong bản local.</p><Button variant="primary" onClick={() => changeStatus("success")}>Mô phỏng thanh toán thành công</Button><Button variant="secondary" onClick={() => changeStatus("cancel")}>Hủy đơn mô phỏng</Button></>}
          {status === "success" && screen !== "ticket-detail" && <Button variant="primary" leftIcon={<Ticket size={20} />} onClick={() => navigate("ticket-detail", { item: selectedOrder.id })}>Xem chi tiết vé mua</Button>}
          {status === "cancel" && <Button variant="primary" onClick={() => navigate("ticket-select")}>Chọn lại vé</Button>}
          <Button variant="secondary" onClick={() => navigate("my-events")}>Sự kiện của bạn</Button>
        </>}
      </Section>
    </>
  }

  if (screen === "my-events") return <>
    <Tab tabs={[{ value: "success", label: "Đã mua" }, { value: "waiting", label: "Chờ thanh toán" }, { value: "cancel", label: "Đã hủy" }]} activeTab={tab} onTabChange={setTab} />
    <Section variant="page" title="Sự kiện của bạn" contentClassName="gap-[var(--vp-space-item-gap)]">
      {orders.filter(o => o.status === tab).map(o => <Section key={o.id} className="flex flex-col gap-[var(--vp-space-stack-md)]"><h2 className="typo-title-m">8Wonder Winter Festival</h2><p className="typo-body-s text-foreground-secondary">{o.seats.length} vé · {money(o.seats.length * PRICE)} VPoint</p><p className="typo-body-xs break-all">{o.id}</p><Button variant="secondary" onClick={() => navigate(o.status === "success" ? "ticket-detail" : `payment-${o.status}`, { item: o.id })}>Xem chi tiết</Button></Section>)}
      {!orders.some(o => o.status === tab) && <p role="status" className="typo-body-m text-foreground-secondary">Bạn chưa có sự kiện trong mục này.</p>}
      {registered && <Section><h2 className="typo-title-s">Câu lạc bộ tô tượng kích thước siêu lớn</h2><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-success">Đã đăng ký trong bản local</p></Section>}
      <Button variant="primary" onClick={() => navigate("events")}>Khám phá sự kiện</Button>
    </Section>
  </>

  if (screen === "event-register") return <form onSubmit={e => { e.preventDefault(); if (!accepted) { setError("Vui lòng đồng ý chính sách và điều khoản."); return } if (!contact.name.trim()) { setError("Vui lòng nhập họ tên."); return } save("vinclub-dls-event-registered", true); setRegistered(true); navigate("registration-success") }}>
    <Section variant="page" title="Nhập thông tin đăng ký" contentClassName="gap-[var(--vp-space-item-gap)]"><Section><h2 className="typo-title-m">Tham gia câu lạc bộ tô tượng kích thước siêu lớn</h2><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">14:00 - 28/06/2024 · Thành phố Hồ Chí Minh</p></Section><ContactFields value={contact} onChange={updateContact} /><TextField label="Ngày sinh" type="date" required max={new Date().toISOString().slice(0, 10)} /><TextField label="Giới tính" required list="event-genders" /><datalist id="event-genders"><option value="Nam" /><option value="Nữ" /><option value="Khác" /></datalist><TextField label="Tỉnh thành" required list="event-cities" /><datalist id="event-cities"><option value="Hồ Chí Minh" /><option value="Hà Nội" /><option value="Đà Nẵng" /></datalist><div className="flex items-start gap-[var(--vp-space-inline-lg)]"><Checkbox id="registration-terms" checked={accepted} onChange={setAccepted} aria-label="Đồng ý chính sách đăng ký" /><label htmlFor="registration-terms" className="typo-body-s">Tôi đồng ý với Chính sách bảo mật và Điều khoản dịch vụ của VinClub.</label></div>{demoNote}{error && <p role="alert" className="typo-body-s text-foreground-danger">{error}</p>}<Button type="submit" variant="primary">Gửi thông tin mô phỏng</Button></Section>
  </form>

  if (screen === "registration-success") return <Section variant="page" contentClassName="gap-[var(--vp-space-item-gap)]"><CheckCircle2 size={56} className="text-foreground-success" /><h2 className="typo-title-l">Đăng ký tham gia sự kiện thành công</h2><p className="typo-body-m text-foreground-secondary">Bạn có thể kiểm tra lại thông tin sự kiện đã đăng ký tại quản lý sự kiện trong tài khoản.</p>{demoNote}<Button variant="primary" onClick={() => navigate("my-events")}>Sự kiện của bạn</Button><Button variant="secondary" onClick={() => navigate("events")}>Khám phá thêm</Button></Section>
  return null
}
