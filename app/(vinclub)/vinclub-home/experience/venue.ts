/* Hot-event fixture for tab Trải nghiệm (B3 2.1.2.1): zone map + seats.
 * Layout and tiers follow the 8Wonder Ocean City on-sales (VVIP / VIP / PREMIUM / GA / CAT); prices are placeholders
 * inside the published 2–8 million ₫ range. All availability below is sample data. */
export type ZoneKind = "seated" | "standing";
export type Zone = { id: string; tier: "VVIP" | "VIP" | "PREMIUM" | "GA" | "CAT"; kind: ZoneKind; price: number; x: number; y: number; w: number; h: number; capacity: number; remaining: number; rows?: string[]; cols?: number; note?: string; perks?: string };
export type HotEvent = { id: string; title: string; short: string; city: string; venue: string; date: string; time: string; image: string; category: string; description: string; hot: true; maxPerAccount: number; holdMinutes: number; onSale: string; zones: Zone[] };

export const TIER_COLOR: Record<Zone["tier"], string> = { VVIP: "var(--xt-tier-vvip)", VIP: "var(--xt-tier-vip)", PREMIUM: "var(--xt-tier-premium)", GA: "var(--xt-tier-ga)", CAT: "var(--xt-tier-cat)" };
export const TIER_LABEL: Record<Zone["tier"], string> = { VVIP: "VVIP · ngồi, soundcheck + send-off", VIP: "VIP · ngồi, soundcheck", PREMIUM: "PREMIUM · ngồi, toàn cảnh", GA: "GA · đứng, chọn khu", CAT: "CAT · ngồi" };

const ROWS12 = "ABCDEFGHJKLM".split("");
const ROWS6 = "ABCDEF".split("");
const ROWS10 = "ABCDEFGHJK".split("");
const ROWS20 = "ABCDEFGHJKLMNPQRSTUV".split("");

/* Geometry is in a 390-wide map space; stage sits above y=0 so it can never overlap VVIP (rule from review 05/11). */
export const HOT_EVENT: HotEvent = {
  id: "gd2025", title: "G-DRAGON · 8Wonder Ocean City", short: "G-DRAGON · 8Wonder", city: "Hà Nội", venue: "8Wonder Ocean City · Vinhomes Ocean Park 3", date: "2026-12-20", time: "19:00 – 22:30",
  image: "/vinclub-assets/events-v1/music.webp", category: "Âm nhạc", hot: true, maxPerAccount: 2, holdMinutes: 8, onSale: "Đang mở bán · presale hội viên VinClub",
  description: "Đêm diễn quốc tế tại 8Wonder Ocean City. Hội viên VinClub được vào làn ưu tiên theo hạng và mua tối đa 2 vé mỗi tài khoản trong giai đoạn presale.",
  zones: [
    { id: "VVIP A", tier: "VVIP", kind: "seated", price: 8000000, x: 92, y: 0, w: 98, h: 44, capacity: 72, remaining: 9, rows: ROWS6, cols: 12, perks: "Soundcheck · send-off · bộ quà" },
    { id: "VVIP B", tier: "VVIP", kind: "seated", price: 8000000, x: 200, y: 0, w: 98, h: 44, capacity: 72, remaining: 0, rows: ROWS6, cols: 12, perks: "Soundcheck · send-off · bộ quà" },
    { id: "VIP A", tier: "VIP", kind: "seated", price: 5500000, x: 60, y: 54, w: 130, h: 48, capacity: 192, remaining: 37, rows: ROWS12, cols: 16, perks: "Soundcheck · bộ quà" },
    { id: "VIP B", tier: "VIP", kind: "seated", price: 5500000, x: 200, y: 54, w: 130, h: 48, capacity: 192, remaining: 112, rows: ROWS12, cols: 16, perks: "Soundcheck · bộ quà" },
    { id: "GA 1", tier: "GA", kind: "standing", price: 3200000, x: 60, y: 112, w: 270, h: 70, capacity: 3000, remaining: 1840, note: "Đứng · không số ghế" },
    { id: "GA 2", tier: "GA", kind: "standing", price: 2600000, x: 60, y: 190, w: 270, h: 56, capacity: 3000, remaining: 210, note: "Đứng" },
    { id: "PREMIUM L", tier: "PREMIUM", kind: "seated", price: 4500000, x: 22, y: 54, w: 32, h: 192, capacity: 80, remaining: 44, rows: ROWS20, cols: 4 },
    { id: "PREMIUM R", tier: "PREMIUM", kind: "seated", price: 4500000, x: 336, y: 54, w: 32, h: 192, capacity: 80, remaining: 0, rows: ROWS20, cols: 4 },
    { id: "CAT 1", tier: "CAT", kind: "seated", price: 2000000, x: 22, y: 258, w: 110, h: 50, capacity: 140, remaining: 96, rows: ROWS10, cols: 14 },
    { id: "CAT 2", tier: "CAT", kind: "seated", price: 2000000, x: 140, y: 258, w: 110, h: 50, capacity: 140, remaining: 120, rows: ROWS10, cols: 14 },
    { id: "CAT 3", tier: "CAT", kind: "seated", price: 2000000, x: 258, y: 258, w: 110, h: 50, capacity: 140, remaining: 11, rows: ROWS10, cols: 14 },
    { id: "CAT 4", tier: "CAT", kind: "seated", price: 1500000, x: 22, y: 316, w: 110, h: 44, capacity: 140, remaining: 88, rows: ROWS10, cols: 14 },
    { id: "CAT 5", tier: "CAT", kind: "seated", price: 1500000, x: 140, y: 316, w: 110, h: 44, capacity: 140, remaining: 0, rows: ROWS10, cols: 14 },
    { id: "CAT 6", tier: "CAT", kind: "seated", price: 1500000, x: 258, y: 316, w: 110, h: 44, capacity: 140, remaining: 133, rows: ROWS10, cols: 14 },
  ],
};
export const MAP_HEIGHT = 360;

