"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — 206:63605 "[Sheet] Cảnh báo lừa đảo"
 * [VSP] bottomSheet hug · sheetHeader onlyGrabber · CTA "Đã hiểu".
 */

import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Button } from "@vsp/design-system/components/base/button/button"
import { LargeTitle } from "../_kit/ui"
import { ASSET, BenefitRow } from "./_shared"

const TIPS = [
  "Chỉ tải ứng dụng chính thức từ CH Play (Android) hoặc App Store (iOS).",
  "Không cung cấp thông tin cá nhân hoặc mã OTP cho bất kỳ ai qua mạng xã hội, điện thoại, ứng dụng lạ hoặc đường link không rõ nguồn gốc.",
  "Không chuyển bất kỳ khoản phí nào để được giải ngân hoặc xét duyệt hồ sơ dưới bất kỳ hình thức nào.",
  "Kiểm tra kỹ tên công ty cho vay trước khi thực hiện giao dịch.",
  "Khi nghi ngờ có dấu hiệu lừa đảo, hãy liên hệ hotline 19006954 của TNEX Finance hoặc… của …..để được tư vấn và hỗ trợ kịp thời.",
]

export function FraudSheet({ open, onClose, onConfirm }: { open: boolean; onClose: () => void; onConfirm: () => void }) {
  return (
    <BottomSheet open={open} onClose={onClose}>
      <div className="flex flex-col gap-[var(--vp-space-item-content-gap)] pt-[var(--vp-space-section-break)]">
        {/* Ảnh khiên crop 125% (bỏ viền trong suốt của asset) bằng background để khung ảnh = vùng hiển thị */}
        <div
          aria-hidden
          className="h-[80px] w-[82px] bg-[length:125%] bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${ASSET}/fraud-shield.png)` }}
        />
        <LargeTitle inset={false} className="[&>div]:pb-0" title="Cảnh báo lừa đảo" />
        <div className="flex flex-col">
          {TIPS.map((t) => (
            <BenefitRow
              key={t}
              className="py-[var(--vp-space-stack-sm)]"
              prefix={<HugeiconsIcon icon={CheckmarkCircle02Icon} size={24} strokeWidth={1.5} className="text-foreground-success" />}
              description={t}
              descriptionClassName="typo-body-m text-foreground-secondary"
            />
          ))}
        </div>
      </div>
      <div className="pt-[var(--vp-space-section-heading-inset)]">
        <Button className="w-full" onClick={onConfirm}>Đã hiểu</Button>
      </div>
    </BottomSheet>
  )
}
