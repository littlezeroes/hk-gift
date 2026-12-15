
import { driverAsset } from "@core-app/driver-care/optimized-assets"
import { Zap, PiggyBank, Banknote, CreditCard, ShieldCheck, UtensilsCrossed, HeartPulse, ShoppingBag, Bus, Wrench, ShoppingBasket, Palmtree, MoreHorizontal, Fuel, Car } from "./_icons"
import { reached, tierName, type Cat, type Sub, type Fin, type Product } from "./_content"
import { cn } from "@core/lib/utils"
import { rankVisual } from "./rank-config"

/* Icon + helper dùng chung cho Trang chủ / Ưu đãi / Tài chính */
export const CAT_ICON: Record<Cat, typeof Zap> = { "di-chuyen": Car, "van-hanh": Wrench, "suc-khoe": HeartPulse, "an-uong": UtensilsCrossed, "mua-sam": ShoppingBag, "giai-tri": Palmtree }
export const FIN_ICON: Record<Product, typeof Zap> = { "Ứng lương": Zap, "Vay tiêu dùng": Banknote, "Vay trả góp": CreditCard, "Sinh lời": PiggyBank, "Bảo hiểm": ShieldCheck }
export const finValue = (f: Fin, phase: Parameters<typeof reached>[0], tier: number) =>
  f.byTier && !reached(phase, f.byTier) ? "Kiểm tra điều kiện" : f.byTier ? `Hạn mức theo hạng ${tierName(tier)}` : f.value
export const SUB_ICON: Record<Sub, typeof Zap> = {
  "di-chuyen": Car,
  "an-uong": UtensilsCrossed, "nhu-yeu-pham": ShoppingBasket, "suc-khoe": HeartPulse, "mua-sam": ShoppingBag,
  "vui-choi": Palmtree, "sac-pin": Fuel, "bao-duong": Wrench,
}

/** One shared brand surface keeps the category grid visually quiet. */
export const SUB_SURFACE: Record<Sub | "khac", string> = {
  "di-chuyen": "bg-brand-subtle",
  "an-uong": "bg-brand-subtle",
  "nhu-yeu-pham": "bg-brand-subtle",
  "suc-khoe": "bg-brand-subtle",
  "mua-sam": "bg-brand-subtle",
  "vui-choi": "bg-brand-subtle",
  "sac-pin": "bg-brand-subtle",
  "bao-duong": "bg-brand-subtle",
  khac: "bg-brand-subtle",
}

/* Restored original cyan/gold 3D family. */
const FINANCE_3D = "/driver-care/icons/v2/"
const OFFERS_3D = "/driver-care/icons/v2/"
export const FIN_ICON_3D: Record<Product, string | null> = {
  "Ứng lương": `${FINANCE_3D}ung-luong.png`,
  "Vay tiêu dùng": `${FINANCE_3D}vay-tieu-dung.png`,
  "Sinh lời": `${FINANCE_3D}sltd.png`,
  "Bảo hiểm": `${FINANCE_3D}bao-hiem.png`,
  "Vay trả góp": `${FINANCE_3D}vay-tra-gop.png`,
}
export const SUB_ICON_3D: Record<Sub | "khac", string | null> = {
  "di-chuyen": null,
  "an-uong": `${OFFERS_3D}an-uong.png`,
  "nhu-yeu-pham": `${OFFERS_3D}nhu-yeu-pham.png`,
  "suc-khoe": `${OFFERS_3D}suc-khoe.png`,
  "mua-sam": `${OFFERS_3D}mua-sam.png`,
  "vui-choi": `${OFFERS_3D}vui-choi.png`,
  "sac-pin": "/driver-care/icons/road-v2/charge.png",
  "bao-duong": `${OFFERS_3D}bao-duong.png`,
  khac: `${OFFERS_3D}khac.png`,
}
export const finIcon3D = (p: Product, _opt: string | null) => FIN_ICON_3D[p]
export const subIcon3D = (k: Sub | "khac", _opt: string | null) => SUB_ICON_3D[k]

/** Compatibility wrapper for the shared icon slots. */
export function Icon3D({ src, fallback: F = MoreHorizontal, size, className }: { src: string | null; fallback?: typeof Zap; size: number; className?: string }) {
  if (src) return <img decoding="async" src={driverAsset(src)} alt="" width={size} height={size} style={{ width: size, height: size }} className={cn("object-contain shrink-0", className)} draggable={false} />
  return <F size={Math.round(size * 0.6)} className={cn("text-foreground-brand", className)} />
}

/* Asset chờ Codex gen (brief: artifacts/driver-care-style/tier-benefits) — null = dùng icon nét */
export const TIER_BADGE_3D = { 1: rankVisual(1).badge, 2: rankVisual(2).badge, 3: rankVisual(3).badge, 4: rankVisual(4).badge }
export const BENEFIT_ICON_3D: Record<string, string | null> = { "tc-dac-biet": null, "van-hanh": null, "bac-tai-xanh": null, "gan-bo": null } // uu-dai-phi / sac-pin / diem-cho-uu-tien / gan-bo.png
