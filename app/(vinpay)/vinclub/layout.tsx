import "./fonts.css"
import "./theme.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "VinClub · Sơn mài sống",
  description: "Concept VinClub xuyên suốt Product, IA, UI, visual và 3D tương tác. 36 màn đại diện, 5 hành trình; dữ liệu minh họa, không có giao dịch thật.",
}

export default function VinClubLayout({ children }: { children: React.ReactNode }) {
  return children
}
