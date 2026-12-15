import type { IconSvgElement } from "@hugeicons/react"

/*
 * DLS solid icons (Hugeicons Pro) — Figma Iconography odn9VQWuqLkEQugrUMefl4 / vsp-design-os src/ui/atoms/Icon/solid.ts.
 * The free @hugeicons/core-free-icons package is stroke-only, so the Solid glyphs the DLS uses are inlined here 1:1
 * (24 viewBox) and rendered with the normal <HugeiconsIcon icon={…} /> — never pass strokeWidth (they are filled).
 */

const BANK = "scale(0.991736)"

/** bank · Style=Solid, Type=Standard — Iconography 3657:27190 · List Item prefix type=Bank (I5208:4611;4638:10987),
 *  "Thêm Ngân hàng liên kết" row / "Thêm liên kết" method card (k8O7 40049055:416431, wROJ8 40025542:23148). */
export const BankSolidIcon = [
  ["path", { key: "0", transform: `${BANK} translate(2.016728 18.90625)`, fill: "currentColor", d: "M19.6624 0.705833 C19.6624 0.316012 19.3464 0 18.9566 0 L0.705834 0 C0.315986 0 -3.8912e-05 0.316055 3.5931e-09 0.705903 L0.000231503 3.02501 C0.000273213 3.44265 0.338846 3.78119 0.756482 3.78119 L18.9061 3.78119 C19.3238 3.78119 19.6624 3.4426 19.6624 3.02494 L19.6624 0.705833 Z" }],
  ["path", { key: "1", transform: `${BANK} translate(4.033333 11.338867)`, fill: "currentColor", d: "M10.0833 6.05493 L15.6292 6.05493 L15.6292 0 L10.0833 0 L10.0833 6.05493 Z M0 6.05492 L5.54583 6.05492 L5.54583 0 L0 0 L0 6.05492 Z" }],
  ["path", { key: "2", transform: `${BANK} translate(2.017057 1.008789)`, fill: "currentColor", d: "M9.46387 0.095161 C9.69227 -0.0317152 9.96985 -0.0317254 10.1982 0.095161 L19.2734 5.13618 C19.5134 5.26955 19.662 5.52278 19.6621 5.79731 L19.6621 8.11176 C19.662 8.50152 19.3458 8.81781 18.9561 8.81782 L0.705078 8.81782 C0.315439 8.81762 2.43894e-05 8.50144 0 8.11176 L0 5.79731 C6.09201e-05 5.52273 0.148638 5.26953 0.388672 5.13618 L9.46387 0.095161 Z M9.82715 4.7895 C9.27032 4.7895 8.81845 5.2405 8.81836 5.79731 C8.81836 6.3542 9.27026 6.8061 9.82715 6.8061 L9.83594 6.8061 C10.3928 6.8061 10.8447 6.3542 10.8447 5.79731 C10.8446 5.2405 10.3928 4.7895 9.83594 4.7895 L9.82715 4.7895 Z" }],
] as unknown as IconSvgElement

/** alert-02 · Style=Solid, Type=Rounded — Iconography 3657:14106 · invalid source on the method card
 *  (wROJ8 40025542:23148: 16px, Foreground/Danger, after the source name) and Slot Popup Warning (4457:530). */
export const Alert02SolidIcon = [
  ["path", { key: "0", transform: `scale(${2 / 3}) translate(0 ${(36 - 29.2498) / 2})`, fill: "currentColor", d: "M13.9862 2.33008C15.7831 -0.776481 20.2167 -0.776464 22.0136 2.33008L33.4814 22.1562C35.2817 25.2689 33.0944 29.25 29.4677 29.25H6.53215C2.90549 29.2499 0.718146 25.2689 2.51848 22.1562L13.9862 2.33008ZM18.0009 19.125C17.1725 19.125 16.5009 19.7966 16.5009 20.625C16.5009 21.4534 17.1725 22.125 18.0009 22.125H18.0146C18.8429 22.1249 19.5145 21.4533 19.5146 20.625C19.5145 19.7967 18.8429 19.1251 18.0146 19.125H18.0009ZM18.0009 8.625C17.1725 8.625 16.5009 9.2966 16.5009 10.125V16.125C16.5009 16.9534 17.1725 17.625 18.0009 17.625C18.8293 17.625 19.5009 16.9534 19.5009 16.125V10.125C19.5009 9.29661 18.8293 8.62502 18.0009 8.625Z" }],
] as unknown as IconSvgElement

