"use client";
import {HugeiconsIcon} from "@hugeicons/react";
import {ElectricHome01Icon,DropletIcon,Wifi01Icon} from "@hugeicons/core-free-icons";
import { ArrowUpRight, Check, ChevronRight, Plus } from "lucide-react";
import {useEffect, useState} from "react";
import "@vsp-dls/utility-widgets.css";
import "./utility-widgets-gold.css";

type BillType = "electricity" | "water" | "internet";
type SavedBill = {type: BillType; customer: string};
type Bill = SavedBill & {paid: boolean; dueIn: number};

type Props = {
  earning: boolean;
  earnBalance: number;
  concealed?: boolean;
  onEarn: (path?: "dashboard" | "deposit") => void;
  onBills: (bill?: SavedBill) => void;
};

/* Mirrors the fixtures in december/payments.tsx (same amounts the flow shows). */
const META: Record<BillType, {title: string; amount: number; dueDay: number}> = {
  electricity: {title: "Tiền điện", amount: 486000, dueDay: 15},
  water: {title: "Tiền nước", amount: 128500, dueDay: 20},
  internet: {title: "Internet", amount: 220000, dueDay: 10},
};
const SHORTCUTS = [
  {type: "electricity", label: "Điện", icon: ElectricHome01Icon},
  {type: "water", label: "Nước", icon: DropletIcon},
  {type: "internet", label: "Internet", icon: Wifi01Icon},
] as const;

/* Journey previews: ?bills=new | due | overdue | paid. Without it, the saved ledger decides. */
const PREVIEW: Record<string, Bill[]> = {
  new: [],
  saved: [{type: "electricity", customer: "PD123456789", paid: false, dueIn: 15}, {type: "internet", customer: "NET12345678", paid: false, dueIn: 12}],
  due: [{type: "electricity", customer: "PD123456789", paid: false, dueIn: 0}, {type: "internet", customer: "NET12345678", paid: false, dueIn: 12}],
  overdue: [{type: "water", customer: "NS12345678", paid: false, dueIn: -2}, {type: "electricity", customer: "PD123456789", paid: false, dueIn: 3}],
  paid: [{type: "electricity", customer: "PD123456789", paid: true, dueIn: 36}, {type: "water", customer: "NS12345678", paid: true, dueIn: 41}],
};

const vnd = (n: number) => `${n.toLocaleString("vi-VN")}đ`;
const dueDate = (dueIn: number) => { const d = new Date(); d.setDate(d.getDate() + dueIn); return `${d.getDate()}/${d.getMonth() + 1}`; };
/* Only unpaid bills are listed, so status() never needs a paid branch. */
function status(bill: Bill): {text: string; tone: "danger" | "warning" | "muted"} {
  if (bill.dueIn < 0) return {text: `Quá hạn ${-bill.dueIn} ngày`, tone: "danger"};
  if (bill.dueIn === 0) return {text: "Hạn hôm nay", tone: "danger"};
  if (bill.dueIn <= 5) return {text: `Còn ${bill.dueIn} ngày · hạn ${dueDate(bill.dueIn)}`, tone: "warning"};
  return {text: `Hạn ${dueDate(bill.dueIn)}`, tone: "muted"};
}
function fromLedger(): Bill[] {
  try {
    const data = JSON.parse(localStorage.getItem("vinclub:december:payment-ledger:v1") || "null");
    if (!Array.isArray(data?.bills)) return [];
    const today = new Date().getDate();
    return data.bills.filter((b: {type?: string}) => b.type && b.type in META).map((b: {type: BillType; customer: string; paid?: boolean}) => {
      return {type: b.type, customer: b.customer, paid: Boolean(b.paid), dueIn: META[b.type].dueDay - today};
    });
  } catch { return []; }
}

