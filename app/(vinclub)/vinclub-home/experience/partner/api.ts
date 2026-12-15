"use client";
/* API mô phỏng cho phương án 2. Độ trễ và lỗi theo chế độ ở panel trái (ok · slow · error). Tên endpoint là đề xuất đàm phán, chưa có contract. */
import { HOTELS, PARKS, TICKETS, type Guests, type Hotel, type Park, type RailId, type TicketProduct } from "./data";
import { readApiMode, readPartnerOrders, upsertPartnerOrder, type PartnerOrder } from "./store";

export class ApiError extends Error { endpoint: string; constructor(endpoint: string) { super(`Không kết nối được ${endpoint}`); this.endpoint = endpoint; } }
const latency = (base: number) => { const mode = readApiMode(); return mode === "slow" ? base * 4 : base; };
async function call<T>(endpoint: string, base: number, body: () => T): Promise<T> {
  await new Promise(r => setTimeout(r, latency(base)));
  if (readApiMode() === "error") throw new ApiError(endpoint);
  return body();
}
export const api = {
  parks: () => call<Park[]>("GET /parks", 400, () => PARKS),
  products: (parkId: string, useDate: string) => call<TicketProduct[]>("GET /products", 700, () => { void parkId; void useDate; return TICKETS; }),
  hotels: () => call<Hotel[]>("GET /hotels", 400, () => HOTELS),
  availability: (hotelId: string, checkIn: string, checkOut: string, guests: Guests) => call<Hotel>("POST /availability", 900, () => { void checkIn; void checkOut; void guests; const h = HOTELS.find(x => x.id === hotelId); if (!h) throw new ApiError("POST /availability"); return h; }),
  /* Giữ chỗ 7 phút (phòng) hoặc tạo đơn chờ thanh toán (vé). */
  createOrder: (order: PartnerOrder) => call<PartnerOrder>(order.kind === "room" ? "POST /holds + POST /bookings" : "POST /orders", 600, () => { upsertPartnerOrder(order); return order; }),
  /* Ngân hàng xác nhận sau ~2,5 s (mô phỏng). VinPay trừ ví do màn gọi riêng. */
  pay: (orderId: string, rail: RailId) => call<PartnerOrder>("POST /payments", 2500, () => { const o = readPartnerOrders().find(x => x.id === orderId); if (!o) throw new ApiError("POST /payments"); const paid: PartnerOrder = { ...o, rail, status: "paid", holdUntil: undefined, pendingUntil: undefined }; upsertPartnerOrder(paid); return paid; }),
  order: (orderId: string) => call<PartnerOrder | undefined>("GET /orders/{id}", 300, () => readPartnerOrders().find(x => x.id === orderId)),
  orders: () => call<PartnerOrder[]>("GET /tickets + GET /bookings", 500, () => readPartnerOrders()),
};
