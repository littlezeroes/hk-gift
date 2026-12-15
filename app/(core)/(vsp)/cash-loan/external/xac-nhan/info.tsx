"use client"

/*
 * Xác nhận thông tin — Figma B59vkwL2oTi5tjhBfNij3p node 64:215997 (390×2037, màn dài cuộn)
 * = instance 64:214737 trong section 64:214736 "Xác nhận thông tin".
 * Header "Đăng ký khoản vay" + Stepper (bước 2) → 6 thẻ thông tin → fixedBottom CTA.
 * Figma để CTA "Label" (placeholder) → dùng "Xác nhận" và đi xac-nhan-contract.
 */

import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader, InfoCard, InfoRow, LoanStepper } from "./_shared"

type Group = { title: string; rows: [string, string][] }

const GROUPS: Group[] = [
  {
    title: "Thông tin khoản vay",
    rows: [
      ["Số tiền vay", "12.000.000đ"],
      ["Kỳ hạn", "6 tháng"],
      ["Lãi suất (2,7%/tháng)", "1.996.800đ"],
      ["Tạm tính phải trả mỗi tháng", "2.332.800 đ"],
      ["Ngày bắt đầu trả", "12/08/2026"],
      ["Tổng dự kiến phải trả", "14.056.800đ"],
    ],
  },
  {
    title: "Thông tin cá nhân",
    rows: [
      ["Họ và tên", "Nguyễn Văn A"],
      ["Số điện thoại", "0987654321"],
      ["Giới tính", "Nam"],
      ["Ngày sinh", "12/12/2000"],
      ["CCCD", "079079079079"],
      ["CMND", "079777999"],
      ["Ngày cấp", "10/10/2025"],
      ["Ngày hết hạn", "12/12/2040"],
      ["Nơi cấp", "Bộ Công An"],
      ["Địa chỉ thường trú", "24 Nguyễn Văn Trỗi, P. 17, TP. Hồ Chí Minh"],
      ["Địa chỉ hiện tại", "24 Nguyễn Văn Trỗi, P. 17, TP. Hồ Chí Minh"],
    ],
  },
  {
    title: "Thông tin nghề nghiệp",
    rows: [
      ["Mục đích vay", "Mua phương tiện đi lại"],
      ["Nghề nghiệp", "Nhân viên công ty"],
      ["Thu nhập hằng tháng", "20.000.000đ"],
    ],
  },
  {
    title: "Phương thức giải ngân",
    rows: [
      ["Ngân hàng", "Techcombank"],
      ["Số tài khoản", "0123456789"],
      ["Chủ tài khoản", "Nguyễn Văn A"],
    ],
  },
  {
    title: "Thông tin người liên hệ khẩn cấp 1",
    rows: [
      ["Họ và tên", "Nguyễn Văn B"],
      ["Mối quan hệ", "Bố/Mẹ"],
      ["Số điện thoại", "0123456789"],
    ],
  },
  {
    title: "Thông tin người liên hệ khẩn cấp 2",
    rows: [
      ["Họ và tên", "Nguyễn Thị C"],
      ["Mối quan hệ", "Bố/Mẹ"],
      ["Số điện thoại", "0123456789"],
    ],
  },
]

export default function XacNhanInfo() {
  const { go } = useFlow()
  return (
    <Screen
      className="bg-secondary"
      header={
        <FlowHeader title="Đăng ký khoản vay">
          <LoanStepper current={2} />
        </FlowHeader>
      }
      bottom={
        <FixedBottom showHomeIndicator>
          <Button className="w-full" onClick={() => go("xac-nhan-contract")}>
            Xác nhận
          </Button>
        </FixedBottom>
      }
    >
      <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-md)] pb-[var(--vp-space-stack-md)]">
        {GROUPS.map((g) => (
          <InfoCard key={g.title} title={g.title}>
            {g.rows.map(([l, v], i) => (
              <InfoRow key={`${l}-${i}`} label={l} value={v} />
            ))}
          </InfoCard>
        ))}
      </div>
    </Screen>
  )
}