export type ZoneStatus = "ok" | "low" | "sold";
export const zoneStatus = (z: Zone): ZoneStatus => z.remaining === 0 ? "sold" : z.remaining / z.capacity < 0.1 || z.remaining <= 12 ? "low" : "ok";

/* Deterministic taken seats per zone so the grid matches `remaining` closely and looks sold from the front. */
export function takenSeats(z: Zone): Set<string> {
  const taken = new Set<string>();
  if (!z.rows || !z.cols) return taken;
  const total = z.rows.length * z.cols; const need = total - z.remaining;
  let seed = z.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0); const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  let count = 0;
  for (let r = 0; r < z.rows.length && count < need; r++) {
    const frontBias = 1 - r / z.rows.length; // front rows fill first
    for (let c = 1; c <= z.cols && count < need; c++) { if (rnd() < 0.35 + frontBias * 0.6) { taken.add(`${z.rows[r]}${c}`); count++; } }
  }
  // top up if the bias left too many free
  for (let r = 0; r < z.rows.length && count < need; r++) for (let c = 1; c <= z.cols && count < need; c++) { const id = `${z.rows[r]}${c}`; if (!taken.has(id)) { taken.add(id); count++; } }
  return taken;
}

/* Best adjacent pair/run of `n` seats: closest to the stage, then nearest the centre aisle. */
export function bestSeats(z: Zone, n: number, taken: Set<string>): string[] {
  if (!z.rows || !z.cols) return [];
  const mid = (z.cols + 1) / 2;
  for (const row of z.rows) {
    let best: string[] | null = null; let bestDist = Infinity;
    for (let c = 1; c + n - 1 <= z.cols; c++) {
      const run = Array.from({ length: n }, (_, i) => `${row}${c + i}`);
      if (run.some(s => taken.has(s))) continue;
      const dist = Math.abs(c + (n - 1) / 2 - mid);
      if (dist < bestDist) { best = run; bestDist = dist; }
    }
    if (best) return best;
  }
  return [];
}

export const EVENT_VOUCHERS = [
  { code: "VINCLUB10", title: "Hội viên Vàng trở lên: giảm 10%", detail: "Tối đa 500.000đ · áp dụng cho vé sự kiện 8Wonder", type: "percent" as const, value: 10, cap: 500000, minTier: "Vàng" },
  { code: "8WONDER200", title: "Giảm 200.000đ khi mua từ 2 vé", detail: "Áp dụng cho mọi khu vực · không cộng dồn", type: "fixed" as const, value: 200000, cap: 200000, minQty: 2 },
  { code: "VPOINTX2", title: "Tích điểm gấp đôi cho đơn này", detail: "Không giảm giá · nhận thêm VPoint sau sự kiện", type: "points" as const, value: 0, cap: 0 },
];
export type EventVoucher = typeof EVENT_VOUCHERS[number];
