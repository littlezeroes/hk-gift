"use client"

import * as React from "react"
import { isFlowPreview } from "@registry/lib/flow-preview"
import Image from "next/image"
import { Keyboard } from "@vsp/design-system/components/composite/keyboard/keyboard"
import { Icon as HugeiconsIcon } from "@vsp/design-system/components/base/icon/icon"
import { Input } from "@vsp/design-system/components/base/input/input"
import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { Add01Icon, InformationCircleIcon, PencilEdit02Icon, SecurityCheckIcon, Tick02Icon } from "@hugeicons/core-free-icons"
import { Alert02SolidIcon } from "@core/components/ui/dls-icons"
import { cn } from "@core/lib/utils"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { InlineTextButton, WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@vsp/design-system/components/base/tooltip/tooltip"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { HomeIndicator } from "@vsp/design-system/components/composite/screen/screen"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { CW } from "./_style"
import fidelity from "./fidelity.module.css"
import payCta from "./pay-cta.module.css"
import walletHome from "../driver-home/home.module.css"
import hero from "@registry/blocks/phone-frame/hero.module.css"
import { WalletBackground, HeaderBackdrop } from "./_background"
import { WalletLogo } from "./_wallet-logo"
import { AddLinkedBankRow } from "@vsp/design-system/components/composite/bank-logo/bank-logo"

/*
 * Core Wallet — các mảnh dựng màn
 *
 * Mọi số đo và màu nằm trong ./_style.ts, đọc từ màn chuẩn
 * [Screen] Core Wallet / Đang nhập — 40026531:7910.
 * File này chỉ lắp mảnh, KHÔNG tự đặt class style mới.
 *
 * DLS dùng lại: Button · StatusBar · HomeIndicator · BottomSheet.
 */

/* ── Khung máy ───────────────────────────────────────────────────────── */
export function PayScreen({ children, appearance = "home" }: { children: React.ReactNode; appearance?: "reference" | "home" }) {
  // translateZ(0) tạo containing block để BottomSheet (position: fixed) neo
  // vào khung máy thay vì viewport trình duyệt.
  return (
    <div className={cn(CW.screen, appearance === "reference" && fidelity.screen, appearance === "home" && hero.screen)} data-wallet-ui={appearance === "home" || undefined} data-wallet-screen data-wallet-appearance={appearance} data-wallet-background={appearance === "home" ? "vsp-home-light" : undefined}>
      {appearance === "home" && <WalletBackground palette="noir"/>}
      {children}
    </div>
  )
}

/* ── Header ──────────────────────────────────────────────────────────── */
export interface PayHeaderProps {
  /** Match the wallet Home hero; reference preserves the original Figma fixture. */
  appearance?: "reference" | "home"
  /** Nhãn loại giao dịch, Caption/S caps mờ 80% */
  eyebrow?: string
  /** Tên merchant / người nhận — Title/S-Subtle */
  title: string
  /** Mô tả phụ — Body/XS mờ 60% */
  caption: string
  avatarContent?: React.ReactNode
  /** Explicit country badge for contextual merchants; null hides the legacy badge. */
  countryFlag?:string|null
  avatar: "merchant" | "person"
  onEdit?: () => void
  onBack?: () => void
  /** Chiều cao vùng header — merchant 114 · người nhận 123 */
  height: number
}

export function PayHeader({ eyebrow, title, caption, avatar, avatarContent, countryFlag="/core-wallet/figma/imgProperty1Laos.svg", onEdit, onBack, height, appearance = "reference" }: PayHeaderProps) {
  const isMerchant = avatar === "merchant"
  const home = appearance === "home"
  return (
    /* Header trong suốt: nó nằm trên mảng màu của màn */
    <div className={cn(CW.header.root, home && walletHome.hero, home && "isolate")} style={{ height }} data-wallet-header={appearance} data-wallet-header-layout="contextual">
      {home && <HeaderBackdrop />}

      <Header hostTypography showNavigationBar={false} background={false} />

      <div className={CW.header.nav}>
        <IconButton icon="back" label="Quay lại" onClick={onBack} />
      </div>

      <div className={CW.header.row}>
        <div className="relative shrink-0 size-[44px]">
          <div className={cn(CW.header.logo, fidelity.merchantLogo, home && "[--foreground:var(--vp-color-foreground-black)] [--foreground-secondary:var(--vp-color-foreground-black)]")}>
            {/* store-04: nét vẽ thật 21,5×20,5 nằm giữa ô 24×24 */}
            {avatarContent ?? (isMerchant && (
              <Image
                src="/core-wallet/figma/imgElements3.svg"
                alt=""
                width={22}
                height={21}
                style={{ width: "21.5px", height: "20.5px" }}
              />
            ))}
          </div>
          {isMerchant && countryFlag && (
            <Image
              src={countryFlag}
              alt=""
              width={16}
              height={16}
              className={CW.header.flag}
            />
          )}
        </div>

        <div className={CW.header.titleGroup}>
          {eyebrow && <p className={CW.header.eyebrow}>{eyebrow}</p>}
          <p className={CW.header.title}>{title}</p>
          <p className={CW.header.caption}>{caption}</p>
        </div>

        {onEdit && (
          <IconButton icon={PencilEdit02Icon} label="Sửa người nhận" onClick={onEdit} size="24" tone="white" strokeWidth={1.5} />
        )}
      </div>
    </div>
  )
}

/* ── Thân màn — [VSP] bottomSheet chế độ inline ──────────────────────
 * Home indicator do khối bàn phím trắng bên dưới giữ, nên tắt ở đây.
 */
export function PaySheet({ children }: { children: React.ReactNode }) {
  return (
    <BottomSheet inline showHomeIndicator={false} className={CW.sheet}>
      {children}
    </BottomSheet>
  )
}

/* ── Hero số tiền ────────────────────────────────────────────────────── */

/* Digits are keyed by their order from the left, so typing only mounts the new digit. Separators key on how many digits follow them,
   so a separator keeps its identity and glides when the amount grows (5.000 → 50.000) instead of popping in a new place. */
function AmountDigits({ value }: { value: string }) {
  const total = value.replace(/\D/g, "").length
  let digits = 0
  return <>{value.split("").map(char => {
    const isDigit = /\d/.test(char)
    if (isDigit) digits += 1
    const key = isDigit ? `d${digits}-${char}` : `s${total - digits}`
    return <span key={key} data-k={key} className={isDigit ? "amount-digit" : "amount-separator"} aria-hidden="true">{char}</span>
  })}<span className="sr-only">{value}</span></>
}

/* Keep digits readable on every keystroke; only newly inserted digits move. */
function useAmountMotion(ref: React.RefObject<HTMLSpanElement | null>, value: string, invalid: boolean) {
  const previous = React.useRef(new Set<string>())
  React.useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    const items = [...root.querySelectorAll<HTMLElement>("[data-k]")]
    // Finish the previous keystroke before starting the next; never accumulate ghost digits.
    root.getAnimations({ subtree: true }).forEach(animation => animation.cancel())
    if (!reduced && previous.current.size) {
      items.forEach(element => {
        if (!previous.current.has(element.dataset.k!) && element.classList.contains("amount-digit"))
          /* user 2026-11-14: each new digit slides up into place (the value box clips it, so it rises from the baseline). */
          element.animate([{ transform: "translateY(60%)", opacity: 0, filter: "blur(3px)" }, { transform: "translateY(0)", opacity: 1, filter: "blur(0)" }], { duration: 260, easing: "cubic-bezier(.22,1,.36,1)" })
      })
    }
    previous.current = new Set(items.map(element => element.dataset.k!))
  }, [ref, value])
  const wasInvalid = React.useRef(invalid)
  React.useEffect(() => {
    if (invalid && !wasInvalid.current && ref.current && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      ref.current.animate([{ transform: "translateX(0)" }, { transform: "translateX(-3px)" }, { transform: "translateX(3px)" }, { transform: "translateX(0)" }], { duration: 180, easing: "ease-out" })
    wasInvalid.current = invalid
  }, [ref, invalid])
}

