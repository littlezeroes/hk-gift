import type { Metadata } from "next"
import { GsmPrototype } from "./prototype"

export const metadata: Metadata = { title: "GSM · Prototype" }

/* Huy 15/12 "tách ra 1 bản full journey của GSM … từ onboarding đến full journey" → "làm thành 1 prototype brand là GSM":
   một khung máy chạy app thật (Home host + Tiện ích + lớp kích hoạt) với brand GSM, bắt đầu từ ví chưa kích hoạt; bấm đi hết hành trình. */
export default function GsmJourneyPage() {
  return <GsmPrototype />
}
