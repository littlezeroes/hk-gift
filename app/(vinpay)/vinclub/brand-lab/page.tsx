import type { Metadata } from "next"
import inventory from "@vinpay/.claude/workflows/vinclub-motion-brand/inventory.json"
import BrandLab from "./lab"

export const metadata: Metadata = {
  title: "VinClub · Sáu hướng thể hiện",
  description: "Sáu ngôn ngữ hình ảnh và chuyển động từ Gusto, MachineX, Wise, Shop, Anthropic và Rivian, dựng thành sáu concept cho một VinClub.",
}

export default function BrandLabPage() {
  return <BrandLab references={inventory.concepts.map(item => ({ id: item.id, title: item.reference_title, url: item.reference_url }))} />
}
