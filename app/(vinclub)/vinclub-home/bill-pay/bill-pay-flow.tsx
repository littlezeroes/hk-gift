"use client";

/* Thanh toán hóa đơn — clone of Figma "[Handoff] VAS" 4108:14146
 * ("Kiểm tra hóa đơn đã lưu + thanh toán"). Screens: VAS Home (có / chưa có hóa đơn đã lưu),
 * Đã lưu, Chi tiết hóa đơn (Kiểm tra / Cần thanh toán), Confirm payment + các loại phí, Face ID,
 * Kết quả + Chi tiết giao dịch (thành công / đang xử lý / thất bại), Tên gợi nhớ, Xóa hóa đơn.
 * Built on VSP DLS (Header, Button, TextButton, Dialog, BottomSheet, TextField, ToastBar,
 * InformMessage, FeedbackState, FixedBottom). Bills, balances and receipts are local fixtures:
 * no biller, bank or payment API is called.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, Cancel01Icon, CancelCircleIcon, Delete02Icon, DropletIcon, Edit02Icon, Home01Icon, InformationCircleIcon, Invoice01Icon, Wifi01Icon } from "@hugeicons/core-free-icons";
import { Header } from "@vinclub/components/ui/header";
import { Button } from "@vinclub/components/ui/button";
import { TextButton } from "@vsp-dls/text-button";
import { Dialog } from "@vinclub/components/ui/dialog";
import { BottomSheet } from "@vinclub/components/ui/bottom-sheet";
import { TextField } from "@vinclub/components/ui/text-field";
import { ToastBar } from "@vinclub/components/ui/toast-bar";
import { InformMessage } from "@vinclub/components/ui/inform-message";
import { FeedbackState , EmptyState } from "@vinclub/components/ui/feedback-state";
import { FixedBottom } from "@vinclub/components/ui/fixed-bottom";
import { FaceIdOverlay } from "@core-app/(vsp)/sinhloi/activate/_faceid";
import { IconButton as CoreIconButton } from "@core/components/ui/icon-button";
import { money as vnd } from "@core/lib/money";
import { ReceiptDetailScreen, ReceiptResultScreen, type ReceiptData } from "@core-app/(vsp)/core-wallet/flows/_receipt-adapter";
import { HistoryAsset, historyStyles as hs } from "@core-app/(vsp)/core-wallet/flows/_history-parts";
import { VINPAY_GLASS_MARK } from "@core-app/(vsp)/core-wallet/_wallet-logo";
import "./bill-pay.css";

type Service = "electricity" | "water" | "internet";
type Outcome = "success" | "processing" | "failed";
type Bill = {
  id: string; service: Service; brand: string; provider: string; code: string; customer: string; customerUpper: string;
  address: [string, string]; nickname?: string; checked: boolean; debt: { label: string; amount: number }[];
  fees: { provider: number; platform: number };
};
type Txn = { id: string; billId: string; outcome: Outcome; amount: number; fee: number; at: Date; periods: string; service: Service; code: string };
type History = { title: string; at: string; amount: number; service: Service; alt?: boolean };
type Screen = { name: "home" } | { name: "saved" } | { name: "detail"; billId: string } | { name: "result"; txnId: string } | { name: "txn"; txnId: string };
type DialogKind = "ratelimit" | "nodebt" | "balance" | "delete" | null;

const SERVICE_NAME: Record<Service, string> = { electricity: "điện", water: "nước", internet: "internet" };
const BILLER_NAME: Record<Service, string> = { electricity: "Điện lực Việt Nam", water: "Cấp nước Việt Nam", internet: "Internet Việt Nam" };
const money = (n: number) => `${n.toLocaleString("vi-VN")} ₫`;
const stamp = (d: Date) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} • ${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
const RATE_LIMIT = 5;

const bill = (id: string, code: string, debt: Bill["debt"], fees: Bill["fees"]): Bill => ({
  id, service: "electricity", brand: "EVN Việt Nam", provider: "EVN Hồ Chí Minh", code, customer: "Nguyễn Văn A", customerUpper: "NGUYEN VAN A",
  address: ["245 Nguyễn Siêu", "Phường Sài Gòn, HCM"], checked: false, debt, fees,
});
/* Fixtures cover every Figma branch: fees 1 NCC / 0 / 2 / Phí thanh toán, Nợ cước = NO, Đủ số dư = NO. */
const INITIAL_BILLS: Bill[] = [
  bill("b1", "F92918218281", [{ label: "Tháng 11/2025", amount: 1200000 }, { label: "Tháng 10/2025", amount: 600000 }, { label: "Tháng 9/2025", amount: 200000 }], { provider: 5000, platform: 0 }),
  bill("b2", "F92918218282", [], { provider: 0, platform: 0 }),
  bill("b3", "F92918218283", [{ label: "Tháng 11/2025", amount: 2000000 }], { provider: 5000, platform: 5000 }),
  bill("b4", "F92918218284", [{ label: "Tháng 11/2025", amount: 2000000 }], { provider: 0, platform: 0 }),
  bill("b5", "F92918218285", [{ label: "Tháng 11/2025", amount: 18000000 }, { label: "Tháng 10/2025", amount: 6000000 }], { provider: 0, platform: 5000 }),
];
const INITIAL_HISTORY: History[] = [
  { title: "Thanh toán hóa đơn nước", at: "21:01 25/08/2024", amount: 65000, service: "water" },
  { title: "Thanh toán hóa đơn điện", at: "21:01 25/08/2024", amount: 65000, service: "electricity" },
  { title: "Thanh toán hóa đơn nước", at: "21:01 25/08/2024", amount: 65000, service: "water", alt: true },
  { title: "Thanh toán hóa đơn điện", at: "21:01 25/08/2024", amount: 65000, service: "electricity" },
  { title: "Thanh toán hóa đơn điện", at: "21:01 25/08/2024", amount: 65000, service: "electricity" },
];
const debtOf = (b: Bill) => b.debt.reduce((s, d) => s + d.amount, 0);
const feeOf = (b: Bill) => b.fees.provider + b.fees.platform;

