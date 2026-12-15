"use client";
/* Phương án 2 · native + API, Giai đoạn 1: mua vé VinWonders, đặt phòng Vinpearl ngay trong app trên API mô phỏng (api.ts).
 * GĐ1 chỉ có: hạng tự áp, 4 phương thức, vé/phòng xác nhận trong app. VPoint, voucher, add-on, hủy trong app: placeholder "Có từ GĐ2".
 * Một state machine `step`; mọi dữ liệu qua api.* nên chế độ ok/slow/error ở panel trái điều khiển loading/lỗi. Không có giao dịch thật. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import QRCode from "qrcode";
import { Check, CheckCircle2, ChevronRight, Clock3, CreditCard, GLYPH, Wallet } from "../icons";
import { Badge } from "@vinclub/components/ui/badge";
import { BottomSheet } from "@vinclub/components/ui/bottom-sheet";
import { Button } from "@vinclub/components/ui/button";
import { IconButton } from "@core/components/ui/icon-button";
import { Chip } from "@vinclub/components/ui/chip";
import { FeedbackState , EmptyState } from "@vinclub/components/ui/feedback-state";
import { Header } from "@vinclub/components/ui/header";
import { ImageFrame } from "@vinclub/components/ui/image-frame";
import { Skeleton } from "@vinclub/components/ui/skeleton";
import { BackButton, Panel, Row, Screen, Section, StateArt } from "../ui";
import { pushNotice } from "../tickets";
import { api } from "./api";
import {
  BRANDS, GUEST_RULES, HOLD_MINUTES, HOTELS, MEMBER_TIER, PARKS, PAX_TYPES, PAYMENT_RAILS, PENDING_MINUTES, PROMOS, QR_EXPIRE_MINUTES, EMPTY_PAX,
  fmtDate, fmtVnd, nights as countNights, paxCount, railDiscount, roomSubtotal, ticketPrice, ticketSubtotal, tierDiscount, tierRule,
  type Guests, type Hotel, type Park, type Pax, type PaxType, type Rate, type RailId, type Room, type TicketProduct,
} from "./data";
import { fmtShort } from "./data";
import { newOrderId, upsertPartnerOrder, usePartnerOrders, type PartnerEntry, type PartnerOrder } from "./store";
import "../flow.css";
import "./native.css";

type Step = "park" | "tickets" | "pax" | "search" | "rooms" | "review" | "paying" | "result" | "wallet" | "qr" | "booking" | "expired";
const LEDGER_KEY = "vinclub:december:payment-ledger:v1";
const MAX_PAX = 6;
const devNote = () => window.dispatchEvent(new Event("vinclub:dev-note"));

/* Ngày local dạng yyyy-mm-dd (không dùng toISOString để khỏi lệch múi giờ). */
const isoOf = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const todayIso = () => isoOf(new Date());
const addDays = (iso: string, n: number) => { const d = new Date(`${iso}T00:00:00`); d.setDate(d.getDate() + n); return isoOf(d); };
const dm = (iso: string) => fmtDate(iso).split(", ")[1];
const daysUntil = (iso: string) => Math.round((Date.parse(`${iso}T00:00:00`) - Date.parse(`${todayIso()}T00:00:00`)) / 864e5);
const mmss = (ms: number) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
const after = (n: number) => n - tierDiscount(n);
const PAX_SHORT: Record<PaxType["id"], string> = { adult: "NL", child: "TE", senior: "NCT" };
const paxSummary = (p: Pax) => PAX_TYPES.filter(t => p[t.id] > 0).map(t => `${p[t.id]} ${PAX_SHORT[t.id]}`).join(", ");
const paxUnits = (p: Pax) => PAX_TYPES.flatMap(t => Array.from({ length: p[t.id] }, () => t));
const deadlineOf = (o: PartnerOrder) => { const s = o.holdUntil ?? o.pendingUntil; return s ? Date.parse(s) : undefined; };
const isLapsed = (o: PartnerOrder, now: number) => o.status === "expired" || (o.status === "pending" && (deadlineOf(o) ?? Infinity) <= now);
const readBalance = () => { try { const l = JSON.parse(localStorage.getItem(LEDGER_KEY) || "null"); return typeof l?.balance === "number" ? l.balance as number : 28650000; } catch { return 28650000; } };
const writeLedger = (fn: (l: { balance: number; transactions: unknown[] } & Record<string, unknown>) => typeof l) => {
  const raw = localStorage.getItem(LEDGER_KEY);
  const l = raw ? JSON.parse(raw) : { balance: 28650000, linked: true, transactions: [], bills: [] };
  const next = fn(l); localStorage.setItem(LEDGER_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent("vinclub:wallet-change", { detail: { balance: next.balance } }));
  return next.balance;
};

/* Gọi api.* theo key; đổi key hoặc reload() là gọi lại. run = null thì không gọi. */
function useFetch<T>(run: (() => Promise<T>) | null, key: string) {
  const [s, setS] = useState<{ key: string; data?: T; error?: boolean }>({ key: "" });
  const [n, setN] = useState(0);
  const runRef = useRef(run); runRef.current = run;
  useEffect(() => {
    const fn = runRef.current; if (!fn) return; let on = true; setS({ key });
    fn().then(data => { if (on) setS({ key, data }); }).catch(() => { if (on) setS({ key, error: true }); });
    return () => { on = false; };
  }, [key, n, !!run]); // eslint-disable-line react-hooks/exhaustive-deps
  const fresh = s.key === key;
  return { data: fresh ? s.data : undefined, error: fresh && !!s.error, loading: !fresh || (!s.data && !s.error), reload: () => setN(x => x + 1) };
}

