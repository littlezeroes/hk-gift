"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — "Thanh toán khoản vay" (chọn số tiền)
 *   ③ 296:38936 mặc định (= ② 241:59978 / 206:119007 / 206:118684) · 64:314646 chọn Tất toán tổng dư nợ
 *   ② 285:41929 (= ④ 64:314746) chỉ còn Tất toán / Số tiền khác · 206:119169 quá hạn · 206:119557 quá hạn + đến hạn
 *   ③ "Nhập số tiền khác" 64:314649: 64:314657 chưa nhập (CTA disabled) · 64:314655 < tối thiểu · 64:314654 > tổng dư nợ ·
 *     64:314651 hợp lệ (CTA enabled). Frame bàn phím mở (241:60150, 64:314650/52/53) = micro-state, không dựng riêng.
 * Bố cục: DLS Header "Thanh toán khoản vay" → (InformMessage error khi quá hạn) → "Chọn số tiền thanh toán" + lựa chọn
 *   Radio → ô SpecialTextField số tiền + lưu ý → "Phương thức thanh toán" (SelectBox Chuyển khoản · Mã QR) → FixedBottom.
 */

import { useState } from "react"
import Image from "next/image"
import { InformationCircleIcon } from "@hugeicons/core-free-icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { SelectBox } from "@vsp/design-system/components/composite/select-box/select-box"
import { SpecialTextField } from "@vsp/design-system/components/composite/special-text-field/special-text-field"
import { cn } from "@core/lib/utils"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader } from "../_kit/ui"
import { LOAN, LoanCard, PaymentNoti, QL_ASSET, icon, vnd } from "./_shared"

type OptionKey = "overdue" | "due" | "total" | "other"
interface Option {
  key: OptionKey
  label: string
  amount?: number
}

const DUE: Option = { key: "due", label: "Dư nợ đến hạn", amount: LOAN.due }
const TOTAL: Option = { key: "total", label: "Tất toán tổng dư nợ", amount: LOAN.total }
const OTHER: Option = { key: "other", label: "Số tiền khác" }
const OVERDUE: Option = { key: "overdue", label: "Khoản quá hạn", amount: LOAN.due }

export type PayVariant = "due" | "total" | "settle" | "overdue" | "overdue-due" | "other" | "other-min" | "other-max" | "other-valid"

const OPTIONS: Record<"regular" | "settle" | "overdue" | "overdue-due", Option[]> = {
  regular: [DUE, TOTAL, OTHER],
  settle: [TOTAL, OTHER],
  overdue: [OVERDUE, TOTAL, OTHER],
  "overdue-due": [OVERDUE, { ...DUE, amount: 4_059_300 }, TOTAL, OTHER],
}

const PRESET: Record<PayVariant, { list: keyof typeof OPTIONS; selected: OptionKey; amount?: string; summary?: boolean }> = {
  due: { list: "regular", selected: "due" },
  total: { list: "regular", selected: "total" },
  settle: { list: "settle", selected: "total" },
  overdue: { list: "overdue", selected: "overdue" },
  "overdue-due": { list: "overdue-due", selected: "overdue" },
  other: { list: "regular", selected: "other", amount: "" },
  "other-min": { list: "regular", selected: "other", amount: "1000" },
  "other-max": { list: "regular", selected: "other", amount: "30000000" },
  "other-valid": { list: "regular", selected: "other", amount: "3000000", summary: true },
}

export const QR_AUTO_KEY = "cl-qr-auto"

/** Một lựa chọn số tiền — Radio DLS + nhãn/giá trị; lựa chọn đang chọn có viền brand-secondary 1.5 (Figma). */
function AmountOption({ option, selected, onSelect, children }: { option: Option; selected: boolean; onSelect: () => void; children?: React.ReactNode }) {
  return (
    <div
      className={cn("flex flex-col rounded-16 px-[var(--vp-space-card-padding-compact)]", selected && "border-[1.5px] border-brand-secondary")}
      data-align-exempt="ô lựa chọn có viền khi chọn (Figma rộng 370, pad 12) — chữ vẫn ở x 22"
    >
      <div className="flex min-h-[60px] cursor-pointer items-center gap-[var(--vp-space-inline-lg)]" onClick={onSelect}>
        <Radio checked={selected} onPress={onSelect} aria-label={option.label} />
        <p className="min-w-0 flex-1 typo-body-m text-foreground">{option.label}</p>
        {option.amount !== undefined && <p className="typo-title-s tabular-nums text-foreground">{vnd(option.amount)}</p>}
      </div>
      {children}
    </div>
  )
}

