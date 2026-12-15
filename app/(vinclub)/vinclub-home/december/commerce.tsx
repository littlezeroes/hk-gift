"use client";

// Interactive local preview for B3 2.1.2.1 and 3.3.1–3.3.2. Inventory, prices,
// availability and orders below are fixtures. No money is charged, no supplier
// reservation is created and no backend settlement is claimed by this module.
import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { useSpringTheme, SPRING_EVENT } from "./seasonal-theme";
import { CalendarDays, Check, CheckCircle2, ChevronRight, Clock3, CreditCard, Gift, MapPin, Minus, Plus, QrCode, ReceiptText, Ticket, Users, Wallet } from "lucide-react";
import { Button } from "@vinclub/components/ui/button";
import { TextField } from "@vinclub/components/ui/text-field";
import { Toggle } from "@vinclub/components/ui/toggle";
import { previewDebitVPoint, readBenefitsSummary } from "./benefits";
import { ReleaseCard, ReleaseLink, ReleaseRow, ReleaseScreen, ReleaseSection, formatMoney } from "./ui";
import "./commerce.css";

type Entry = "events" | "bundles" | "orders";
type Step = "list" | "detail" | "selection" | "contact" | "payment" | "success" | "orders" | "order" | "component" | "cancel";
type EventItem = { id: string; title: string; city: string; venue: string; date: string; time: string; from: number; image: string; category: string; description: string };
type ComponentItem = { id: string; name: string; brand: string; detail: string; status: "available" | "used" | "expired"; validUntil: string };
type Order = { id: string; kind: "ticket" | "bundle"; title: string; amount: number; created: string; date: string; quantity: number; zone: string; name: string; email: string; phone: string; payment: string; code: string; status: "confirmed" | "cancel_requested"; audience: "personal" | "group"; components: ComponentItem[]; points?: number };
type Store = { version: 1; orders: Order[] };
const STORE_KEY = "vinclub:dec2026:commerce:v1";
const PAYMENT_LEDGER_KEY = "vinclub:december:payment-ledger:v1";
const EVENTS: EventItem[] = [
  { id: "sunset", title: "Đêm nhạc giữa đảo ngọc", city: "Phú Quốc", venue: "Grand World · VinWonders", date: "2026-11-15", time: "17:30 – 21:00", from: 300000, image: "/vinclub-assets/events-v1/concert-v2.webp", category: "Âm nhạc", description: "Một buổi tối ngoài trời với âm nhạc và ánh sáng tại Grand World. Chọn khu vực phù hợp để tận hưởng cùng người thân." },
  { id: "escape", title: "Một ngày thảnh thơi bên biển", city: "Phú Quốc", venue: "Vinpearl Resort", date: "2026-11-07", time: "09:00 – 17:00", from: 650000, image: "/vinclub-assets/events-v1/resort.webp", category: "Nghỉ dưỡng", description: "Dành một ngày cho biển xanh, hồ bơi và những khoảng nghỉ bên nhau. Xem đầy đủ dịch vụ bao gồm trước khi chọn vé." },
];
/* Tab Trải nghiệm bán vé cho cả 4 sự kiện của hub; Home giữ danh sách 2 sự kiện như cũ. */
const EXPERIENCE_EVENTS: EventItem[] = [
  ...EVENTS,
  { id: "taste", title: "Hẹn nhau một bữa thật ngon", city: "TP. Hồ Chí Minh", venue: "Vincom Center", date: "2026-11-08", time: "18:00 – 20:30", from: 250000, image: "/vinclub-assets/events-v1/food.jpg", category: "Ẩm thực", description: "Khám phá hương vị mới cùng những người có chung niềm yêu thích ẩm thực. Một buổi hẹn thân mật để thưởng thức và chia sẻ câu chuyện quanh bàn ăn." },
  { id: "active", title: "Cuối tuần, ra ngoài vận động", city: "Hà Nội", venue: "Vinhomes Ocean Park", date: "2026-11-14", time: "06:30 – 09:00", from: 0, image: "/vinclub-assets/events-v1/active.jpg", category: "Thể thao", description: "Bắt đầu ngày mới với hoạt động thể thao ngoài trời dành cho cộng đồng. Mang theo nước uống, trang phục thoải mái và sẵn sàng cho một buổi sáng nhiều năng lượng." },
];
/* 1 VPoint ≈ 10 ₫ — cùng quy ước với danh mục đổi điểm (voucher 100.000 ₫ = 10.000 VPoint). */
const VND_PER_POINT = 10;
const ACCOUNT = { name: "Nguyễn Minh", phone: "0912345678", email: "minh@vinclub.vn" };
const ZONES = [{ id: "standard", title: "Phổ thông", sub: "Khu vực đứng · vào cửa sự kiện", extra: 0 }, { id: "vip", title: "VIP", sub: "Khu vực gần sân khấu · lối vào riêng", extra: 350000 }];
const BUNDLE = { id: "weekend", title: "Một kỳ nghỉ, nhiều trải nghiệm", sub: "Vinpearl × VinWonders", amount: 1490000, separate: 1690000, image: "/vinclub-assets/events-v1/resort.webp" };
const EMPTY: Store = { version: 1, orders: [] };
const formatPoints = (v: number) => v.toLocaleString("vi-VN");
const dateLabel = (v: string) => { const [year, month, day] = v.split("-"); return `${day}/${month}/${year}`; };
function Badge({ children }: { children: React.ReactNode }) { return <span className="dcm-badge bg-secondary text-foreground-secondary rounded-8">{children}</span>; }
function OrderStatus({ order }: { order: Order }) { return <Badge>{order.status === "cancel_requested" ? "Đã gửi yêu cầu hủy" : "Đã xác nhận"}</Badge>; }
function CodeCard({ code, title }: { code: string; title: string }) { const [image, setImage] = useState(""); useEffect(() => { let active = true; void QRCode.toDataURL(`VINCLUB-PREVIEW:${code}`, { width: 240, margin: 2, errorCorrectionLevel: "M" }).then(url => { if (active) setImage(url); }).catch(() => { if (active) setImage(""); }); return () => { active = false; }; }, [code]); return <ReleaseCard className="dcm-code-card">{image ? <img src={image} alt={`Mã QR mẫu ${code}`} width={160} height={160}/> : <QrCode size={80} strokeWidth={1.1} aria-hidden/>}<strong>{title}</strong><code>{code}</code><p>Mở mã tại điểm sử dụng để nhân viên kiểm tra.</p></ReleaseCard>; }
function Stepper({ value, onChange }: { value: number; onChange: (value: number) => void }) { return <div className="dcm-stepper"><Button variant="secondary" size="32" aria-label="Giảm số lượng vé" disabled={value <= 1} onClick={() => onChange(value - 1)}><Minus size={18}/></Button><output aria-label="Số lượng vé">{value}</output><Button variant="secondary" size="32" aria-label="Tăng số lượng vé" disabled={value >= 6} onClick={() => onChange(value + 1)}><Plus size={18}/></Button></div>; }

