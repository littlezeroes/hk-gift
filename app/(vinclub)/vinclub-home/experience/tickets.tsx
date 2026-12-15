"use client";
/* Tab Trải nghiệm · luồng vé có sơ đồ chỗ cho sự kiện "hot" (B3 2.1.2.1):
 * phòng chờ (ưu tiên theo hạng) → chọn khu vực → chọn ghế → giỏ vé (giữ 8 phút) → voucher → thanh toán VPoint/VinPay → QR → đơn của tôi + thông báo.
 * Đơn ghi vào cùng kho "vinclub:dec2026:commerce:v1" với luồng vé thường để "Vé của tôi" đếm đúng. Không có giao dịch thật.
 * Redesign 2026-11-12 (cùng hệ Hub, docs/dls/muasam-ui-rules.md): trang sáng, header DLS + BackButton, khối thông tin trên bề mặt --secondary bo 14,
 * 1 CTA đáy, đồng hồ giữ chỗ ngay trên CTA. Câu chữ giữ nguyên văn PO (khue/mua-sam-review); trạng thái đơn/vé theo ID-CONVENTIONS §2. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import QRCode from "qrcode";
import { Bell, CalendarDays, Check, CheckCircle2, ChevronRight, Clock3, CreditCard, GLYPH, QrCode, Sparkles, Ticket, TicketPercent, Wallet } from "./icons";
import { Button } from "@vinclub/components/ui/button";
import { IconButton } from "@core/components/ui/icon-button";
import { Toggle } from "@vinclub/components/ui/toggle";
import { Radio } from "@vinclub/components/ui/radio";
import { TextField } from "@vinclub/components/ui/text-field";
import { Chip } from "@vinclub/components/ui/chip";
import { ImageFrame } from "@vinclub/components/ui/image-frame";
import { Screen, Section, Link, StateArt, InfoRows, formatMoney } from "./ui";
import { Badge } from "@vinclub/components/ui/badge";
import { FeedbackState , EmptyState } from "@vinclub/components/ui/feedback-state";
import { InformMessage } from "@vinclub/components/ui/inform-message";
import { HERO_SHOW_ID, SHOWS, statusLabel, type Show } from "./shows";
import { previewDebitVPoint, readBenefitsSummary } from "../december/benefits";
import { HOT_EVENT, MAP_HEIGHT, TIER_LABEL, EVENT_VOUCHERS, bestSeats, takenSeats, zoneStatus, type EventVoucher, type Zone } from "./venue";
import "./tickets.css";

type Step = "queue" | "zones" | "seats" | "cart" | "voucher" | "payment" | "success" | "orders" | "order" | "notifications";
export type Entry = "zones" | "orders" | "notifications";
type Order = { id: string; kind: "ticket" | "bundle"; title: string; amount: number; created: string; date: string; quantity: number; zone: string; name: string; email: string; phone: string; payment: string; code: string; status: "confirmed" | "cancel_requested"; audience?: string; components?: unknown[]; points?: number; seats?: string[]; voucher?: { code: string; discount: number }; subtotal?: number; venue?: string; time?: string; eventId?: string; when?: string; preCheckin?: string };
type Notice = { id: string; title: string; sub: string; at: string; read: boolean; kind: "ticket" | "queue" | "reminder" | "booking" };

const STORE_KEY = "vinclub:dec2026:commerce:v1";
const LEDGER_KEY = "vinclub:december:payment-ledger:v1";
const NOTICE_KEY = "vinclub:experience:notifications:v1";
const QUEUE_KEY = "vinclub:experience:queue-admitted:v1";
const VND_PER_POINT = 10;
const LOW_BALANCE = "Số dư ví chưa đủ. Bạn có thể nạp thêm trong Tiện ích rồi quay lại.";
const LOW_BALANCE_SAMPLE = 1250000;
const ACCOUNT = { name: "Nguyễn Minh", phone: "0912345678", email: "minh@vinclub.vn" };
const TIER_ORDER = ["Thành viên", "Bạc", "Vàng", "Bạch Kim", "Kim Cương", "Nhân viên"];
const fmtPts = (v: number) => v.toLocaleString("vi-VN");
const dateLabel = (v: string) => { const [y, m, d] = v.split("-"); return `${d}/${m}/${y}`; };
const readOrders = (): Order[] => { try { const s = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); return s?.version === 1 && Array.isArray(s.orders) ? s.orders : []; } catch { return []; } };
const writeOrders = (orders: Order[]) => { try { localStorage.setItem(STORE_KEY, JSON.stringify({ version: 1, orders })); window.dispatchEvent(new Event("vinclub:orders-updated")); } catch { /* preview only */ } };
export const readNotices = (): Notice[] => { try { const s = JSON.parse(localStorage.getItem(NOTICE_KEY) || "null"); return Array.isArray(s) ? s : seedNotices(); } catch { return []; } };
function seedNotices(): Notice[] { const show = SHOWS.find(s => s.id === HERO_SHOW_ID)!; const seed: Notice[] = [{ id: "seed-1", kind: "reminder", title: "Lịch mở bán hội viên", sub: `${show.title} · ${show.saleOpen.label}`, at: new Date(Date.now() - 36e5).toISOString(), read: false }]; try { localStorage.setItem(NOTICE_KEY, JSON.stringify(seed)); } catch { /* ok */ } return seed; }
export function pushNotice(n: Omit<Notice, "id" | "at" | "read">) { const list = readNotices(); const item: Notice = { ...n, id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, at: new Date().toISOString(), read: false }; try { localStorage.setItem(NOTICE_KEY, JSON.stringify([item, ...list])); } catch { /* ok */ } window.dispatchEvent(new Event("vinclub:experience-notices")); }
export const unreadNotices = () => readNotices().filter(n => !n.read).length;
const markRead = () => { try { localStorage.setItem(NOTICE_KEY, JSON.stringify(readNotices().map(n => ({ ...n, read: true })))); } catch { /* ok */ } window.dispatchEvent(new Event("vinclub:experience-notices")); };
const timeAgo = (iso: string) => { const m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000)); return m < 1 ? "Vừa xong" : m < 60 ? `${m} phút trước` : m < 1440 ? `${Math.round(m / 60)} giờ trước` : `${Math.round(m / 1440)} ngày trước`; };
const readTier = () => (typeof document !== "undefined" && document.querySelector(".vk-page")?.getAttribute("data-tier")) || "Vàng";

/* QR vé: mã trên nền trắng (bo 8) nằm trong thẻ --secondary, mã chữ bên dưới (EP_ETIX.US02 AC 02). */
function QR({ code }: { code: string }) { const [src, setSrc] = useState(""); useEffect(() => { let on = true; void QRCode.toDataURL(`VINCLUB:${code}`, { width: 480, margin: 1, errorCorrectionLevel: "M" }).then(u => { if (on) setSrc(u); }).catch(() => {}); return () => { on = false; }; }, [code]); return <div className="xt-qrbox"><span className="xt-qrbox-code">{src ? <img src={src} alt={`Mã QR ${code}`} width={200} height={200}/> : <i className="xt-qrbox-skeleton"/>}</span><strong data-parity-exempt="Mã vé dạng chữ: chữ đơn cách để đọc/đối chiếu tại cổng">{code}</strong></div>; }