/* ── Small building blocks (tokens from the Figma spec, see bill-pay.css) ─────────────────── */
function Glyph({ src, w, h, x, y, box = 24, mirror }: { src: string; w: number; h: number; x: number; y: number; box?: number; mirror?: boolean }) {
  return <span className="bp-glyph" style={{ width: box, height: box }} aria-hidden><img src={src} alt="" width={w} height={h} style={{ left: x, top: y, width: w, height: h, transform: mirror ? "scaleX(-1)" : undefined }} /></span>;
}
const BackIcon = () => <Glyph src="/bill-pay/result-chevron-left.svg" w={21.333} h={21.333} x={1.333} y={1.333} />;
function IconButton({ label, onClick, children, ring }: { label: string; onClick?: () => void; children: ReactNode; ring?: boolean }) {
  return <button type="button" className="bp-icon-btn" data-ring={ring || undefined} aria-label={label} onClick={onClick}>{children}</button>;
}
function ServiceIcon({ service, size }: { service: Service | "topup" | "card"; size: 32 | 24 }) {
  if (service === "water") return <HugeiconsIcon icon={DropletIcon} size={size} strokeWidth={1.5} color="currentColor" />;
  if (service === "internet") return <HugeiconsIcon icon={Wifi01Icon} size={size} strokeWidth={1.5} color="currentColor" />;
  if (service === "electricity") return <Glyph src="/bill-pay/service-bulb-charging.svg" w={23.333} h={28.667} x={4.333} y={1.667} box={32} />;
  if (service === "topup") return <Glyph src="/bill-pay/service-smart-phone.svg" w={20.667} h={28.667} x={5.667} y={1.667} box={32} />;
  return <Glyph src="/bill-pay/service-cardiogram.svg" w={28.667} h={27.333} x={1.667} y={2.333} box={32} mirror />;
}
function ServiceTile({ label, service, onClick }: { label: string; service: Service | "topup" | "card"; onClick?: () => void }) {
  return <button type="button" className="bp-tile" onClick={onClick}><span className="bp-tile-well"><ServiceIcon service={service} size={32} /></span><span>{label}</span></button>;
}
function Indicator() { return <div className="bp-indicator" aria-hidden><i /></div>; }
function Receipt({ amount, slot }: { amount: number; slot?: boolean }) {
  return <div className="bp-receipt" data-slot={slot || undefined}>
    <div className="bp-receipt-paper"><div className="bp-receipt-row"><span className="bp-label-warning">Cần thanh toán</span><strong>{money(amount)}</strong></div>
      <div className="bp-zigzag" aria-hidden>{Array.from({ length: 30 }, (_, i) => <img key={i} src="/bill-pay/bill-card-zigzag.svg" alt="" width={12} height={6} />)}</div></div>
  </div>;
}
function BillCard({ b, glass, onOpen, onCheck, checking }: { b: Bill; glass?: boolean; onOpen: () => void; onCheck: () => void; checking: boolean }) {
  const due = b.checked && b.debt.length > 0;
  return <article className="bp-bill" data-glass={glass || undefined} data-due={due || undefined}>
    <button type="button" className="bp-bill-hit" aria-label={`Chi tiết hóa đơn ${b.nickname ?? b.code}`} onClick={onOpen} />
    <div className="bp-bill-head"><img className="bp-logo" src="/bill-pay/result-biller-evn.png" alt="" width={48} height={48} />
      <div className="bp-bill-text"><strong>{b.brand}</strong><span>{b.nickname ?? `${b.code} · ${b.customer}`}</span></div></div>
    {due ? <Receipt amount={debtOf(b)} slot={glass} /> : <div className="bp-bill-foot"><Button variant="primary" size="32" className="font-medium" isLoading={checking} onClick={onCheck}>Kiểm tra</Button></div>}
  </article>;
}
function Row({ label, children, align }: { label: string; children: ReactNode; align?: "start" }) {
  return <div className="bp-row" data-align={align}><span className="bp-row-label">{label}</span><div className="bp-row-value">{children}</div></div>;
}
function MetaRow({ label, value, suffix, onClick, tall }: { label: string; value: ReactNode; suffix?: ReactNode; onClick?: () => void; tall?: boolean }) {
  const body = <><span className="bp-meta-label">{label}</span><span className="bp-meta-value">{value}</span>{suffix}</>;
  return onClick ? <button type="button" className="bp-meta" data-tall={tall || undefined} onClick={onClick}>{body}</button> : <div className="bp-meta" data-tall={tall || undefined}>{body}</div>;
}
function SheetHeader({ title, onClose }: { title?: string; onClose: () => void }) {
  return <div className="bp-sheet-nav"><IconButton label="Đóng" onClick={onClose}><HugeiconsIcon icon={Cancel01Icon} size={24} strokeWidth={1.8} color="currentColor" /></IconButton>{title && <h2>{title}</h2>}</div>;
}
function Bottom({ children }: { children: ReactNode }) {
  return <FixedBottom className="bp-bottom absolute z-10 border-t-0 shadow-none px-[22px] pt-[12px] pb-0">{children}<Indicator /></FixedBottom>;
}

