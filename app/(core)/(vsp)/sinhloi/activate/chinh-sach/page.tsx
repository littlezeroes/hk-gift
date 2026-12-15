"use client"

/*
 * VinPay Earn · Chính sách quyền riêng tư — Figma k8O71GbRiiWsL0xG0f1qSh 40027140:64595
 * Header (title left, Inter Bold 18/28 in Figma) + HTML placeholder → scrollable policy text on bg sub-primary.
 */

import * as React from "react"
import { HomeIndicator } from "../_nav"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { useRouter } from "@registry/lib/preview-navigation"
import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons"
import { useBrandWalletText as useBrandText } from "@core-app/(vsp)/core-wallet/_brand-name"

const POLICY: [string, string][] = [
  ["1. Phạm vi áp dụng", "Chính sách này mô tả cách VinPay và đối tác WealthNet thu thập, sử dụng, chia sẻ và bảo vệ dữ liệu cá nhân của bạn khi đăng ký và sử dụng sản phẩm VinPay Earn."],
  ["2. Dữ liệu được xử lý", "Họ và tên, ngày sinh, số giấy tờ tùy thân, số điện thoại, địa chỉ, ảnh chân dung eKYC, thông tin tài khoản và lịch sử giao dịch liên quan tới VinPay Earn."],
  ["3. Mục đích xử lý", "Định danh khách hàng; giao kết và thực hiện Hợp đồng Hợp tác kinh doanh; tính và chi trả lợi nhuận; phòng chống gian lận, rửa tiền; chăm sóc khách hàng và tuân thủ quy định pháp luật."],
  ["4. Chia sẻ dữ liệu", "VinPay chỉ chia sẻ cho WealthNet các dữ liệu trong Danh Sách Dữ Liệu đã được bạn đồng ý, và cho cơ quan nhà nước có thẩm quyền khi pháp luật yêu cầu."],
  ["5. Lưu trữ và bảo mật", "Dữ liệu được mã hóa khi truyền và lưu trữ, chỉ nhân sự được phân quyền mới có thể truy cập. Thời gian lưu trữ tối đa theo quy định của pháp luật về phòng, chống rửa tiền."],
  ["6. Quyền của chủ thể dữ liệu", "Bạn có quyền được biết, đồng ý, truy cập, chỉnh sửa, rút lại sự đồng ý, yêu cầu xóa, hạn chế xử lý và khiếu nại theo Nghị định 13/2023/NĐ-CP."],
  ["7. Liên hệ", "Mọi yêu cầu liên quan tới dữ liệu cá nhân, vui lòng liên hệ Trung tâm hỗ trợ khách hàng VinPay trong ứng dụng."],
]

export default function ChinhSachPage() {
  const bt = useBrandText()
  const router = useRouter()
  return (
    <div className="relative flex h-[100dvh] w-full max-w-[390px] flex-col overflow-hidden bg-sub-primary text-foreground">
      <Header hostTypography title="Chính sách bảo vệ dữ liệu cá nhân" leading={<SurfaceIconButton appearance="round" aria-label="Quay lại" onClick={() => router.back()}><HugeiconsIcon icon={ArrowLeft02Icon} /></SurfaceIconButton>} />
      <div className="min-h-0 flex-1 overflow-y-auto px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-break)] pt-[var(--vp-space-section-gap)] font-body text-[14px] leading-[20px]">
        {POLICY.map(([h, p]) => (
          <section key={h} className="mb-[var(--vp-space-stack-lg)]">
            <h2 className="mb-[var(--vp-space-stack-xs)] font-title font-semibold">{h}</h2>
            <p>{bt(p)}</p>
          </section>
        ))}
      </div>
      <HomeIndicator className="absolute bottom-0 left-0" />
    </div>
  )
}
