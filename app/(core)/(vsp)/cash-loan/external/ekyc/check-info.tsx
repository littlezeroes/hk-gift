"use client"

/*
 * Kiểm tra thông tin — Figma "[Screen] Kiểm tra thông tin"
 *   239:68718 (Full) · 239:69891 (NFC riêng) · 239:69067 (OCR riêng — dữ liệu bổ sung khác)
 * "Tiếp tục" → Xác thực khuôn mặt. "Chỉnh sửa" → flow "Chỉnh sửa thông tin" (Bổ sung thông tin).
 *
 * Thẻ + hàng key–value + CTA chữ dùng chung với Xác nhận thông tin: InfoCard / InfoRow / CardAction (_kit/ui).
 */

import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { cn } from "@core/lib/utils"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { CardAction, FlowHeader, InfoCard, InfoRow } from "../_kit/ui"
import { useEkycMode, type EkycMode } from "./shared"

type Row = [label: string, value: string]

const PERSONAL: Row[] = [
  ["Loại giấy tờ", "Căn cước công dân"],
  ["CCCD", "079079079079"],
  ["Họ và tên", "Nguyễn Văn A"],
]

/** Hiện khi bấm "Xem thêm" — Figma chỉ vẽ trạng thái thu gọn; nhãn theo trường trên CCCD. */
const PERSONAL_MORE: Row[] = [
  ["Ngày sinh", "01/01/1990"],
  ["Giới tính", "Nam"],
  ["Quê quán", "TP Hồ Chí Minh"],
  ["Nơi thường trú", "Phường Nhiêu Lộc, TP Hồ Chí Minh"],
]

const EXTRA_CHIP: Row[] = [
  ["Nghề nghiệp", "Nhân viên văn phòng"],
  ["Chức vụ", "Nhân viên"],
  ["Mã số thuế", "0912880123801"],
  ["Nguồn thu nhập", "Tiền lương"],
  ["Địa chỉ tạm trú", "Nguyễn Văn A"],
  ["Thuộc đối tượng", "Người cư trú"],
]

const EXTRA: Record<EkycMode, Row[]> = {
  full: EXTRA_CHIP,
  nfc: EXTRA_CHIP,
  ocr: [
    ["Nghề nghiệp", "Cán bộ / Công chức viên chức nhà nước"],
    ["Chức vụ", "Trưởng phòng/Giám sát"],
    ["Mã số thuế", "0912880123801"],
    ["Nguồn thu nhập", "Kinh doanh"],
    ["Địa chỉ tạm trú", "Ấp 12, Xã Vĩnh Hi, Phường Nhiêu Lộc, TP Hồ Chí Minh"],
    ["Thuộc đối tượng", "Người cư trú"],
  ],
}

function InfoRows({ rows }: { rows: Row[] }) {
  return (
    <>
      {rows.map(([label, value]) => (
        <InfoRow key={label} label={label} value={value} />
      ))}
    </>
  )
}

export function CheckInfo() {
  const mode = useEkycMode()
  const { go } = useFlow()
  const [expanded, setExpanded] = useState(false)

  return (
    <Screen
      className="bg-secondary"
      header={<FlowHeader title="Kiểm tra thông tin" />}
      bottom={
        <FixedBottom showHomeIndicator>
          <Button className="w-full" onClick={() => go("ekyc-face")}>
            Tiếp tục
          </Button>
        </FixedBottom>
      }
    >
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-section-gap)]">
        <InfoCard
          title="Thông tin cá nhân"
          action={
            <CardAction
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
              icon={
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  size={20}
                  strokeWidth={1.5}
                  className={cn("transition-transform duration-200", expanded && "rotate-180")}
                />
              }
            >
              {expanded ? "Thu gọn" : "Xem thêm"}
            </CardAction>
          }
        >
          <InfoRows rows={expanded ? [...PERSONAL, ...PERSONAL_MORE] : PERSONAL} />
        </InfoCard>

        <InfoCard title="Thông tin bổ sung" action={<CardAction onClick={() => go("bo-sung-form")}>Chỉnh sửa</CardAction>}>
          <InfoRows rows={EXTRA[mode]} />
        </InfoCard>
      </div>
    </Screen>
  )
}