/* ── Flow ──────────────────────────────────────────────────────────────────────────────── */
export function BillPayFlow({ onClose, onTopUp, balance = 20000000, outcome }: { onClose: () => void; onTopUp?: () => void; balance?: number; outcome?: Outcome }) {
  const [bills, setBills] = useState<Bill[]>(INITIAL_BILLS);
  const [history, setHistory] = useState<History[]>(INITIAL_HISTORY);
  const [txns, setTxns] = useState<Txn[]>([]);
  const [stack, setStack] = useState<Screen[]>([{ name: "home" }]);
  const [tab, setTab] = useState("bill");
  const [dialog, setDialog] = useState<DialogKind>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [confirmFor, setConfirmFor] = useState<string | null>(null);
  const [faceId, setFaceId] = useState(false);
  const [nameFor, setNameFor] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [checking, setChecking] = useState<string | null>(null);
  const checks = useRef(0);
  const faceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const screen = stack[stack.length - 1];
  const push = (s: Screen) => setStack(v => [...v, s]);
  const back = () => stack.length > 1 ? setStack(v => v.slice(0, -1)) : onClose();
  const patch = (id: string, p: Partial<Bill>) => setBills(v => v.map(b => b.id === id ? { ...b, ...p } : b));
  const find = (id: string) => bills.find(b => b.id === id);

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3000); return () => clearTimeout(t); }, [toast]);
  useEffect(() => () => { if (faceTimer.current) clearTimeout(faceTimer.current); }, []);

  /* Kiểm tra → Hit rate limit? → Nợ cước? (Figma 4108:14282 / 4108:14281) */
  const check = (id: string, fromDetail: boolean) => {
    if (checks.current >= RATE_LIMIT) { setDialog("ratelimit"); return; }
    checks.current += 1; setChecking(id);
    setTimeout(() => {
      setChecking(null);
      const b = find(id); if (!b) return;
      if (!b.debt.length) { setDialog("nodebt"); return; }
      patch(id, { checked: true });
      if (!fromDetail) push({ name: "detail", billId: id });
    }, 700);
  };
  /* Thanh toán → Đủ số dư? (4108:14265) */
  const pay = (b: Bill) => debtOf(b) + feeOf(b) > balance ? setDialog("balance") : setConfirmFor(b.id);
  const authenticate = () => {
    setFaceId(true);
    faceTimer.current = setTimeout(() => finish("auto"), 1400);
  };
  const finish = (how: "auto" | "fail") => {
    if (faceTimer.current) clearTimeout(faceTimer.current);
    const b = confirmFor ? find(confirmFor) : undefined; setFaceId(false); setConfirmFor(null); if (!b) return;
    const result: Outcome = how === "fail" ? "failed" : outcome ?? "success";
    const t: Txn = { id: `FT${Date.now().toString().slice(-10)}`, billId: b.id, outcome: result, amount: debtOf(b), fee: feeOf(b), at: new Date(), periods: b.debt.map(d => d.label.replace("Tháng ", "")).join(", "), service: b.service, code: b.code };
    setTxns(v => [t, ...v]);
    if (result !== "failed") {
      patch(b.id, { checked: false, debt: result === "success" ? [] : b.debt });
      setHistory(v => [{ title: `Thanh toán hóa đơn ${SERVICE_NAME[b.service]}`, at: stamp(t.at).replace(" • ", " "), amount: t.amount + t.fee, service: b.service }, ...v]);
    }
    setStack([{ name: "home" }, { name: "result", txnId: t.id }]);
  };
  const saveName = () => { if (!nameFor) return; patch(nameFor, { nickname: draft.trim() }); setNameFor(null); setToast("Đã cập nhật tên gợi nhớ"); };
  const remove = () => {
    if (screen.name !== "detail") return;
    setBills(v => v.filter(b => b.id !== screen.billId)); setDialog(null);
    setStack(v => [...v.slice(0, -1).filter(s => s.name !== "saved"), { name: "saved" }]); setToast("Đã xóa hóa đơn");
  };
  const share = async (t: Txn) => {
    const text = `Thanh toán hóa đơn ${SERVICE_NAME[t.service]} ${money(t.amount + t.fee)} · ${t.id}`;
    try { if (navigator.share) { await navigator.share({ text }); return; } await navigator.clipboard?.writeText(text); setToast("Đã sao chép thông tin giao dịch"); } catch { /* share dismissed */ }
  };
  const copy = (value: string) => { navigator.clipboard?.writeText(value).catch(() => undefined); setToast("Đã sao chép"); };

  const nameValid = draft.trim().length > 0 && draft.length <= 100;
  const confirmBill = confirmFor ? find(confirmFor) : undefined;

  const view = (() => {
    if (screen.name === "home") return <Home bills={bills} history={history} checking={checking} onBack={onClose} onAll={() => push({ name: "saved" })} onOpen={id => push({ name: "detail", billId: id })} onCheck={id => check(id, false)} />;
    if (screen.name === "saved") return <Saved bills={bills} tab={tab} setTab={setTab} checking={checking} onBack={back} onOpen={id => push({ name: "detail", billId: id })} onCheck={id => check(id, false)} onAdd={() => setAddOpen(true)} />;
    if (screen.name === "detail") { const b = find(screen.billId); return b ? <Detail b={b} checking={checking === b.id} onBack={back} onDelete={() => setDialog("delete")} onName={() => { setDraft(b.nickname ?? ""); setNameFor(b.id); }} onCheck={() => check(b.id, true)} onPay={() => pay(b)} /> : null; }
    const t = txns.find(x => x.id === screen.txnId); if (!t) return null; const b = find(t.billId);
    if (screen.name === "result") return <Result t={t} onBack={() => setStack([{ name: "home" }])} onHome={onClose} onSaved={() => setStack([{ name: "home" }, { name: "saved" }])} onTxn={() => push({ name: "txn", txnId: t.id })} onShare={() => share(t)} onToast={setToast} />;
    return <TxnDetail t={t} balanceAfter={balance - (t.outcome === "success" ? t.amount + t.fee : 0)} onBack={back} onHome={onClose} onShare={() => share(t)} onToast={setToast}
      onRepay={b ? () => { patch(b.id, { checked: true, debt: b.debt.length ? b.debt : [{ label: "Tháng 11/2025", amount: t.amount }] }); setStack([{ name: "home" }, { name: "detail", billId: b.id }]); } : undefined} />;
  })();

  return <section className="bp-root" aria-label="Thanh toán hóa đơn" data-screen={screen.name}>
    {view}
    {toast && <div className="bp-toast" data-raised={screen.name === "detail" || undefined} role="status"><ToastBar type="default" icon={<HugeiconsIcon icon={InformationCircleIcon} size={20} color="var(--vsp-dls-color-foreground-white)" />} title={toast} onClose={() => setToast(null)} /></div>}

    <Dialog open={dialog === "ratelimit"} centered single type="icon" icon={<img src="/bill-pay/dialog-warning.svg" alt="" width={36} height={29.25} />} title="Bạn đã kiểm tra quá nhiều lần" description="Vui lòng thử lại sau 5 phút." primaryLabel="Đã hiểu" footerProps={{ primaryProps: { onClick: () => setDialog(null) } }} onClose={() => setDialog(null)} />
    <Dialog open={dialog === "nodebt"} centered single media={<img src="/bill-pay/dialog-no-bill-illustration.png" alt="" width={80} height={80} className="size-20 object-cover" />} title="Chưa có hóa đơn cần thanh toán" description="Vui lòng kiểm tra lại sau" primaryLabel="Đã hiểu" footerProps={{ primaryProps: { onClick: () => setDialog(null) } }} onClose={() => setDialog(null)} />
    <Dialog open={dialog === "balance"} centered footerLayout="vertical" title="Số dư ví không đủ" description="Vui lòng nạp thêm để tiếp tục" primaryLabel="Nạp thêm" secondaryLabel="Thoát" footerProps={{ primaryProps: { onClick: () => { setDialog(null); onTopUp?.(); } }, secondaryProps: { onClick: () => setDialog(null) } }} />
    <Dialog open={dialog === "delete"} centered title="Xóa hóa đơn?" description="Nếu xóa hóa đơn này, bạn sẽ cần nhập lại thông tin từ đầu." primaryLabel="Xóa" secondaryLabel="Quay lại" footerProps={{ primaryProps: { intent: "danger", onClick: remove }, secondaryProps: { onClick: () => setDialog(null) } }} onClose={() => setDialog(null)} />

    <BottomSheet open={addOpen} onClose={() => setAddOpen(false)} grabber={false} contentClassName="px-0 pb-0" className="bp-sheet">
      <SheetHeader title="Thêm hóa đơn mới" onClose={() => setAddOpen(false)} />
      <div className="bp-grid bp-grid-sheet"><ServiceTile label="Điện" service="electricity" onClick={() => setAddOpen(false)} /><ServiceTile label="Nước" service="water" onClick={() => setAddOpen(false)} /><ServiceTile label="Internet" service="internet" onClick={() => setAddOpen(false)} /></div>
    </BottomSheet>

    <BottomSheet open={!!nameFor} onClose={() => setNameFor(null)} grabber={false} contentClassName="px-0 pb-0" className="bp-sheet">
      <SheetHeader title="Tên gợi nhớ" onClose={() => setNameFor(null)} />
      <div className="bp-name-field">
        <TextField label="Tên gợi nhớ" placeholder="Nhập tên gợi nhớ" helpText="Tối đa 100 ký tự" error={draft.length > 100 ? "Tối đa 100 ký tự" : undefined} autoFocus value={draft}
          className="bp-name-input" wrapperClassName="bp-name-wrap" onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && nameValid) saveName(); }}
          trailingIcon={draft ? <button type="button" aria-label="Xóa nội dung" onClick={() => setDraft("")}><HugeiconsIcon icon={CancelCircleIcon} size={16} color="var(--vsp-dls-color-foreground-primary)" /></button> : undefined} />
      </div>
      <div className="bp-sheet-cta"><Button variant="primary" size="48" className="w-full" disabled={!nameValid} onClick={saveName}>Lưu</Button></div>
    </BottomSheet>

    <BottomSheet open={!!confirmBill} onClose={() => !faceId && setConfirmFor(null)} grabber={false} contentClassName="px-0 pb-0" className="bp-sheet">
      {confirmBill && <Confirm b={confirmBill} balance={balance} busy={faceId} onClose={() => setConfirmFor(null)} onConfirm={authenticate} />}
    </BottomSheet>
    {faceId && <FaceIdOverlay onFail={() => finish("fail")} />}
  </section>;
}

