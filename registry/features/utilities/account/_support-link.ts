"use client"
/* Lối vào Tạo yêu cầu hỗ trợ từ một giao dịch (dòng "Gửi yêu cầu hỗ trợ" ở Kết quả / Chi tiết giao dịch dùng chung).
   Figma Help Center: bấm dòng này mở form Tạo yêu cầu hỗ trợ đã điền sẵn Dịch vụ theo giao dịch (user 01/12: nối sang form mới,
   điền sẵn Dịch vụ theo loại giao dịch và gắn mã giao dịch; chỉ đổi đích điều hướng, không đổi UI màn giao dịch). */
import * as React from "react"
import { useRouter } from "@registry/lib/preview-navigation"
import { SUPPORT_SERVICES } from "./_support-data"

export type SupportService = (typeof SUPPORT_SERVICES)[number]
const KEEP = ["brand", "theme", "embedded", "hostCanvas", "previewHostBar"]

/** Dịch vụ của form theo loại / tên giao dịch (topup, withdraw, bill, earn… hoặc tiêu đề tiếng Việt). */
export function supportServiceOf(kind?: string): SupportService {
  const k = (kind ?? "").toLowerCase()
  if (/withdraw|rút|earn|sinh lời/.test(k)) return "Nạp/Rút tiền"
  if (/bill|vas|hóa đơn|hoá đơn|điện|nước|internet|cước|data|mã thẻ|điện thoại/.test(k)) return "Thanh toán hóa đơn"
  if (/topup|nạp/.test(k)) return "Nạp tiền vào ví"
  return "Các vấn đề khác"
}

/** Đường dẫn form Tạo yêu cầu hỗ trợ cho một giao dịch, giữ tham số xem thử (brand, theme, embedded…). */
export function supportRequestPath(tx: { kind?: string; id: string }, search = typeof window === "undefined" ? "" : window.location.search) {
  const here = new URLSearchParams(search)
  const next = new URLSearchParams()
  for (const key of KEEP) { const value = here.get(key); if (value) next.set(key, value) }
  next.set("from", "transaction")
  next.set("service", supportServiceOf(tx.kind))
  next.set("tx", tx.id)
  return `/core-wallet/account/support?${next.toString()}`
}

/** Handler cho dòng "Gửi yêu cầu hỗ trợ": mở form Tạo yêu cầu hỗ trợ của giao dịch. */
export function useSupportRequest() {
  const router = useRouter()
  return React.useCallback((tx: { kind?: string; id: string }) => router.push(supportRequestPath(tx)), [router])
}
