"use client"

import * as React from "react"
import {
  PayScreen,
  PayHeader,
  PaySheet,
  AmountHero,
  NoteButton,
  MethodCards,
  SourceRow,
  SourceSheet,
  InfoSheet,
  CustomKeyboard,
  PayCta,
  PayHomeBar,
  PayTotal,
  type SourceOption,
} from "./_parts"
import { LAK_RATE, FEE_VND, QR_AMOUNT, formatVnd, groupDigits, pressKey } from "./_money"
import { CW } from "./_style"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { CorePaymentApp } from "./flows/_app"
import journey from "./payment-journey.module.css"
import { transitionPayment } from "./_transaction-check"

/*
 * Core Wallet — một màn, hai nhánh của flow VietQR Pay
 * flow:  wROJ8NRespcEjyB2wSytGj · 40025542:24696
 * UI:    nhánh A 40026531:7910 (có bàn phím) · nhánh B 40026556:66628 (QR)
 *
 *   A "Cần nhập số tiền"      — QR không mang số tiền, người dùng gõ.
 *                               trạng thái: trống · miễn phí · có phí
 *   B "Không cần nhập số tiền" — QR mang sẵn số tiền, chỉ xác nhận.
 *                               biến thể: ghi chú đọc / sửa được · có phí ·
 *                               miễn phí · ngoại tệ · có chi tiết đơn hàng
 *
 * Sheet dùng chung cả hai nhánh: Nguồn thanh toán · Chi tiết phí ·
 * Chi tiết tỷ giá.
 */

/** Nhánh của flow */
export type Branch = "entry" | "qr"
/** Giao dịch có phí hay được miễn */
export type FeeMode = "paid" | "free"
/** Ghi chú: không có · QR trả về (chỉ đọc) · sửa được */
export type NoteMode = "none" | "readonly" | "editable"
/** Hai phương án đang cân nhắc cho khu nguồn tiền */
export type SourceMode = "all" | "single"

const NOTE = "Thanh toan hoa don abc"

/* Sources visible in both reference nodes. */
const SOURCES: SourceOption[] = [
  { id: "vsmart", name: "VinPay", desc: "20.000.000đ" },
  { id: "add", name: "Thêm liên kết", action: true },
]

