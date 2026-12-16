import type { Metadata } from "next"
import { GsmAnimations } from "./animations"

export const metadata: Metadata = { title: "GSM · Animation" }

/* Huy 16/12 "làm cho tao 1 page show 3 animation": Loading vào ví · Educate bấm thẻ Sinh lời · Linh vật và xu rơi ở Chi tiết Sinh lời. */
export default function GsmAnimationsPage() {
  return <GsmAnimations />
}