function useNow(active = true) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { if (!active) return; const t = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(t); }, [active]);
  return now;
}

const back = (onBack: () => void) => <BackButton onBack={onBack} />;
const bar = (title: string, onBack?: () => void) => <Header variant="default" title={title} showStatusBar={false} className="xn-header" leading={onBack ? back(onBack) : undefined} />;

function ErrorBlock({ title, text, onRetry, site }: { title: string; text: string; onRetry: () => void; site: string }) {
  return <Panel className="xn-error"><div role="alert"><h3>{title}</h3><p>{text}</p></div>
    <div className="xn-actions"><Button variant="secondary" size="32" onClick={onRetry}>Thử lại</Button><Button variant="secondary" size="32" onClick={devNote}>Mở {site}</Button></div></Panel>;
}

function Qty({ value, min, max, onChange, label }: { value: number; min: number; max: number; onChange: (n: number) => void; label: string }) {
  return <span className="xt-qty"><IconButton icon={GLYPH.minus} label={`Giảm ${label}`} size="24" iconSize={16} tone="default" disabled={value <= min} onClick={() => onChange(value - 1)} /><b aria-live="polite">{value}</b><IconButton icon={GLYPH.plus} label={`Tăng ${label}`} size="24" iconSize={16} tone="default" disabled={value >= max} onClick={() => onChange(value + 1)} /></span>;
}