/* Khối dùng chung của luồng (bản local — nên gom vào ui.tsx). */
const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => <div className={`xt-card ${className}`}>{children}</div>;
const Caption = ({ children }: { children: ReactNode }) => <p className="xt-note">{children}</p>;
/* Chân màn: [đồng hồ giữ chỗ] → [dòng tóm tắt] → 1 CTA. */
function Foot({ hold, meta, children }: { hold?: ReactNode; meta?: ReactNode; children: ReactNode }) { return <div className="xt-foot">{hold}{meta}{children}</div>; }
const Meta = ({ label, value }: { label: ReactNode; value: ReactNode }) => <div className="xt-foot-meta"><span>{label}</span>{value != null && <strong>{value}</strong>}</div>;
/* Trạng thái đơn và vé (ID-CONVENTIONS §2; yêu cầu hủy: EP_ERFD.US01 AC 01). */
function ticketState(o: Order, today: string): { order: string; ticket: string } {
  const needsPre = !!SHOWS.find(s => s.id === o.eventId)?.needsPreCheckin;
  if (o.status === "cancel_requested") return { order: "Thành công", ticket: "Đã gửi yêu cầu hủy" };
  if (o.date < today) return { order: "Thành công", ticket: "Hết hiệu lực" };
  return needsPre && !o.preCheckin ? { order: "Thành công", ticket: "Chưa lấy QR" } : { order: "Thành công", ticket: "Đã lấy QR" };
}

/* Draft deep link (Design Engine "Draft Mua sắm"): ?shop=<bước>:<sự kiện>[:<khu>][:<biến thể>] mở thẳng một bước của luồng vé.
   queue:<ev>:turn · zones:<ev> · seats:<ev>:<khu>[:auto] · cart:<ev>:<khu>[:voucher|:hold-45] · ticket-voucher:<ev>[:selected|:code-error]
   pay:<ev>[:points|:low-balance] · result:<ev> · orders:seeded|past · order:<ev>[:pre|:cancel-requested]
   Chỉ áp cho lần mở luồng đầu tiên sau khi tải trang; không có ?shop= thì luồng chạy như cũ. Đơn mẫu chỉ nằm trong bộ nhớ. */
type Preset = { step: Step; zone?: string; auto?: boolean; voucher?: boolean; holdSeconds?: number; codeError?: boolean; points?: boolean; lowBalance?: boolean; done?: boolean; orders?: Order[]; orderId?: string; filter?: "past" };
const PRESET_ZONE = "VIP A";
let presetAt = 0;
function sampleOrder(showId: string, n: number, extra: Partial<Order> = {}): Order | null {
  const fe = resolveFlowEvent(showId); const zone = fe?.zones.find(z => z.id === PRESET_ZONE);
  if (!fe || !zone) return null;
  const seats = bestSeats(zone, 2, takenSeats(zone));
  return { id: `VC10000080${n}`, kind: "ticket", title: fe.title, amount: zone.price * 2, subtotal: zone.price * 2, created: "2026-11-10T02:00:00.000Z", date: fe.date, time: fe.time, venue: fe.venue, eventId: fe.id, when: fe.when, quantity: 2, zone: zone.id, seats, name: ACCOUNT.name, email: ACCOUNT.email, phone: ACCOUNT.phone, payment: "VinPay", code: `VE-2611080${n}`, status: "confirmed", components: [], ...extra };
}
function takePreset(): Preset | null {
  if (typeof window === "undefined" || (presetAt && Date.now() - presetAt > 1500)) return null;
  const raw = new URLSearchParams(window.location.search).get("shop"); if (!raw) return null;
  const [kind, id = HERO_SHOW_ID, ...rest] = raw.split(":"); const mod = rest[rest.length - 1];
  const zone = rest[0] || PRESET_ZONE;
  let p: Preset | null = null;
  if (kind === "queue") p = { step: "queue", done: mod === "turn" };
  else if (kind === "zones") p = { step: "zones" };
  else if (kind === "seats") p = { step: "seats", zone, auto: mod === "auto" };
  else if (kind === "cart") p = { step: "cart", zone, voucher: mod === "voucher", holdSeconds: mod === "hold-45" ? 45 : undefined };
  else if (kind === "ticket-voucher") p = { step: "voucher", zone: PRESET_ZONE, voucher: mod === "selected", codeError: mod === "code-error" };
  else if (kind === "pay") p = { step: "payment", zone: PRESET_ZONE, points: mod === "points", lowBalance: mod === "low-balance" };
  else if (kind === "result") { const o = sampleOrder(id, 1); if (o) p = { step: "success", orders: [o], orderId: o.id }; }
  else if (kind === "orders") { const list = [sampleOrder("gda", 2), sampleOrder(HERO_SHOW_ID, 1), id === "past" ? sampleOrder(HERO_SHOW_ID, 3, { status: "cancel_requested" }) : null].filter((o): o is Order => !!o); p = { step: "orders", orders: list, filter: id === "past" ? "past" : undefined }; }
  else if (kind === "order") { const o = sampleOrder(id, id === "gda" ? 2 : 1, mod === "pre" ? { preCheckin: "2026-11-10T02:30:00.000Z" } : mod === "cancel-requested" ? { status: "cancel_requested" } : {}); if (o) p = { step: "order", orders: [o], orderId: o.id }; }
  if (p) presetAt ||= Date.now();
  return p;
}

export type FlowEvent = typeof HOT_EVENT & { when: string; show: Show };
/* Sự kiện thật (SHOWS) phủ lên fixture sơ đồ chỗ: tên, ảnh, địa điểm, nhãn ngày/đợt từ dữ liệu thật; khu vực/giá/ngày ISO giữ của fixture (minh họa). */
export function resolveFlowEvent(showId?: string): FlowEvent | null {
  // Missing id and the legacy fixture id keep the existing 8Wonder entry point.
  const id = showId === undefined || showId === HOT_EVENT.id ? HERO_SHOW_ID : showId;
  const show = SHOWS.find(s => s.id === id);
  if (!show || show.fixtureId !== HOT_EVENT.id) return null;
  return { ...HOT_EVENT, id: show.id, title: show.title, short: show.title, image: show.image, city: show.city ?? "Thành phố chưa cập nhật", venue: show.venue ?? "Địa điểm chưa cập nhật", onSale: statusLabel(show), description: show.description ?? "Chi tiết sự kiện chưa cập nhật.", when: show.happens.label, show };
}

export function ExperienceTicketFlow({ entry, onClose, showId }: { entry: Entry; onClose: () => void; showId?: string }) {
  const ev = useMemo(() => resolveFlowEvent(showId), [showId]);
  if (!ev) return <div className="xt-flow vk-release-open"><Screen title="Sự kiện chưa khả dụng" onBack={onClose}><Section><FeedbackState icon={<StateArt name="events" />} title="Chưa thể mở luồng vé" description="Không tìm thấy sự kiện hoặc sự kiện chưa có sơ đồ vé." actionLabel="Quay lại" actionProps={{ onClick: onClose }} /></Section></Screen></div>;
  return <TicketFlow key={`${ev.id}:${entry}`} ev={ev} entry={entry} onClose={onClose} />;
}

