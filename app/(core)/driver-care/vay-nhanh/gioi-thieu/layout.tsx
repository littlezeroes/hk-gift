import type { ReactNode } from "react"
import { Google_Sans_Flex } from "next/font/google"

/* Figma Cash Loan dùng "Google Sans Flex" (không phải Google Sans) — nạp riêng cho nhóm này để khớp metric chữ. */
const flex = Google_Sans_Flex({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], display: "swap", adjustFontFallback: false })

export default function GioiThieuLayout({ children }: { children: ReactNode }) {
  return <div className={flex.className + " [--font-heading-family:inherit] [--font-title-family:inherit] [--font-body-family:inherit] [--font-caption-family:inherit]"}>{children}</div>
}