/** "Dư nợ tháng 01/2026 · Đến hạn …" + CTA "Chi tiết khoản vay" (64:314651 / 64:314730) */
function DueSummary() {
  const { go } = useFlow()
  return (
    <LoanCard className="mx-[var(--vp-space-screen-inset)] mt-[var(--vp-space-stack-sm)] flex-row items-center gap-[var(--vp-space-inline-lg)]">
      <div className="min-w-0 flex-1">
        <p className="typo-title-s text-foreground">Dư nợ tháng 01/2026</p>
        <p className="typo-body-s text-foreground-secondary">Đến hạn 05/02/2026</p>
      </div>
      <Button variant="secondary" size="32" onClick={() => go("quan-ly-detail")}>
        Chi tiết khoản vay
      </Button>
    </LoanCard>
  )
}

export function PayScreen({ variant, noti = false }: { variant: PayVariant; noti?: boolean }) {
  const { go } = useFlow()
  const preset = PRESET[variant]
  const options = OPTIONS[preset.list]
  const total = options.find((o) => o.key === "total")?.amount ?? LOAN.total
  const [selected, setSelected] = useState<OptionKey>(preset.selected)
  const [amount, setAmount] = useState(preset.amount ?? "")
  const [showNoti, setShowNoti] = useState(noti)

  const value = Number(amount || 0)
  const error =
    !amount ? undefined : value < LOAN.min ? `Số tiền tối thiểu là ${vnd(LOAN.min)}` : value > total ? "Số tiền không được vượt quá tổng dư nợ" : undefined
  const ready = selected !== "other" || (!!amount && !error)
  const overdue = preset.list === "overdue" || preset.list === "overdue-due"

  const pay = () => {
    try {
      sessionStorage.setItem(QR_AUTO_KEY, "1")
    } catch {}
    go("quan-ly-qr-loading")
  }

  return (
    <Screen
      header={<FlowHeader title="Thanh toán khoản vay" />}
      bodyClassName="flex flex-col"
      bottom={
        <FixedBottom showHomeIndicator>
          <Button variant="primary" size="48" className="w-full" disabled={!ready} onClick={pay}>
            Thanh toán
          </Button>
        </FixedBottom>
      }
    >
      {overdue && (
        <div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]">
          <InformMessage
            hierarchy="error"
            icon={icon(InformationCircleIcon, 20)}
            body="Khoản vay của bạn đang trễ hạn 5 ngày. Vui lòng thanh toán để tránh ảnh hưởng đến lịch sử tín dụng"
          />
        </div>
      )}
      {(preset.summary || noti) && <DueSummary />}

      <h3 className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-sm)] typo-title-s text-foreground">Chọn số tiền thanh toán</h3>
      <div className="flex flex-col px-[var(--vp-space-surface-block-inset)]">
        {options.map((o) => (
          <AmountOption key={o.key} option={o} selected={selected === o.key} onSelect={() => setSelected(o.key)}>
            {o.key === "other" && selected === "other" && (
              <div className="flex flex-col gap-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-md)]">
                <SpecialTextField
                  format="currency"
                  label="Nhập số tiền"
                  inputMode="numeric"
                  value={amount}
                  error={error}
                  onChange={(v) => setAmount(v.replace(/\D/g, "").slice(0, 11))}
                  aria-label="Số tiền thanh toán"
                />
                <p className="typo-body-xs text-foreground-secondary">
                  Lưu ý: Thanh toán lớn hơn “Nợ trong kỳ” không giúp giảm lãi suất. Để sớm kết thúc khoản vay và giảm lãi, bạn nên chọn
                  “Tất toán tổng dư nợ”.
                </p>
              </div>
            )}
          </AmountOption>
        ))}
      </div>

      <section className="mt-auto flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-group-gap)]">
        <h3 className="typo-title-s text-foreground">Phương thức thanh toán</h3>
        <SelectBox selected className="w-[160px] items-start px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)]" aria-label="Chuyển khoản mã QR">
          <span className="flex w-full items-center gap-[var(--vp-space-inline-md)]">
            <Image src={`${QL_ASSET}/pay-qr.png`} alt="" width={24} height={24} className="size-[24px] object-contain" />
            <span className="flex min-w-0 flex-col items-start">
              <span className="typo-caption-m text-foreground-secondary">Chuyển khoản</span>
              <span className="typo-title-xs text-foreground">Mã QR</span>
            </span>
          </span>
        </SelectBox>
      </section>

      {showNoti && <PaymentNoti onClose={() => setShowNoti(false)} />}
    </Screen>
  )
}

export const payState = (variant: PayVariant, noti = false) =>
  function PayState() {
    return <PayScreen variant={variant} noti={noti} />
  }