export function AmountHero({
  value,
  unit,
  /** Số tiền do QR mang tới → khoá, không hiện con trỏ */
  readOnly,
  /** Số tiền không hợp lệ (dưới tối thiểu / vượt hạn mức) → rung một lần */
  invalid = false,
  /** "end" = số căn phải trong hàng "nhãn · số tiền" của màn số tiền (user 2026-11-19); mặc định hero căn trái. */
  align = "start",
  amountSize = "default",
}: {
  value: string
  unit: string
  readOnly?: boolean
  invalid?: boolean
  align?: "start" | "end"
  amountSize?: "default" | "total"
}) {
  const empty = value === ""
  const valueRef = React.useRef<HTMLSpanElement>(null)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const baseSize = React.useRef(0)
  useAmountMotion(valueRef, value, invalid)
  React.useLayoutEffect(() => { baseSize.current = 0 }, [align, amountSize])
  /* user 2026-11-14: a long amount never truncates or pushes "đ" out: it scales down smoothly to fit the row. */
  React.useLayoutEffect(() => {
    const root = rootRef.current, span = valueRef.current
    if (!root || !span) return
    if (!baseSize.current) { span.style.fontSize = ""; span.style.lineHeight = ""; baseSize.current = parseFloat(getComputedStyle(span).fontSize) || 40 }
    const cs = getComputedStyle(root), gap = parseFloat(cs.columnGap || cs.gap) || 0
    const others = [...root.children].filter(child => child !== span).reduce((sum, child) => sum + (child as HTMLElement).offsetWidth + gap, 0)
    const available = root.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - others
    const current = parseFloat(getComputedStyle(span).fontSize) || baseSize.current
    const natural = span.scrollWidth * baseSize.current / current
    const next = Math.max(20, Math.min(baseSize.current, natural > available ? baseSize.current * available / natural : baseSize.current))
    span.style.fontSize = `${next}px`
    span.style.lineHeight = `${Math.round(next * 1.2)}px`
  }, [value, align, amountSize])
  return (
    <div ref={rootRef} data-amount-size={amountSize} className={cn(CW.hero.root, align === "end" && "!h-auto justify-end items-baseline !gap-[var(--vp-space-detail-gap)] !px-0")}>
      {/* Chưa nhập: con trỏ đứng trước, số 0 là placeholder mờ phía sau (user 2026-11-13) */}
      {empty && !readOnly && <span aria-hidden="true" className={cn(CW.hero.caret, align === "end" && "!h-[30px] !mt-0 self-center")} />}
      <span ref={valueRef} className={cn("amount-motion relative transition-[font-size,line-height] duration-200 ease-out motion-reduce:transition-none", align === "end" ? amountSize === "total" ? "[font-family:var(--vp-type-heading-m-family)] text-[length:var(--vp-type-heading-m-size)] leading-[var(--vp-type-heading-m-line-height)] font-[number:var(--vp-type-heading-m-weight)] tracking-[var(--vp-type-heading-m-letter-spacing)]" : "[font-family:var(--vp-type-title-xl-family)] text-[length:var(--vp-type-title-xl-size)] leading-[var(--vp-type-title-xl-line-height)] font-[number:var(--vp-type-title-xl-weight)] tracking-[var(--vp-type-title-xl-letter-spacing)]" : CW.hero.valueSize, CW.hero.value, empty && !readOnly && "text-disabled-fg", value === "888.888" && fidelity.referenceAmount)}>{empty ? "0" : <AmountDigits value={value} />}</span>
      {!empty && !readOnly && <span aria-hidden="true" className={cn(CW.hero.caret, align === "end" && "!h-[30px] !mt-0 self-center")} />}
      <span className={cn(align === "end" ? (unit === "đ" ? "shrink-0 [font-family:var(--vp-type-title-m-family)] text-[length:var(--vp-type-title-m-size)] leading-[var(--vp-type-title-m-line-height)] font-[number:var(--vp-type-title-m-weight)] tracking-[var(--vp-type-title-m-letter-spacing)] text-foreground" /* user 2026-11-19 "chữ đ nhỏ thôi": đ nhỏ hơn số */ : "shrink-0 pl-[var(--vp-space-inline-xs)] [font-family:var(--vp-type-title-m-family)] text-[length:var(--vp-type-title-m-size)] leading-[var(--vp-type-title-m-line-height)] font-[number:var(--vp-type-title-m-weight)] tracking-[var(--vp-type-title-m-letter-spacing)] text-foreground-tertiary") : CW.hero.unit)}>{unit}</span>
    </div>
  )
}