/** information-circle · Style=Solid, Type=Rounded (24 grid) — chữ "i" khoét trong hình tròn đặc; user 2026-11-18 ⓘ Tổng thanh toán. */
export const InformationCircleSolidIcon = [
  ["path", { key: "0", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd", d: "M12 1.75C6.339 1.75 1.75 6.339 1.75 12S6.339 22.25 12 22.25 22.25 17.661 22.25 12 17.661 1.75 12 1.75ZM12.9 16.5a.9.9 0 0 1-1.8 0v-5a.9.9 0 0 1 1.8 0v5ZM12 6.6a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z" }],
] as unknown as IconSvgElement

/** flash · Style=Solid (24 grid) — tia chớp đặc, trạng thái đèn flash đang BẬT trên máy quét QR (user 2026-11-19 "bật đèn flash -> icon solid"). */
export const FlashSolidIcon = [
  ["path", { key: "0", fill: "currentColor", d: "M13.62 1.9c.5-.6 1.47-.18 1.37.6L14.2 9h4.55c.85 0 1.3 1 .74 1.64l-8.1 9.47c-.5.6-1.47.17-1.37-.61L10.8 13H6.25c-.85 0-1.3-1-.74-1.64L13.62 1.9Z" }],
] as unknown as IconSvgElement

/* ── Top navigation back glyphs (vsp-design-os atoms/Icon/solid.ts + assets/icons/gsm-nav-back.svg, copied 1:1) ──
 * Spec organisms/Header/top-nav-bar.spec.json: "Back = chevron (ArrowLeft01VAppIcon), never an arrow" for VSP;
 * GreenSM plain back = its own arrow asset (_Back global Brand=GreenSM 40019186:3449); circle back = solid chevron. */

/** arrow-left-01 V-app · _Back global (VSP) — sharp chevron, butt cap / miter join. Render with strokeWidth={1.7}. */
export const ArrowLeft01VAppIcon = [
  ["path", { key: "0", fill: "none", strokeLinecap: "butt", strokeLinejoin: "miter", strokeMiterlimit: 16, d: "M17 4L9 12L17 20" }],
] as unknown as IconSvgElement

/** chevron-left solid · Top navigation bar shape=Circle back (4436:1527). Filled — no strokeWidth. */
export const ChevronLeftSolidIcon = [
  ["path", { key: "0", fill: "currentColor", d: "M14.6262 2.95964C15.0168 2.56912 15.6498 2.56912 16.0403 2.95964C16.4308 3.35017 16.4308 3.98318 16.0403 4.3737L8.41399 12L16.0403 19.6263C16.4308 20.0168 16.4308 20.6498 16.0403 21.0404C15.6498 21.4309 15.0168 21.4309 14.6262 21.0404L6.29289 12.707C5.90237 12.3165 5.90237 11.6835 6.29289 11.293L14.6262 2.95964Z" }],
] as unknown as IconSvgElement

/** GreenSM back arrow · gsm-nav-back.svg (13.833 × 11.374) placed at (6, 6.3131) in the 24 box. Filled — no strokeWidth. */
export const GsmBackIcon = [
  ["path", { key: "0", transform: "translate(6 6.3131)", fill: "currentColor", d: "M5.23763 0.194365C5.49847 -0.0653847 5.92019 -0.064732 6.18001 0.195993C6.43976 0.456828 6.43911 0.878556 6.17839 1.13838L2.28109 5.02021H13.1665C13.5346 5.02021 13.8329 5.3186 13.833 5.68672C13.833 6.0549 13.5347 6.35322 13.1665 6.35322H2.28027L6.17839 10.2351C6.43917 10.4949 6.43978 10.9166 6.18001 11.1774C5.92026 11.4382 5.4985 11.4395 5.23763 11.1799L0.196126 6.15953C0.0704963 6.03443 1.44045e-06 5.86401 0 5.68672C4.10713e-05 5.50952 0.0705942 5.33977 0.196126 5.21471L5.23763 0.194365Z" }],
] as unknown as IconSvgElement

/** cancel-circle · Solid Rounded — Iconography 5153:27753 (SearchBar / field clear), copied 1:1 from vsp-design-os
 *  atoms/Icon/solid.ts. Figma draws it in a 16 box (×1.5 into the 24 viewBox). user 2026-11-17: field clear is solid. */
export const CancelCircleSolidIcon = [
  ["path", { key: "0", transform: "scale(1.5) translate(0.83301 0.83301)", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd", d: "M7.16699 0C11.125 3.27826e-07 14.334 3.20895 14.334 7.16699C14.334 11.125 11.125 14.334 7.16699 14.334C3.20895 14.334 0 11.125 0 7.16699C5.06639e-07 3.20895 3.20895 0 7.16699 0ZM9.63867 4.69531C9.37833 4.43497 8.95567 4.43498 8.69531 4.69531L7.16699 6.22461L5.63867 4.69629C5.37831 4.43595 4.95565 4.43593 4.69531 4.69629C4.43536 4.95663 4.43522 5.37843 4.69531 5.63867L6.22363 7.16699L4.69531 8.69531C4.43521 8.95555 4.43536 9.37736 4.69531 9.6377C4.95565 9.89805 5.37831 9.89804 5.63867 9.6377L7.16699 8.10938L8.69531 9.63867C8.95567 9.89901 9.37833 9.89901 9.63867 9.63867C9.89901 9.37832 9.89901 8.95566 9.63867 8.69531L8.10938 7.16699L9.63867 5.63867C9.89901 5.37833 9.89901 4.95567 9.63867 4.69531Z" }],
] as unknown as IconSvgElement