/* ── VAS Home (4108:14167 có hóa đơn · 4108:14148 chưa có · 4108:14176 sau kiểm tra) ─────────── */
function Home({ bills, history, checking, onBack, onAll, onOpen, onCheck }: { bills: Bill[]; history: History[]; checking: string | null; onBack: () => void; onAll: () => void; onOpen: (id: string) => void; onCheck: (id: string) => void }) {
  const has = bills.length > 0;
  return <div className="bp-screen bp-home">
    <img className="bp-home-bg" src="/bill-pay/vas-home-background@4x.png" alt="" width={390} height={467} />
    {has
      ? <Header className="bg-transparent relative" title="Thanh toán" leading={<IconButton label="Quay lại" onClick={onBack}><BackIcon /></IconButton>} />
      : <Header className="bg-transparent relative" variant="large-title" largeTitle="Thanh toán tiện ích dễ dàng với V-Smart" description="Nền tảng đa dịch vụ tiện ích" leading={<IconButton label="Quay lại" onClick={onBack}><BackIcon /></IconButton>} />}
    {has ? <section className="bp-saved-strip" aria-label="Đã lưu">
      <div className="bp-section-title"><h2>Đã lưu</h2><TextButton size="24" className="bp-link" onClick={onAll}>Xem tất cả</TextButton></div>
      <div className="bp-carousel">{bills.map(b => <BillCard key={b.id} b={b} glass checking={checking === b.id} onOpen={() => onOpen(b.id)} onCheck={() => onCheck(b.id)} />)}</div>
    </section> : <section className="bp-saved-entry"><button type="button" className="bp-glass-row" onClick={onAll}><span><strong>Danh sách đã lưu</strong><span>Hóa đơn đã lưu, số điện thoại</span></span><img src="/bill-pay/result-chevron-right.svg" alt="" width={20} height={20} /></button></section>}
    <div className="bp-panel">
      <div className="bp-grid"><ServiceTile label="Điện" service="electricity" /><ServiceTile label="Nước" service="water" /><ServiceTile label="Internet" service="internet" /></div>
      <div className="bp-grid bp-grid-2"><ServiceTile label="Nạp tiền" service="topup" /><ServiceTile label="Mua mã thẻ" service="card" /></div>
      <div className="bp-history"><h2>Lịch sử thanh toán</h2>
        {history.map((h, i) => <div className="bp-history-row" key={i}><span className="bp-history-icon">{h.service === "electricity" ? <Glyph src="/bill-pay/history-bulb-charging.svg" w={17.5} h={21.5} x={3.25} y={1.25} /> : h.alt ? <Glyph src="/bill-pay/history-droplet-alt.svg" w={18.5} h={21.668} x={2.75} y={1.082} /> : <ServiceIcon service={h.service} size={24} />}</span>
          <span className="bp-history-text"><span>{h.title}</span><small>{h.at}</small></span><strong>-{money(h.amount)}</strong></div>)}
      </div>
    </div>
  </div>;
}