/** Amount hero + the invisible native field that receives typing / paste / screen readers (the payment keypad drives the
 *  visible digits). One component for Nạp · Rút · Chuyển · QR (MoneyScreen) and VPoint nạp / chuyển. */
export function AmountInput({ value, unit, label, invalid = false, readOnly, onChange, describedBy, inlineLabel = false, amountSize = "default" }: {
  value: string; unit: string; label: string; invalid?: boolean; readOnly?: boolean; onChange: (raw: string) => void; describedBy?: string
  /** Hàng "nhãn trái · số tiền phải" (màn số tiền dùng chung, user 2026-11-19); không có thì hero căn trái như cũ. */
  inlineLabel?: boolean
  /** Same number scale as the receipt total; other screens retain their existing scale. */
  amountSize?: "default" | "total"
}) {
  if (inlineLabel) return (
    <div className="relative w-full flex items-baseline gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-screen-inset)]">
      <span className="shrink-0 [font-family:var(--vp-type-body-m-family)] text-[length:var(--vp-type-body-m-size)] leading-[var(--vp-type-body-m-line-height)] font-[number:var(--vp-type-body-m-weight)] tracking-[var(--vp-type-body-m-letter-spacing)] text-foreground-secondary">{label}</span>
      <div className="min-w-0 flex-1"><AmountHero value={value} unit={unit} readOnly={readOnly} invalid={invalid} align="end" amountSize={amountSize} /></div>
      {/* Transparent input preserves keyboard, paste and accessibility over AmountHero. */}
      <Input className="absolute inset-0 w-full h-full opacity-0 cursor-text" aria-label={label} aria-invalid={invalid} aria-describedby={describedBy} inputMode="numeric" value={value} onChange={e => onChange(e.target.value)} readOnly={readOnly} />
    </div>
  )
  return (
    <div className="relative w-full">
      <AmountHero value={value} unit={unit} readOnly={readOnly} invalid={invalid} />
      {/* Transparent input preserves keyboard, paste and accessibility over AmountHero. */}
      <Input className="absolute inset-0 w-full h-full opacity-0 cursor-text" aria-label={label} aria-invalid={invalid} aria-describedby={describedBy} inputMode="numeric" value={value} onChange={e => onChange(e.target.value)} readOnly={readOnly} />
    </div>
  )
}

