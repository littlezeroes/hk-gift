"use client";
/* Panel trái (tab Mua sắm): chọn phương án Vinpearl × VinWonders và chế độ API mô phỏng cho phương án 2.
 * Markup theo các dock `vk-theme-dock vk-config-dock` trong page.tsx (cột cấu hình cố định bên trái; `.vk-left` cũ đang bị ẩn toàn cục). */
import { useApiMode, usePartnerOption, writeApiMode, writePartnerOption, type ApiMode, type PartnerOption } from "./store";

const OPTIONS: { id: PartnerOption; label: string; sub: string }[] = [
  { id: "web", label: "1 · Vỏ native, lõi web", sub: "1 tháng · không API" },
  { id: "native", label: "2 · Native + API", sub: "GĐ1 31/12 · GĐ2 31/01" },
];
const API_MODES: { id: ApiMode; label: string; sub: string }[] = [
  { id: "ok", label: "Bình thường", sub: "~0,5 s" },
  { id: "slow", label: "Chậm", sub: "×4" },
  { id: "error", label: "Lỗi", sub: "mọi endpoint" },
];

export function PartnerPanel() {
  const option = usePartnerOption();
  const api = useApiMode();
  return <nav className="vk-theme-dock vk-config-dock" aria-label="Vinpearl × VinWonders">
    <p>Vinpearl × VinWonders</p>
    {/* dls-allow: raw-button — review dock outside the phone frame, same markup as the vk-config-dock docks in page.tsx. */}
    {OPTIONS.map(o => <button type="button" key={o.id} aria-pressed={option === o.id} onClick={() => writePartnerOption(o.id)}>{o.label}<small>{o.sub}</small></button>)}
    <p>API mô phỏng · phương án 2</p>
    {/* dls-allow: raw-button — review dock outside the phone frame, same markup as the vk-config-dock docks in page.tsx. */}
    {API_MODES.map(m => <button type="button" key={m.id} aria-pressed={api === m.id} onClick={() => writeApiMode(m.id)}>{m.label}<small>{m.sub}</small></button>)}
  </nav>;
}
