"use client"

import { Suspense, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { ArrowDown01Icon, Cancel01Icon, ViewOffIcon } from "../_icons"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { useDC } from "@core-app/driver-care/_ui"
import { cn } from "@core/lib/utils"
import { HI, InfoCard, NavHeader, Row } from "../_shared"

/*
 * Figma section "Chỉnh sửa - Thông tin bổ sung" (64:216009)
 *   239:70096 Kiểm tra thông tin → "Chỉnh sửa" → 64:216010 sheet Thông tin bổ sung
 *   field → list sheet: 64:216088 Nghề nghiệp · 64:216086 Chức vụ · 64:216087 Nguồn thu nhập
 *   (chọn xong quay lại sheet: 64:216022 / 64:216034 / 64:216046)
 *   Địa chỉ tạm trú → 64:216070 (trống, Lưu disabled) → 64:216078 (đã nhập) → 64:216058 (sheet đủ thông tin)
 *   Lưu → 239:70301 Kiểm tra thông tin (đã cập nhật) → Tiếp tục → Xác nhận thông tin
 * ?state= default | sheet | nghe-nghiep | chuc-vu | nguon-thu-nhap | dia-chi | dia-chi-filled | sheet-filled | updated
 */

const OPTIONS = {
  job: { title: "Nghề nghiệp", items: ["Nhân viên văn phòng", "Tự kinh doanh/Chủ doanh nghiệp", "Cán bộ / Công chức viên chức nhà nước", "Bác sĩ/Nhân viên y tế", "Công nhân", "Tự do", "Học sinh/Sinh viên", "Nội trợ", "Khác"] },
  role: { title: "Chức vụ", items: ["Quản lý cấp cao", "Trưởng phòng/Giám sát", "Nhân viên", "Thực tập sinh/Khác"] },
  income: { title: "Nguồn thu nhập", items: ["Tiền lương", "Kinh doanh", "Tiết kiệm", "Thừa kế"] },
} as const
type ListKey = keyof typeof OPTIONS
type Sheet = null | "form" | ListKey | "address"
type Info = { job: string; role: string; income: string; address: string }

const INITIAL: Info = { job: "Nhân viên văn phòng", role: "Nhân viên", income: "Tiền lương", address: "" }
const FILLED: Info = { job: "Cán bộ / Công chức viên chức nhà nước", role: "Trưởng phòng/Giám sát", income: "Kinh doanh", address: "123 Hoang Sa, Phường Sài Gòn, Hồ Chí Minh" }
const UPDATED: Info = { ...FILLED, address: "Ấp 12, Xã Vĩnh Hi, Phường Nhiêu Lộc, TP Hồ Chí Minh" }

function preset(state: string): { saved: Info; draft: Info; sheet: Sheet; addr: string } {
  switch (state) {
    case "sheet": return { saved: INITIAL, draft: INITIAL, sheet: "form", addr: "" }
    case "nghe-nghiep": return { saved: INITIAL, draft: INITIAL, sheet: "job", addr: "" }
    case "chuc-vu": return { saved: INITIAL, draft: { ...INITIAL, job: FILLED.job }, sheet: "role", addr: "" }
    case "nguon-thu-nhap": return { saved: INITIAL, draft: { ...INITIAL, job: FILLED.job, role: FILLED.role }, sheet: "income", addr: "" }
    case "dia-chi": return { saved: INITIAL, draft: { ...FILLED, address: "" }, sheet: "address", addr: "" }
    case "dia-chi-filled": return { saved: INITIAL, draft: { ...FILLED, address: "" }, sheet: "address", addr: "123 Hoang Sa" }
    case "sheet-filled": return { saved: INITIAL, draft: FILLED, sheet: "form", addr: "" }
    case "updated": return { saved: UPDATED, draft: UPDATED, sheet: null, addr: "" }
    default: return { saved: INITIAL, draft: INITIAL, sheet: null, addr: "" }
  }
}

/** sheetHeader type=full with the close (X) icon on the left, as in Figma. */
function SheetTitle({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return <>
    <button type="button" aria-label="Đóng" onClick={onClose} className="absolute left-[var(--vp-space-screen-inset)] top-1/2 -translate-y-1/2 size-[24px] flex items-center justify-center text-foreground"><HI icon={Cancel01Icon} /></button>
    {children}
  </>
}

function SelectField({ label, value, onOpen }: { label: string; value: string; onOpen: () => void }) {
  return <div onClickCapture={e => { e.preventDefault(); onOpen() }} className="cursor-pointer">
    <TextField label={label} value={value} readOnly aria-haspopup="dialog" onKeyDown={e => { if (e.key === "Enter" || e.key === " ") onOpen() }}
      trailingIcon={<HI icon={ViewOffIcon} className="text-foreground" />} />
  </div>
}

function Screen() {
  const router = useRouter()
  const { href, state } = useDC()
  const init = preset(state)
  const [saved, setSaved] = useState<Info>(init.saved)
  const [draft, setDraft] = useState<Info>(init.draft)
  const [sheet, setSheet] = useState<Sheet>(init.sheet)
  const [addr, setAddr] = useState(init.addr)
  const [more, setMore] = useState(false)

  const openForm = () => { setDraft(saved); setSheet("form") }
  const close = () => setSheet(null)
  const pick = (key: ListKey, v: string) => { setDraft(d => ({ ...d, [key]: v })); setSheet("form") }

  const personal: [string, string][] = [["Loại giấy tờ", "Căn cước công dân"], ["CCCD", "079079079079"], ["Họ và tên", "Nguyễn Văn A"]]
  const personalMore: [string, string][] = [["Giới tính", "Nam"], ["Ngày sinh", "12/12/2000"], ["Ngày cấp", "10/10/2025"], ["Nơi cấp", "Bộ Công An"]]
  const extra: [string, string][] = [
    ["Nghề nghiệp", saved.job], ["Chức vụ", saved.role], ["Mã số thuế", "0912880123801"], ["Nguồn thu nhập", saved.income],
    // Figma 239:70096 shows "Nguyễn Văn A" as placeholder for an empty address
    ["Địa chỉ tạm trú", saved.address || "Nguyễn Văn A"], ["Thuộc đối tượng", "Người cư trú"],
  ]

  return <main className="relative mx-auto min-h-dvh max-w-[390px] bg-secondary text-foreground pb-[var(--vp-layout-clearance-action-spacious)]">
    <div className="sticky top-0 z-10">
      <NavHeader title="Kiểm tra thông tin" onBack={() => router.back()} />
    </div>
    <div className="flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-surface-block-inset)] py-[var(--vp-space-section-gap)]">
      <InfoCard title="Thông tin cá nhân" action={
        <TextButton size="24" aria-expanded={more} onClick={() => setMore(v => !v)} className="gap-[var(--vp-space-inline-xs)] text-brand-pressed">
          {more ? "Thu gọn" : "Xem thêm"}<HI icon={ArrowDown01Icon} size={22} className={cn("transition-transform", more && "rotate-180")} />
        </TextButton>}>
        {[...personal, ...(more ? personalMore : [])].map(([l, v]) => <Row key={l} label={l} value={v} />)}
      </InfoCard>
      <InfoCard title="Thông tin bổ sung" action={<TextButton size="24" onClick={openForm} className="text-brand-pressed">Chỉnh sửa</TextButton>}>
        {extra.map(([l, v]) => <Row key={l} label={l} value={v} />)}
      </InfoCard>
    </div>
    <FixedBottom showHomeIndicator className="mx-auto max-w-[390px] px-[var(--vp-space-screen-inset)] pb-0">
      <Button variant="primary" className="w-full" onClick={() => router.back()}>Tiếp tục</Button>
    </FixedBottom>

    {/* 64:216010 — Thông tin bổ sung */}
    <BottomSheet open={sheet === "form"} onClose={close} title={<SheetTitle onClose={close}>Thông tin bổ sung</SheetTitle>}>
      <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-inline-sm)] pb-[var(--vp-space-detail-stack)]">
        <SelectField label="Nghề nghiệp" value={draft.job} onOpen={() => setSheet("job")} />
        <SelectField label="Chức vụ" value={draft.role} onOpen={() => setSheet("role")} />
        <SelectField label="Nguồn thu nhập" value={draft.income} onOpen={() => setSheet("income")} />
        <div onClickCapture={e => { e.preventDefault(); setAddr(draft.address); setSheet("address") }} className="cursor-pointer">
          <TextField label="Địa chỉ tạm trú" value={draft.address} readOnly />
        </div>
      </div>
      <div className="px-[var(--vp-space-inline-sm)] pt-[var(--vp-space-section-heading-inset)]">
        <Button variant="primary" className="w-full" onClick={() => { setSaved(draft); close() }}>Lưu</Button>
      </div>
    </BottomSheet>

    {/* 64:216088 / 64:216086 / 64:216087 — danh sách chọn */}
    {(["job", "role", "income"] as const).map(key => <BottomSheet key={key} open={sheet === key} onClose={() => setSheet("form")}
      title={<SheetTitle onClose={() => setSheet("form")}>{OPTIONS[key].title}</SheetTitle>}>
      <ul role="radiogroup" aria-label={OPTIONS[key].title} className="flex flex-col px-[var(--vp-space-inline-sm)] pb-[var(--vp-space-detail-stack)]">
        {OPTIONS[key].items.map(item => {
          const id = `${key}-${item}`
          return <li key={item}>
            <label htmlFor={id} className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-md)] cursor-pointer">
              <span className="flex-1 min-w-0 typo-body-m text-foreground">{item}</span>
              <Radio id={id} checked={draft[key] === item} onPress={() => pick(key, item)}
                className={cn("bg-sub-primary", draft[key] === item ? "border-[1.5px] border-foreground" : "border-border-bold")} />
            </label>
          </li>
        })}
      </ul>
    </BottomSheet>)}

    {/* 64:216070 / 64:216078 — Địa chỉ tạm trú */}
    <BottomSheet open={sheet === "address"} onClose={() => setSheet("form")} title={<SheetTitle onClose={() => setSheet("form")}>Địa chỉ tạm trú</SheetTitle>}>
      <form onSubmit={e => { e.preventDefault(); if (addr.trim()) { setDraft(d => ({ ...d, address: addr.trim() })); setSheet("form") } }} className="flex flex-col gap-[var(--vp-space-section-heading-inset)] px-[var(--vp-space-inline-sm)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-detail-stack)]">
        <TextField label="Địa chỉ chi tiết" value={addr} autoFocus onChange={e => setAddr(e.target.value)} />
        <Button type="submit" variant="primary" className="w-full" disabled={!addr.trim()}>Lưu</Button>
      </form>
    </BottomSheet>
  </main>
}

export default function Page() {
  return <Suspense><Screen /></Suspense>
}
