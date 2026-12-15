"use client"

/*
 * Kiểm tra thông tin + Chỉnh sửa thông tin bổ sung — Figma B59vkwL2oTi5tjhBfNij3p
 * section 64:216009 "Chỉnh sửa - Thông tin bổ sung":
 *   239:70096 [Screen] Kiểm tra thông tin (trước sửa) → "Chỉnh sửa"
 *   → 64:216010 sheet "Thông tin bổ sung" (form) → 64:216088 sheet "Nghề nghiệp" (radio 9 dòng)
 *   → 64:216022 form → 64:216086 sheet "Chức vụ" → 64:216034 form → 64:216087 sheet "Nguồn thu nhập"
 *   → 64:216046 form → 64:216070 / 64:216078 sheet "Địa chỉ tạm trú" (textField, Lưu tắt khi rỗng)
 *   → 64:216058 form đã điền → "Lưu" → 239:70301 Kiểm tra thông tin (sau sửa) → "Tiếp tục".
 * State dựng sẵn (initialSheet): "form" 64:216010 · "job" 64:216088 (cùng UI Chức vụ 64:216086 / Nguồn thu nhập 64:216087)
 * · "address" 64:216070.
 */

import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, ArrowUp01Icon } from "@hugeicons/core-free-icons"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { OptionSheet, SelectField } from "../bo-sung/parts"
import { CardAction, FlowHeader, InfoCard, InfoRow } from "./_shared"

const OPTIONS = {
  job: {
    label: "Nghề nghiệp",
    items: [
      "Nhân viên văn phòng",
      "Tự kinh doanh/Chủ doanh nghiệp",
      "Cán bộ / Công chức viên chức nhà nước",
      "Bác sĩ/Nhân viên y tế",
      "Công nhân",
      "Tự do",
      "Học sinh/Sinh viên",
      "Nội trợ",
      "Khác",
    ],
  },
  position: {
    label: "Chức vụ",
    items: ["Quản lý cấp cao", "Trưởng phòng/Giám sát", "Nhân viên", "Thực tập sinh/Khác"],
  },
  income: {
    label: "Nguồn thu nhập",
    items: ["Tiền lương", "Kinh doanh", "Tiết kiệm", "Thừa kế"],
  },
} as const

type PickKey = keyof typeof OPTIONS
type Extra = Record<PickKey, string> & { address: string }
export type SheetState = null | "form" | PickKey | "address"

const INITIAL: Extra = {
  job: "Nhân viên văn phòng",
  position: "Nhân viên",
  income: "Tiền lương",
  address: "",
}

/** Phần đuôi địa chỉ hệ thống ghép sau địa chỉ chi tiết (Figma 64:216058). */
const ADDRESS_SUFFIX = ", Phường Sài Gòn, Hồ Chí Minh"

