import "./quality.css"
import type { Metadata } from "next"
import RevolutPatterns from "./client"
import "./native/tokens.css"
import "./native/rev.css"
import "./native/motion.css"
import "./native/spring.css"
import "./native/fidelity.css"

export const metadata: Metadata = {
  title: "Revolut · UI templates by flow",
  description: "Các template UI Revolut iOS khác nhau về bố cục, dựng bằng React và lọc theo flow từ cùng một phiên bản Mobbin.",
}

export default function RevolutPatternsPage() {
  return <RevolutPatterns />
}