/* Lịch tháng, tuần bắt đầu thứ Hai; ngày trước `min` bị khóa. */
function Calendar({ value, min, onPick }: { value: string; min: string; onPick: (iso: string) => void }) {
  const [month, setMonth] = useState(() => { const d = new Date(`${value}T00:00:00`); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const minMonth = new Date(`${min}T00:00:00`); minMonth.setDate(1);
  const lead = (month.getDay() + 6) % 7; const len = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const shift = (n: number) => setMonth(m => new Date(m.getFullYear(), m.getMonth() + n, 1));
  return <div className="xn-cal">
    <div className="xn-cal-head"><IconButton icon={GLYPH.prev} label="Tháng trước" shape="circle" tone="default" disabled={month <= minMonth} onClick={() => shift(-1)} />
      <strong>Tháng {month.getMonth() + 1}, {month.getFullYear()}</strong>
      <IconButton icon={GLYPH.next} label="Tháng sau" shape="circle" tone="default" onClick={() => shift(1)} /></div>
    <div className="xn-cal-grid" role="grid">
      {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map(d => <span key={d} className="xn-cal-dow">{d}</span>)}
      {Array.from({ length: lead }, (_, i) => <span key={`b${i}`} />)}
      {Array.from({ length: len }, (_, i) => { const iso = isoOf(new Date(month.getFullYear(), month.getMonth(), i + 1)); const off = iso < min;
        return <Button key={iso} variant="secondary" size="32" className="xn-day" aria-pressed={iso === value} aria-disabled={off} aria-label={fmtDate(iso)} onClick={() => { if (!off) onPick(iso); }}>{i + 1}</Button>; })}
    </div>
  </div>;
}

function QrImg({ value, size }: { value: string; size: number }) {
  const [src, setSrc] = useState("");
  useEffect(() => { let on = true; setSrc(""); void QRCode.toDataURL(`VINCLUB:${value}`, { width: size * 2, margin: 2, errorCorrectionLevel: "M" }).then(u => { if (on) setSrc(u); }).catch(() => {}); return () => { on = false; }; }, [value, size]);
  return src ? <img src={src} alt={`Mã QR ${value}`} width={size} height={size} /> : <Skeleton variant="rect" width={size} height={size} className="xn-qr-skel" />;
}

function OrderCard({ order, now, actions }: { order: PartnerOrder; now: number; actions?: ReactNode }) {
  const lapsed = isLapsed(order, now); const d = daysUntil(order.useDate);
  const badge = order.status === "paid" ? <Badge variant="success">{d > 0 ? `Còn ${d} ngày` : "Hôm nay"}</Badge> : lapsed ? <Badge variant="default">Hết giờ</Badge> : <Badge variant="warning">Chờ thanh toán</Badge>;
  return <Panel className={`xn-order${lapsed ? " xn-dim" : ""}`}>
    <div className="xn-order-main"><img src={BRANDS[order.brand].logo} alt={BRANDS[order.brand].name} width={40} height={40} /><span><strong>{order.title}</strong><small>{order.subtitle}</small></span>{badge}</div>
    {actions && <div className="xn-actions">{actions}</div>}
  </Panel>;
}

/* Marker sau màn (không chen trước .xs-inline) để native.css áp quy tắc trang sáng Mua sắm cho cả luồng. */
export function PartnerNativeFlow(props: { entry: PartnerEntry; onClose: () => void }) {
  return <><NativeFlowScreens {...props} /><i className="xn-light" hidden /></>;
}

function NativeFlowScreens({ entry, onClose }: { entry: PartnerEntry; onClose: () => void }) {
  const promo = entry.promoId ? PROMOS.find(p => p.id === entry.promoId) : undefined;
  const tier = tierRule();
  const [step, setStep] = useState<Step>(() => entry.view === "wallet" ? "wallet" : entry.brand === "vinpearl" ? "search" : "park");
  const brandFlow = entry.view === "wallet" ? null : entry.brand;
  const now = useNow();

  /* VinWonders */
  const [parkId, setParkId] = useState(() => promo?.parkId ?? entry.parkId ?? PARKS[0].id);
  const [date, setDate] = useState(() => promo?.useDate ?? addDays(todayIso(), 14));
  const [ticket, setTicket] = useState<TicketProduct | null>(null);
  const [pax, setPax] = useState<Pax>({ ...EMPTY_PAX, adult: 2 });
  const parks = useFetch(brandFlow === "vinwonders" || step === "park" ? () => api.parks() : null, "parks");
  const park: Park = parks.data?.find(p => p.id === parkId) ?? PARKS.find(p => p.id === parkId) ?? PARKS[0];
  const products = useFetch(step === "tickets" ? () => api.products(parkId, date) : null, `products:${parkId}:${date}`);

  /* Vinpearl */
  const [hotelId, setHotelId] = useState(() => promo?.hotelId ?? entry.hotelId ?? HOTELS[0].id);
  const [checkIn, setCheckIn] = useState(() => promo?.checkIn ?? addDays(todayIso(), 30));
  const [checkOut, setCheckOut] = useState(() => promo?.checkOut ?? addDays(todayIso(), 32));
  const [guests, setGuests] = useState<Guests>({ adults: 2, children: 1 });
  const [sheet, setSheet] = useState<null | "hotel" | "in" | "out" | "guests">(null);
  const hotels = useFetch(brandFlow === "vinpearl" || step === "search" ? () => api.hotels() : null, "hotels");
  const [avail, setAvail] = useState<{ busy: boolean; error: boolean; hotel: Hotel | null }>({ busy: false, error: false, hotel: null });
  const [pick, setPick] = useState<{ roomId: string; rateId: string } | null>(null);
  const n = countNights(checkIn, checkOut);

  /* Đơn và thanh toán */
  const [order, setOrder] = useState<PartnerOrder | null>(null);
  const [reviewFrom, setReviewFrom] = useState<Step>("pax");
  const [rail, setRail] = useState<RailId>("vietqr");
  const [busy, setBusy] = useState(false); const [createError, setCreateError] = useState(false);
  const [balance, setBalance] = useState(28650000);
  const [payState, setPayState] = useState<{ startedAt: number; error: boolean }>({ startedAt: 0, error: false });
  const [attempt, setAttempt] = useState(0); const payRun = useRef(0); const noticed = useRef("");
  const orders = usePartnerOrders();
  const [walletTab, setWalletTab] = useState<"paid" | "pending">("paid");
  const [unit, setUnit] = useState(0);

  useEffect(() => { if (step === "review") setBalance(readBalance()); }, [step]);
  /* Hết giờ giữ phòng / giữ đơn ở bước xem lại → trạng thái "đã nhả". */
  useEffect(() => {
    if (step !== "review" || !order || order.status !== "pending") return; const dl = deadlineOf(order);
    if (dl !== undefined && now >= dl) { const x: PartnerOrder = { ...order, status: "expired" }; upsertPartnerOrder(x); setOrder(x); setStep("expired"); }
  }, [step, order, now]);
  /* Một lần thanh toán bị bỏ qua (Đổi phương thức) vẫn có thể được API ghi "paid": đồng bộ lại khi ở bước xem lại. */
  useEffect(() => { if (step !== "review" || !order) return; const s = orders.find(o => o.id === order.id); if (s?.status === "paid") { setOrder(s); setStep("result"); } }, [step, orders, order]);
  useEffect(() => {
    if (step !== "result" || !order || noticed.current === order.id) return; noticed.current = order.id;
    pushNotice({ kind: "booking", title: order.kind === "ticket" ? "Đã mua vé VinWonders" : "Đã đặt phòng Vinpearl", sub: `${order.title} · mã ${order.code}` });
  }, [step, order]);

  /* P1-07: gọi api.pay khi vào bước; kết quả chỉ áp nếu lượt này còn hiệu lực. */
  useEffect(() => {
    if (step !== "paying" || !order) return; const run = ++payRun.current; const o = order; let debited = 0;
    setPayState({ startedAt: Date.now(), error: false });
    (async () => {
      try {
        if (o.rail === "vinpay") {
          if (readBalance() < o.amount) throw new Error("balance");
          const stamp = Date.now(); debited = o.amount;
          writeLedger(l => ({ ...l, balance: l.balance - o.amount, transactions: [{ id: `VN${String(stamp).slice(-9)}`, title: `${BRANDS[o.brand].name} · ${o.title}`, amount: o.amount, kind: "payment", at: new Date(stamp).toISOString(), source: "Ví VinPay", detail: `Đơn ${o.code}` }, ...l.transactions] }));
        }
        const paid = await api.pay(o.id, o.rail as RailId);
        if (payRun.current !== run) return; setOrder(paid); setStep("result");
      } catch {
        if (debited) try { const stamp = Date.now(); writeLedger(l => ({ ...l, balance: l.balance + debited, transactions: [{ id: `VR${String(stamp).slice(-9)}`, title: `Hoàn · ${o.title}`, amount: debited, kind: "refund", at: new Date(stamp).toISOString(), source: "Ví VinPay", detail: `Đơn ${o.code}` }, ...l.transactions] })); } catch { /* ok */ }
        if (payRun.current === run) setPayState(s => ({ ...s, error: true }));
      }
    })();
  }, [step, attempt]); // eslint-disable-line react-hooks/exhaustive-deps

  const leavePaying = () => { payRun.current++; setPayState({ startedAt: 0, error: false }); setStep("review"); };
  const retryPay = () => setAttempt(a => a + 1);
  const openReview = (o: PartnerOrder, from: Step) => { setOrder(o); setRail(o.rail === "site" ? "vietqr" : o.rail); setReviewFrom(from); setStep("review"); };
  const create = async (o: PartnerOrder, from: Step) => {
    setBusy(true); setCreateError(false);
    try { const saved = await api.createOrder(o); openReview(saved, from); } catch { setCreateError(true); } finally { setBusy(false); }
  };
  const search = async () => {
    setAvail({ busy: true, error: false, hotel: null });
    try { const h = await api.availability(hotelId, checkIn, checkOut, guests); setAvail({ busy: false, error: false, hotel: h }); setPick(null); setStep("rooms"); }
    catch { setAvail({ busy: false, error: true, hotel: null }); }
  };

  /* ---------- P1-01 Chọn công viên và ngày ---------- */
  if (step === "park") return <Screen title="VinWonders" onBack={onClose} inline
    footer={<Button variant="primary" size="48" className="w-full" onClick={() => setStep("tickets")}>Xem vé ngày {dm(date)}</Button>}>
    <Section title="Công viên">
      {parks.error ? <ErrorBlock title="Chưa lấy được danh sách công viên" text="Thử lại hoặc mua trên vinwonders.com." onRetry={parks.reload} site="vinwonders.com" />
        : <div className="xn-parks">{parks.loading ? [0, 1, 2, 3].map(i => <Skeleton key={i} variant="rect" height={132} />)
          : parks.data!.map(p => <Button key={p.id} variant="secondary" className="xn-park" aria-pressed={p.id === parkId} onClick={() => setParkId(p.id)}>
            <img className="xn-park-img" src={p.image} alt="" /><span className="xn-park-name">{p.short}</span></Button>)}</div>}
    </Section>
    <Section title="Ngày sử dụng">
      <Panel><Calendar value={date} min={todayIso()} onPick={setDate} /></Panel>
      <p className="xt-caption">Tô ngày có giá tốt: GĐ2 khi có /calendar</p>
    </Section>
    <Section><Panel><Row label={`Hạng ${MEMBER_TIER}`} metadata={`−${tier.percent}% tự áp dụng`} /></Panel></Section>
  </Screen>;

  /* ---------- P1-02 Danh sách vé ---------- */
  if (step === "tickets") {
    const list = products.data?.filter(t => t.phase === 1 && t.group === "entry") ?? [];
    return <Screen title={`${park.name} · ${dm(date)}`} onBack={() => setStep("park")} inline header={bar(`${park.name} · ${dm(date)}`, () => setStep("park"))}>
      <Section>
        <div className="xn-chips"><Chip selected>Vé vào cửa</Chip><Chip disabled>Combo · GĐ2</Chip><Chip disabled>Show · GĐ2</Chip></div>
        {products.error ? <ErrorBlock title="Chưa lấy được giá vé" text="Giữ lại lựa chọn của bạn. Thử lại hoặc mua trên vinwonders.com." onRetry={products.reload} site="vinwonders.com" />
          : <div className="xt-options">{products.loading ? [0, 1, 2].map(i => <Skeleton key={i} variant="rect" height={112} />) : list.map(t => {
            const adult = ticketPrice(t, park, PAX_TYPES[0]);
            const price = <span className="xn-price"><b>Từ {fmtVnd(after(adult))}</b><s>{fmtVnd(adult)}</s></span>;
            if (t.soldOut) return <div key={t.id} className="xn-ticket xn-dim"><span><strong>{t.title}</strong><small>{t.sub}</small><b>Hết vé ngày này</b></span>
              <Button variant="secondary" size="32" onClick={() => setStep("park")}>Đổi ngày</Button></div>;
            return <Button key={t.id} variant="secondary" className="xt-option rounded-14" onClick={() => { setTicket(t); setStep("pax"); }}>
              <span><strong>{t.title}</strong><small>{t.sub}</small>{price}<Badge variant="success">{MEMBER_TIER} −{tier.percent}%</Badge></span><ChevronRight size={20} /></Button>;
          })}</div>}
      </Section>
    </Screen>;
  }

  /* ---------- P1-03 Chọn số người ---------- */
  if (step === "pax" && ticket) {
    const count = paxCount(pax); const list = ticketSubtotal(ticket, park, pax);
    const go = () => { const at = Date.now(); const code = newOrderId("vinwonders"); const td = tierDiscount(list);
      void create({ id: code, code, brand: "vinwonders", kind: "ticket", option: "native", status: "pending", rail: rail, created: new Date(at).toISOString(), pendingUntil: new Date(at + PENDING_MINUTES * 60000).toISOString(),
        title: ticket.title, subtitle: `${park.name} · ${fmtDate(date)} · ${paxSummary(pax)}`, useDate: date, pax, parkId: park.id, ticketId: ticket.id,
        listAmount: list, tierDiscount: td, railDiscount: 0, pointsUsed: 0, amount: list - td }, "pax"); };
    return <Screen title={ticket.title} onBack={() => setStep("tickets")} inline header={bar(ticket.title, () => setStep("tickets"))}
      footer={<div className="xt-price-footer"><span><small>{count} vé · đã trừ hạng {MEMBER_TIER}</small><strong>{fmtVnd(after(list))}</strong></span>
        <Button variant="primary" size="48" disabled={count === 0} isLoading={busy} onClick={go}>Tiếp tục</Button></div>}>
      <div className="xn-hero"><ImageFrame src={park.image} alt={park.name} ratio="wide" className="rounded-28" /></div>
      <Section>
        <p className="xt-caption">Số người · phân theo chiều cao, đo tại cổng</p>
        <Panel className="mt-[12px]">{PAX_TYPES.map((t, i) => <Row key={t.id} label={t.label} sublabel={`${t.rule} · ${fmtVnd(ticketPrice(ticket, park, t))}`} divider={i < PAX_TYPES.length - 1}
          suffix={<Qty label={t.label} value={pax[t.id]} min={0} max={pax[t.id] + MAX_PAX - count} onChange={v => setPax(p => ({ ...p, [t.id]: v }))} />} />)}</Panel>
        {count >= MAX_PAX && <p className="xt-caption">Tối đa 6 vé / tài khoản</p>}
        <p className="xt-caption">Dưới 100 cm miễn phí, không cần vé.</p>
        {createError && <p role="alert" className="xn-alert">Chưa tạo được đơn. Thử lại sau giây lát.</p>}
      </Section>
      <Section title="Lưu ý"><Panel><p className="xn-warn">Vé không hoàn, không đổi ngày sau khi thanh toán.</p></Panel></Section>
    </Screen>;
  }

  /* ---------- P1-04 Tìm phòng ---------- */
  if (step === "search") {
    const hotel = hotels.data?.find(h => h.id === hotelId);
    const guestLine = `${guests.adults} người lớn${guests.children ? ` · ${guests.children} trẻ 4–11` : ""}`;
    return <Screen title="Vinpearl" onBack={onClose} inline
      footer={<Button variant="primary" size="48" className="w-full" disabled={!hotel} isLoading={avail.busy} onClick={() => void search()}>Tìm phòng</Button>}>
      {hotels.error ? <Section><ErrorBlock title="Chưa lấy được danh sách khách sạn" text="Thử lại hoặc đặt trên vinpearl.com." onRetry={hotels.reload} site="vinpearl.com" /></Section> : <>
        <div className="xn-hero">{hotel ? <ImageFrame src={hotel.image} alt={hotel.name} ratio="wide" className="rounded-28" /> : <Skeleton variant="card" className="xn-hero-skel" />}</div>
        <Section>
          <Panel>{hotel ? <Row label="Điểm đến" metadata={hotel.short} onPress={() => setSheet("hotel")} /> : <Skeleton height={44} />}</Panel>
          <div className="xn-dates">
            <Button variant="secondary" className="xn-date" onClick={() => setSheet("in")}><small>Nhận phòng</small><strong>{fmtDate(checkIn)}</strong></Button>
            <Button variant="secondary" className="xn-date" onClick={() => setSheet("out")}><small>Trả phòng</small><strong>{fmtDate(checkOut)}</strong></Button>
          </div>
          <Panel className="mt-[12px]"><Row label="Khách" sublabel="1 phòng" metadata={guestLine} onPress={() => setSheet("guests")} /></Panel>
          <Panel className="mt-[12px]"><Row label={`Hạng ${MEMBER_TIER}`} metadata={`Mã ${tier.code} tự áp`} /></Panel>
          {avail.error && <div className="mt-[12px]"><ErrorBlock title="Chưa lấy được phòng trống" text="Giữ lại lựa chọn của bạn. Thử lại hoặc đặt trên vinpearl.com." onRetry={() => void search()} site="vinpearl.com" /></div>}
        </Section></>}
      <BottomSheet open={sheet === "hotel"} onClose={() => setSheet(null)}>
        <h3 className="xn-sheet-title">Điểm đến</h3>
        {(hotels.data ?? []).map((h, i, a) => <Row key={h.id} label={h.short} sublabel={h.city} divider={i < a.length - 1} suffix={h.id === hotelId ? <Check size={20} /> : undefined} onPress={() => { setHotelId(h.id); setSheet(null); }} />)}
      </BottomSheet>
      <BottomSheet open={sheet === "in" || sheet === "out"} onClose={() => setSheet(null)}>
        <h3 className="xn-sheet-title">{sheet === "out" ? "Trả phòng" : "Nhận phòng"}</h3>
        {(sheet === "in" || sheet === "out") && <Calendar key={sheet} value={sheet === "in" ? checkIn : checkOut} min={sheet === "in" ? addDays(todayIso(), 1) : addDays(checkIn, 1)}
          onPick={iso => { if (sheet === "in") { setCheckIn(iso); if (checkOut <= iso) setCheckOut(addDays(iso, n)); } else setCheckOut(iso); setSheet(null); }} />}
      </BottomSheet>
      <BottomSheet open={sheet === "guests"} onClose={() => setSheet(null)}>
        <h3 className="xn-sheet-title">Khách</h3>
        <Row label="Người lớn" divider suffix={<Qty label="người lớn" value={guests.adults} min={1} max={GUEST_RULES.maxAdults} onChange={v => setGuests(g => ({ ...g, adults: v }))} />} />
        <Row label="Trẻ em 4 đến dưới 12" suffix={<Qty label="trẻ em" value={guests.children} min={0} max={GUEST_RULES.maxChildren} onChange={v => setGuests(g => ({ ...g, children: v }))} />} />
        <p className="xt-caption">{GUEST_RULES.infantNote}</p><p className="xt-caption">{GUEST_RULES.childNote}</p>
        <Button variant="secondary" size="48" className="w-full mt-[16px]" onClick={() => setSheet(null)}>Xong</Button>
      </BottomSheet>
    </Screen>;
  }

  /* ---------- P1-05 Phòng và gói giá ---------- */
  if (step === "rooms") {
    const hotel = avail.hotel ?? HOTELS.find(h => h.id === hotelId)!;
    const room = hotel.rooms.find(r => r.id === pick?.roomId); const rate = room?.rates.find(r => r.id === pick?.rateId);
    const choose = (room: Room, rate: Rate) => { const at = Date.now(); const code = newOrderId("vinpearl"); const list = roomSubtotal(rate, n, guests); const td = tierDiscount(list);
      void create({ id: code, code, brand: "vinpearl", kind: "room", option: "native", status: "pending", rail, created: new Date(at).toISOString(), holdUntil: new Date(at + HOLD_MINUTES * 60000).toISOString(),
        title: `${room.name} · ${rate.label}`, subtitle: `${hotel.short} · ${fmtDate(checkIn)} → ${fmtDate(checkOut)} · ${n} đêm · ${guests.adults} NL, ${guests.children} TE`,
        useDate: checkIn, endDate: checkOut, guests, hotelId: hotel.id, roomId: room.id, rateId: rate.id, refundable: rate.refundable,
        freeCancelUntil: rate.refundable && rate.freeCancelDaysBefore ? addDays(checkIn, -rate.freeCancelDaysBefore) : undefined,
        listAmount: list, tierDiscount: td, railDiscount: 0, pointsUsed: 0, amount: list - td }, "rooms"); };
    return <Screen title={hotel.name} onBack={() => setStep("search")} inline header={bar(hotel.name, () => setStep("search"))}
      footer={<Button variant="primary" size="48" className="w-full" disabled={!room || !rate} isLoading={busy} onClick={() => { if (room && rate) choose(room, rate); }}>Chọn gói này</Button>}>
      <Section><p className="xt-caption xn-lead">{n} đêm · {fmtDate(checkIn)} → {fmtDate(checkOut)} · đã trừ hạng {MEMBER_TIER}</p>
        {createError && <p role="alert" className="xn-alert">Chưa giữ được phòng. Thử lại sau giây lát.</p>}</Section>
      {hotel.rooms.map(r => <Section key={r.id}>
        <div className="xn-room"><ImageFrame src={r.image} alt={r.name} ratio="wide" className="rounded-28" />
          <div className="xn-room-head"><h3>{r.name}</h3><Badge variant="default">{r.size} · {r.beds}</Badge></div></div>
        <div className="xt-options">{r.rates.map(rt => { const sub = roomSubtotal(rt, n, guests); const p2 = rt.phase === 2;
          return <Button key={rt.id} variant="secondary" className="xt-option rounded-14" disabled={p2} aria-pressed={pick?.roomId === r.id && pick.rateId === rt.id} onClick={() => setPick({ roomId: r.id, rateId: rt.id })}>
            <span><strong>{rt.label}</strong>
              {p2 ? <><small>{rt.note}</small><Badge variant="default">Combo · mở ở GĐ2</Badge></>
                : rt.refundable ? <small className="xn-ok">Hủy miễn phí tới {dm(addDays(checkIn, -(rt.freeCancelDaysBefore ?? 0)))} · hủy qua hotline ở GĐ1</small>
                  : <small className="xn-warn">Không hoàn, không đổi ngày</small>}</span>
            <span className="xn-price xn-price-end"><b>{fmtVnd(after(sub))}</b><s>{fmtVnd(sub)}</s></span></Button>; })}</div>
      </Section>)}
    </Screen>;
  }

  /* ---------- P1-06 Xem lại và thanh toán ---------- */
  if (step === "review" && order) {
    const base = order.listAmount - order.tierDiscount - order.pointsUsed;
    const r = PAYMENT_RAILS.find(x => x.id === rail)!; const rd = railDiscount(base, rail, order.kind); const total = base - rd;
    const left = (deadlineOf(order) ?? now) - now;
    const pay = () => { const x: PartnerOrder = { ...order, rail, railDiscount: rd, amount: total }; upsertPartnerOrder(x); setOrder(x); setAttempt(a => a + 1); setStep("paying"); };
    return <Screen title="Xem lại và thanh toán" onBack={() => setStep(reviewFrom)} inline header={bar("Xem lại và thanh toán", () => setStep(reviewFrom))}
      footer={<Button variant="primary" size="48" className="w-full" onClick={pay}>Thanh toán {fmtVnd(total)}</Button>}>
      <Section>
        {order.kind === "room" ? <span className={`xt-hold${left < 120000 ? " xt-hold-warn" : ""}`} role="timer"><Clock3 size={14} />Phòng được giữ cho bạn trong {mmss(left)}</span>
          : <p className="xt-caption xn-lead">Đơn giữ trong 10 phút để bạn thanh toán.</p>}
        <Panel className="mt-[12px]"><Row label={order.title} sublabel={order.subtitle} />
          {order.kind === "room" && order.refundable && order.freeCancelUntil && <p className="xn-ok xn-line">Hủy miễn phí tới {dm(order.freeCancelUntil)} · hủy qua hotline ở GĐ1</p>}
          {order.kind === "room" && !order.refundable && <p className="xn-warn xn-line">Không hoàn, không đổi ngày</p>}</Panel>
        <Panel className="mt-[12px] xn-dim"><Row label="VPoint và voucher" suffix={<Badge variant="default">Có từ GĐ2</Badge>} /></Panel>
        <Panel className="mt-[12px] xn-sum">
          <Row label="Giá niêm yết" metadata={fmtVnd(order.listAmount)} />
          <Row label={`Hạng ${MEMBER_TIER} −${tier.percent}%`} metadata={`−${fmtVnd(order.tierDiscount)}`} />
          {r.discount && <Row label={`${r.label} −${r.discount.percent}% · tối đa ${fmtShort(r.discount.cap[order.kind])}`} metadata={`−${fmtVnd(rd)}`} />}
          <div className="xn-total"><Row label="Còn thanh toán" metadata={fmtVnd(total)} /></div>
        </Panel>
        <p className="xt-caption">Phương thức</p>
        <div className="xn-rails" role="group" aria-label="Phương thức">{PAYMENT_RAILS.map(x => { const t = base - railDiscount(base, x.id, order.kind);
          return <Button key={x.id} variant="secondary" className="xn-rail" aria-pressed={rail === x.id} disabled={x.id === "vinpay" && balance < t} onClick={() => setRail(x.id)}>
            <strong>{x.label}</strong><small>{x.id === "vinpay" ? `Số dư ${fmtVnd(balance)}` : x.note}</small></Button>; })}</div>
      </Section>
    </Screen>;
  }

  /* ---------- P1-10 · hết giờ giữ ---------- */
  if (step === "expired" && order) {
    const room = order.kind === "room";
    const redo = () => { if (room) { setHotelId(order.hotelId ?? hotelId); setCheckIn(order.useDate); if (order.endDate) setCheckOut(order.endDate); if (order.guests) setGuests(order.guests); setAvail(a => ({ ...a, hotel: a.hotel ?? HOTELS.find(h => h.id === order.hotelId) ?? null })); setPick(order.roomId && order.rateId ? { roomId: order.roomId, rateId: order.rateId } : null); setStep("rooms"); }
      else { setParkId(order.parkId ?? parkId); setDate(order.useDate); if (order.pax) setPax(order.pax); setStep(ticket ? "pax" : "park"); } };
    return <Screen title="Xem lại và thanh toán" onBack={redo} inline header={bar("Xem lại và thanh toán", redo)}>
      <Section><div className="xt-empty" role="alert"><h2>{room ? "Phòng đã được nhả" : "Đơn đã hết giờ"}</h2>
        <p>{room ? "Giá có thể thay đổi. Chọn lại gói, lựa chọn khách và ngày vẫn giữ." : "Chọn lại vé, công viên, ngày và số người vẫn giữ."}</p>
        <Button variant="secondary" size="48" onClick={redo}>{room ? "Chọn lại gói" : "Chọn lại vé"}</Button></div></Section>
    </Screen>;
  }

  /* ---------- P1-07 Đang thanh toán ---------- */
  if (step === "paying" && order) {
    const r = PAYMENT_RAILS.find(x => x.id === order.rail) ?? PAYMENT_RAILS[0];
    const hold = order.holdUntil ? Date.parse(order.holdUntil) : Infinity;
    const qrLeft = Math.min((payState.startedAt || now) + QR_EXPIRE_MINUTES * 60000, hold) - now;
    return <Screen title={`Thanh toán ${r.label}`} onBack={leavePaying} inline header={bar(`Thanh toán ${r.label}`, leavePaying)}
      footer={<Button variant="secondary" size="48" className="w-full" onClick={leavePaying}>Đổi phương thức</Button>}>
      <Section>
        {payState.error ? <Panel className="xn-error"><div role="alert"><h3>Thanh toán chưa được xác nhận</h3><p>Đơn vẫn chờ thanh toán. Thử lại hoặc chọn phương thức khác.</p></div>
          <div className="xn-actions"><Button variant="secondary" size="32" onClick={retryPay}>Thử lại</Button><Button variant="secondary" size="32" onClick={leavePaying}>Đổi phương thức</Button></div></Panel> : <>
          {order.rail === "vietqr" ? <div className="xt-qr"><QrImg value={order.code} size={200} /><strong>{fmtVnd(order.amount)}</strong>
            <span className={`xt-hold mt-[12px]${qrLeft < 120000 ? " xt-hold-warn" : ""}`} role="timer"><Clock3 size={14} />Mã QR hết hạn sau {mmss(qrLeft)}</span>
            <p className="xt-caption">Quét bằng app ngân hàng, hoặc</p><Button variant="secondary" size="32" className="mt-[8px]" onClick={devNote}>Mở app ngân hàng</Button></div>
            : <Panel><Row label="Đang chuyển sang app thanh toán…" sublabel={`${r.label} · ${fmtVnd(order.amount)}`} prefix={order.rail === "card" ? <CreditCard size={22} /> : <Wallet size={22} />} /></Panel>}
          <Panel className="mt-[12px]"><Row label="Đang chờ ngân hàng xác nhận" suffix={<Skeleton variant="circle" width={12} height={12} />} /></Panel></>}
        <p className="xt-caption">{`Đơn đã tạo. Nếu bạn thoát, đơn nằm ở "Vé của tôi · Chờ thanh toán" tới khi hết giờ.`}</p>
      </Section>
    </Screen>;
  }

  /* ---------- P1-08 Kết quả ---------- */
  if (step === "result" && order) return <Screen title="Kết quả" onBack={() => setStep("wallet")} inline header={bar("")}
    footer={<><Button variant="primary" size="48" className="w-full" onClick={() => setStep("wallet")}>Xem Vé của tôi</Button><Button variant="secondary" size="48" className="w-full" onClick={onClose}>Về Mua sắm</Button></>}>
    <Section>
      <div className="xt-result"><CheckCircle2 size={56} className="xn-success" aria-hidden="true" />
        <h2>{order.kind === "ticket" ? "Đã thanh toán, vé đã sẵn" : "Đã thanh toán, phòng đã xác nhận"}</h2>
        <p>Mã {order.code} · {order.subtitle}{order.kind === "room" ? " · nhận phòng từ 14:00" : ""}</p></div>
      <OrderCard order={order} now={now} />
      <p className="xt-caption">Bạn nhận {Math.round(order.amount / 10000)} VPoint sau khi dùng · minh họa</p>
    </Section>
  </Screen>;

  /* ---------- P1-09b QR vé toàn màn ---------- */
  if (step === "qr" && order) {
    const units = paxUnits(order.pax ?? EMPTY_PAX); const i = Math.min(unit, Math.max(0, units.length - 1)) + 1; const u = units[i - 1];
    return <Screen title="Vé" onBack={() => setStep("wallet")} inline header={bar(`Vé ${i}/${units.length} · ${u?.label ?? ""}`, () => setStep("wallet"))}
      footer={<><Button variant="secondary" size="48" className="w-full" disabled>Thêm vào Apple Wallet / Google Wallet</Button><p className="xt-caption xn-center">GĐ2</p></>}>
      <Section>
        <div className="xn-chips">{units.map((t, k) => <Chip key={k} selected={k === i - 1} onPress={() => setUnit(k)}>{k + 1} · {PAX_SHORT[t.id]}</Chip>)}</div>
        <div className="xt-qr"><QrImg value={`${order.code}-${i}`} size={260} /><strong>{order.code}-0{i}</strong></div>
        <p className="xt-caption xn-center">Độ sáng tự tăng · vé có thể dùng offline</p>
        <Panel className="mt-[12px]"><Row label="Cổng" metadata="Cổng chính · 8:30 đến 21:00" divider /><Row label="Mã vé" metadata={`${order.code}-0${i}`} divider /><Row label="Ngày" metadata={fmtDate(order.useDate)} /></Panel>
      </Section>
    </Screen>;
  }

  /* ---------- P1-09c Đặt phòng ---------- */
  if (step === "booking" && order) return <Screen title="Đặt phòng" onBack={() => setStep("wallet")} inline header={bar("Đặt phòng", () => setStep("wallet"))}
    footer={<Button variant="secondary" size="48" className="w-full" onClick={devNote}>Gọi resort</Button>}>
    <Section>
      <OrderCard order={order} now={now} />
      <Panel className="mt-[12px]">
        <Row label="Nhận phòng" metadata={`từ 14:00, ${fmtDate(order.useDate)}`} divider />
        <Row label="Trả phòng" metadata={`trước 12:00, ${fmtDate(order.endDate ?? order.useDate)}`} divider />
        <Row label="Khách" metadata={`${order.guests?.adults ?? 0} NL, ${order.guests?.children ?? 0} TE`} divider />
        <Row label="Mã đặt phòng" metadata={order.code} />
      </Panel>
      <Panel className="mt-[12px]"><Row label="Hủy hoặc đổi" sublabel={order.refundable && order.freeCancelUntil ? `Hủy miễn phí tới ${fmtDate(order.freeCancelUntil)} · gọi hotline 1900 636 699` : "Gói không hoàn · không đổi ngày"} onPress={devNote} /></Panel>
      <p className="xt-caption">Hủy, đổi trong app: GĐ2</p>
    </Section>
  </Screen>;

  /* ---------- P1-09 Vé của tôi (mặc định) ---------- */
  const mine = orders.filter(o => o.option === "native");
  const paid = mine.filter(o => o.status === "paid").sort((a, b) => a.useDate.localeCompare(b.useDate));
  const active = mine.filter(o => o.status === "pending" && !isLapsed(o, now));
  const pendingList = [...active, ...mine.filter(o => (o.status === "pending" || o.status === "expired") && isLapsed(o, now))];
  const list = walletTab === "paid" ? paid : pendingList;
  return <Screen title="Vé của tôi" onBack={onClose} inline>
    <Section>
      <div className="xt-filter" role="group" aria-label="Lọc vé">
        <Button variant="secondary" size="32" aria-pressed={walletTab === "paid"} onClick={() => setWalletTab("paid")}>Sắp dùng · {paid.length}</Button>
        <Button variant="secondary" size="32" aria-pressed={walletTab === "pending"} onClick={() => setWalletTab("pending")}>Chờ thanh toán · {active.length}</Button>
      </div>
      {list.length ? <div className="xt-order-list">{list.map(o => {
        const lapsed = isLapsed(o, now); const ticket = o.kind === "ticket";
        const actions = o.status === "paid" ? ticket
          ? <><Button variant="secondary" size="32" onClick={() => { setOrder(o); setUnit(0); setStep("qr"); }}>Hiện QR</Button><Button variant="secondary" size="32" onClick={devNote}>Chỉ đường</Button></>
          : <><Button variant="secondary" size="32" onClick={() => { setOrder(o); setStep("booking"); }}>Xem xác nhận</Button><Button variant="secondary" size="32" onClick={devNote}>Gọi resort</Button></>
          : lapsed ? undefined : <Button variant="secondary" size="32" onClick={() => openReview(o, "wallet")}>Tiếp tục thanh toán</Button>;
        return <OrderCard key={o.id} order={o} now={now} actions={actions} />;
      })}</div>
        : <EmptyState emptyKind="tickets-empty" title="Chưa có vé nào" description="Vé và phòng bạn mua từ VinClub sẽ nằm ở đây." actionLabel="Về Mua sắm" actionProps={{ onClick: onClose }} />}
      <p className="xt-caption">Đã dùng, mã hội viên barcode, Apple / Google Wallet: GĐ2.</p>
    </Section>
  </Screen>;
}