export function CoreWalletScreen({
  branch,
  raw,
  onRaw,
  onBack,
  feeMode = "paid",
  noteMode = "editable",
  sourceMode = "all",
  referenceExample = false,
  appearance = "home",
}: {
  branch: Branch
  appearance?: "reference" | "home"
  /** Nhánh A: chuỗi chữ số đang gõ */
  raw: string
  onRaw: (next: string) => void
  onBack?: () => void
  feeMode?: FeeMode
  noteMode?: NoteMode
  sourceMode?: SourceMode
  /** Show the exact, internally inconsistent static amounts in the Figma sample. */
  referenceExample?: boolean
}) {
  const isQr = branch === "qr"
  const empty = !isQr && raw === ""

  // Merchant ở Lào nên đơn vị nhập là kíp Lào, luôn kèm dòng quy đổi.
  const entered = isQr ? QR_AMOUNT.merchant : Number(raw || 0)
  // The two reference nodes contain an inconsistent static money example.
  // Preserve its displayed values only for that exact reference fixture;
  // amounts entered afterwards use the rate calculation below.
  const referenceFixture = referenceExample && entered === 888_888
  const vnd = referenceFixture ? 10_666_666 : entered * LAK_RATE
  const fee = feeMode === "free" ? 0 : FEE_VND
  const total = (referenceFixture ? 9_000_000 : vnd) + fee
  const feeFree = fee === 0

  const [authenticating, setAuthenticating] = React.useState(false)
  const authenticate = React.useCallback(() => {
    transitionPayment(() => setAuthenticating(true), "entry")
  }, [])

  const [sourceOpen, setSourceOpen] = React.useState(false)
  const [detailOpen, setDetailOpen] = React.useState(false)
  const [sourceId, setSourceId] = React.useState(SOURCES[0].id)
  const selected = SOURCES.find((item) => item.id === sourceId) ?? SOURCES[0]

  const noteNode =
    noteMode === "none" ? null : noteMode === "editable" ? (
      <NoteButton text={NOTE} onEdit={() => {}} />
    ) : (
      <NoteButton text={NOTE} />
    )

  if (authenticating) return <div className={journey.theme}><CorePaymentApp embedded startAuthentication initialFlow="F15" initialState="F15-S01" initialDraft={{ purpose: "merchant", amount: String(total - fee), currency: "VND", fee, rate: 1, beneficiary: "Highlands Coffee", note: NOTE, origin: "F15", source: "wallet" }} onExit={() => setAuthenticating(false)} /></div>

  return (
    <div className={appearance === "home" ? journey.theme : undefined}><PayScreen appearance={appearance}>
      <PayHeader
        appearance={appearance}
        height={CW.header.heightMerchant}
        avatar="merchant"
        eyebrow="Thanh toán đơn hàng"
        title="Highlands Coffee"
        caption="Đơn hàng #HC-240318 · Viêng Chăn"
        onBack={onBack}
      />

      <PaySheet>
        {/* ── Khối nhập số tiền ── */}
        <div className={CW.amountSection}>
          <AmountHero
            value={groupDigits(isQr ? String(entered) : raw)}
            unit="LAK"
            readOnly={isQr}
          />

          <div className={CW.convertRow}>
            <TextButton size="20" onClick={empty ? undefined : () => setDetailOpen(true)} className="h-auto min-w-0">
              <span className={CW.convertText}>≈ {formatVnd(vnd)}đ</span>
            </TextButton>
          </div>

          {noteNode}
        </div>

        <div className="shrink-0 w-full">
          <div className={CW.sourceSection}>
            {sourceMode === "single" ? (
              <SourceRow
                name={selected.name}
                desc={selected.desc}
                onChange={() => setSourceOpen(true)}
              />
            ) : (
              <MethodCards
                options={SOURCES}
                selectedId={sourceId}
                onSelect={setSourceId}
                onSeeAll={() => setSourceOpen(true)}
                onAddLink={() => setSourceOpen(true)}
              />
            )}
          </div>

          <PayTotal amount={`${formatVnd(total)}đ`} onDetails={() => setDetailOpen(true)}
            caption={feeFree ? "Miễn phí giao dịch" : `Bao gồm phí giao dịch ${formatVnd(fee)}đ`} />
          <div className={CW.fixedBottom}>
            <PayCta
              cta="Xác thực giao dịch"
              onCta={authenticate}
              disabled={empty}
            />

            {!isQr && (
              <div data-payment-keypad className={CW.keyboard.wrap}>
                <CustomKeyboard
                  onPress={(key) => onRaw(pressKey(raw, key, true))}
                  onDelete={() => onRaw(raw.slice(0, -1))}
                />
              </div>
            )}

            <PayHomeBar />
          </div>
        </div>
      </PaySheet>

      <SourceSheet
        open={sourceOpen}
        onClose={() => setSourceOpen(false)}
        options={SOURCES}
        selectedId={sourceId}
        onSelect={setSourceId}
      />

      {/* Một sheet duy nhất cho cả quy đổi lẫn phí: người dùng mở ra để
          kiểm phép tính, mà phép tính thì chạy liền một mạch từ số tiền gốc
          tới tổng phải trả — tách đôi thì phải mở hai lần mới cộng được. */}
      <InfoSheet
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        title="Chi tiết thanh toán"
        rows={[
          { label: "Số tiền trước quy đổi", value: `${groupDigits(String(entered))} LAK` },
          { label: "Tỷ giá", value: `1 LAK = ${formatVnd(LAK_RATE)}đ` },
          { label: "Số tiền sau quy đổi", value: `${formatVnd(vnd)}đ` },
          { label: "Phí dịch vụ", value: feeFree ? "Miễn phí" : `${formatVnd(fee)}đ` },
        ]}
        total={{ label: "Tổng thanh toán", value: `${formatVnd(total)}đ` }}
      />
    </PayScreen></div>
  )
}