/* ── Đã lưu (4108:14157 · empty 4108:14163) ─────────────────────────────────────────────── */
function Saved({ bills, tab, setTab, checking, onBack, onOpen, onCheck, onAdd }: { bills: Bill[]; tab: string; setTab: (v: string) => void; checking: string | null; onBack: () => void; onOpen: (id: string) => void; onCheck: (id: string) => void; onAdd: () => void }) {
  const n = tab === "bill" ? bills.length : 0;
  return <div className="bp-screen bp-saved">
    <Header className="bp-tabs-equal" title="Đã lưu" leading={<IconButton label="Quay lại" onClick={onBack}><BackIcon /></IconButton>} tabs={[{ label: `Hóa đơn (${bills.length})`, value: "bill" }, { label: `Số điện thoại (${bills.length ? 5 : 0})`, value: "phone" }]} activeTab={tab} onTabChange={setTab} />
    <div className="bp-scroll">
      {tab === "bill" && n > 0 ? <div className="bp-list">{bills.map(b => <BillCard key={b.id} b={b} checking={checking === b.id} onOpen={() => onOpen(b.id)} onCheck={() => onCheck(b.id)} />)}</div>
        : <div className="bp-empty"><EmptyState emptyKind={tab === "bill" ? "bills-empty" : "phones-empty"} title={tab === "bill" ? "Không có hóa đơn" : "Không có số điện thoại"} actionLabel={tab === "bill" ? "Thêm hóa đơn mới" : undefined} actionProps={{ onClick: onAdd }} /></div>}
    </div>
    <Indicator />
  </div>;
}