export function CommerceFlow({ entry, onClose, initialEventId, host = "home" }: { entry: Entry; onClose: () => void; initialEventId?:string; host?: "home" | "experience" }) {
  const spring=useSpringTheme();
  const experience = host === "experience";
  const themedEvents=(experience ? EXPERIENCE_EVENTS : EVENTS).map(e=>spring&&e.id==="sunset"?{...e,title:SPRING_EVENT.title,image:SPRING_EVENT.image,description:SPRING_EVENT.copy}:e);
  const [step, setStep] = useState<Step>(entry === "orders" ? "orders" : "list");
  const [store, setStore] = useState<Store>(EMPTY);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(EVENTS[0]);
  const [kind, setKind] = useState<"ticket" | "bundle">(entry === "bundles" ? "bundle" : "ticket");
  const [zone, setZone] = useState("standard");
  const [quantity, setQuantity] = useState(1);
  const [useDate, setUseDate] = useState(EVENTS[0].date);
  const [audience, setAudience] = useState<"personal" | "group">("personal");
  const [name, setName] = useState(experience ? ACCOUNT.name : "");
  const [email, setEmail] = useState(experience ? ACCOUNT.email : "");
  const [phone, setPhone] = useState(experience ? ACCOUNT.phone : "");
  const [payment, setPayment] = useState("VinPay");
  const [paymentError, setPaymentError] = useState("");
  /* VPoint hoặc ví VinPay (B3 2.1.2.1): mặc định dùng tối đa điểm khả dụng, phần còn lại trả bằng VinPay. */
  const [pointsBalance, setPointsBalance] = useState(0);
  const [usePoints, setUsePoints] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(28650000);
  const commitGuard = useRef(false);
  const [attempted, setAttempted] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [componentId, setComponentId] = useState<string | null>(null);
  const [orderFilter, setOrderFilter] = useState<"all" | "ticket" | "bundle">("all");
  useEffect(() => { try { const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); if (saved?.version === 1 && Array.isArray(saved.orders)) setStore(saved); } catch { /* An unavailable store starts a fresh preview. */ } setReady(true); }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); window.dispatchEvent(new Event("vinclub:orders-updated")); } catch { /* The session remains usable without storage. */ } }, [store, ready]);
  useEffect(() => { setStep(entry === "orders" ? "orders" : "list"); setKind(entry === "bundles" ? "bundle" : "ticket"); }, [entry]);
  useEffect(() => { if (step !== "payment") { commitGuard.current = false; setPaymentError(""); } else { try { const saved = JSON.parse(localStorage.getItem(PAYMENT_LEDGER_KEY) || "null"); if (typeof saved?.balance === "number") setAvailableBalance(saved.balance); } catch { /* Validation is repeated at commit. */ } if (experience) try { setPointsBalance(readBenefitsSummary().points); } catch { /* Không đọc được điểm: coi như 0. */ } } }, [step, experience]);
  useEffect(()=>{if(!initialEventId)return;const event=themedEvents.find(e=>e.id===initialEventId);if(event){setSelected(event);setUseDate(event.date);setKind("ticket");setStep("selection");}},[initialEventId,spring]);
  const order = store.orders.find(item => item.id === orderId);
  const component = order?.components.find(item => item.id === componentId);
  const chosenZone = ZONES.find(item => item.id === zone)!;
  const unit = selected.from + chosenZone.extra;
  const amount = kind === "bundle" ? BUNDLE.amount : unit * quantity;
  const title = kind === "bundle" ? BUNDLE.title : selected.title;
  const pointsUsed = experience && usePoints && amount > 0 ? Math.min(pointsBalance, Math.floor(amount / VND_PER_POINT)) : 0;
  const pointsValue = pointsUsed * VND_PER_POINT;
  const cashDue = amount - pointsValue;
  const paymentLabel = amount === 0 ? "Miễn phí" : pointsUsed > 0 && cashDue > 0 ? "VPoint + VinPay" : pointsUsed > 0 ? "VPoint" : "VinPay";
  const nameError = attempted && name.trim().length < 2 ? "Nhập họ tên người nhận." : undefined;
  const emailError = attempted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Nhập email nhận đơn hợp lệ." : undefined;
  const phoneError = attempted && !/^0\d{9}$/.test(phone.replace(/\s/g, "")) ? "Nhập số điện thoại gồm 10 chữ số." : undefined;
  const validContact = name.trim().length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && /^0\d{9}$/.test(phone.replace(/\s/g, ""));
  const openEvent = (event: EventItem) => { setSelected(event); setUseDate(event.date); setKind("ticket"); setZone("standard"); setQuantity(1); setStep("detail"); };
  const back = () => { if (step === "list" || step === "orders") onClose(); else if (step === "detail") setStep("list"); else if (step === "selection") setStep("detail"); else if (step === "contact") setStep("selection"); else if (step === "payment") setStep("contact"); else if (step === "component" || step === "cancel") setStep("order"); else setStep("orders"); };
  const makeOrder = () => {
    if (commitGuard.current) return;
    commitGuard.current = true;
    const stamp = Date.now(); const id = `VC${String(stamp).slice(-9)}`;
    // Commit only to the shared browser-preview ledger, never to a bank/API.
    try {
      const raw = localStorage.getItem(PAYMENT_LEDGER_KEY);
      const ledger = raw ? JSON.parse(raw) : { balance: 28650000, linked: true, transactions: [], bills: [{ id: "electricity-PD123456789", type: "electricity", customer: "PD123456789", reminder: true, paid: false }] };
      if (typeof ledger.balance !== "number" || !Array.isArray(ledger.transactions) || !Array.isArray(ledger.bills)) throw new Error("Invalid preview ledger");
      setAvailableBalance(ledger.balance);
      if (ledger.balance < cashDue) { setPaymentError("Số dư ví chưa đủ. Bạn có thể quay về nạp thêm tiền rồi tiếp tục đặt."); commitGuard.current = false; return; }
      if (pointsUsed > 0) previewDebitVPoint(pointsUsed, `Vé · ${title}`, `${quantity} vé ${chosenZone.title} · ${dateLabel(useDate)}`);
      if (cashDue > 0) {
        const transaction = { id, title: `${kind === "bundle" ? "Gói hội viên" : "Vé"} · ${title}`, amount: cashDue, kind: "payment", at: new Date(stamp).toISOString(), source: "Ví VinPay", detail: `${experience ? "Đơn" : "Đơn mẫu"} ${id} · ${dateLabel(useDate)} · ${kind === "bundle" ? "Gói 2 người" : `${quantity} vé ${chosenZone.title}`}` };
        const nextLedger = { ...ledger, balance: ledger.balance - cashDue, transactions: [transaction, ...ledger.transactions] };
        localStorage.setItem(PAYMENT_LEDGER_KEY, JSON.stringify(nextLedger));
        setAvailableBalance(nextLedger.balance);
        window.dispatchEvent(new CustomEvent("vinclub:wallet-change", { detail: { balance: nextLedger.balance } }));
      }
    } catch {
      setPaymentError("Chưa thể lưu giao dịch. Vui lòng thử lại."); commitGuard.current = false; return;
    }
    const components: ComponentItem[] = kind === "bundle" ? [
      { id: "stay", name: "Một đêm nghỉ dưỡng", brand: "Vinpearl", detail: "Phòng tiêu chuẩn cho 2 người · sử dụng theo ngày đã chọn", status: "available", validUntil: useDate },
      { id: "park", name: "Hai vé vui chơi", brand: "VinWonders", detail: "2 vé người lớn · sử dụng một lần theo ngày đã chọn", status: "available", validUntil: useDate },
    ] : [];
    const created: Order = { id, kind, title, amount, created: new Date(stamp).toISOString(), date: useDate, quantity: kind === "bundle" ? 2 : quantity, zone: kind === "bundle" ? "Gói 2 người" : chosenZone.title, name: name.trim(), email: email.trim(), phone: phone.replace(/\s/g, ""), payment: experience ? paymentLabel : payment, points: pointsUsed || undefined, code: `${kind === "bundle" ? "GOI" : "VE"}-${String(stamp).slice(-8)}`, status: "confirmed", audience, components };
    setStore(current => ({ ...current, orders: [created, ...current.orders] })); setOrderId(id); setStep("success");
  };
  const continueContact = () => { setAttempted(true); if (validContact) setStep("payment"); };
  const openOrder = (item: Order) => { setOrderId(item.id); setStep("order"); };
  const requestCancel = () => { if (!order) return; setStore(current => ({ ...current, orders: current.orders.map(item => item.id === order.id ? { ...item, status: "cancel_requested" } : item) })); setStep("order"); };
  const useComponent = () => { if (!order || !component) return; setStore(current => ({ ...current, orders: current.orders.map(item => item.id === order.id ? { ...item, components: item.components.map(part => part.id === component.id ? { ...part, status: "used" } : part) } : item) })); setStep("order"); };
  const orderEntry = <ReleaseLink onClick={() => setStep("orders")}>Đơn của tôi</ReleaseLink>;

  if (step === "list") {
    if (entry === "bundles") return <ReleaseScreen title="Gói ưu đãi hội viên" subtitle="Một lần chọn, thêm trải nghiệm cùng nhau." onBack={onClose} right={orderEntry}>
      <ReleaseSection><Button variant="secondary" className="dcm-story rounded-28" onClick={() => { setKind("bundle"); setUseDate("2026-12-12"); setStep("detail"); }} aria-label="Xem gói Một kỳ nghỉ, nhiều trải nghiệm"><img src={BUNDLE.image} alt="Không gian nghỉ dưỡng bên biển"/><span className="dcm-story-copy"><small>{BUNDLE.sub}</small><strong>{BUNDLE.title}</strong><span>1 đêm nghỉ dưỡng + 2 vé vui chơi</span><b>{formatMoney(BUNDLE.amount)}</b></span></Button><p className="dcm-caption">Gói minh họa · Giá và quyền lợi cần được đơn vị cung cấp xác nhận.</p></ReleaseSection>
      <ReleaseSection title="Rõ quyền lợi, dễ sử dụng"><ReleaseRow title="Biết gói gồm những gì" sub="Xem từng dịch vụ và điều kiện trước khi mua." icon={<Gift size={22}/>}/><ReleaseRow title="Quản lý trong một chỗ" sub="Theo dõi quyền lợi đã dùng và còn lại." icon={<ReceiptText size={22}/>}/></ReleaseSection>
    </ReleaseScreen>;
    return <ReleaseScreen title="Vé & sự kiện" subtitle="Chọn một cuộc hẹn đáng mong chờ." onBack={onClose} right={orderEntry}>
      <ReleaseSection><div className="dcm-catalog">{themedEvents.map(event => <Button key={event.id} variant="secondary" className="dcm-story rounded-28" onClick={() => openEvent(event)} aria-label={`Xem vé ${event.title}`}><img src={event.image} alt={event.title}/><span className="dcm-story-copy"><small>{event.category} · {event.city}</small><strong>{event.title}</strong><span>{dateLabel(event.date)} · {event.time}</span><b>Từ {formatMoney(event.from)}</b></span></Button>)}</div><p className="dcm-caption">Lịch, giá và số lượng vé minh họa.</p></ReleaseSection>
    </ReleaseScreen>;
  }
  if (step === "detail") return <ReleaseScreen title={kind === "bundle" ? "Gói dành cho hội viên" : "Chi tiết sự kiện"} onBack={back} footer={<div className="dcm-price-footer"><span><small>{kind === "bundle" ? "Trọn gói 2 người" : "Giá từ"}</small><strong>{formatMoney(kind === "bundle" ? BUNDLE.amount : selected.from)}</strong></span><Button variant="primary" size="48" onClick={() => setStep("selection")}>{kind === "bundle" ? "Chọn gói" : "Chọn vé"}</Button></div>}>
    <ReleaseSection><img className="dcm-detail-image rounded-28" src={kind === "bundle" ? BUNDLE.image : selected.image} alt={title}/><p className="dcm-eyebrow">{kind === "bundle" ? BUNDLE.sub : `${selected.category} · ${selected.city}`}</p><h2 className="dcm-title">{title}</h2><p className="dcm-description">{kind === "bundle" ? "Một kỳ nghỉ cho hai người, kết hợp thời gian nghỉ tại Vinpearl và một ngày vui chơi tại VinWonders." : selected.description}</p></ReleaseSection>
    {kind === "bundle" ? <><ReleaseSection title="Gói gồm có"><ReleaseCard><ReleaseRow title="Vinpearl · Một đêm nghỉ" sub="Phòng tiêu chuẩn cho 2 người" icon={<MapPin size={22}/>}/><ReleaseRow title="VinWonders · Hai vé vui chơi" sub="2 vé người lớn, dùng một lần" icon={<Ticket size={22}/>}/></ReleaseCard></ReleaseSection><ReleaseSection title="Giá trị của gói"><ReleaseCard><ReleaseRow title="Giá mua lẻ minh họa" value={formatMoney(BUNDLE.separate)}/><ReleaseRow title="Giá gói hội viên" value={formatMoney(BUNDLE.amount)}/><ReleaseRow title="Tiết kiệm" value={formatMoney(BUNDLE.separate - BUNDLE.amount)}/></ReleaseCard><p className="dcm-caption">Giá và cấu phần minh họa; chưa phải ưu đãi được xác nhận mở bán.</p></ReleaseSection></> : <ReleaseSection title="Thông tin cần biết"><ReleaseCard><ReleaseRow title={dateLabel(selected.date)} sub={selected.time} icon={<CalendarDays size={22}/>}/><ReleaseRow title={selected.venue} sub={selected.city} icon={<MapPin size={22}/>}/></ReleaseCard></ReleaseSection>}
    <ReleaseSection title="Trước khi đặt"><p className="dcm-description">Kiểm tra đúng ngày, loại vé và thông tin người nhận. Quyền sử dụng sẽ được lưu trong Đơn của tôi sau khi xác nhận.</p><p className="dcm-caption">Điều kiện đổi/hủy và nguồn cung cần được xác nhận theo từng sản phẩm.</p></ReleaseSection>
  </ReleaseScreen>;
  if (step === "selection") return <ReleaseScreen title={kind === "bundle" ? "Chọn gói của bạn" : "Chọn vé"} subtitle={title} onBack={back} footer={<div className="dcm-price-footer"><span><small>Tổng cộng</small><strong>{amount > 0 ? formatMoney(amount) : "Miễn phí"}</strong></span><Button variant="primary" size="48" disabled={!useDate} onClick={() => setStep("contact")}>Tiếp tục</Button></div>}>
    <ReleaseSection title="Ngày sử dụng"><TextField aria-label="Ngày sử dụng" label="Ngày sử dụng" type="date" value={useDate} min="2026-11-02" onChange={event => setUseDate(event.target.value)} disabled={kind === "ticket"} helpText={kind === "ticket" ? "Vé chỉ áp dụng vào ngày diễn ra sự kiện." : "Ngày mẫu để xem cách quản lý quyền lợi trong gói."}/></ReleaseSection>
    {kind === "ticket" ? <><ReleaseSection title="Khu vực"><div className="dcm-options">{(selected.from === 0 ? ZONES.slice(0, 1) : ZONES).map(item => <Button key={item.id} variant="secondary" className="dcm-option rounded-14" aria-pressed={zone === item.id} onClick={() => setZone(item.id)}><span><strong>{item.title}</strong><small>{item.sub}</small><b>{selected.from + item.extra > 0 ? `${formatMoney(selected.from + item.extra)} / vé` : "Miễn phí"}</b></span>{zone === item.id && <CheckCircle2 size={22}/>}</Button>)}</div></ReleaseSection><ReleaseSection title="Số lượng"><ReleaseCard><div className="dcm-between"><span><strong>Vé người lớn</strong><small>Tối đa 6 vé mỗi đơn</small></span><Stepper value={quantity} onChange={setQuantity}/></div></ReleaseCard></ReleaseSection></> : <><ReleaseSection title="Ai sẽ sử dụng?"><div className="dcm-options">{[{id:"personal" as const,t:"Cá nhân",s:"Tôi quản lý quyền lợi của gói"},{id:"group" as const,t:"Nhóm / gia đình",s:"Gói 2 người, cùng sử dụng theo ngày đã chọn"}].map(item => <Button key={item.id} variant="secondary" className="dcm-option rounded-14" aria-pressed={audience === item.id} onClick={() => setAudience(item.id)}><span><strong>{item.t}</strong><small>{item.s}</small></span>{audience === item.id && <CheckCircle2 size={22}/>}</Button>)}</div></ReleaseSection><ReleaseSection title="Quyền lợi đã chọn"><ReleaseRow title="Một đêm Vinpearl" sub="Phòng tiêu chuẩn · 2 người" icon={<Users size={22}/>}/><ReleaseRow title="Hai vé VinWonders" sub="Vé người lớn · dùng một lần" icon={<Ticket size={22}/>}/></ReleaseSection></>}
  </ReleaseScreen>;
  if (step === "contact") return <ReleaseScreen title="Thông tin nhận đơn" subtitle="Để nhận vé và tìm lại khi cần." onBack={back} footer={<Button variant="primary" size="48" className="w-full" onClick={continueContact}>Tiếp tục thanh toán</Button>}>
    <ReleaseSection>{experience && <p className="dcm-caption dcm-prefill">Lấy từ tài khoản VinClub của bạn · có thể sửa.</p>}<div className="dcm-form"><TextField aria-label="Họ và tên" label="Họ và tên" autoComplete="name" value={name} onChange={event => setName(event.target.value)} error={nameError}/><TextField aria-label="Số điện thoại" label="Số điện thoại" inputMode="tel" autoComplete="tel" value={phone} onChange={event => setPhone(event.target.value)} error={phoneError}/><TextField aria-label="Email nhận đơn" label="Email nhận đơn" type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} error={emailError}/></div></ReleaseSection><ReleaseSection title="Đơn của bạn"><ReleaseCard><ReleaseRow title={title} sub={`${kind === "bundle" ? "Gói 2 người" : `${quantity} vé · ${chosenZone.title}`} · ${dateLabel(useDate)}`} value={formatMoney(amount)}/></ReleaseCard></ReleaseSection>
  </ReleaseScreen>;
  if (step === "payment" && experience) return <ReleaseScreen title="Thanh toán" subtitle={amount === 0 ? "Sự kiện miễn phí, chỉ cần xác nhận đăng ký." : "Dùng VPoint, ví VinPay hoặc kết hợp cả hai."} onBack={back} footer={<Button variant="primary" size="48" className="w-full" onClick={makeOrder}>{amount === 0 ? "Xác nhận đăng ký" : cashDue === 0 ? `Thanh toán bằng ${formatPoints(pointsUsed)} VPoint` : `Thanh toán · ${formatMoney(cashDue)}`}</Button>}>
    <ReleaseSection><div className="dcm-total"><span>Tổng tiền vé</span><strong>{formatMoney(amount)}</strong><small>{`${quantity} vé · ${chosenZone.title} · ${dateLabel(useDate)}`}</small></div></ReleaseSection>
    {amount > 0 && <ReleaseSection title="Dùng VPoint" action={<Toggle aria-label="Dùng VPoint" checked={usePoints} onChange={setUsePoints}/>}><ReleaseCard className={usePoints && pointsUsed > 0 ? "dcm-points-on" : ""}><ReleaseRow title={`${formatPoints(pointsBalance)} VPoint khả dụng`} sub={`Tối đa ${formatPoints(Math.floor(amount / VND_PER_POINT))} VPoint cho đơn này`} icon={<Wallet size={22}/>}/>{usePoints && pointsUsed > 0 && <><ReleaseRow title="Điểm sử dụng" value={`−${formatPoints(pointsUsed)} VPoint`}/><ReleaseRow title="Giá trị khấu trừ" value={`−${formatMoney(pointsValue)}`}/><ReleaseRow title="Điểm còn lại sau giao dịch" value={`${formatPoints(pointsBalance - pointsUsed)} VPoint`}/></>}{usePoints && pointsUsed === 0 && <p className="dcm-caption">Bạn chưa có VPoint để khấu trừ cho đơn này.</p>}</ReleaseCard><p className="dcm-caption">1 VPoint = {VND_PER_POINT} ₫ · điểm sắp hết hạn được dùng trước.</p></ReleaseSection>}
    {cashDue > 0 && <ReleaseSection title={pointsUsed > 0 ? "Thanh toán phần còn lại" : "Phương thức thanh toán"}><div className="dcm-options"><Button variant="secondary" className="dcm-option rounded-14" aria-pressed onClick={() => setPayment("VinPay")}><span><strong>Ví VinPay</strong><small>{`Số dư ${formatMoney(availableBalance)}`}</small></span><CheckCircle2 size={22}/></Button><Button variant="secondary" className="dcm-option rounded-14" disabled><span><strong>Tài khoản ngân hàng liên kết</strong><small>Qua VinPay · thêm nguồn tiền trong Tiện ích</small></span><CreditCard size={22}/></Button></div>{paymentError && <div className="dcm-payment-error"><p role="alert" className="text-danger">{paymentError}</p><Button variant="secondary" size="32" onClick={onClose}>Về Tiện ích để nạp tiền</Button></div>}</ReleaseSection>}
    <ReleaseSection title="Tóm tắt"><ReleaseCard><ReleaseRow title="Tổng tiền vé" value={formatMoney(amount)}/>{pointsUsed > 0 && <ReleaseRow title="VPoint khấu trừ" value={`−${formatMoney(pointsValue)}`}/>}<ReleaseRow title={cashDue > 0 ? "Thanh toán bằng Ví VinPay" : "Còn phải trả"} value={formatMoney(cashDue)}/><ReleaseRow title="Người nhận vé" sub={`${name} · ${phone}`}/></ReleaseCard><p className="dcm-caption">Giao dịch được xác thực trên VinPay. Khi hủy, điểm và tiền được hoàn theo chính sách của sự kiện.</p></ReleaseSection>
  </ReleaseScreen>;
  if (step === "payment") return <ReleaseScreen title="Xác nhận đặt" subtitle="Kiểm tra thông tin trước khi hoàn tất." onBack={back} footer={<Button variant="primary" size="48" className="w-full" onClick={makeOrder}>Xác nhận đặt · {formatMoney(amount)}</Button>}>
    <ReleaseSection><div className="dcm-total"><span>Tổng cộng</span><strong>{formatMoney(amount)}</strong><small>{kind === "bundle" ? "Gói 2 người" : `${quantity} vé · ${chosenZone.title}`}</small></div></ReleaseSection><ReleaseSection title="Chi tiết"><ReleaseCard><ReleaseRow title={title} sub={dateLabel(useDate)} icon={<Ticket size={22}/>}/><ReleaseRow title={name} sub={`${phone} · ${email}`}/></ReleaseCard></ReleaseSection><ReleaseSection title="Phương thức thanh toán"><div className="dcm-options">{["VinPay"].map(item => <Button key={item} variant="secondary" className="dcm-option rounded-14" aria-pressed={payment === item} disabled={item === "VPoint"} onClick={() => setPayment(item)}><span><strong>{item}</strong><small>{item === "VinPay" ? `Số dư ${formatMoney(availableBalance)}` : "Chưa áp dụng"}</small></span>{item === payment ? <CheckCircle2 size={22}/> : <CreditCard size={22}/>}</Button>)}</div>{paymentError && <div className="dcm-payment-error"><p role="alert" className="text-danger">{paymentError}</p><Button variant="secondary" size="32" onClick={onClose}>Về trang chủ để nạp tiền</Button></div>}<p className="dcm-caption">Đơn mẫu để trải nghiệm hành trình. Không phát sinh thanh toán hay vé có giá trị sử dụng.</p></ReleaseSection>
  </ReleaseScreen>;
  if (step === "success" && order && experience) return <ReleaseScreen title="Đặt vé thành công" onBack={() => setStep("orders")} footer={<Button variant="primary" size="48" className="w-full" onClick={() => setStep("order")}>Xem vé của tôi</Button>}>
    <ReleaseSection><div className="dcm-result"><CheckCircle2 size={64} strokeWidth={1.4}/><h2>Hẹn gặp bạn tại {order.title}</h2><p>Vé đã được lưu trong Vé của tôi và gửi tới {order.email}.</p></div><CodeCard code={order.code} title={`${order.quantity} vé · ${order.zone} · ${dateLabel(order.date)}`}/><ReleaseCard><ReleaseRow title="Mã đơn" value={order.id}/><ReleaseRow title="Thanh toán" value={order.payment}/>{order.points ? <ReleaseRow title="VPoint đã dùng" value={`−${formatPoints(order.points)}`}/> : null}<ReleaseRow title="Tổng cộng" value={formatMoney(order.amount)}/></ReleaseCard><p className="dcm-caption">Xuất trình mã QR tại cổng. Mỗi mã dùng một lần.</p></ReleaseSection>
  </ReleaseScreen>;
  if (step === "success" && order) return <ReleaseScreen title="Đã tạo đơn mẫu" onBack={() => setStep("orders")} footer={<Button variant="primary" size="48" className="w-full" onClick={() => setStep("order")}>{order.kind === "bundle" ? "Xem quyền lợi trong gói" : "Xem vé của tôi"}</Button>}>
    <ReleaseSection><div className="dcm-result"><CheckCircle2 size={64} strokeWidth={1.4}/><h2>{order.kind === "bundle" ? "Sẵn sàng cho những ngày bên nhau" : "Một cuộc hẹn đã được lưu"}</h2><p>Đơn và thông tin nhận được lưu trong Đơn của tôi.</p></div><ReleaseCard><ReleaseRow title="Mã đơn" value={order.id}/><ReleaseRow title={order.title} sub={dateLabel(order.date)}/><ReleaseRow title="Tổng cộng" value={formatMoney(order.amount)}/></ReleaseCard><p className="dcm-caption">Thông tin minh họa, chưa phải xác nhận từ đơn vị cung cấp.</p></ReleaseSection>
  </ReleaseScreen>;
  if (step === "orders") {
    const orders = store.orders.filter(item => orderFilter === "all" || item.kind === orderFilter);
    return <ReleaseScreen title="Đơn của tôi" subtitle="Vé và quyền lợi đã đặt, trong một chỗ." onBack={onClose}>
      <ReleaseSection><div className="dcm-filter" role="group" aria-label="Lọc đơn hàng">{[{id:"all" as const,t:"Tất cả"},{id:"ticket" as const,t:"Vé"},{id:"bundle" as const,t:"Gói"}].map(item => <Button key={item.id} variant="secondary" size="32" aria-pressed={orderFilter === item.id} onClick={() => setOrderFilter(item.id)}>{item.t}</Button>)}</div><div className="dcm-order-list">{orders.map(item => <Button key={item.id} variant="secondary" className="dcm-order rounded-28" onClick={() => openOrder(item)}><span className="dcm-order-icon">{item.kind === "ticket" ? <Ticket size={25}/> : <Gift size={25}/>}</span><span><strong>{item.title}</strong><small>{dateLabel(item.date)} · {item.zone}</small><small>{item.status === "cancel_requested" ? "Đã gửi yêu cầu hủy" : experience ? "Đã xác nhận" : "Đơn mẫu đã lưu"}</small></span><ChevronRight size={18}/></Button>)}</div>{!orders.length && <div className="dcm-empty"><ReceiptText size={44} strokeWidth={1.3}/><h2>Chưa có đơn nào</h2><p>Vé và gói đã đặt sẽ xuất hiện ở đây.</p><Button variant="secondary" size="48" onClick={() => { setKind("ticket"); setStep("list"); }}>Xem vé & sự kiện</Button></div>}</ReleaseSection>
    </ReleaseScreen>;
  }
  if (step === "cancel" && order) return <ReleaseScreen title="Yêu cầu hủy đơn" onBack={back} footer={<Button variant="primary" size="48" className="w-full" onClick={requestCancel}>Gửi yêu cầu hủy</Button>}>
    <ReleaseSection><div className="dcm-result"><Clock3 size={52} strokeWidth={1.4}/><h2>Đơn cần được kiểm tra trước khi hủy</h2><p>Yêu cầu hủy không đồng nghĩa đã được hoàn tiền. Trạng thái sẽ được cập nhật tại đơn.</p></div><ReleaseCard><ReleaseRow title={order.title} sub={order.id}/><ReleaseRow title="Giá trị đơn" value={formatMoney(order.amount)}/></ReleaseCard><p className="dcm-caption">Bản xem trước chỉ lưu yêu cầu tại thiết bị, chưa gửi tới nhà cung cấp.</p></ReleaseSection>
  </ReleaseScreen>;
  if (step === "component" && order && component) return <ReleaseScreen title={component.name} subtitle={component.brand} onBack={back} footer={component.status === "available" && order.status === "confirmed" ? <Button variant="primary" size="48" className="w-full" onClick={useComponent}>Xác nhận đã sử dụng</Button> : undefined}>
    <ReleaseSection><CodeCard code={`${order.code}-${component.id.toUpperCase()}`} title={component.status === "used" ? "Quyền lợi đã sử dụng" : component.status === "expired" ? "Quyền lợi đã hết hạn" : "Mã quyền sử dụng"}/><ReleaseCard><ReleaseRow title="Ngày sử dụng" value={dateLabel(component.validUntil)}/><ReleaseRow title="Bao gồm" sub={component.detail}/><ReleaseRow title="Thuộc gói" sub={order.title}/></ReleaseCard><p className="dcm-caption">Mã mẫu để xem hành trình; không có giá trị đổi dịch vụ tại quầy.</p></ReleaseSection>
  </ReleaseScreen>;
  if (order) return <ReleaseScreen title={order.kind === "bundle" ? "Quyền lợi trong gói" : "Vé của tôi"} onBack={() => setStep("orders")} right={<OrderStatus order={order}/>}>
    <ReleaseSection><h2 className="dcm-title">{order.title}</h2><p className="dcm-description">{dateLabel(order.date)} · {order.zone}</p>{order.kind === "ticket" ? <CodeCard code={order.code} title={order.status === "cancel_requested" ? "Đơn đang chờ xử lý hủy" : `${order.quantity} vé · ${order.zone}`}/> : <div className="dcm-component-list">{order.components.map(part => <ReleaseCard key={part.id}><ReleaseRow title={part.name} sub={`${part.brand} · ${part.status === "used" ? "Đã dùng" : part.status === "expired" ? "Hết hạn" : "Còn sử dụng"}`} icon={part.status === "used" ? <Check size={22}/> : <Gift size={22}/>} onClick={() => { setComponentId(part.id); setStep("component"); }}/></ReleaseCard>)}</div>}</ReleaseSection>
    <ReleaseSection title="Thông tin đơn"><ReleaseCard><ReleaseRow title="Mã đơn" value={order.id}/><ReleaseRow title="Người nhận" sub={`${order.name} · ${order.email}`}/><ReleaseRow title="Phương thức" value={order.payment}/>{order.points ? <ReleaseRow title="VPoint đã dùng" value={`−${formatPoints(order.points)}`}/> : null}<ReleaseRow title="Tổng cộng" value={formatMoney(order.amount)}/>{order.kind === "bundle" && <ReleaseRow title="Sử dụng cho" value={order.audience === "group" ? "Nhóm / gia đình" : "Cá nhân"}/>}</ReleaseCard></ReleaseSection><ReleaseSection title="Cần thay đổi kế hoạch?">{order.status === "confirmed" ? <ReleaseRow title="Yêu cầu hủy đơn" sub="Xem trạng thái xử lý tại đây" icon={<ReceiptText size={22}/>} onClick={() => setStep("cancel")}/> : <ReleaseRow title="Đã gửi yêu cầu hủy" sub="Chưa có xác nhận hủy hoặc hoàn tiền" icon={<Clock3 size={22}/>}/>}<p className="dcm-caption">{experience ? "Hủy vé theo chính sách của đơn vị tổ chức; điểm và tiền được hoàn sau khi xác nhận." : "Đơn và mã minh họa được lưu trên thiết bị này."}</p></ReleaseSection>
  </ReleaseScreen>;
  return <ReleaseScreen title="Đơn của tôi" onBack={onClose}><ReleaseSection><p>Không tìm thấy đơn này.</p><Button variant="secondary" onClick={() => setStep("orders")}>Về danh sách đơn</Button></ReleaseSection></ReleaseScreen>;
}
