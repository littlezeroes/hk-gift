
import { color as dlsColors } from "../packages/tokens/generated/color"
export const CTA_OPTIONS = [
  { id: "champagne", name: "Champagne satin", description: "Vàng mịn, phản sáng nhẹ. Nhẹ nhàng và dễ dùng." },
  { id: "bevel", name: "Gold bevel", description: "Cạnh vát mảnh, bóng sát bề mặt và mặt giữa phẳng." },
  { id: "noir", name: "Obsidian gold", description: "Nền đen sâu, viền vàng mảnh và chữ champagne." },
  { id: "glass", name: "Smoked glass", description: "Kính nâu khói, lớp sáng mềm và góc bo 14px." },
  { id: "brushed", name: "Brushed metal", description: "Kim loại xước ngang, ánh vàng lạnh và bề mặt lì." },
  { id: "foil", name: "Gold foil", description: "Vàng lá phản sáng, nếp gấp ngang và vệt sáng chéo." },
  { id: "ivory", name: "Ivory gold", description: "Mặt ngà sáng, viền vàng. Hình khối gọn và ít hiệu ứng." },
  { id: "outline", name: "Gold outline", description: "Nền trong, đường viền vàng đôi. Nhẹ và thoáng." },
  { id: "fold", name: "Folded ingot", description: "Hai mặt kim loại, cắt góc như chi tiết gấp trong logo." },
  { id: "inset", name: "Noir inset", description: "Nền nâu đen, viền vàng chìm và khối bo 14px." },
] as const;

export const CTA_COLOR_OPTIONS = [
  { id: "logo-black", name: "Đen ấm", description: "Nền đen của logo, chữ theo phần kim loại sáng.", background: dlsColors["vp-light"]["color-component-vinclub-logo-ink"], foreground: dlsColors["vp-light"]["color-component-vinclub-logo-stone"] },
  { id: "logo-bronze", name: "Bronze trầm", description: "Màu nâu kim loại ở mặt gấp, chữ champagne giảm vàng.", background: dlsColors["vp-light"]["color-component-vinclub-logo-bronze"], foreground: dlsColors["vp-light"]["color-component-vinclub-logo-stone"] },
  { id: "graphite", name: "Xám than", description: "Một hướng trung tính hơn để so với sắc nâu ấm của logo.", background: dlsColors["vp-light"]["color-component-vinclub-logo-graphite"], foreground: dlsColors["vp-light"]["color-component-vinclub-logo-chalk"] },
  { id: "logo-stone", name: "Stone", description: "Lấy màu cạnh sáng của logo làm nền, chữ đen ấm.", background: dlsColors["vp-light"]["color-component-vinclub-logo-stone"], foreground: dlsColors["vp-light"]["color-component-vinclub-logo-ink"] },
] as const;

export const LOGO_PALETTE = [
  { name: "Đen ấm", color: dlsColors["vp-light"]["color-component-vinclub-logo-ink"] },
  { name: "Nâu kim loại", color: dlsColors["vp-light"]["color-component-vinclub-logo-metal"] },
  { name: "Bronze", color: dlsColors["vp-light"]["color-component-vinclub-logo-bronze"] },
  { name: "Taupe", color: dlsColors["vp-light"]["color-component-vinclub-logo-taupe"] },
  { name: "Cạnh sáng", color: dlsColors["vp-light"]["color-component-vinclub-logo-stone"] },
] as const;

export const CTA_COLOR_BASELINE = { id: "beige-control", name: "Vàng be trước", description: "Màu trước để đối chiếu cùng hình dáng và bề mặt phẳng.", background: dlsColors["vp-light"]["color-component-vinclub-logo-baseline-fill"], foreground: dlsColors["vp-light"]["color-component-vinclub-logo-baseline-ink"] } as const;

export function isCtaMaterial(value: string | null): boolean {
  return [...CTA_OPTIONS, ...CTA_COLOR_OPTIONS, CTA_COLOR_BASELINE].some(option => option.id === value);
}
