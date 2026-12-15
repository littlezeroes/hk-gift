"use client";
/* Notifications are derived from the same local ledgers the history screens read
 * (VinPay transactions + VPoint ledger), so the Home bell and history never disagree. */
import { readPointLedger } from "./benefits";
import { readWalletHistory } from "@vinpay/lib/wallet-history";

export type NotificationItem = { id:string; source:"wallet"|"points"; title:string; sub:string; value:string };
const SEEN_KEY = "vinclub:notifications:seen:v1";
export const NOTIFICATION_EVENTS = ["vinclub:benefits-updated","vinclub:wallet-change","vinclub:notifications-seen","vinclub:home-resume"] as const;

const money = (n:number) => `${n.toLocaleString("vi-VN")} ₫`;

export function readNotifications():NotificationItem[] {
  /* Cùng nguồn với Lịch sử ví VinPay: sổ VinClub + giao dịch mẫu (@vinpay/lib/wallet-history). */
  const wallet:NotificationItem[] = readWalletHistory().map(t => ({ id:`w-${t.id}`, source:"wallet", title:`${t.title} · ${t.recipient}`, sub:`Ví VinPay · ${t.time ? t.time+" " : ""}${t.date}${t.status==="pending"?" · Đang xử lý":t.status==="failed"?" · Thất bại":""}`, value:`${t.amount>0?"+":"-"}${money(Math.abs(t.amount))}` }));
  const points:NotificationItem[] = readPointLedger().map(l => ({ id:`p-${l.id}`, source:"points", title:l.title, sub:l.meta, value:`${l.points>0?"+":""}${l.points.toLocaleString("vi-VN")}` }));
  return [...wallet, ...points];
}

/* First visit: the 2 newest items start unread, older ones count as already seen. */
function readSeen():Set<string> {
  try {
    const raw = localStorage.getItem(SEEN_KEY);
    if (raw) return new Set(JSON.parse(raw));
    const seed = readNotifications().slice(2).map(n => n.id);
    localStorage.setItem(SEEN_KEY, JSON.stringify(seed));
    return new Set(seed);
  } catch { return new Set(readNotifications().slice(2).map(n => n.id)); }
}
export function unreadCount():number { const seen = readSeen(); return readNotifications().filter(n => !seen.has(n.id)).length; }
export function markNotificationsSeen():void {
  try { localStorage.setItem(SEEN_KEY, JSON.stringify(readNotifications().map(n => n.id))); } catch { /* Badge clears for this session only. */ }
  window.dispatchEvent(new Event("vinclub:notifications-seen"));
}
