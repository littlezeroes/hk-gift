"use client"

/*
 * Thành phần dùng chung trong section "Bổ sung thông tin"
 * Figma B59vkwL2oTi5tjhBfNij3p · 64:214747 (Stepper 64:165871, [Section] Thông tin khoản vay 64:214884,
 * textField dạng chọn 9:33198 + arrow-down-01, sheet chọn 64:214887 / 64:215003 / 64:215163).
 */

import { useEffect, useRef, useState, type ReactNode } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, ArrowUp01Icon, Search01Icon } from "@hugeicons/core-free-icons"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { CoreSearchBar as SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { InfoCard, InfoRow } from "../_kit/ui"
import { LOAN, normalize, type Option } from "./data"

/* Stepper 3 bước = LoanStepper dùng chung ở _kit/ui (gộp với bước Xác nhận / Ký hợp đồng) */

/* ── Card section v2 (nền trắng, bo 16, padding 12) ─────────────────── */
export function FormCard({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <InfoCard title={title} className={className}>
      <div
        className="flex flex-col gap-[var(--vp-space-stack-md)]"
        data-align-exempt="ô nhập DLS TextField (pl 14 + viền 1) trong card pad 12 — gate xếp nhầm là dialog vì ô căn giữa màn"
      >
        {children}
      </div>
    </InfoCard>
  )
}

/* ── [Section] Thông tin khoản vay — mặc định thu gọn (64:214883 / 64:214884) ── */
export function LoanSummaryCard({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <section className="rounded-16 bg-background p-[var(--vp-space-card-padding-compact)]">
      {/* Hàng đầu thẻ = DLS ItemListItem (label Title/S + subtitle Body/S), chạm để xổ chi tiết */}
      <ItemListItem
        label="Thông tin khoản vay"
        subtitle={LOAN.summary}
        onPress={() => setOpen((o) => !o)}
        className="items-start gap-[var(--vp-space-inline-md)] py-0"
        suffix={<HugeiconsIcon icon={open ? ArrowUp01Icon : ArrowDown01Icon} size={20} className="mt-[var(--vp-space-detail-gap)] text-foreground-tertiary" />}
      />
      {open && (
        // Hàng chi tiết = [VSP] itemList nhãn/giá trị (Figma 64:214884 Container) — dùng chung InfoRow
        <div className="mt-[var(--vp-space-stack-md)] flex flex-col">
          {LOAN.rows.map((r) => (
            <InfoRow key={r.label} label={r.label} value={r.value} />
          ))}
        </div>
      )}
    </section>
  )
}

/* ── textField dạng chọn (label nổi + arrow-down-01) → mở sheet ─────── */
export function SelectField({
  label,
  value,
  error,
  onOpen,
  field,
  chevron = true,
}: {
  label: string
  value?: string
  error?: string
  onOpen: () => void
  field: string
  /** Ô mở sheet nhập tự do (vd. địa chỉ) không có mũi tên */
  chevron?: boolean
}) {
  return (
    <div
      data-field={field}
      // Chạm → mở sheet; chặn focus/click mặc định để input không giành focus của ô search trong sheet
      onMouseDown={(e) => e.preventDefault()}
      onClickCapture={(e) => {
        e.stopPropagation()
        onOpen()
      }}
    >
      <TextField
        readOnly
        label={label}
        value={value ?? ""}
        error={error}
        // Focus bằng bàn phím (Tab) → mở sheet
        onFocus={(e) => {
          e.currentTarget.blur()
          onOpen()
        }}
        className="cursor-pointer truncate"
        wrapperClassName="[&_.vsp-text-field-control]:cursor-pointer"
        trailingIcon={chevron ? <HugeiconsIcon icon={ArrowDown01Icon} size={24} className="text-foreground" /> : undefined}
      />
    </div>
  )
}

/* ── Sheet chọn 1 giá trị: radio list, có/không search ──────────────── */
export function OptionSheet({
  open,
  title,
  options,
  value,
  onSelect,
  onClose,
  onBack,
  searchPlaceholder,
  initialQuery = "",
  variant = "radio",
}: {
  open: boolean
  title: string
  options: Option[]
  value?: string
  onSelect: (value: string) => void
  onClose: () => void
  /** Có onBack → nút ChevronLeft (sheet Phường/Xã quay về Tỉnh); không → nút X đóng */
  onBack?: () => void
  searchPlaceholder?: string
  /** Từ khoá gõ sẵn khi mở (state "không tìm thấy kết quả" 64:215005) */
  initialQuery?: string
  /** "radio" = label + Radio bên phải · "bank" = logo + tên + tên đầy đủ, chạm để chọn */
  variant?: "radio" | "bank"
}) {
  const [query, setQuery] = useState(initialQuery)
  const hasSearch = !!searchPlaceholder
  const searchRef = useRef<HTMLInputElement>(null)
  // Sheet có search mở lên là focus ô tìm kiếm (Figma: bàn phím bật sẵn)
  useEffect(() => {
    if (!open || !hasSearch) return
    const t = window.setTimeout(() => searchRef.current?.focus({ preventScroll: true }), 60)
    return () => window.clearTimeout(t)
  }, [open, hasSearch])
  const q = normalize(query)
  const list = q ? options.filter((o) => normalize(`${o.label} ${o.sublabel ?? ""}`).includes(q)) : options

  const close = () => {
    setQuery("")
    onClose()
  }
  const pick = (v: string) => {
    setQuery("")
    onSelect(v)
  }

  return (
    <BottomSheet
      open={open}
      onClose={close}
      title={title}
      closeIcon={onBack ? "chevron" : "x"}
      onBack={onBack ? () => { setQuery(""); onBack() } : close}
      height={hasSearch ? "max" : "hug"}
      // Khung điện thoại 844px: tính theo khung (overlay fixed bám transform) thay vì 100dvh
      className={hasSearch ? "h-[calc(100%-44px)] bg-background" : "max-h-[calc(100%-44px)] bg-background"}
    >
      {hasSearch && (
        <div className="sticky top-0 z-10 bg-background pb-[var(--vp-space-stack-sm)]">
          <SearchBar ref={searchRef} value={query} onChange={setQuery} placeholder={searchPlaceholder} aria-label={searchPlaceholder} />
        </div>
      )}
      {list.length === 0 ? (
        <EmptyState emptyKind="search"
          className="pt-[var(--vp-space-section-break)]"
          title="Không tìm thấy kết quả"
        />
      ) : (
        <ItemList role="radiogroup" aria-label={title}>
          {list.map((o) =>
            variant === "bank" ? (
              <ItemListItem prefixType="avatar"
                key={o.value}
                label={o.label}
                subtitle={o.sublabel}
                prefix={
                  o.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={o.logo} alt="" width={44} height={44} className="size-full rounded-full border border-border-secondary object-cover" />
                  ) : undefined
                }
                onPress={() => pick(o.value)}
              />
            ) : (
              <div key={o.value} className="cursor-pointer" onClick={() => pick(o.value)}>
                <ItemListItem
                  label={o.label}
                  className="[&_p.typo-title-s]:typo-body-m"
                  suffix={<Radio checked={o.value === value} aria-label={o.label} />}
                />
              </div>
            ),
          )}
        </ItemList>
      )}
    </BottomSheet>
  )
}
