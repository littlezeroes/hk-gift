"use client"

import { useRouter } from "next/navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { SectionTitle } from "../../_ui"
import { FlowScreen, useFlow } from "../../_flow"

/* B5. Kiểm tra thông tin — từ CCCD (read-only) + thông tin bổ sung (sửa được) */
export default function EkycInfo() {
  const router = useRouter()
  const { href } = useFlow()
  return (
    <FlowScreen title="Kiểm tra thông tin" confirmExit cta={<Button className="w-full" onClick={() => router.push(href("/driver-care/ekyc/result"))}>Xác nhận</Button>}>
      <SectionTitle title="Thông tin cá nhân" />
      <ItemList className="px-[var(--vp-space-card-padding)]">
        <ItemListItem label="Loại giấy tờ" metadata="Căn cước công dân" divider />
        <ItemListItem label="Số CCCD" metadata="0790 7907 9079" divider />
        <ItemListItem label="Họ và tên" metadata="Nguyễn Văn A" divider />
        <ItemListItem label="Ngày sinh" metadata="01/01/1990" />
      </ItemList>
      <SectionTitle title="Thông tin bổ sung" action="Chỉnh sửa" href="#" />
      <ItemList className="px-[var(--vp-space-card-padding)]">
        <ItemListItem label="Nghề nghiệp" metadata="Tài xế công nghệ" divider />
        <ItemListItem label="Nguồn thu nhập" metadata="Thu nhập từ GSM" divider />
        <ItemListItem label="Mã số thuế" metadata="Chưa có" />
      </ItemList>
    </FlowScreen>
  )
}