function TicketFlow({ entry, onClose, ev }: { entry: Entry; onClose: () => void; ev: FlowEvent }) {
  const queueKey = `${QUEUE_KEY}:${ev.id}:${ev.show.waves?.[0]?.id ?? "default"}`;
  const eventVouchers = ev.id === HERO_SHOW_ID ? EVENT_VOUCHERS : [];
  const tier = useMemo(readTier, []);
  const [step, setStep] = useState<Step>(entry === "orders" ? "orders" : entry === "notifications" ? "notifications" : "queue");
  const [admitted, setAdmitted] = useState(false);
  const [zoneId, setZoneId] = useState<string | null>(null);
  const [qty, setQty] = useState(2);
  const [seats, setSeats] = useState<string[]>([]);
  const [zoom, setZoom] = useState(1);
  const [holdUntil, setHoldUntil] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [voucher, setVoucher] = useState<EventVoucher | null>(null);
  const [code, setCode] = useState(""); const [codeError, setCodeError] = useState("");
  const [usePoints, setUsePoints] = useState(true); const [points, setPoints] = useState(0);
  const [balance, setBalance] = useState(28650000); const [payError, setPayError] = useState("");
  const [orders, setOrders] = useState<Order[]>([]); const [orderId, setOrderId] = useState<string | null>(null);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [filter, setFilter] = useState<"all" | "upcoming" | "past">("upcoming");
  const commit = useRef(false);
  const preCheckedOrder = useRef<string | null>(null);
  const preset = useRef<Preset | null>(null); const [turn, setTurn] = useState(false);

  useEffect(() => { setOrders(readOrders()); setNotices(readNotices()); }, []);
  useEffect(() => {
    let ready = false;
    try { ready = sessionStorage.getItem(queueKey) === "1"; } catch { /* Keep the queue when storage is unavailable. */ }
    setAdmitted(ready);
    if (entry === "zones") setStep(ready ? "zones" : "queue");
  }, [queueKey, entry]);
  /* eslint-disable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps -- ?shop= is only readable after mount; runs after the entry effect so its step wins */
  useEffect(() => {
    const p = takePreset(); preset.current = p; if (!p) return;
    const z = p.zone ? ev.zones.find(x => x.id === p.zone) : undefined;
    if (p.step !== "queue") setAdmitted(true); else setTurn(!!p.done);
    if (z) { setZoneId(z.id); if (z.kind === "seated" && (p.auto || p.step !== "seats")) setSeats(bestSeats(z, qty, takenSeats(z))); }
    if (z && p.step !== "seats") setHoldUntil(Date.now() + (p.holdSeconds ? p.holdSeconds * 1000 : ev.holdMinutes * 60000));
    if (p.voucher && eventVouchers[0]) setVoucher(eventVouchers[0]);
    if (p.codeError) { setCode("SAI"); applyCode("SAI"); }
    if (p.orders) { const ids = new Set(p.orders.map(o => o.id)); setOrders([...p.orders, ...readOrders().filter(o => !ids.has(o.id))]); }
    if (p.orderId) setOrderId(p.orderId);
    if (p.filter) setFilter(p.filter);
    setStep(p.step);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
  useEffect(() => { if (step === "zones" && !admitted) setStep("queue"); }, [step, admitted]);
  useEffect(() => { const t = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(t); }, []);
  useEffect(() => { if (step === "payment") { try { const l = JSON.parse(localStorage.getItem(LEDGER_KEY) || "null"); if (typeof l?.balance === "number") setBalance(l.balance); } catch { /* keep default */ } try { setPoints(readBenefitsSummary().points); } catch { setPoints(0); }
    /* ?shop=pay:…:points|low-balance — đủ VPoint trả hết / ví không đủ (dữ liệu mẫu, chỉ trong bộ nhớ). */
    const p = preset.current; if (p?.points) setPoints(current => current + Math.ceil(amount / VND_PER_POINT)); if (p?.lowBalance) { setBalance(LOW_BALANCE_SAMPLE); setPayError(LOW_BALANCE); window.setTimeout(() => { /* chỉ cuộn khung màn, không kéo trang Home phía sau (scrollIntoView cuộn cả tổ tiên) */ const el = document.querySelector(".xt-payment-error"); const c = el?.closest(".xs-content"); if (el && c) c.scrollTop += el.getBoundingClientRect().top - c.getBoundingClientRect().top - c.clientHeight / 2; }, 300); } } }, [step]);
  useEffect(() => { if (step === "notifications") { markRead(); setNotices(readNotices()); } }, [step]);

  const zone = ev.zones.find(z => z.id === zoneId) || null;
  const taken = useMemo(() => zone ? takenSeats(zone) : new Set<string>(), [zone]);
  const subtotal = zone ? zone.price * qty : 0;
  const discount = useMemo(() => { if (!voucher || !zone) return 0; if (voucher.type === "percent") return Math.min(voucher.cap, Math.round(subtotal * voucher.value / 100)); if (voucher.type === "fixed") return qty >= (voucher.minQty || 1) ? voucher.value : 0; return 0; }, [voucher, zone, subtotal, qty]);
  const amount = Math.max(0, subtotal - discount);
  const pointsUsed = usePoints ? Math.min(points, Math.floor(amount / VND_PER_POINT)) : 0;
  const pointsValue = pointsUsed * VND_PER_POINT; const cashDue = amount - pointsValue;
  const holdLeft = holdUntil ? Math.max(0, Math.round((holdUntil - now) / 1000)) : null;
  const holdLabel = holdLeft === null ? "" : `${String(Math.floor(holdLeft / 60)).padStart(2, "0")}:${String(holdLeft % 60).padStart(2, "0")}`;
  const holdExpired = holdUntil !== null && holdLeft === 0;
  useEffect(() => { if (holdExpired && ["cart", "voucher", "payment"].includes(step)) { setHoldUntil(null); setSeats([]); setStep("zones"); pushNotice({ kind: "queue", title: "Hết thời gian giữ ghế", sub: `${ev.short} · ghế đã được trả lại, bạn có thể chọn lại.` }); } }, [holdExpired, step, ev.short]);

  const pickZone = (z: Zone) => { if (zoneStatus(z) === "sold") return; setZoneId(z.id); setSeats([]); setVoucher(null); if (z.kind === "seated") setStep("seats"); else { setHoldUntil(Date.now() + ev.holdMinutes * 60000); setStep("cart"); } };
  const toggleSeat = (id: string) => { if (taken.has(id)) return; setSeats(s => s.includes(id) ? s.filter(x => x !== id) : s.length >= qty ? [...s.slice(1), id] : [...s, id]); };
  const autoPick = () => { if (zone) setSeats(bestSeats(zone, qty, taken)); };
  const adjacent = seats.length >= 2 && seats.every((s, i, a) => i === 0 || (s[0] === a[i - 1][0] && Math.abs(parseInt(s.slice(1)) - parseInt(a[i - 1].slice(1))) === 1));
  const toCart = () => { setHoldUntil(Date.now() + ev.holdMinutes * 60000); setStep("cart"); };
  const applyCode = (c: string) => { const v = eventVouchers.find(x => x.code === c.trim().toUpperCase()); if (!v) { setCodeError("Mã không hợp lệ hoặc đã hết hạn."); return; } if (v.minTier && TIER_ORDER.indexOf(tier) < TIER_ORDER.indexOf(v.minTier)) { setCodeError(`Ưu đãi dành cho hạng ${v.minTier} trở lên.`); return; } if (v.minQty && qty < v.minQty) { setCodeError(`Áp dụng khi mua từ ${v.minQty} vé.`); return; } setVoucher(v); setCodeError(""); setStep("cart"); };

  const pay = () => {
    if (commit.current || !zone) return;
    if (!holdUntil || holdUntil <= Date.now()) {
      setHoldUntil(null); setSeats([]); setStep("zones");
      pushNotice({ kind: "queue", title: "Hết thời gian giữ ghế", sub: `${ev.short} · vui lòng chọn lại trước khi thanh toán.` });
      return;
    }
    commit.current = true;
    const stamp = Date.now(); const id = `VC${String(stamp).slice(-9)}`;
    try {
      const raw = localStorage.getItem(LEDGER_KEY);
      const ledger = raw ? JSON.parse(raw) : { balance: 28650000, linked: true, transactions: [], bills: [] };
      if (ledger.balance < cashDue) { setPayError(LOW_BALANCE); commit.current = false; return; }
      if (pointsUsed > 0) previewDebitVPoint(pointsUsed, `Vé · ${ev.short}`, `${qty} vé ${zone.id}${seats.length ? ` · ghế ${seats.join(", ")}` : ""}`);
      if (cashDue > 0) { const next = { ...ledger, balance: ledger.balance - cashDue, transactions: [{ id, title: `Vé · ${ev.short}`, amount: cashDue, kind: "payment", at: new Date(stamp).toISOString(), source: "Ví VinPay", detail: `Đơn ${id} · ${qty} vé ${zone.id}` }, ...ledger.transactions] }; localStorage.setItem(LEDGER_KEY, JSON.stringify(next)); setBalance(next.balance); window.dispatchEvent(new CustomEvent("vinclub:wallet-change", { detail: { balance: next.balance } })); }
    } catch { setPayError("Chưa thể lưu giao dịch. Vui lòng thử lại."); commit.current = false; return; }
    const created: Order = { id, kind: "ticket", title: ev.title, amount, subtotal, created: new Date(stamp).toISOString(), date: ev.date, time: ev.time, venue: ev.venue, eventId: ev.id, when: ev.when, quantity: qty, zone: zone.id, seats: seats.length ? seats : undefined, name: ACCOUNT.name, email: ACCOUNT.email, phone: ACCOUNT.phone, payment: amount === 0 ? "Miễn phí" : pointsUsed > 0 && cashDue > 0 ? "VPoint + VinPay" : pointsUsed > 0 ? "VPoint" : "VinPay", points: pointsUsed || undefined, voucher: voucher && discount ? { code: voucher.code, discount } : undefined, code: `VE-${String(stamp).slice(-8)}`, status: "confirmed", components: [] };
    const next = [created, ...readOrders()]; writeOrders(next); setOrders(next); setOrderId(id); setHoldUntil(null);
    pushNotice({ kind: "ticket", title: "Đặt vé thành công", sub: `${ev.short} · ${qty} vé ${zone.id}${seats.length ? ` · ghế ${seats.join(", ")}` : ""} · mã ${created.code}` });
    pushNotice({ kind: "reminder", title: "Nhắc lịch: 24 giờ trước sự kiện", sub: `${ev.when} · ${ev.venue} — chúng tôi sẽ nhắc bạn trước 1 ngày.` });
    setStep("success");
  };
  const order = orders.find(o => o.id === orderId);
  const back = () => { if (step === "zones" || step === "orders" || step === "notifications" || step === "queue") onClose(); else if (step === "seats") setStep("zones"); else if (step === "cart") setStep(zone?.kind === "seated" ? "seats" : "zones"); else if (step === "voucher") setStep("cart"); else if (step === "payment") setStep("cart"); else if (step === "order") setStep("orders"); else setStep("zones"); };
  /* Đồng hồ giữ chỗ ngay trên CTA (EP_ESEL.US03 AC 02, 08): dưới 60 giây đổi kiểu cảnh báo và nêu ghế sẽ được trả lại. */
  const holdWarn = holdLeft !== null && holdLeft < 60;
  const holdBar = holdLeft !== null && holdLeft > 0 ? <div className={`xt-holdbar${holdWarn ? " is-warn" : ""}`} role="timer" aria-label={`Thời gian giữ chỗ còn ${holdLabel}`}><Clock3 size={18}/><span>{holdWarn ? "Sắp hết giờ giữ: ghế sẽ được trả lại và bạn phải xếp hàng lại." : "Ghế đang được giữ cho bạn."}</span><b>{holdLabel}</b></div> : undefined;
  /* vk-release-open: observer "vinpay:flow" ở events.tsx ẩn thanh tab Home khi luồng vé mở (overlay .vl-overlay không nằm trong danh sách của nó). */
  const wrap = (node: ReactNode) => <div className="xt-flow vk-release-open">{node}</div>;
  const today = new Date().toISOString().slice(0, 10);

  /* ---------- Phòng chờ ---------- */
  if (step === "queue") return wrap(<WaitingRoom ev={ev} tier={tier} initialDone={turn} onAdmit={() => { try { sessionStorage.setItem(queueKey, "1"); } catch { /* ok */ } setAdmitted(true); pushNotice({ kind: "queue", title: "Đến lượt bạn", sub: `${ev.short} · bạn có ${ev.holdMinutes} phút để chọn và thanh toán.` }); setStep("zones"); }} onClose={onClose}/>);

  /* ---------- Chọn khu vực ---------- */
  if (step === "zones") return wrap(<Screen title="Chọn khu vực" onBack={back} right={<Link onClick={() => setStep("orders")}>Vé của tôi</Link>}
    footer={<Foot meta={<Meta label={zone ? zone.id : `Chạm một khu vực còn vé · giữ chỗ ${ev.holdMinutes} phút`} value={zone ? formatMoney(zone.price * qty) : null}/>}><Button variant="primary" size="48" className="w-full" onClick={() => { const best = ev.zones.filter(z => zoneStatus(z) !== "sold" && z.kind === "seated").sort((a, b) => b.price - a.price)[0]; if (best) { setZoneId(best.id); setSeats(bestSeats(best, qty, takenSeats(best))); setStep("seats"); } }}><Sparkles size={18}/>Chọn tốt nhất</Button></Foot>}>
    <Section><Card className="xt-qty-card"><span className="xt-qty-copy"><strong>Số lượng</strong><small>Tối đa {ev.maxPerAccount} vé / tài khoản</small></span><span className="xt-stepper"><IconButton icon={GLYPH.minus} label="Giảm" shape="circle" tone="default" disabled={qty <= 1} onClick={() => setQty(q => q - 1)} /><b aria-live="polite">{qty}</b><IconButton icon={GLYPH.plus} label="Tăng" shape="circle" tone="default" disabled={qty >= ev.maxPerAccount} onClick={() => setQty(q => q + 1)} /></span></Card></Section>
    <Section>
      <Card className="xt-map-wrap"><span className="xt-zoom" data-align-exempt="Nút thu/phóng sơ đồ neo góc phải trên của thẻ sơ đồ"><IconButton icon={GLYPH.zoomOut} label="Thu nhỏ" tone="default" disabled={zoom <= 1} onClick={() => setZoom(z => Math.max(1, z - 0.5))} /><IconButton icon={GLYPH.zoomIn} label="Phóng to" tone="default" disabled={zoom >= 2.5} onClick={() => setZoom(z => Math.min(2.5, z + 0.5))} /></span><div className="xt-stage">SÂN KHẤU</div>
        <div className="xt-map-scroll" data-parity-exempt="Sơ đồ khu vực: màu theo hạng vé là dữ liệu"><svg className="xt-map" viewBox={`0 0 390 ${MAP_HEIGHT}`} style={{ width: `${100 * zoom}%` }} role="group" aria-label="Sơ đồ khu vực">
          {ev.zones.map(z => { const st = zoneStatus(z); const vertical = z.h > z.w; const sel = zoneId === z.id;
            /* Vòng 3 §5: không cầu vồng — 1 tông trung tính, trạng thái bằng độ đậm (còn đậm · sắp hết nhạt · hết mờ) + nhãn; accent duy nhất = khu đang chọn. */
            const fill = sel ? "var(--xt-pick)" : st === "sold" ? "var(--xt-sold)" : st === "low" ? "var(--xt-low-fill)" : "var(--xt-ok)"; const tc = sel ? "var(--background)" : st === "sold" ? "var(--xt-sold-ink)" : "var(--foreground)"; const flag = st === "sold" ? "HẾT VÉ" : st === "low" ? "SẮP HẾT" : "";
            return <g key={z.id} role="button" aria-label={`${z.id} · ${st === "sold" ? "hết vé" : `${formatMoney(z.price)}, còn ${z.remaining}`}`} aria-disabled={st === "sold"} className={`xt-zone ${st === "sold" ? "xt-zone-sold" : ""}`} onClick={() => pickZone(z)} tabIndex={st === "sold" ? -1 : 0} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pickZone(z); } }}>
              <rect x={z.x} y={z.y} width={z.w} height={z.h} rx={8} style={{ fill }}/>
              {vertical ? <text transform={`translate(${z.x + z.w / 2 + 4} ${z.y + z.h / 2}) rotate(-90)`} fontSize={11} fontWeight={600} style={{ fill: tc }} textAnchor="middle">{flag ? `${z.id} · ${flag}` : z.id}</text> : <><text x={z.x + z.w / 2} y={z.y + z.h / 2 + (z.note || flag ? -2 : 4)} fontSize={12} fontWeight={600} style={{ fill: tc }} textAnchor="middle">{z.id}</text>{(flag || z.note) && <text x={z.x + z.w / 2} y={z.y + z.h / 2 + 13} fontSize={10} fontWeight={flag ? 600 : 400} letterSpacing={flag ? 0.8 : 0} style={{ fill: tc }} textAnchor="middle">{flag ? (z.note && z.h >= 56 ? `${flag} · ${z.note}` : flag) : z.note}</text>}</>}
            </g>; })}
        </svg></div>
        <div className="xt-legend" data-align-exempt="Chú giải: ô màu 16px là ink ở inset 12, chữ đứng sau ô màu" data-parity-exempt="Chú giải màu của sơ đồ (dữ liệu)"><span><i className="xt-lg-ok"/>Còn vé</span><span><i className="xt-lg-low"/>Sắp hết</span><span><i className="xt-lg-sold"/>Hết vé</span><span><i className="xt-lg-pick"/>Đang chọn</span></div>
      </Card>
    </Section>
    <Section title="Giá theo khu vực"><Card className="xt-list">{(["VVIP", "VIP", "PREMIUM", "GA", "CAT"] as const).map(t => { const zs = ev.zones.filter(z => z.tier === t); const prices = Array.from(new Set(zs.map(z => z.price))).sort((a, b) => b - a); const left = zs.reduce((a, z) => a + z.remaining, 0); return <div key={t} className="xt-tier"><span><strong>{TIER_LABEL[t]}</strong><small>{left ? `Còn ${fmtPts(left)} ${t === "GA" ? "chỗ" : "ghế"}` : "Hết vé"}</small></span><b>{prices.map(p => formatMoney(p)).join(" / ")}</b></div>; })}</Card><Caption>Sơ đồ, số chỗ và giá 1,5–8 triệu ₫ là minh họa. Khu GA chọn khu và số lượng, không chọn ghế.</Caption></Section>
  </Screen>);

  /* ---------- Chọn ghế ---------- */
  if (step === "seats" && zone && zone.rows && zone.cols) {
    const rows = zone.rows, cols = zone.cols; const gap = cols > 12 ? 1 : 0; /* Ô ghế 24px + khe 4 (vùng chạm ≥ 24px, rà chéo 2026-11-12 MK §5); khu rộng thì cuộn ngang trong thẻ sơ đồ. */ const cell = 28;
    const w = (cols + gap) * cell + 30, h = rows.length * cell + 10;
    return wrap(<Screen title={`${zone.id} · Chọn ghế`} onBack={back} right={<Button variant="secondary" size="32" onClick={autoPick}><Sparkles size={16}/>Chọn giúp tôi</Button>}
      footer={<Foot meta={<Meta label={seats.length ? `${seats.length}/${qty} ghế · ${zone.id}` : `Chọn ${qty} ghế`} value={seats.length ? formatMoney(zone.price * seats.length) : null}/>}><Button variant="primary" size="48" className="w-full" disabled={seats.length !== qty} onClick={toCart}>Tiếp tục</Button></Foot>}>
      <Section><Card className="xt-map-wrap"><div className="xt-stage">SÂN KHẤU</div>
        <div className="xt-seat-scroll" data-parity-exempt="Lưới ghế: màu theo hạng vé/trạng thái là dữ liệu"><svg className="xt-seats" viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="group" aria-label={`Ghế ${zone.id}`}>
          {rows.map((r, ri) => <g key={r}>
            <text x={8} y={ri * cell + cell * 0.7} fontSize={10} style={{ fill: "var(--xt-sold-ink)" }} textAnchor="middle">{r}</text>
            {Array.from({ length: cols }, (_, i) => i + 1).map(c => { const id = `${r}${c}`; const x = 16 + (c - 1) * cell + (gap && c > cols / 2 ? cell : 0); const y = ri * cell; const isTaken = taken.has(id); const sel = seats.includes(id);
              return <g key={id} role="checkbox" aria-checked={sel} aria-disabled={isTaken} aria-label={`Ghế ${id}${isTaken ? " đã bán" : ""}`} tabIndex={isTaken ? -1 : 0} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleSeat(id); } }} onClick={() => toggleSeat(id)} className={isTaken ? "xt-seat-taken" : "xt-seat"}><rect x={x} y={y} width={cell - 4} height={cell - 4} rx={4} style={{ fill: sel ? "var(--xt-pick)" : isTaken ? "var(--xt-seat-taken)" : "var(--xt-seat)" }}/>{sel && <path d={`M${x + cell * 0.22} ${y + cell * 0.42} l${cell * 0.14} ${cell * 0.14} l${cell * 0.28} -${cell * 0.32}`} style={{ stroke: "var(--background)" }} strokeWidth={1.6} fill="none"/>}</g>; })}
          </g>)}
        </svg></div>
        <div className="xt-legend" data-align-exempt="Chú giải: ô màu 16px là ink ở inset 12, chữ đứng sau ô màu" data-parity-exempt="Chú giải màu của sơ đồ (dữ liệu)"><span><i className="xt-lg-seat"/>Còn trống</span><span><i className="xt-lg-taken"/>Đã bán / đang giữ</span><span><i className="xt-lg-pick"/>Bạn chọn</span></div>
      </Card></Section>
      <Section title="Ghế đã chọn" action={seats.length === qty && qty > 1 ? <Badge variant="default">{adjacent ? <><Check size={14}/>Ghế cạnh nhau</> : "Ghế không liền kề"}</Badge> : undefined}>
        {seats.length ? <div className="xt-picked">{seats.map(s => <Chip key={s} size="md" selected onClose={() => toggleSeat(s)} onPress={() => toggleSeat(s)}>{zone.id} · {s}</Chip>)}</div> : <Card><p className="xt-card-text">Chạm vào ghế trên sơ đồ, hoặc bấm &quot;Chọn giúp tôi&quot; để lấy {qty} ghế cạnh nhau gần sân khấu nhất.</p></Card>}
        <Caption>{formatMoney(zone.price)} / ghế · còn {zone.remaining} ghế · ghế được giữ {ev.holdMinutes}:00 phút sau khi bấm Tiếp tục · tối đa {ev.maxPerAccount} vé/tài khoản trong presale.</Caption></Section>
    </Screen>);
  }

  /* ---------- Giỏ vé ---------- (tổng tiền 1 lần, cuối khối vé; vòng 3: gộp khối "Tóm tắt" 1 dòng vào khối vé — user-decisions) */
  if (step === "cart" && zone) return wrap(<Screen title="Giỏ vé" onBack={back}
    footer={<Foot hold={holdBar}><Button variant="primary" size="48" className="w-full" onClick={() => setStep("payment")}>Thanh toán</Button></Foot>}>
    <Section><InfoRows head={<div className="xt-event"><ImageFrame src={ev.image} alt="" className="xt-event-art"/><span><small>{ev.category} · {ev.city}</small><strong>{ev.title}</strong><em>{ev.when} · {ev.venue}</em></span></div>} items={[
      { label: "Vé", value: `${qty} × ${zone.id}` },
      { label: "Ghế", value: zone.kind === "seated" ? seats.join(", ") : "Khu đứng · vào cửa theo khu" },
      !!zone.perks && { label: "Quyền lợi kèm theo", value: zone.perks },
      discount > 0 && { label: "Tạm tính", value: formatMoney(subtotal) },
      discount > 0 && { label: `Voucher ${voucher?.code}`, value: `−${formatMoney(discount)}` },
      { label: "Tổng cộng", value: formatMoney(amount), strong: true },
    ]}/></Section>
    {eventVouchers.length > 0 && <Section title="Voucher & ưu đãi"><Button variant="secondary" className="xt-row-card" onClick={() => setStep("voucher")}><TicketPercent size={24}/><span><strong>{voucher ? voucher.title : "Chọn voucher hoặc nhập mã"}</strong><small>{voucher ? `${voucher.code} · −${formatMoney(discount)}` : "Ưu đãi hội viên, mã sự kiện"}</small></span><ChevronRight size={20} className="xt-chev"/></Button></Section>}
    <Section title="Người nhận vé"><InfoRows items={[{ label: "Họ tên", value: ACCOUNT.name }, { label: "Số điện thoại", value: ACCOUNT.phone }, { label: "Email", value: ACCOUNT.email }]}/><Caption>Hết thời gian giữ, ghế được trả lại cho người khác. Không đổi/hoàn sau khi phát hành vé, trừ khi sự kiện hủy.</Caption></Section>
  </Screen>);

  /* ---------- Voucher ---------- */
  if (step === "voucher" && zone) return wrap(<Screen title="Voucher & ưu đãi" onBack={back} footer={<Foot hold={holdBar}><Button variant="primary" size="48" className="w-full" onClick={() => setStep("cart")}>{voucher ? `Áp dụng ${voucher.code}` : "Không dùng voucher"}</Button></Foot>}>
    <Section><div className="xt-code"><TextField aria-label="Mã ưu đãi" label="Nhập mã ưu đãi" value={code} onChange={e => { setCode(e.target.value.toUpperCase()); setCodeError(""); }} error={codeError || undefined}/><Button variant="secondary" size="48" disabled={!code.trim()} onClick={() => applyCode(code)}>Áp dụng</Button></div></Section>
    <Section title="Dành cho bạn"><div className="xt-stack">{eventVouchers.map(v => { const tierLocked = !!v.minTier && TIER_ORDER.indexOf(tier) < TIER_ORDER.indexOf(v.minTier); const locked = tierLocked || (!!v.minQty && qty < v.minQty); const est = v.type === "percent" ? Math.min(v.cap, Math.round(subtotal * v.value / 100)) : v.type === "fixed" ? v.value : 0; const on = voucher?.code === v.code; return <Button key={v.code} variant="secondary" className="xt-pick-card" aria-pressed={on} disabled={locked} onClick={() => { setVoucher(on ? null : v); setCodeError(""); }}><span className="xt-pick-copy"><small>{v.code}</small><strong>{v.title}</strong><em>{v.detail}</em>{locked ? <Badge variant="default">{tierLocked ? `Hạng ${v.minTier} trở lên` : `Mua từ ${v.minQty} vé`}</Badge> : <b>{est ? `−${formatMoney(est)}` : "Không giảm giá"}</b>}</span><span className="xt-pick-end">{on ? <CheckCircle2 size={24}/> : <TicketPercent size={24}/>}</span></Button>; })}</div><Caption>Mỗi đơn dùng một voucher. Voucher theo hạng xét theo hạng VinClub hiện tại ({tier}).</Caption></Section>
  </Screen>);

  /* ---------- Thanh toán ---------- */
  /* Số dư ví không đủ phần phải trả (EP_EPAY.US03 Corner Case): không tạo giao dịch, App báo lý do, khoá CTA tới khi khách đổi cách trả (vd. bật VPoint). */
  const insufficient = cashDue > 0 && balance < cashDue;
  /* Vòng 3 (từng màn): 1 khối "Tổng" lớn chứa cả phép tính (tổng → voucher → VPoint → còn phải trả), 1 khối nguồn tiền dạng radio list
     (VPoint là dòng bật/tắt trong cùng danh sách, chi tiết điểm gom vào 1 dòng phụ); không còn khối "Tóm tắt" lặp số. */
  const maxPoints = Math.floor(amount / VND_PER_POINT);
  if (step === "payment" && zone) return wrap(<Screen title="Thanh toán" onBack={back} footer={<Foot hold={holdBar}><Button variant="primary" size="48" className="w-full" disabled={insufficient} onClick={pay}>{cashDue === 0 ? `Thanh toán bằng ${fmtPts(pointsUsed)} VPoint` : `Thanh toán · ${formatMoney(cashDue)}`}</Button></Foot>}>
    <Section><InfoRows className="xt-total" head={<div className="xt-total-head"><small>Tổng tiền vé</small><strong>{formatMoney(amount)}</strong><em>{qty} vé · {zone.id}{seats.length ? ` · ghế ${seats.join(", ")}` : ""}</em></div>} items={[
      discount > 0 && { label: "Tạm tính", value: formatMoney(subtotal) },
      discount > 0 && { label: `Voucher ${voucher?.code}`, value: `−${formatMoney(discount)}` },
      pointsUsed > 0 && { label: "VPoint khấu trừ", value: `−${formatMoney(pointsValue)}` },
      (discount > 0 || pointsUsed > 0) && { label: "Còn phải trả", value: formatMoney(cashDue), strong: true },
    ]}/></Section>
    <Section title="Phương thức thanh toán"><div className="xt-src" role="group" aria-label="Nguồn tiền">
      <div className="xt-src-row"><span className="xt-src-icon"><Sparkles size={22}/></span><span className="xt-src-copy"><strong>Dùng VPoint</strong><em>{usePoints && pointsUsed > 0 ? `Dùng ${fmtPts(pointsUsed)} · còn lại ${fmtPts(points - pointsUsed)}` : `${fmtPts(points)} VPoint khả dụng`}</em></span><Toggle aria-label="Dùng VPoint" checked={usePoints} onChange={setUsePoints}/></div>
      {cashDue > 0 && <div role="radiogroup" aria-label={pointsUsed > 0 ? "Thanh toán phần còn lại" : "Phương thức thanh toán"} className="xt-src-group">
        <div className="xt-src-row"><span className="xt-src-icon"><Wallet size={22}/></span><span className="xt-src-copy"><strong>Ví VinPay</strong><em>Số dư {formatMoney(balance)}</em></span><Radio checked aria-label="Ví VinPay"/></div>
        <div className="xt-src-row is-off"><span className="xt-src-icon"><CreditCard size={22}/></span><span className="xt-src-copy"><strong>Tài khoản ngân hàng liên kết</strong><em>Qua VinPay · thêm nguồn tiền trong Tiện ích</em></span><Radio checked={false} disabled aria-label="Tài khoản ngân hàng liên kết"/></div>
      </div>}
    </div>{(payError || insufficient) && <div className="xt-payment-error" role="alert"><p>{payError || LOW_BALANCE}</p></div>}
      <Caption>Tối đa {fmtPts(maxPoints)} VPoint cho đơn này · 1 VPoint = {formatMoney(VND_PER_POINT)} · điểm sắp hết hạn được dùng trước. Giao dịch được xác thực trên VinPay. Khi sự kiện hủy, điểm và tiền được hoàn theo chính sách.</Caption></Section>
  </Screen>);

  /* ---------- Thành công (khuôn kết quả Core Wallet: illus + tiêu đề + mô tả 1 dòng căn giữa → QR → 1 khối InfoRows → 2 CTA) ----------
     Mô tả PO dài ("Vé đã lưu…, gửi tới email… nhắc trước 24 giờ") tách thành dòng "Gửi vé tới" + "Nhắc lịch" trong khối thông tin (user-decisions). */
  if (step === "success" && order) { const needsPre = !!ev.show.needsPreCheckin; return wrap(<Screen title="Đặt vé thành công" onBack={() => setStep("orders")} header={<span className="xt-nav-gap"/>} footer={<div className="xt-cta2"><Button variant="secondary" size="48" onClick={onClose}>Đóng</Button><Button variant="primary" size="48" onClick={() => setStep("order")}>Xem vé của tôi</Button></div>}>
    <Section><div className="xt-done"><img src="/vinclub-visual/silver-gold/illus-occasion/ticket-success.webp" alt="" width={112} height={112}/><h2>Đặt vé thành công</h2><p>Hẹn gặp bạn tại {ev.short}.</p></div>
      {needsPre ? <InformMessage data-slot="inform-message" hierarchy="secondary" icon={<QrCode size={24} />} body="Sự kiện yêu cầu Pre-checkin: lấy mã QR sớm trong Vé của tôi để vào cổng nhanh hơn." /> : <Card className="xt-qr-card"><QR code={order.code}/></Card>}</Section>
    <Section><InfoRows items={[
      { label: "Vé", value: `${order.quantity} vé · ${order.zone}` },
      { label: "Ghế", value: order.seats ? order.seats.join(", ") : "Khu đứng" },
      { label: "Mã đơn", value: order.id },
      { label: "Thanh toán", value: order.payment },
      order.voucher && { label: `Voucher ${order.voucher.code}`, value: `−${formatMoney(order.voucher.discount)}` },
      !!order.points && { label: "VPoint đã dùng", value: `−${fmtPts(order.points)}` },
      { label: "Gửi vé tới", value: order.email },
      { label: "Nhắc lịch", value: "Trước 24 giờ" },
      { label: "Tổng cộng", value: formatMoney(order.amount), strong: true },
    ]}/>
      <Caption>{needsPre ? "Mã QR xuất hiện sau khi Pre-checkin. Mỗi mã dùng một lần." : "Xuất trình mã QR tại cổng. Mỗi mã dùng một lần, có thể chuyển cho người đi cùng trong Vé của tôi."}</Caption></Section>
  </Screen>); }

  /* ---------- Vé của tôi ---------- */
  if (step === "orders") {
    const list = orders.filter(o => o.kind === "ticket").filter(o => filter === "all" || (filter === "upcoming" ? o.date >= today && o.status === "confirmed" : o.date < today || o.status !== "confirmed"));
    /* Không chuông ở header (user 2026-11-12 "bỏ noti", như Hub). */
    return wrap(<Screen title="Vé của tôi" onBack={onClose}>
      <div className="xt-chips" role="group" aria-label="Lọc vé">{([["upcoming", "Sắp diễn ra"], ["past", "Đã qua / đã hủy"], ["all", "Tất cả"]] as const).map(([id, t]) => <Chip key={id} size="md" selected={filter === id} aria-pressed={filter === id} onPress={() => setFilter(id)}>{t}</Chip>)}</div>
      <Section>{list.length ? <div className="xt-stack">{list.map(o => { const show = SHOWS.find(s => s.id === o.eventId); const st = ticketState(o, today); return <Button key={o.id} variant="secondary" className="xt-ticket-card" onClick={() => { setOrderId(o.id); setStep("order"); }}>
          <ImageFrame src={show?.image ?? ev.image} alt="" className="xt-ticket-art"/>
          <span className="xt-ticket-copy"><small>{o.when ?? dateLabel(o.date)}</small><strong>{o.title}</strong><em>{o.quantity} vé · {o.zone}{o.seats ? ` · ${o.seats.join(", ")}` : ""}</em><Badge variant="default">{st.ticket}</Badge></span>
        </Button>; })}</div>
        : <EmptyState emptyKind="tickets-empty" title={filter === "upcoming" ? "Chưa có vé sắp tới" : "Không có vé nào"} description="Vé đã đặt trong Mua sắm sẽ xuất hiện ở đây." actionLabel="Khám phá sự kiện" actionProps={{ onClick: onClose }} />}</Section>
    </Screen>);
  }

  /* ---------- Chi tiết vé: QR rõ, ít chữ ---------- */
  if (step === "order" && order) {
    const orderShow = SHOWS.find(sh => sh.id === order.eventId); const needsPre = !!orderShow?.needsPreCheckin; const preDone = !!order.preCheckin; const st = ticketState(order, today);
    const doPreCheckin = () => { if (preCheckedOrder.current === order.id || order.preCheckin || order.status !== "confirmed") return; preCheckedOrder.current = order.id; const at = new Date().toISOString(); const next = orders.map(o => o.id === order.id ? { ...o, preCheckin: at } : o); writeOrders(next); setOrders(next); pushNotice({ kind: "ticket", title: "Đã lấy QR sớm", sub: `${order.title} · mã ${order.code} · xuất trình tại cổng.` }); };
    return wrap(<Screen title="Vé của tôi" onBack={() => setStep("orders")}
      footer={needsPre && !preDone && order.status === "confirmed" ? <Foot><Button variant="primary" size="48" className="w-full" onClick={doPreCheckin}><QrCode size={18} />Pre-checkin · lấy QR sớm</Button></Foot> : undefined}>
    <Section><Card className="xt-pass">
      <div className="xt-event"><ImageFrame src={orderShow?.image ?? ev.image} alt="" className="xt-event-art"/><span><small>{order.when ?? dateLabel(order.date)}</small><strong>{order.title}</strong>{order.venue && <em>{order.venue}</em>}<Badge variant="default">{st.ticket}</Badge></span></div>
      {needsPre && !preDone ? (order.status === "confirmed" && <InformMessage data-slot="inform-message" hierarchy="secondary" icon={<QrCode size={24} />} body="Pre-checkin để lấy mã QR sớm. Mã gắn với tài khoản VinClub và dùng một lần tại cổng." />) : <QR code={order.code}/>}
    </Card></Section>
    {/* 1 Badge = trạng thái vé (ID-CONVENTIONS §2); trạng thái đơn "Thành công" thành dòng phụ của Mã đơn. Pre-checkin chỉ thành dòng khi đã lấy QR (giờ lấy). */}
    <Section><InfoRows items={[
      { label: "Vé", value: `${order.quantity} vé · ${order.zone}` },
      { label: "Ghế", value: order.seats ? order.seats.join(", ") : "Khu đứng · vào cửa theo khu" },
      needsPre && preDone && { label: "Pre-checkin", value: new Date(order.preCheckin!).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }), sub: dateLabel(order.preCheckin!.slice(0, 10)) },
      { label: "Mã đơn", value: order.id, sub: st.order },
      { label: "Người nhận", value: order.name, sub: order.email },
      { label: "Thanh toán", value: order.payment },
      order.voucher && { label: `Voucher ${order.voucher.code}`, value: `−${formatMoney(order.voucher.discount)}` },
      !!order.points && { label: "VPoint đã dùng", value: `−${fmtPts(order.points)}` },
      { label: "Tổng cộng", value: formatMoney(order.amount), strong: true },
    ]}/></Section>
    <Section title={order.status === "confirmed" ? "Cần thay đổi?" : undefined}>{order.status === "confirmed" ? <Button variant="secondary" className="xt-row-card" onClick={() => { const next = orders.map(o => o.id === order.id ? { ...o, status: "cancel_requested" as const } : o); writeOrders(next); setOrders(next); pushNotice({ kind: "ticket", title: "Đã nhận yêu cầu hủy", sub: `${order.title} · mã ${order.id} · sẽ phản hồi trong 24 giờ.` }); }}><Clock3 size={24}/><span><strong>Yêu cầu hủy vé</strong><small>Theo chính sách của đơn vị tổ chức</small></span><ChevronRight size={20} className="xt-chev"/></Button>
      : <InformMessage data-slot="inform-message" hierarchy="secondary" icon={<Clock3 size={24} />} body="Điểm và tiền được hoàn sau khi xác nhận." />}<Caption>Vé gắn với tài khoản VinClub; soát vé bằng QR tại cổng.</Caption></Section>
  </Screen>); }

  /* ---------- Thông báo ---------- */
  if (step === "notifications") return wrap(<Screen title="Thông báo" onBack={onClose}>
    <Section>{notices.length ? <ul className="xt-notices">{notices.map(n => <li key={n.id} className={n.read ? "" : "is-unread"}><span className="xt-notice-icon">{n.kind === "ticket" ? <Ticket size={22}/> : n.kind === "queue" ? <Clock3 size={22}/> : n.kind === "booking" ? <CalendarDays size={22}/> : <Bell size={22}/>}</span><span className="xt-notice-copy"><strong>{n.title}</strong><small>{n.sub}</small></span><time dateTime={n.at}>{timeAgo(n.at)}</time></li>)}</ul> : <EmptyState emptyKind="notifications-empty" title="Chưa có thông báo" description="Vé, lịch hẹn và hàng đợi sẽ báo ở đây." />}</Section>
  </Screen>);

  return wrap(<Screen title="Vé của tôi" onBack={onClose}><Section><EmptyState emptyKind="search" title="Không tìm thấy nội dung." actionLabel="Về Vé của tôi" actionProps={{ onClick: () => setStep("orders") }} /></Section></Screen>);
}

