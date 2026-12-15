/* GSM kit · act-result · icon Hugeicons (bản pro, không có trong core-free-icons) giữ nguyên hình học Figma, dùng qua DS Icon.
   - FaceIdSquare: "face-id" (khung góc vuông + người), khung 24, vẽ 20.5 lệch 1.75 (inset 10.42% / -3.95% của Figma), nét theo strokeWidth của Icon.
   - InfoCircle: "information-circle" (thân chữ i gấp khúc), khung 24 y nguyên.
   - ChevronRightSolid: "iconSwapS/chevronRight" (arrow-right-01, dạng tô), khung 20 → scale 1.2 vào viewBox 24; dùng strokeWidth={0}.
   Free set khác hình (FaceIdIcon góc bo, InformationCircleIcon chữ i thẳng, ArrowRight01Icon nét 1.5) → ds-gaps.md. */
import type { IconSvgElement } from "@hugeicons/react"

const stroke = { stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }

export const FaceIdSquare = [
  ["path", { key: "0", transform: "translate(1.75 1.75)", ...stroke,
    d: "M15.75 15.25L15.5478 14.4011C15.3807 13.6997 14.8489 13.1425 14.1561 12.9429L11.75 12.2494L11.7497 10.7818C12.6464 10.1766 13.2497 9.04545 13.2497 7.75C13.2497 5.817 11.9065 4.25 10.2497 4.25C8.5928 4.25 7.24966 5.817 7.24966 7.75C7.24966 9.04545 7.85296 10.1766 8.74966 10.7818L8.75 12.2494L6.35885 12.9494C5.68747 13.146 5.16757 13.679 4.98787 14.3551L4.75 15.25" }],
  ["path", { key: "1", transform: "translate(1.75 1.75)", ...stroke,
    d: "M13.25 0.75L17.75 0.75C18.8546 0.75 19.75 1.64543 19.75 2.75V7.25M7.25 0.75L2.75 0.75C1.64543 0.75 0.75 1.64543 0.75 2.75L0.75 7.25M7.25 19.75H2.75C1.64543 19.75 0.75 18.8546 0.75 17.75L0.75 13.25M13.25 19.75H17.75C18.8546 19.75 19.75 18.8546 19.75 17.75V13.25" }],
] as unknown as IconSvgElement

export const InfoCircle = [
  ["path", { key: "0", ...stroke, d: "M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z" }],
  ["path", { key: "1", ...stroke, d: "M12.5 16.5V12.1C12.5 11.5815 12.5 11.3222 12.3536 11.1611C12.2071 11 11.9714 11 11.5 11" }],
  ["path", { key: "2", ...stroke, strokeWidth: 2, d: "M12 8H12.0001" }],
] as unknown as IconSvgElement

export const ChevronRightSolid = [
  ["path", { key: "0", transform: "scale(1.2)", fill: "currentColor",
    d: "M6.86342 4.36344C7.21489 4.01198 7.78539 4.01199 8.13686 4.36344L13.1369 9.36344C13.4882 9.71493 13.4883 10.2855 13.1369 10.6369L8.13686 15.6369C7.78544 15.9883 7.2149 15.9882 6.86342 15.6369C6.51195 15.2854 6.51196 14.7149 6.86342 14.3634L11.2267 10.0002L6.86342 5.63688C6.51198 5.28542 6.51199 4.71491 6.86342 4.36344Z" }],
] as unknown as IconSvgElement
