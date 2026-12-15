"use client"

import { Suspense } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { useDC } from "@core-app/driver-care/_ui"
import { BASE, InfoCard, NavHeader, Row, Stepper } from "../_shared"

/* Figma 64:214737 — Xác nhận thông tin */
const CARDS: { title: string; rows: [string, string][] }[] = [
  { title: "Thông tin khoản vay", rows: [
    ["Số tiền vay", "12.000.000đ"], ["Kỳ hạn", "6 tháng"], ["Lãi suất (2,7%/tháng)", "1.996.800đ"],
    ["Tạm tính phải trả mỗi tháng", "2.332.800 đ"], ["Ngày bắt đầu trả", "12/08/2026"], ["Tổng dự kiến phải trả", "14.056.800đ"],
  ] },
  { title: "Thông tin cá nhân", rows: [
    ["Họ và tên", "Nguyễn Văn A"], ["Số điện thoại", "0987654321"], ["Giới tính", "Nam"], ["Ngày sinh", "12/12/2000"],
    ["CCCD", "079079079079"], ["CMND", "079777999"], ["Ngày cấp", "10/10/2025"], ["Ngày hết hạn", "12/12/2040"],
    ["Nơi cấp", "Bộ Công An"], ["Địa chỉ thường trú", "24 Nguyễn Văn Trỗi, P. 17, TP. Hồ Chí Minh"],
    ["Địa chỉ hiện tại", "24 Nguyễn Văn Trỗi, P. 17, TP. Hồ Chí Minh"],
  ] },
  { title: "Thông tin nghề nghiệp", rows: [
    ["Mục đích vay", "Mua phương tiện đi lại"], ["Nghề nghiệp", "Nhân viên công ty"], ["Thu nhập hằng tháng", "20.000.000 ₫"],
  ] },
  { title: "Phương thức giải ngân", rows: [
    ["Phương thức", "20.000.000đ"], ["Ngân hàng", "Techcombank"], ["Số tài khoản", "0123456789"], ["Chủ tài khoản", "Nguyễn Văn A"],
  ] },
  { title: "Thông tin người liên hệ khẩn cấp 1", rows: [["Họ và tên", "Nguyễn Văn B"], ["Mối quan hệ", "Bố/Mẹ"], ["Số điện thoại", "0123456789"]] },
  { title: "Thông tin người liên hệ khẩn cấp 2", rows: [["Họ và tên", "Nguyễn Thị C"], ["Mối quan hệ", "Bố/Mẹ"], ["Số điện thoại", "0123456789"]] },
]

function Screen() {
  const router = useRouter()
  const { href } = useDC()
  return <main className="relative mx-auto min-h-dvh max-w-[390px] bg-secondary text-foreground pb-[var(--vp-layout-clearance-action-spacious)]">
    <div className="sticky top-0 z-10">
      <NavHeader title="Đăng ký khoản vay" glyph="arrow" onBack={() => router.push(href("/driver-care/vay-nhanh/bo-sung-1/bo-sung-thong-tin"))} />
      <Stepper current={1} />
    </div>
    <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-surface-block-inset)] pt-[var(--vp-space-stack-md)]">
      {CARDS.map(c => <InfoCard key={c.title} title={c.title}>{c.rows.map(([l, v]) => <Row key={l} label={l} value={v} />)}</InfoCard>)}
    </div>
    <FixedBottom showHomeIndicator className="mx-auto max-w-[390px] px-[var(--vp-space-screen-inset)] pb-0">
      <Button variant="primary" className="w-full" onClick={() => router.push(href(BASE + "/ky-hop-dong"))}>Xác nhận thông tin</Button>
    </FixedBottom>
  </main>
}

export default function Page() {
  return <Suspense><Screen /></Suspense>
}