/* Phòng chờ — hàng đợi ưu tiên theo hạng (mô phỏng: đếm lùi ~20 giây). */
function WaitingRoom({ ev, tier, onAdmit, onClose, initialDone = false }: { ev: FlowEvent; tier: string; onAdmit: () => void; onClose: () => void; initialDone?: boolean }) {
  const lane = ["Kim Cương", "Bạch Kim"].includes(tier) ? { name: "Làn ưu tiên cao", start: 0, note: "Hạng Kim Cương & Bạch Kim vào ngay khi mở bán." } : tier === "Vàng" ? { name: "Làn ưu tiên", start: 2140, note: "Hạng Vàng đứng trước nhóm hội viên thường." } : { name: "Làn hội viên", start: 18432, note: "Vị trí được xếp ngẫu nhiên khi mở bán, sau đó theo thứ tự." };
  const [ahead, setAhead] = useState(lane.start); const [reached, setDone] = useState(lane.start === 0); const done = reached || initialDone;
  const start = useRef(lane.start);
  useEffect(() => { if (start.current === 0) return; const t0 = Date.now(); const dur = 20000; const t = window.setInterval(() => { const p = Math.min(1, (Date.now() - t0) / dur); const eased = 1 - Math.pow(1 - p, 2); setAhead(Math.round(start.current * (1 - eased))); if (p >= 1) { setDone(true); window.clearInterval(t); } }, 250); return () => window.clearInterval(t); }, []);
  const pct = start.current ? Math.round((1 - ahead / start.current) * 100) : 100;
  const wait = Math.ceil(ahead / 900); // ~900 người/phút
  return <Screen title="Phòng chờ" onBack={onClose} footer={<Foot>{done ? <Button variant="primary" size="48" className="w-full" onClick={onAdmit}>Vào chọn vé · giữ {ev.holdMinutes} phút</Button> : <Button variant="secondary" size="48" className="w-full" onClick={onAdmit}>Bỏ qua chờ (bản demo)</Button>}</Foot>}>
    <Section><Card className="xt-queue-card">
      <div className="xt-lane"><Badge variant="default">{lane.name}</Badge><small>Hạng {tier}</small></div>
      {done ? <div className="xt-queue-done"><CheckCircle2 size={56} strokeWidth={1.5}/><strong>Đến lượt bạn</strong><p>Bạn có {ev.holdMinutes} phút để chọn ghế và thanh toán. Tối đa {ev.maxPerAccount} vé mỗi tài khoản.</p></div>
        : <><div className="xt-queue-num"><small>Số người phía trước</small><strong>{ahead.toLocaleString("vi-VN")}</strong><span>Ước tính còn {wait} phút</span></div><div className="xt-progress" role="progressbar" aria-label="Tiến trình phòng chờ" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${pct}%` }}/></div><p className="xt-card-text">Giữ màn hình này mở. Chúng tôi sẽ báo khi đến lượt — tải lại trang không làm bạn lên hàng.</p></>}
    </Card></Section>
    {ev.show.waves && <Section title="Đợt mở bán"><Card className="xt-list">{ev.show.waves.map((w, i) => <div key={w.id} className="xt-tier"><CalendarDays size={22}/><span><strong>{w.label}</strong></span><Badge variant="default">{i === 0 ? "Đợt mô phỏng" : "Sắp mở"}</Badge></div>)}</Card><Caption>{ev.show.scale ? `${ev.show.scale} · ` : ""}Đang mô phỏng hàng đợi Đợt 1 trong 20 giây; thời gian mở bán thật chưa chốt. Mỗi đợt có hàng đợi riêng.</Caption></Section>}
    <Section title="Cách xếp hàng"><Card className="xt-list">
      <div className="xt-tier"><Clock3 size={22}/><span><strong>Trước giờ mở bán</strong><small>Vào phòng chờ sớm không được ưu tiên; vị trí xếp ngẫu nhiên khi mở bán.</small></span></div>
      <div className="xt-tier"><Sparkles size={22}/><span><strong>Ưu tiên theo hạng VinClub</strong><small>Kim Cương, Bạch Kim vào trước · Vàng làn ưu tiên · Thành viên làn thường.</small></span></div>
      <div className="xt-tier"><Ticket size={22}/><span><strong>Khi đến lượt</strong><small>{`${ev.holdMinutes} phút để hoàn tất; hết giờ quay về cuối hàng.`}</small></span></div>
    </Card><Caption>{lane.note}</Caption></Section>
  </Screen>;
}
