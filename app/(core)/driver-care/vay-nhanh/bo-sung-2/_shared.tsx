"use client"

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import type { ReactNode } from "react"
import { ChevronDown, ChevronLeft, Search, X } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { CoreSearchBar as SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { cn } from "@core/lib/utils"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* Shared blocks for bo-sung-2 (Figma mVajVpHwBLc8e54qVQQFkD — Địa chỉ hiện tại 64:215001 · Tài khoản nhận tiền 64:215159). */

export const BASE = "/driver-care/vay-nhanh/bo-sung-2"
export const OVERVIEW = "/driver-care/vay-nhanh/bo-sung-1/bo-sung-thong-tin"
export const OFFER = "/driver-care/vay-nhanh/gioi-thieu/offering"
export const ASSET = "/driver-care/vay-nhanh/bo-sung-2/"

/** Accent-insensitive search ("ho chi" matches "Hồ Chí Minh"). */
export const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim()

/** [VSP] Header — default variant, centred Title/M, ChevronLeft back. */
export function NavHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return <Header hostTypography
    title={title}
    className="[&_.typo-title-m]:w-full [&_.typo-title-m]:text-center"
    leading={<SurfaceIconButton type="button" aria-label="Quay lại" onClick={onBack} tone="default" glyphSize="large"><ChevronLeft /></SurfaceIconButton>}
    trailing={<span aria-hidden="true" className="block w-[36px] h-[44px]" />}
  />
}

const STEPS: ReactNode[] = [<>Thông tin<br />bổ sung</>, <>Xác nhận<br />thông tin</>, "Ký hợp đồng"]

/** Stepper — step 1 "Thông tin bổ sung" is active on every screen of this group. */
export function Stepper() {
  return <div className="relative bg-background px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-md)] h-[var(--vp-layout-loan-stepper)]">
    <div aria-hidden="true" className="absolute left-[69px] right-[69px] top-[var(--vp-space-stack-md)] flex">
      <span className="h-px flex-1 bg-tertiary" /><span className="h-px flex-1 bg-tertiary" />
    </div>
    <ol aria-label="Tiến trình đăng ký" className="relative grid grid-cols-3 gap-[var(--vp-space-inline-lg)]">
      {STEPS.map((label, i) => <li key={i} aria-current={i === 0 ? "step" : undefined} className="flex flex-col items-center gap-[var(--vp-space-stack-xs)]">
        <span className={cn("size-[24px] rounded-full border-[1.5px] bg-background flex items-center justify-center typo-caption-m",
          i === 0 ? "border-border-brand text-foreground-brand" : "border-border-bold text-foreground-tertiary")}>{i + 1}</span>
        <span className="typo-caption-s text-foreground-secondary text-center">{label}</span>
      </li>)}
    </ol>
  </div>
}

/** [Section] card — white, Title/S heading, 12px gap. */
export function SectionCard({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return <section id={id} aria-label={title} className="rounded-28 bg-background p-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-stack-md)] scroll-mt-[var(--vp-layout-clearance-loan-form-header)]">
    <h2 className="typo-title-s text-foreground">{title}</h2>
    {children}
  </section>
}

/** [VSP] textField used as a dropdown trigger (read-only + chevron) — opens a picker. */
export function SelectField({ label, value, onOpen, error, id }: { label: string; value?: string; onOpen?: () => void; error?: string; id?: string }) {
  return <div onClick={onOpen} className={cn(onOpen ? "cursor-pointer" : "cursor-default", "w-full [&_input]:cursor-pointer")}>
    <TextField id={id} label={label} value={value ?? ""} readOnly error={error}
      aria-haspopup={onOpen ? "dialog" : undefined}
      onFocus={e => e.currentTarget.blur()}
      onKeyDown={e => { if (onOpen && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onOpen() } }}
      trailingIcon={<ChevronDown size={24} className="text-foreground" />} />
  </div>
}

/** [VSP] bottomSheet (Max height) with search — X close (left) or ChevronLeft back. */
export function PickerSheet({ open, title, placeholder, query, onQuery, onClose, onBack, children }: {
  open: boolean; title: string; placeholder: string; query: string; onQuery: (v: string) => void
  onClose: () => void; onBack?: () => void; children: ReactNode
}) {
  return <BottomSheet open={open} onClose={onClose} height="max" onBack={onBack} className="max-w-[390px]"
    title={<>{title}{!onBack && <button type="button" aria-label="Đóng" onClick={onClose} className="absolute left-[var(--vp-space-card-padding)] top-1/2 -translate-y-1/2 size-6 flex items-center justify-center text-foreground"><X size={24} /></button>}</>}>
    <div className="py-[var(--vp-space-stack-sm)]"><SearchBar autoFocus value={query} onChange={onQuery} placeholder={placeholder} aria-label={placeholder} /></div>
    {children}
  </BottomSheet>
}

/** Radio list row inside a picker sheet (Body/M label + [VSP] radio). */
export function RadioRow({ label, selected, onPick }: { label: string; selected: boolean; onPick: () => void }) {
  return <div role="option" aria-selected={selected} tabIndex={0} onClick={onPick}
    onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick() } }}
    className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-md)] cursor-pointer active:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-8">
    <span className="flex-1 min-w-0 typo-body-m text-foreground truncate">{label}</span>
    <Radio checked={selected} aria-label={label} className="pointer-events-none" />
  </div>
}

/** Search empty state — "Không tìm thấy kết quả". */
export function EmptyResult() {
  return <div className="flex flex-col items-center gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-section-break)]">
    <Search size={64} strokeWidth={1.75} className="text-foreground-tertiary" aria-hidden="true" />
    <p className="typo-title-xs text-foreground">Không tìm thấy kết quả</p>
  </div>
}

export function HomeIndicator() {
  return <div aria-hidden="true" className="h-[21px] flex items-center justify-center"><HomeIndicatorBar /></div>
}