/* ── Dòng quy đổi ngoại tệ ───────────────────────────────────────────── */
export function SubLine({ children, info }: { children: React.ReactNode; info?: boolean }) {
  return (
    <div className={CW.convertRow}>
      <p className={CW.convertText}>{children}</p>
      {info && <HugeiconsIcon icon={InformationCircleIcon} size={16} className="shrink-0 text-foreground-secondary" />}
    </div>
  )
}

export { PaymentNoteAction as NoteButton } from "@vsp/design-system/components/composite/payment-note/payment-note"

/* ── Hàng nguồn tiền gọn (Option B) ──────────────────────────────────── */
export function SourceRow({
  label = "Nguồn thanh toán",
  name,
  desc,
  onChange,
}: {
  label?: string
  name: string
  desc?: string
  onChange?: () => void
}) {
  return (
    <div className={CW.note.root}>
      <div className="w-full flex items-center gap-[var(--vp-space-inline-lg)] rounded-[var(--vp-radius-card-compact)] bg-background p-[var(--vp-space-inline-md)] shadow-soft">
        <span className={CW.methodCard.logo}>
          <WalletLogo width={22.4} height={13.48} />
        </span>
        <span className="min-w-0 flex-1 flex flex-col">
          <span className={CW.methodCard.name}>{label}</span>
          <span className={CW.methodCard.amount}>{desc ? `${name} · ${desc}` : name}</span>
        </span>
        <Button variant="secondary" size="32" className="shrink-0" onClick={onChange}>
          Đổi
        </Button>
      </div>
    </div>
  )
}

