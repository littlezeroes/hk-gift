import type { ReactNode } from "react"
import { cn } from "@core/lib/utils"

/* Original 48-unit pictograms. One silhouette, one optional semantic mark.
 * Theme tokens only; no gradients, raster edges, filters or decorative textures.
 */
const inset = "fill-brand-foreground"
const mark = "stroke-brand-foreground"
const art: Record<string, ReactNode> = {
  "ung-luong": <>
    <rect x="6" y="12" width="36" height="26" rx="6" />
    <path d="M24 19v8l6 3" fill="none" className={mark} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </>,
  "vay-tieu-dung": <>
    <path d="M11 9h24a4 4 0 0 1 4 4v1H9v-1a4 4 0 0 1 2-4Z" opacity=".4" />
    <rect x="6" y="16" width="36" height="24" rx="6" />
    <ellipse cx="24" cy="28" rx="5" ry="6" className={inset} />
  </>,
  sltd: <>
    <circle cx="24" cy="25" r="17" />
    <path d="m16 29 6-6 4 3 7-8m-7 0h7v7" fill="none" className={mark} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </>,
  "vay-tra-gop": <>
    <rect x="8" y="11" width="32" height="30" rx="6" />
    <path d="M17 8v7m14-7v7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <path d="M15 23h18M16 31h2m6 0h2m6 0h0" fill="none" className={mark} strokeWidth="3" strokeLinecap="round" />
  </>,
  "bao-hiem": <path d="M24 6 39 12v12c0 9-7 15-15 19C16 39 9 33 9 24V12Z" />,
  "an-uong": <>
    <path d="M7 22h34c-1 11-7 17-17 17S8 33 7 22Z" />
    <path d="m15 17 23-9m-19 9L40 9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M14 25h20" fill="none" className={mark} strokeWidth="2" strokeLinecap="round" />
  </>,
  "nhu-yeu-pham": <>
    <path d="M8 19h32l-4 20H12Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    <path d="m16 19 8-11 8 11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 26v7m8-7v7" fill="none" className={mark} strokeWidth="3" strokeLinecap="round" />
  </>,
  "suc-khoe": <>
    <path d="M24 40C18 35 7 28 7 19 7 9 19 6 24 15 29 6 41 9 41 19c0 9-11 16-17 21Z" />
    <path d="M24 20v10m-5-5h10" fill="none" className={mark} strokeWidth="3" strokeLinecap="round" />
  </>,
  "mua-sam": <>
    <path d="M12 17h24l3 23H9Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    <path d="M18 18v-5a6 6 0 0 1 12 0v5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M18 20v2m12-2v2" fill="none" className={mark} strokeWidth="3" strokeLinecap="round" />
  </>,
  "vui-choi": <>
    <rect x="11" y="13" width="26" height="27" rx="5" />
    <path d="M19 13V8h10v5M17 40v2m14-2v2" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M24 20v13" fill="none" className={mark} strokeWidth="3" strokeLinecap="round" />
  </>,
  "di-chuyen": <>
    <rect x="10" y="7" width="28" height="33" rx="7" />
    <rect x="14" y="13" width="20" height="13" rx="3" className={inset} />
    <path d="M17 40v2m14-2v2" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <path d="M17 33h1m12 0h1" fill="none" className={mark} strokeWidth="3" strokeLinecap="round" />
  </>,
  "bao-duong": <path d="M38 8a12 12 0 0 0-15 15L9 35a5 5 0 0 0 7 7l13-14A12 12 0 0 0 42 13l-8 7-6-6Z" />,
  khac: <>
    <rect x="8" y="8" width="13" height="13" rx="4" />
    <rect x="27" y="8" width="13" height="13" rx="4" />
    <rect x="8" y="27" width="13" height="13" rx="4" />
    <rect x="27" y="27" width="13" height="13" rx="4" opacity=".4" />
  </>,
}

export function CleanIcon({ name, size, className }: { name: string; size: number; className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width={size} height={size}
      data-driver-icon={name} aria-hidden="true" focusable="false"
      className={cn("shrink-0 text-foreground-brand", className)} fill="currentColor">
      {art[name] ?? art.khac}
    </svg>
  )
}
