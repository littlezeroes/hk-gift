"use client";
/* Phương án đang xem (switch ở panel trái) + chế độ API mô phỏng + kho đơn Vinpearl/VinWonders. Chỉ localStorage, không có giao dịch thật. */
import { useEffect, useState } from "react";
import type { Brand, Guests, Pax, ProductKind, RailId } from "./data";

export type PartnerOption = "web" | "native";
export type ApiMode = "ok" | "slow" | "error";
const OPTION_KEY = "vinclub:experience:partner-option";
const API_KEY = "vinclub:experience:partner-api";
const ORDERS_KEY = "vinclub:experience:partner-orders:v1";
export const OPTION_EVENT = "vinclub:partner-option";
export const API_EVENT = "vinclub:partner-api";
export const ORDERS_EVENT = "vinclub:partner-orders";

const isOption = (v: unknown): v is PartnerOption => v === "web" || v === "native";
const isApi = (v: unknown): v is ApiMode => v === "ok" || v === "slow" || v === "error";

/* ?partner=web|native thắng và được ghi lại; mặc định "web" (phương án 1). */
export function readPartnerOption(): PartnerOption {
  if (typeof window === "undefined") return "web";
  try {
    const q = new URLSearchParams(window.location.search).get("partner");
    if (isOption(q)) { localStorage.setItem(OPTION_KEY, q); return q; }
    const s = localStorage.getItem(OPTION_KEY); if (isOption(s)) return s;
  } catch { /* storage unavailable */ }
  return "web";
}
export function writePartnerOption(v: PartnerOption) {
  try { localStorage.setItem(OPTION_KEY, v); const url = new URL(location.href); url.searchParams.set("partner", v); history.replaceState(null, "", url); } catch { /* ok */ }
  window.dispatchEvent(new Event(OPTION_EVENT));
}
export function usePartnerOption(): PartnerOption {
  const [v, setV] = useState<PartnerOption>("web");
  useEffect(() => { const sync = () => setV(readPartnerOption()); sync(); window.addEventListener(OPTION_EVENT, sync); window.addEventListener("storage", sync); return () => { window.removeEventListener(OPTION_EVENT, sync); window.removeEventListener("storage", sync); }; }, []);
  return v;
}

export function readApiMode(): ApiMode { try { const q = new URLSearchParams(window.location.search).get("partnerApi"); if (isApi(q)) { localStorage.setItem(API_KEY, q); return q; } const s = localStorage.getItem(API_KEY); return isApi(s) ? s : "ok"; } catch { return "ok"; } }
export function writeApiMode(v: ApiMode) { try { localStorage.setItem(API_KEY, v); const url = new URL(location.href); url.searchParams.set("partnerApi", v); history.replaceState(null, "", url); } catch { /* ok */ } window.dispatchEvent(new Event(API_EVENT)); }
export function useApiMode(): ApiMode {
  const [v, setV] = useState<ApiMode>("ok");
  useEffect(() => { const sync = () => setV(readApiMode()); sync(); window.addEventListener(API_EVENT, sync); return () => window.removeEventListener(API_EVENT, sync); }, []);
  return v;
}

export type PartnerOrder = {
  id: string; brand: Brand; kind: ProductKind; option: PartnerOption;
  title: string; subtitle: string; created: string;
  useDate: string; endDate?: string;
  listAmount: number; tierDiscount: number; railDiscount: number; pointsUsed: number; amount: number;
  rail: RailId | "site"; status: "pending" | "paid" | "expired" | "cancel_requested";
  code: string; holdUntil?: string; pendingUntil?: string;
  pax?: Pax; guests?: Guests; parkId?: string; ticketId?: string; hotelId?: string; roomId?: string; rateId?: string; refundable?: boolean; freeCancelUntil?: string;
};
export function readPartnerOrders(): PartnerOrder[] { try { const s = JSON.parse(localStorage.getItem(ORDERS_KEY) || "null"); return s && Array.isArray(s.orders) ? s.orders : []; } catch { return []; } }
export function writePartnerOrders(orders: PartnerOrder[]) { try { localStorage.setItem(ORDERS_KEY, JSON.stringify({ version: 1, orders })); } catch { /* ok */ } window.dispatchEvent(new Event(ORDERS_EVENT)); }
export function upsertPartnerOrder(order: PartnerOrder) { const rest = readPartnerOrders().filter(o => o.id !== order.id); writePartnerOrders([order, ...rest]); }
export function usePartnerOrders(): PartnerOrder[] {
  const [v, setV] = useState<PartnerOrder[]>([]);
  useEffect(() => { const sync = () => setV(readPartnerOrders()); sync(); window.addEventListener(ORDERS_EVENT, sync); window.addEventListener("vinclub:home-resume", sync); return () => { window.removeEventListener(ORDERS_EVENT, sync); window.removeEventListener("vinclub:home-resume", sync); }; }, []);
  return v;
}
export const newOrderId = (brand: Brand) => `${brand === "vinwonders" ? "VW" : "VP"}-${new Date().toISOString().slice(5, 10).replace("-", "")}-${Math.floor(1000 + Math.random() * 9000)}`;

/* Lối vào chung cho cả hai phương án: từ banner (promoId), từ ô Gian hàng (brand), hoặc mở thẳng "Vé của tôi". */
export type PartnerEntry = { brand: Brand; promoId?: string; parkId?: string; hotelId?: string; view?: "shop" | "wallet"; /** Draft deep link ?shop=promo:<id>:copied|reminded — trạng thái nút trên trang ưu đãi. */ promoPreset?: "copied" | "reminded" };
