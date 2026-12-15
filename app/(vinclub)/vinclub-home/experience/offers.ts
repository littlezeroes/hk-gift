import { serviceVisualUrl } from "@vsp/design-system/components/ui/service-visual";
// Ưu đãi của tab Mua sắm: một nguồn dữ liệu với luồng voucher cũ (december/benefits.tsx);
// chỉ ánh xạ sang asset silver-gold và logo thật. Điểm/giá là dữ liệu mẫu của prototype.
import { REDEMPTION_CATALOG } from "../december/benefits";

export type OfferBrand = "WinMart" | "VinWonders" | "Vinpearl" | "Vinmec" | "Xanh SM" | "VinBus";
export type OfferCategory = "Ăn uống" | "Mua sắm" | "Nghỉ dưỡng" | "Vui chơi" | "Xe cộ" | "Sức khỏe";
/** Thứ tự hiển thị của bộ lọc "Loại ưu đãi". */
export const OFFER_CATEGORIES: OfferCategory[] = ["Ăn uống", "Mua sắm", "Nghỉ dưỡng", "Vui chơi", "Xe cộ", "Sức khỏe"];

export const BRAND_ART: Record<OfferBrand, string> = {
  WinMart: "/vinclub-visual/silver-gold/illus-voucher/winmart.webp",
  VinWonders: "/vinclub-visual/silver-gold/illus-voucher/vinwonders.webp",
  Vinpearl: "/vinclub-visual/silver-gold/illus-voucher/vinpearl.webp",
  Vinmec: "/vinclub-visual/silver-gold/illus-voucher/vinmec.webp",
  "Xanh SM": "/vinclub-visual/silver-gold/illus-voucher/xanhsm.webp",
  VinBus: "/vinclub-visual/silver-gold/illus-voucher/vinbus.webp",
};
export const BRAND_LOGO: Record<OfferBrand, string> = {
  WinMart: "/vinclub-vouchers/logos-cut/winmart.png",
  VinWonders: "/vinclub-vouchers/logos-cut/vinwonders.png",
  Vinpearl: "/vinclub-vouchers/logos-cut/vinpearl.png",
  Vinmec: "/vinclub-vouchers/logos-cut/vinmec.png",
  "Xanh SM": "/vinclub-vouchers/logos-cut/xanh-sm.png",
  VinBus: "/vinclub-vouchers/logos-cut/vinbus.png",
};
/** Loại ưu đãi theo từng offer (không theo brand: Vinpearl có cả đêm nghỉ lẫn ẩm thực). */
const OFFER_CATEGORY: Record<string, OfferCategory> = {
  cvpmeal: "Ăn uống", cw: "Mua sắm", cw100: "Mua sắm", cvp: "Nghỉ dưỡng", cww: "Vui chơi", cww50: "Vui chơi",
  cb: "Xe cộ", cbday: "Xe cộ", cgs: "Xe cộ", cgs30: "Xe cộ", cvm: "Sức khỏe", cvmcheck: "Sức khỏe",
};
/** Dự phòng cho id lạ: loại gần nhất theo brand. */
const BRAND_CATEGORY: Record<OfferBrand, OfferCategory> = {
  WinMart: "Mua sắm", VinWonders: "Vui chơi", Vinpearl: "Nghỉ dưỡng", Vinmec: "Sức khỏe", "Xanh SM": "Xe cộ", VinBus: "Xe cộ",
};
export const BRANDS: OfferBrand[] = ["WinMart", "VinWonders", "Vinpearl", "Vinmec", "Xanh SM", "VinBus"];

export type Offer = { id: string; brand: OfferBrand; title: string; detail: string; cost: number; art: string; logo: string; category: OfferCategory };

const normalizeBrand = (brand: string): OfferBrand => (brand === "GreenSM" ? "Xanh SM" : brand) as OfferBrand;

/** Art riêng cho ưu đãi thứ hai của mỗi thương hiệu (rà chéo 2026-11-12 MK §5: tránh 2 thẻ cùng hình); dùng bộ 3D có sẵn, không gen mới. */
const OFFER_ART: Record<string, string> = {
  cw100: serviceVisualUrl("consumer"),
  cww50: serviceVisualUrl("experience"),
  cbday: serviceVisualUrl("events"),
  cvpmeal: "/vinclub-visual/silver-gold/icon-category/food.webp",
  cvmcheck: serviceVisualUrl("health"),
  cgs30: serviceVisualUrl("car"),
};
/** Tiền theo chuẩn app (R1): "50.000đ" — dữ liệu gốc ở december/benefits viết "50.000 ₫". */
export const vnd = (text: string) => text.replace(/(\d) ₫/g, "$1đ");

export const OFFERS: Offer[] = REDEMPTION_CATALOG.map(item => {
  const brand = normalizeBrand(item.brand);
  return { id: item.id, brand, title: vnd(item.title), detail: vnd(item.detail), cost: item.cost, art: OFFER_ART[item.id] ?? BRAND_ART[brand], logo: BRAND_LOGO[brand], category: OFFER_CATEGORY[item.id] ?? BRAND_CATEGORY[brand] ?? "Mua sắm" };
});

/** Các loại ưu đãi có ít nhất một offer trong danh sách, theo thứ tự hiển thị. */
export const categoriesOf = (list: Offer[]) => OFFER_CATEGORIES.filter(c => list.some(o => o.category === c));

/** Voucher đã sở hữu, đọc từ store của luồng cũ (`vinclub:december-benefits:v1`). */
export type OwnedVoucher = { id: string; brand: OfferBrand; title: string; detail: string; expiry: string; date: string; used: boolean };
export const BENEFITS_STORE_KEY = "vinclub:december-benefits:v1";
export function readOwnedVouchers(): OwnedVoucher[] {
  try {
    const raw = localStorage.getItem(BENEFITS_STORE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    const list = (parsed as { vouchers?: unknown })?.vouchers;
    if (!Array.isArray(list)) return [];
    return list
      .filter((v): v is Record<string, unknown> => !!v && typeof v === "object")
      .filter(v => typeof v.id === "string" && !!v.id && typeof v.brand === "string"
        && typeof v.title === "string" && !!v.title && typeof v.detail === "string"
        && typeof v.expiry === "string" && typeof v.used === "boolean"
        && typeof v.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.date)
        && Number.isFinite(Date.parse(v.date)) && new Date(v.date).toISOString().slice(0, 10) === v.date)
      .map(v => ({ id: String(v.id ?? ""), brand: normalizeBrand(String(v.brand ?? "")), title: vnd(String(v.title ?? "")), detail: vnd(String(v.detail ?? "")), expiry: String(v.expiry ?? ""), date: String(v.date ?? ""), used: v.used === true }))
      .filter((v, i, vouchers) => Object.hasOwn(BRAND_ART, v.brand) && vouchers.findIndex(item => item.id === v.id) === i);
  } catch {
    return [];
  }
}

export const formatVPoint = (n: number) => `${n.toLocaleString("vi-VN")} VPoint`;
export const formatNumber = (n: number) => n.toLocaleString("vi-VN");