/* ── Dải nguồn tiền (Option A) ───────────────────────────────────────── */
export function MethodCards({
  label = "Nguồn thanh toán",
  options,
  selectedId,
  onSelect,
  onSeeAll,
  onAddLink,
  /** "all" bày hết nguồn (cuộn ngang) · "single" chỉ thẻ đang chọn */
  mode = "all",
  invalid = false,
}: {
  label?: string
  options: SourceOption[]
  selectedId: string
  onSelect: (id: string) => void
  onSeeAll?: () => void
  onAddLink?: () => void
  mode?: "all" | "single"
  /** Selected source cannot cover the payment (Figma 23148): red border + warning badge. */
  invalid?: boolean
}) {
  const slot = React.useRef<HTMLDivElement>(null)
  const [showOther, setShowOther] = React.useState(true)
  const constrained = !!onSeeAll
  const optionsKey = options.map(option=>[option.id,option.name,option.desc,option.disabled,option.action].join(":" )).join("|")
  React.useLayoutEffect(() => {
    const node = slot.current
    if (!node || !constrained) { setShowOther(true); return }
    const measure = () => {
      if(isFlowPreview()){
        const root=node.getRootNode(),cell=root instanceof ShadowRoot?root.host.closest("[data-flow-cell]"):null
        if(cell){const box=cell.getBoundingClientRect();if(box.right<0||box.bottom<0||box.left>innerWidth||box.top>innerHeight)return}
      }
      const style = getComputedStyle(node)
      const children = [...node.children] as HTMLElement[]
      const available = node.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
      const needed = children.reduce((sum, child) => sum + child.offsetWidth, 0) + Math.max(0, children.length - 1) * (parseFloat(style.columnGap) || 0)
      setShowOther(needed <= available + 1)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    for (const child of node.children) observer.observe(child)
    return () => observer.disconnect()
  }, [selectedId, optionsKey, constrained])
  /* user 2026-11-19 "bug bị cắt": hàng nguồn chỉ bày số thẻ vừa trục 22px (thẻ đang chọn + 1 nguồn khác + ô Thêm liên kết 52px),
     không thẻ nào bị mép màn cắt chữ; nguồn còn lại nằm trong "Xem tất cả". Không có "Xem tất cả" thì giữ cả hàng cuộn. */
  const fit = (() => {
    if (!onSeeAll) return options
    const sel = options.find((o) => o.id === selectedId && !o.action)
    const other = options.find((o) => o.id !== selectedId && !o.action && !o.disabled)
    const add = options.find((o) => o.action)
    const keep = new Set([sel, other, add].filter(Boolean))
    return options.filter((o) => keep.has(o))
  })()
  const shown = mode === "single" ? options.filter((option) => option.id === selectedId) : fit
  return (
    <div className={CW.sourceInner}>
      <div className={CW.sourceTitleRow}>
        <p className={CW.sourceTitle}>{label}</p>
        {onSeeAll && <TextButton size="20" onClick={onSeeAll} className={CW.sourceAction}>Xem tất cả</TextButton>}
      </div>

      <div className="relative w-full">
        <div ref={slot} className={CW.sourceSlot}>
          {shown.map((option) =>
            option.action ? (
              <SurfaceIconButton
                key={option.id}
                type="button"
                onClick={onAddLink}
                aria-label={option.name}
                /* user 2026-11-19 "bug bị cắt": thẻ Thêm liên kết gọn 52px chỉ icon (tên đầy đủ trong aria-label + sheet Xem tất cả) để 3 thẻ vừa trục 22px, không chữ bị cắt ở mép màn. */
                data-add-account className={cn(CW.methodCard.base, CW.methodCard.add, "rounded-[var(--vp-radius-list-group)]")}
              >
                <HugeiconsIcon icon={Add01Icon} size={24} className="text-foreground-secondary" />
              </SurfaceIconButton>
            ) : (
              <SurfaceIconButton
                key={option.id}
                type="button"
                disabled={option.disabled}
                onClick={() => onSelect(option.id)}
                aria-label={option.bank ? `${option.name} ${option.desc ?? ""}` : undefined}
                data-bank-source={option.bank ? option.id : undefined}
                data-method-secondary={option.id !== selectedId || undefined}
                aria-hidden={constrained && !showOther && option.id !== selectedId || undefined}
                tabIndex={constrained && !showOther && option.id !== selectedId ? -1 : undefined}
                aria-pressed={option.id === selectedId}
                className={cn(
                  CW.methodCard.base,
                  constrained && !showOther && option.id !== selectedId && "absolute invisible pointer-events-none",
                  option.id === selectedId ? cn(CW.methodCard.selected, "!w-auto min-w-[144px]", invalid ? "!pr-[var(--vp-space-inline-md)]" : "!pr-[var(--vp-space-section-heading-inset)]") : CW.methodCard.idle, /* invalid: không có tick góc → pr 8 = pl, thẻ ôm nội dung, icon đỏ sát mép phải */
                  option.bank && option.id !== selectedId && "w-auto min-w-[96px]"
                )}
              >
                {option.id === selectedId && (
                  <span aria-hidden="true" data-smooth-inherit="true" className={cn(CW.methodCard.border, invalid && "!border-[var(--vp-color-border-danger)]")} />
                )}
                {option.id === selectedId && !invalid && <span aria-hidden="true" data-smooth-inherit="true" className={fidelity.selectedCorner}><HugeiconsIcon icon={Tick02Icon} size={10} strokeWidth={3} /></span>}
                <span className={CW.methodCard.logo}>
                  {option.icon ?? <WalletLogo width={22.4} height={13.48} />}
                </span>
                <span className="flex flex-col items-start self-stretch justify-center">
                  {(!option.bank || option.id === selectedId) && <span className={CW.methodCard.nameRow}>
                    <span className={CW.methodCard.name}>{option.name}</span>
                  </span>}
                  <span className={CW.methodCard.amount}>{option.desc}</span>
                </span>
                {/* Figma wROJ8 40025542:23148: alert-02 Solid 16 Foreground/Danger; user 2026-11-18: dời sát mép phải thẻ, căn theo hàng tên. */}
                {option.id === selectedId && invalid && <HugeiconsIcon icon={Alert02SolidIcon} size={16} className="ml-auto self-start shrink-0 text-foreground-danger" aria-hidden="true" />}
              </SurfaceIconButton>
            )
          )}
        </div>


      </div>
    </div>
  )
}

/* ── Sheet chọn nguồn tiền — danh sách đầy đủ ────────────────────────── */
export interface SourceOption {
  id: string
  name: string
  /** Dòng mô tả dưới tên — ví VinPay là số dư, nguồn liên kết là mô tả */
  desc?: string
  /** Chưa liên kết → hàng hành động thêm liên kết */
  action?: boolean
  /** Không đủ số dư → mờ đi, kèm nút nạp thêm (flow VietQR Pay) */
  disabled?: boolean
  insufficient?: boolean
  icon?: React.ReactNode
  bank?: boolean
}

export function InfoSheet({
  open,
  onClose,
  title,
  rows,
  total,
}: {
  open: boolean
  onClose: () => void
  title: string
  rows: { label: string; value: string }[]
  /** Hàng cuối in đậm — "Tổng phí" hoặc "Thành tiền" */
  total?: { label: string; value: string }
}) {
  return (
    <BottomSheet open={open} onClose={onClose} title={title} closeIcon="x" onBack={onClose}>
      <div className="w-full flex flex-col">
        {rows.map((row) => (
          <div key={row.label} className={CW.sheetRow}>
            <span className={CW.sheetLabel}>{row.label}</span>
            <span className={CW.sheetValue}>{row.value}</span>
          </div>
        ))}
        {/* user 2026-11-19 "tổng nhỏ quá": dòng Tổng giống tờ hoá đơn — gạch đứt, số to xanh đậm (token Amount-total), "đ" nhỏ. */}
        {total && <>
          <Divider lineStyle="dash" />
          <div className="flex items-baseline justify-between gap-[var(--vp-space-inline-lg)]">
            <span className="min-w-0 [font-family:var(--vp-type-title-s-family)] text-[length:var(--vp-type-title-s-size)] leading-[var(--vp-type-title-s-line-height)] font-[number:var(--vp-type-title-s-weight)] tracking-[var(--vp-type-title-s-letter-spacing)] text-foreground whitespace-nowrap">{total.label}</span>
            <span className="[font-family:var(--vp-type-title-xl-family)] text-[length:var(--vp-type-title-xl-size)] leading-[var(--vp-type-title-xl-line-height)] font-[number:var(--vp-type-title-xl-weight)] tracking-[var(--vp-type-title-xl-letter-spacing)] text-foreground-amount-total tabular-nums whitespace-nowrap"><AmountUnit value={total.value} /></span>
          </div>
        </>}
        <div className={CW.sheetClose}>
          <Button variant="secondary" size="48" className="w-full" onClick={onClose}>
            Đóng
          </Button>
        </div>
      </div>
    </BottomSheet>
  )
}

export function SourceSheet({
  open,
  onClose,
  options,
  selectedId,
  onSelect,
}: {
  open: boolean
  onClose: () => void
  options: SourceOption[]
  selectedId: string
  onSelect: (id: string) => void
}) {
  return (
    <BottomSheet open={open} onClose={onClose} title="Nguồn thanh toán" closeIcon="x" onBack={onClose}>
      {/* Danh sách nguồn theo flow VietQR Pay: radio bên phải, nguồn không
          đủ số dư mờ đi kèm nút Nạp thêm, cuối sheet là nút Đóng. */}
      <div className="w-full flex flex-col">
        {/* Same DLS rows as the flows' source sheet (_ui.tsx): ItemListItem + Radio, no hand-made radio/buttons. */}
        {options.map((option) =>
          option.action
            ? <AddLinkedBankRow key={option.id} onPress={onClose} />
            : <ItemListItem prefixType="avatar" key={option.id} label={option.name} sublabel={option.desc} subtitle={option.insufficient ? "Không đủ số dư" : undefined}
                prefix={<span className={cn("flex size-full items-center justify-center", option.insufficient && "opacity-40")}><WalletLogo /></span>}
                suffix={option.insufficient
                  ? <Button variant="secondary" size="32" motion="none">Nạp thêm</Button>
                  : <Radio checked={option.id === selectedId} onPress={() => { onSelect(option.id); onClose() }} aria-label={`Chọn nguồn ${option.name}`} />} />
        )}

        <div className={CW.sheetClose}>
          <Button variant="secondary" size="48" className="w-full" onClick={onClose}>
            Đóng
          </Button>
        </div>
      </div>
    </BottomSheet>
  )
}

/* ── Bàn phím số ─────────────────────────────────────────────────────── */
/** Backspace glyph (Hugeicons free set has no keyboard-delete): same 24-grid outline as the iOS keypad delete key. */
export { KeypadDeleteIcon } from "@vsp/design-system/components/composite/keyboard/keyboard"
export function CustomKeyboard({ onPress, onDelete }: { onPress: (key: string) => void; onDelete: () => void }) {
  return <Keyboard variant="payment" onPress={onPress} onDel={onDelete} />
}

/* ── Nút chính + home indicator ──────────────────────────────────────── */
export function PayCta({
  cta,
  onCta,
  loading,
  disabled,
  secondary,
  secure = false,
  hidden = false,
}: {
  cta: string
  /** Chưa nhập số tiền: nút ẩn nhưng vẫn giữ chỗ (cụm nguồn tiền không nhảy); nhập xong hiện ra; lỗi → disabled (Huy 10/12). */
  hidden?: boolean
  onCta?: () => void
  /** Bấm là xác thực (Face ID / Smart OTP) → icon khiên trước nhãn (benchmark VietQRPay insight 1, user 2026-11-19). */
  secure?: boolean
  loading?: boolean
  /** Chưa nhập số → nút xám, không bấm được. Nút vẫn chiếm chỗ: gỡ nút đi
   *  thì cụm dưới co lại và đẩy khối Nguồn thanh toán nhảy 116px. */
  disabled?: boolean
  /** Nút phụ phía trên (vd "Xem chi tiết đơn hàng" ở màn quét QR) */
  secondary?: React.ReactNode
}) {
  return (
    <FixedBottom placement="payment">
      {secondary}
      <Button
        size="48"
        data-payment-action
        onClick={disabled ? undefined : onCta}
        isLoading={loading}
        disabled={disabled}
        aria-disabled={disabled}
        motion="none"
        className={payCta.cta}
        data-pay-hidden={hidden || undefined}
        aria-hidden={hidden || undefined}
        tabIndex={hidden ? -1 : undefined}
        leftIcon={secure ? <HugeiconsIcon icon={SecurityCheckIcon} size={20} strokeWidth={1.75} aria-hidden="true" /> : undefined}
      >
        {cta}
      </Button>
    </FixedBottom>
  )
}

export function PayHomeBar() {
  return <HomeIndicator placement="payment" />
}

export { Button }

/** Payment summary shared by the reference screens and all Core Payment flows. */
export function PayTotal({ label = "Tổng thanh toán", amount, caption, onDetails, loading = false, empty = false, tip = false }: {
  label?: string; amount: string; caption: string; onDetails?: () => void
  /** Ép hiện tooltip ⓘ (state "total-tip" để trình bày trong flow / ảnh catalog). */
  tip?: boolean
  /** user 2026-11-18: chưa nhập số tiền → khối vẫn hiện (không để khoảng trống, nút không nhảy): "—" xám, ⓘ ẩn, caption hướng dẫn. */
  empty?: boolean
  /** Đang kiểm tra phí: cùng khung (viền, lề 22, cao 67) — chỉ số tiền + caption thành skeleton, không xô lệch nguồn tiền / CTA. */
  loading?: boolean
}) {
  /* user 2026-11-19 "bỏ tooltip": không còn tooltip giáo dục ở ⓘ. */
  void tip
  if (loading) return <div className={fidelity.total} data-wallet-total data-payment-summary role="status" aria-label="Đang kiểm tra phí">
    <div className="flex items-start justify-between w-full h-[32px]">
      <span className="[font-family:var(--vp-type-body-m-family)] text-[length:var(--vp-type-body-m-size)] leading-[var(--vp-type-body-m-line-height)] font-[number:var(--vp-type-body-m-weight)] tracking-[var(--vp-type-body-m-letter-spacing)] text-foreground-secondary mt-[var(--vp-space-stack-sm)]">{label}</span>
      <Skeleton width={120} height={24} className="mt-[var(--vp-space-stack-xs)]" />
    </div>
    <div className="flex justify-end h-[16px] items-center"><Skeleton variant="shape" width={100} /></div>
  </div>
  if (empty) return <div className={fidelity.total} data-wallet-total data-payment-summary="empty">
    <div className="flex items-baseline justify-between gap-[var(--vp-space-inline-lg)] w-full">
      <span className="[font-family:var(--vp-type-body-m-family)] text-[length:var(--vp-type-body-m-size)] leading-[var(--vp-type-body-m-line-height)] font-[number:var(--vp-type-body-m-weight)] tracking-[var(--vp-type-body-m-letter-spacing)] text-foreground-secondary whitespace-nowrap shrink-0">{label}</span>
      {/* user 2026-11-18 "nên ghi 0 hay --": "—" = chưa có giá trị (0đ đậm trông như một tổng thật). */}
      <span className="[font-family:var(--vp-type-title-l-family)] text-[length:var(--vp-type-title-l-size)] leading-[var(--vp-type-title-l-line-height)] font-[number:var(--vp-type-title-l-weight)] tracking-[var(--vp-type-title-l-letter-spacing)] text-foreground-tertiary whitespace-nowrap" aria-label="Chưa có số tiền">—</span>
    </div>
    <p className="[font-family:var(--vp-type-caption-2xs-family)] text-[length:var(--vp-type-caption-2xs-size)] leading-[var(--vp-type-caption-2xs-line-height)] font-[number:var(--vp-type-caption-2xs-weight)] tracking-[var(--vp-type-caption-2xs-letter-spacing)] text-foreground-tertiary text-right h-[16px]">Nhập số tiền để xem phí</p>
  </div>
  /* user 2026-11-18: "Chi tiết" sát CTA dễ bấm nhầm → cả dòng Tổng (nhãn + số + chevron) là vùng bấm xem phí, xa nút Xác nhận;
     số tổng [font-family:var(--vp-type-title-l-family)] text-[length:var(--vp-type-title-l-size)] leading-[var(--vp-type-title-l-line-height)] font-[number:var(--vp-type-title-l-weight)] tracking-[var(--vp-type-title-l-letter-spacing)] đậm màu Foreground/Info (xanh dương đen). Tooltip 3 lần đầu chỉ vào ⓘ. */
  const row = <>
    <span className="[font-family:var(--vp-type-body-m-family)] text-[length:var(--vp-type-body-m-size)] leading-[var(--vp-type-body-m-line-height)] font-[number:var(--vp-type-body-m-weight)] tracking-[var(--vp-type-body-m-letter-spacing)] text-foreground-secondary whitespace-nowrap shrink-0">{label}</span>
    <span className="flex items-baseline gap-[var(--vp-space-detail-gap)]">
      <span className="[font-family:var(--vp-type-title-l-family)] text-[length:var(--vp-type-title-l-size)] leading-[var(--vp-type-title-l-line-height)] font-[number:var(--vp-type-title-l-weight)] tracking-[var(--vp-type-title-l-letter-spacing)] text-foreground-amount-total whitespace-nowrap" data-payment-total>{amount}</span>
      {/* user 2026-11-18: ⓘ thay chevron; tooltip giáo dục chỉ vào chính icon này. */}
      {onDetails && <span className="shrink-0 self-center flex"><HugeiconsIcon icon={InformationCircleIcon} size={18} strokeWidth={2} className="text-foreground-secondary" aria-hidden="true" /></span>}
    </span>
  </>
  return <div className={fidelity.total} data-wallet-total data-payment-summary>
    {onDetails ? <>
      
      <InlineTextButton type="button" onClick={onDetails} aria-label="Xem chi tiết phí và tổng thanh toán" className="flex items-baseline justify-between gap-[var(--vp-space-inline-lg)] w-full active:opacity-60">{row}</InlineTextButton>
    </> : <div className="flex items-baseline justify-between gap-[var(--vp-space-inline-lg)] w-full">{row}</div>}
    <p className="[font-family:var(--vp-type-caption-2xs-family)] text-[length:var(--vp-type-caption-2xs-size)] leading-[var(--vp-type-caption-2xs-line-height)] font-[number:var(--vp-type-caption-2xs-weight)] tracking-[var(--vp-type-caption-2xs-letter-spacing)] text-foreground-tertiary text-right h-[16px]">{caption}</p>
  </div>
}


/** "500.000đ" → số + "đ" nhỏ hơn (user 2026-11-19 "mấy chữ đ nhỏ thôi"). Đơn vị khác (LAK…) giữ nguyên chuỗi. */
function AmountUnit({ value }: { value: React.ReactNode }) {
  if (typeof value !== "string" || !value.endsWith("đ")) return <>{value}</>
  return <>{value.slice(0, -1)}<span className="text-[length:var(--vp-type-title-m-size)] align-baseline">đ</span></>
}

export { PayBill } from "@vsp/design-system/components/composite/pay-bill/pay-bill"