export function UtilityWidgets({ earning, earnBalance, concealed = false, onEarn, onBills }: Props) {
  const [bills, setBills] = useState<Bill[] | null>(null);
  useEffect(() => {
    const preview = new URLSearchParams(window.location.search).get("bills");
    const refresh = () => setBills(preview && preview in PREVIEW ? PREVIEW[preview] : fromLedger());
    refresh(); window.addEventListener("vinclub:wallet-change", refresh); window.addEventListener("storage", refresh);
    return () => { window.removeEventListener("vinclub:wallet-change", refresh); window.removeEventListener("storage", refresh); };
  }, []);
  const amount = (value: number) => concealed ? <span role="img" aria-label="Đã ẩn số tiền">••••••</span> : vnd(value);
  const earnState = !earning ? "inactive" : earnBalance <= 0 ? "empty" : "active";
  const earnWidget = <section className="vu-earning" aria-label="Sinh lời tự động" data-state={earnState}>
    <h2>Sinh lời</h2>
    <button type="button" className="vu-earning-entry" onClick={() => onEarn(earnState === "empty" ? "deposit" : "dashboard")}>
      <span className="vu-earning-copy">
        <span className="vu-earning-status" data-active={earning || undefined}>{!earning ? "Chưa bật" : earnState === "empty" ? "Đã bật" : "Đang sinh lời"}</span>
        <span className="vu-earning-title">{!earning ? "Sinh lời tự động" : earnState === "empty" ? "Chưa có tiền sinh lời" : amount(earnBalance)}</span>
        <span className="vu-bills-description">{!earning ? "Bật để bắt đầu tích lũy trên VinPay" : earnState === "empty" ? "Nạp tiền vào Sinh lời để bắt đầu" : "Số dư Sinh lời của bạn"}</span>
        <span className="vu-earning-action" data-active={earning || undefined}>{!earning ? "Bật sinh lời" : earnState === "empty" ? "Nạp tiền" : "Xem hoạt động"}<ArrowUpRight size={18} aria-hidden="true"/></span>
      </span>
      <img className="vu-earning-art" src="/vinclub-visual/vinclub/icon-service/saving.webp" width={88} height={88} alt=""/>
    </button>
  </section>;
  if (bills === null) return <div className="vu-widgets"><section className="vu-bills" aria-label="Hóa đơn" aria-busy="true"><h2>Hóa đơn</h2><p role="status">Đang tải hóa đơn…</p></section>{earnWidget}</div>;
  const open = bills.filter(b => !b.paid).sort((a, b) => a.dueIn - b.dueIn);
  const total = open.reduce((sum, b) => sum + META[b.type].amount, 0);
  const visibleBills = open.slice(0, 2);
  const overdue = open.filter(b => b.dueIn < 0).length;
  const dueToday = open.filter(b => b.dueIn === 0).length;
  const billState = !bills.length ? "new" : !open.length ? "paid" : overdue ? "overdue" : dueToday ? "due" : "saved";
  /* Lead with the most urgent fact; the rows already carry per-bill dates. */
  const summary = [overdue && `${overdue} quá hạn`, dueToday && `${dueToday} đến hạn hôm nay`, `${open.length} chưa thanh toán`].filter(Boolean).join(" · ");
  return <div className="vu-widgets">
    <section className="vu-bills" aria-labelledby="vu-bills-heading" data-state={billState}>
      <div className="vu-bills-head">
        <h2 id="vu-bills-heading">Hóa đơn</h2>
        {/* Single way into the saved list; the destination manages bills rather than listing amounts. */}
        {bills.length > 0 && <button type="button" className="vu-bills-add" aria-label="Quản lý hóa đơn" onClick={() => onBills()}>Quản lý<ChevronRight size={16} aria-hidden="true"/></button>}
      </div>
      {!bills.length ? <div className="vu-bill-add">
        {/* 1 · New: nothing saved. Each service is its own target and preselects the type. */}
        <button type="button" className="vu-bill-header" onClick={() => onBills()}>
          <span className="vu-bills-copy"><span className="vu-bills-title">Theo dõi hóa đơn của bạn</span><span className="vu-bills-description">Chọn dịch vụ, thêm mã khách hàng để bắt đầu</span></span>
          <span className="vu-bill-open" aria-hidden="true"><Plus size={20}/></span>
        </button>
        <div className="vu-bill-services">
          {SHORTCUTS.map(({type, label, icon}) => <button type="button" className="vu-bill-service" key={label} aria-label={`Thêm hóa đơn ${label.toLowerCase()}`} onClick={() => onBills({type, customer: ""})}><span className="vu-bill-service-icon"><HugeiconsIcon icon={icon} size={28} strokeWidth={1.5} aria-hidden="true"/></span><span>{label}</span></button>)}
        </div>
      </div> : open.length ? <div className="vu-bill-list">
        {/* With one bill the row already shows its amount, so only the count line stays. */}
        <div className="vu-bill-total">
          <span className="vu-bill-total-meta">{summary}</span>
          {open.length > 1 && <span className="vu-bill-total-sum"><span>Tổng cần thanh toán</span><strong>{amount(total)}</strong></span>}
        </div>
        {visibleBills.map(bill => {
          const service = SHORTCUTS.find(item => item.type === bill.type)!;
          const due = status(bill);
          return <button type="button" className="vu-bill-row" key={`${bill.type}:${bill.customer}`} onClick={() => onBills({type:bill.type, customer:bill.customer})}>
            <span className="vu-bill-row-icon" aria-hidden="true"><HugeiconsIcon icon={service.icon} size={24} strokeWidth={1.5}/></span>
            <span className="vu-bill-row-copy"><span className="vu-bill-row-title">{META[bill.type].title}</span><span className="vu-bill-row-customer">{bill.customer}</span><span className="vu-bill-row-status" data-tone={due.tone}>{due.text}</span></span>
            <span className="vu-bill-row-end"><span className="vu-bill-row-amount">{amount(META[bill.type].amount)}</span><span className="vu-bill-row-pay">{bill.dueIn <= 0 ? "Thanh toán" : "Chi tiết"}<ChevronRight size={14} aria-hidden="true"/></span></span>
          </button>;
        })}
        {open.length > visibleBills.length && <p className="vu-bill-hidden">Còn {open.length - visibleBills.length} hóa đơn khác trong Quản lý</p>}
      </div> : <div className="vu-bill-focus" role="status">
        <span className="vu-bill-complete"><Check size={20} aria-hidden="true"/>Đã thanh toán hết</span>
        <p className="vu-bill-focus-description">Bạn không còn hóa đơn cần thanh toán kỳ này.</p>
      </div>}

    </section>
    {earnWidget}
  </div>;
}