export default function XacNhanKiemTra({ initialSheet = null }: { initialSheet?: SheetState }) {
  const { go } = useFlow()
  const [saved, setSaved] = useState<Extra>(INITIAL)
  const [draft, setDraft] = useState<Extra>(INITIAL)
  const [sheet, setSheet] = useState<SheetState>(initialSheet)
  const [addressInput, setAddressInput] = useState("")
  const [expanded, setExpanded] = useState(false)

  const openForm = () => {
    setDraft(saved)
    setSheet("form")
  }
  const pick = (key: PickKey, value: string) => {
    setDraft((d) => ({ ...d, [key]: value }))
    setSheet("form")
  }

  return (
    <Screen
      className="bg-secondary"
      header={<FlowHeader title="Kiểm tra thông tin" />}
      bottom={
        <FixedBottom showHomeIndicator className="z-40">
          <Button className="w-full" onClick={() => go("xac-nhan-contract")}>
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
              onClick={() => setExpanded((v) => !v)}
              icon={<HugeiconsIcon icon={expanded ? ArrowUp01Icon : ArrowDown01Icon} size={20} strokeWidth={1.5} />}
            >
              {expanded ? "Thu gọn" : "Xem thêm"}
            </CardAction>
          }
        >
          <InfoRow label="Loại giấy tờ" value="Căn cước công dân" />
          <InfoRow label="CCCD" value="079079079079" />
          <InfoRow label="Họ và tên" value="Nguyễn Văn A" />
          {expanded && (
            <>
              <InfoRow label="Giới tính" value="Nam" />
              <InfoRow label="Ngày sinh" value="12/12/2000" />
              <InfoRow label="Ngày cấp" value="10/10/2025" />
              <InfoRow label="Nơi cấp" value="Bộ Công An" />
              <InfoRow label="Địa chỉ thường trú" value="24 Nguyễn Văn Trỗi, P. 17, TP. Hồ Chí Minh" />
            </>
          )}
        </InfoCard>

        <InfoCard title="Thông tin bổ sung" action={<CardAction onClick={openForm}>Chỉnh sửa</CardAction>}>
          <InfoRow label="Nghề nghiệp" value={saved.job} />
          <InfoRow label="Chức vụ" value={saved.position} />
          <InfoRow label="Mã số thuế" value="0912880123801" />
          <InfoRow label="Nguồn thu nhập" value={saved.income} />
          <InfoRow label="Địa chỉ tạm trú" value={saved.address || "Nguyễn Văn A"} />
          <InfoRow label="Thuộc đối tượng" value="Người cư trú" />
        </InfoCard>
      </div>

      {/* Sheet form "Thông tin bổ sung" — 64:216010 / 64:216058 */}
      <BottomSheet open={sheet === "form"} onClose={() => setSheet(null)} title="Thông tin bổ sung" onBack={() => setSheet(null)} closeIcon="x">
        <div className="flex flex-col gap-[var(--vp-space-stack-md)] pb-[var(--vp-space-detail-stack)]">
          {(Object.keys(OPTIONS) as PickKey[]).map((k) => (
            <SelectField key={k} field={k} label={OPTIONS[k].label} value={draft[k]} onOpen={() => setSheet(k)} />
          ))}
          <SelectField
            field="address"
            label="Địa chỉ tạm trú"
            value={draft.address}
            chevron={false}
            onOpen={() => {
              setAddressInput("")
              setSheet("address")
            }}
          />
        </div>
        <div className="pt-[var(--vp-space-stack-md)]">
          <Button
            className="w-full"
            onClick={() => {
              setSaved(draft)
              setSheet(null)
            }}
          >
            Lưu
          </Button>
        </div>
      </BottomSheet>

      {/* Sheet chọn 1 giá trị — 64:216088 Nghề nghiệp · 64:216086 Chức vụ · 64:216087 Nguồn thu nhập (OptionSheet dùng chung với Bổ sung thông tin) */}
      {(Object.keys(OPTIONS) as PickKey[]).map((k) => (
        <OptionSheet
          key={k}
          open={sheet === k}
          title={OPTIONS[k].label}
          options={OPTIONS[k].items.map((item) => ({ value: item, label: item }))}
          value={draft[k]}
          onSelect={(v) => pick(k, v)}
          onClose={() => setSheet("form")}
        />
      ))}

      {/* Sheet "Địa chỉ tạm trú" — 64:216070 (rỗng, Lưu tắt) / 64:216078 (đã nhập) */}
      <BottomSheet open={sheet === "address"} onClose={() => setSheet("form")} title="Địa chỉ tạm trú" onBack={() => setSheet("form")} closeIcon="x">
        <div className="flex flex-col gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-detail-stack)]">
          <TextField
            label="Địa chỉ chi tiết"
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            autoFocus
          />
          <Button
            className="w-full"
            disabled={!addressInput.trim()}
            onClick={() => {
              setDraft((d) => ({ ...d, address: addressInput.trim() + ADDRESS_SUFFIX }))
              setSheet("form")
            }}
          >
            Lưu
          </Button>
        </div>
      </BottomSheet>
    </Screen>
  )
}
