/* GSM kit · pin-dialog · PinSheet — bottom sheet "Nhập mã PIN Smart OTP" (b-pin-empty, b-pin-typing, b-pin-error).
   Figma 40031015:103066 [VSP] bottomSheet:
     sheetHeader full (khung grabber 8 trống + hàng điều hướng py 10 px 22, chỉ nút X)
     → khối khoá: square-lock-01 40 · gap 16 · "Nhập mã PIN Smart OTP" Title/M 20/24 (Inter 600)
     → Slot px 22 py 16: [VSP] pinAsterisk (py 12, dòng helptext 20 luôn giữ chỗ) · gap 24 · hàng "Hiện mã PIN" (Button 32) ↔ "Quên mã PIN?" (button/Text 24), canh baseline
     → [VSP] fixedBottom Keyboard: py 24, bàn phím 4 hàng x 56 + pb 16, home indicator 21 đè lên đáy.
   = DS BottomSheet open showGrabber={false} + DS SheetHeader type="full" leftIcon="close" + DS PinInput variant="asterisk"
     + DS Button secondary 32 + DS PaymentTextButton 24 + DS Keyboard variant="payment"; vẽ trong khung nhờ DS ReadOnlyPreviewContext.
   Chỉ token: khoảng cách --vp-space-*, cỡ --vp-size-*. Icon khoá = Hugeicons SquareLock01Icon qua DS Icon; tiêu đề = DS Text titleM (18, Figma 20 → DS gap);
   phím xoá = KeypadDeleteIcon mặc định của DS Keyboard (28, Figma 36 → DS gap). Không CSS nào chạm vào phần trong của component DS.
   import { PinSheet } from "../_ui/pin-dialog-sheet"
   <PinSheet />                                   (trống)
   <PinSheet initialPin="123" />                  (đang nhập)
   <PinSheet initialPin="123456" error="Mã PIN không chính xác. Bạn còn 6 lần thử" />
   Props: initialPin?: string, error?: string (bật trạng thái lỗi + dòng helptext), onClose?, onForgot?. */
"use client"

import * as React from "react"
import { SquareLock01Icon } from "@hugeicons/core-free-icons"
import { BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/bottom-sheet"
import { SheetHeader } from "@vsp/design-system/components/composite/sheet-header/sheet-header"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { Keyboard } from "@vsp/design-system/components/composite/keyboard/keyboard"
import { Button } from "@vsp/design-system/components/base/button/button"
import { PaymentTextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { Text } from "@vsp/design-system/components/base/text/text"
import { ReadOnlyPreviewContext } from "@vsp/design-system/components/composite/preview-context/preview-context"

export function PinSheet({ initialPin = "", error, onClose, onForgot }: {
  initialPin?: string; error?: string; onClose?: () => void; onForgot?: () => void
}) {
  const [pin, setPin] = React.useState(initialPin)
  const [show, setShow] = React.useState(false)
  const hasError = !!error && pin === initialPin
  return (
    <ReadOnlyPreviewContext.Provider value={true}>
      <BottomSheet
        open
        onClose={onClose}
        showGrabber={false}
        aria-label="Nhập mã PIN Smart OTP"
        header={<SheetHeader type="full" leftIcon="close" onLeftPress={onClose ?? (() => {})} />}
        footer={
          <div style={{ paddingTop: "var(--vp-space-section-gap)" }}>
            <Keyboard
              variant="payment"
              onPress={d => setPin(c => (c.length >= 6 ? c : c + d))}
              onDel={() => setPin(c => c.slice(0, -1))}
            />
          </div>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--vp-space-stack-lg)" }}>
          <Icon icon={SquareLock01Icon} size="var(--vp-size-40)" color="foregroundPrimary" aria-hidden />
          <Text as="h2" variant="titleM" style={{ margin: 0, textAlign: "center" }}>Nhập mã PIN Smart OTP</Text>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--vp-space-section-gap)", paddingTop: "var(--vp-space-stack-lg)" }}>
          <PinInput
            variant="asterisk"
            length={6}
            value={pin}
            onChange={setPin}
            secure={!show}
            error={hasError}
            errorMessage={hasError ? error : undefined}
          />
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
            <Button variant="secondary" size="32" onClick={() => setShow(v => !v)}>{show ? "Ẩn mã PIN" : "Hiện mã PIN"}</Button>
            <PaymentTextButton size="24" onClick={onForgot}>Quên mã PIN?</PaymentTextButton>
          </div>
        </div>
      </BottomSheet>
    </ReadOnlyPreviewContext.Provider>
  )
}
