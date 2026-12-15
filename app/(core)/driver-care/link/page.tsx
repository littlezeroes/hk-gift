"use client"

import { useRouter } from "next/navigation"
import { Landmark, ShieldAlert } from "../_icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { SearchBar } from "@vsp/design-system/components/composite/header/header"
import { FlowScreen, useFlow } from "../_flow"

/* C. LIÊN KẾT NGÂN HÀNG — module riêng. Điều kiện: đã eKYC (thông tin NH phải trùng CCCD).
 * Gọi từ: rút tiền về NH, nạp tiền, bật thanh toán tự động, hoặc gợi ý sau eKYC.
 * state: default · error (tải danh sách lỗi) · lv=l1 → chặn, chuyển eKYC rồi quay lại đây */
const BANKS = ["LPBank", "Techcombank", "BIDV", "VietinBank", "Vietcombank", "MB Bank"]

export default function LinkBank() {
  const router = useRouter()
  const { lv, state, href } = useFlow()

  if (lv !== "l2") {
    return (
      <FlowScreen close cta={<Button className="w-full" onClick={() => router.push(href("/driver-care/ekyc", { from: "link" }))}>Xác thực tài khoản</Button>}>
        <FeedbackState variant="status" icon={<ShieldAlert size={64} />} title="Cần xác thực tài khoản trước"
          description="Thông tin tài khoản ngân hàng phải trùng với CCCD. Xác thực xong bạn sẽ quay lại đây để liên kết." />
      </FlowScreen>
    )
  }

  if (state === "error") {
    return (
      <FlowScreen title="Liên kết ngân hàng" close cta={<Button className="w-full" onClick={() => router.replace(href("/driver-care/link"))}>Thử lại</Button>}>
        <FeedbackState icon={<Landmark size={48} />} title="Có lỗi xảy ra" description="Đã xảy ra sự cố khi tải danh sách ngân hàng. Vui lòng thử lại." />
      </FlowScreen>
    )
  }

  return (
    <FlowScreen title="Liên kết ngân hàng" close>
      <p className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-md)] typo-body-s text-foreground-secondary">Để rút tiền thu nhập về ngân hàng và thanh toán tự động khi số dư VinPay không đủ.</p>
      <SearchBar placeholder="Tìm ngân hàng" />
      <ItemList className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
        {BANKS.map((b, i) => (
          <ItemListItem key={b} label={b} prefix={<Landmark size={24} />} prefixType="icon" showChevron divider={i < BANKS.length - 1}
            onPress={() => router.push(href("/driver-care/link/form", { bank: b }))} />
        ))}
      </ItemList>
    </FlowScreen>
  )
}