/* ── Chi tiết hóa đơn (4108:14313 Kiểm tra · 4108:14275 Có nợ cước · 4108:14299 có tên gợi nhớ) ── */
function Detail({ b, checking, onBack, onDelete, onName, onCheck, onPay }: { b: Bill; checking: boolean; onBack: () => void; onDelete: () => void; onName: () => void; onCheck: () => void; onPay: () => void }) {
  const due = b.checked && b.debt.length > 0;
  return <div className="bp-screen bp-detail">
    <Header title="Chi tiết hóa đơn" leading={<IconButton label="Quay lại" onClick={onBack}><BackIcon /></IconButton>} trailing={<IconButton label="Xóa hóa đơn" onClick={onDelete}><HugeiconsIcon icon={Delete02Icon} size={24} strokeWidth={1.5} color="var(--danger)" /></IconButton>} />
    <div className="bp-scroll bp-detail-body">
      <div className="bp-card">
        <div className="bp-biller"><img className="bp-logo" src="/bill-pay/result-biller-evn.png" alt="" width={44} height={44} /><span className="bp-bill-text"><strong>{b.provider}</strong><span className="bp-muted">{b.code}</span></span></div>
        <div className="bp-rows">
          <div className="bp-row bp-row-name"><span className="bp-row-label">Tên gợi nhớ</span>
            {b.nickname ? <><strong className="bp-row-value bp-ellipsis">{b.nickname}</strong><IconButton label="Sửa tên gợi nhớ" onClick={onName}><HugeiconsIcon icon={Edit02Icon} size={24} strokeWidth={1.5} color="currentColor" /></IconButton></>
              : <Button variant="secondary" size="32" leftIcon={<HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={1.5} color="currentColor" />} onClick={onName}>Thêm</Button>}
          </div>
          <Row label="Tên khách hàng"><strong className="bp-ellipsis">{b.customerUpper}</strong></Row>
          <Row label="Địa chỉ" align="start"><strong>{b.address[0]}<br />{b.address[1]}</strong></Row>
        </div>
        {due && <><hr className="bp-divider" /><div className="bp-rows">
          <Row label="Trạng thái"><span className="bp-label-warning">Cần thanh toán</span></Row>
          {b.debt.map(d => <Row key={d.label} label={d.label}><strong className="bp-ellipsis">{money(d.amount)}</strong></Row>)}
        </div></>}
      </div>
    </div>
    <Bottom>{due ? <Button variant="primary" size="48" className="w-full" onClick={onPay}>Thanh toán</Button> : <Button variant="primary" size="48" className="w-full" isLoading={checking} onClick={onCheck}>Kiểm tra</Button>}</Bottom>
  </div>;
}

/* ── Confirm payment sheet (4108:14236) + các loại phí (4108:14368/14342/14395/14423) ──────── */
function Confirm({ b, balance, busy, onClose, onConfirm }: { b: Bill; balance: number; busy: boolean; onClose: () => void; onConfirm: () => void }) {
  const amount = debtOf(b);
  return <div className="bp-confirm">
    <SheetHeader onClose={onClose} />
    <div className="bp-confirm-body">
      <div className="bp-confirm-total"><h2>Thanh toán hóa đơn {SERVICE_NAME[b.service]}</h2><strong>{money(amount + feeOf(b))}</strong></div>
      <hr className="bp-divider" />
      <div className="bp-sheet-rows">
        <MetaRow label="Nhà cung cấp" value={b.provider} />
        <MetaRow label="Mã khách hàng" value={b.code} tall />
        <MetaRow label="Số tiền" value={money(amount)} />
        {b.fees.provider > 0 && <MetaRow label="Phí tiện ích từ nhà cung cấp" value={money(b.fees.provider)} />}
        {b.fees.platform > 0 && <MetaRow label="Phí thanh toán" value={money(b.fees.platform)} />}
      </div>
    </div>
    <div className="bp-sources"><h3>Nguồn thanh toán</h3>
      <div className="bp-source-list">
        <div className="bp-source" data-selected aria-current="true"><span className="bp-source-logo"><img src="/bill-pay/confirm-vsp-wallet-logo.svg" alt="" width={22.4} height={13.478} /></span><span><small>Ví V-Smart Pay</small><strong>{money(balance)}</strong></span></div>
        <div className="bp-source" aria-disabled="true"><img src="/bill-pay/confirm-linked-source-wallet.svg" alt="" width={32} height={32} /><span><small>Nguồn liên kết</small><strong className="bp-disabled">Sắp ra mắt</strong></span></div>
      </div>
    </div>
    <div className="bp-sheet-cta"><Button variant="primary" size="48" className="w-full" disabled={busy} onClick={onConfirm}>Xác thực giao dịch</Button></div>
  </div>;
}

/* ── Kết quả & chi tiết giao dịch (4108:14183) = the shared Core Payment receipt ─────────────────
   (core-wallet/flows/_receipt-adapter → ResultScreen / DetailScreen), same frame as Nạp/Chuyển tiền, VAS, Bảo hiểm.
   Bill-pay only supplies its data: parties (ví → nhà cung cấp), rows, actions and the "Đã lưu thông tin hoá đơn" notice.
   User 2026-11-17: "cái không đồng bộ này là lỗi thường xuyên" → no service draws its own result UI. */
const RECEIPT_STATUS = { success: "success", processing: "pending", failed: "failed" } as const;
const PENDING_INFO = "Giao dịch đã được tiếp nhận và chờ xử lý. Vui lòng kiểm tra lại trong ít phút hoặc liên hệ chăm sóc khách hàng để được tư vấn.";
function receipt(t: Txn, rest: Pick<ReceiptData, "resultActions" | "detailActions"> & Partial<ReceiptData>): ReceiptData {
  return {
    amount: t.amount + t.fee, status: RECEIPT_STATUS[t.outcome], id: t.id, time: stamp(t.at),
    title: "Thanh toán dịch vụ", service: `Thanh toán hóa đơn ${SERVICE_NAME[t.service]}`,
    /* Failed uses the shared "Chúng tôi rất tiếc…" copy (same text as Figma); success has no notice. */
    statusDescription: t.outcome === "processing" ? PENDING_INFO : undefined,
    parties: [
      { name: "NGUYEN VAN A", description: "Ví V-Smart Pay︱Tài khoản ***2321", icon: <HistoryAsset file={VINPAY_GLASS_MARK} size={44} className={hs.partyLogo} /> },
      { name: BILLER_NAME[t.service], description: t.code, icon: <img src="/bill-pay/result-biller-evn.png" alt="" width={44} height={44} /> },
    ],
    /* Same bill hero as Core Thanh toán hoá đơn (history ART.heroBill). */
    hero: <HistoryAsset file="detail-40027987-230256.png" size={56} />,
    ...rest,
  };
}
/* The shared frame defaults to 100dvh; inside the 390×844 preview it fills the bill-pay screen instead (!h-full). */
/* Figma: no destination for "Gửi yêu cầu hỗ trợ" yet → keep the card, tap does nothing (as before). */
const noSupport = () => undefined;

function Result({ t, onBack, onHome, onSaved, onTxn, onShare, onToast }: { t: Txn; onBack: () => void; onHome: () => void; onSaved: () => void; onTxn: () => void; onShare: () => void; onToast: (v: string) => void }) {
  const data = receipt(t, {
    extra: <div className="mt-[16px]"><InformMessage hierarchy="secondary" className="bp-saved-msg" icon={<Glyph src="/bill-pay/result-bookmark.svg" w={14.58} h={17.92} x={2.71} y={1.04} box={20} />} body="Đã lưu thông tin hoá đơn cho lần thanh toán sau." actionLabel="Xem hoá đơn đã lưu" onAction={onSaved} /></div>,
    resultActions: t.outcome === "success" ? [{ label: "Chia sẻ", variant: "secondary", onClick: onShare }, { label: "Về trang chủ", onClick: onHome }] : [{ label: "Về trang chủ", onClick: onHome }],
    detailActions: [],
  });
  return <div className="bp-screen [&>[data-core-phone]]:!h-full" data-outcome={t.outcome}><ReceiptResultScreen data={data} onClose={onBack} onDetail={onTxn} onSupport={noSupport} onToast={onToast} /></div>;
}

function TxnDetail({ t, balanceAfter, onBack, onHome, onShare, onToast, onRepay }: { t: Txn; balanceAfter: number; onBack: () => void; onHome: () => void; onShare: () => void; onToast: (v: string) => void; onRepay?: () => void }) {
  const data = receipt(t, {
    balance: { label: "Số dư ví sau giao dịch", value: vnd(balanceAfter) },
    metadata: [{ label: "Kỳ thanh toán", value: t.periods }],
    /* Hero = tổng (tiền + phí); dòng "Số tiền" = tiền hoá đơn, phí ở dòng riêng (Figma). */
    amountText: vnd(t.amount),
    fee: { label: "Phí dịch vụ", value: t.fee ? vnd(t.fee) : "Miễn phí" },
    detailTrailing: <CoreIconButton icon={Home01Icon} label="Về trang chủ" shape="circle" tone="default" onClick={onHome} />,
    resultActions: [],
    detailActions: t.outcome === "success" ? [{ label: "Thanh toán lại", variant: "secondary", onClick: () => onRepay?.() }, { label: "Về trang chủ", onClick: onHome }] : [{ label: "Chia sẻ", onClick: onShare }],
  });
  return <div className="bp-screen [&>[data-core-phone]]:!h-full" data-outcome={t.outcome}><ReceiptDetailScreen data={data} onClose={onBack} onSupport={noSupport} onToast={onToast} /></div>;
}

export default BillPayFlow;
export type { Outcome as BillPayOutcome };
