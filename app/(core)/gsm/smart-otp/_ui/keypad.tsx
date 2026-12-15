/* GSM kit · Keypad — bàn phím số iOS ở đáy màn, hai kiểu Figma.
   import { PinKeypad, OtpKeypad } from "../_ui/keypad"
   <PinKeypad onPress onDelete onDone />   [VSP] fixedBottom type Keyboard (a-pin-*): thanh "Xong" + phím chỉ số + phím xoá + home indicator.
       = DS FormNumberPad (toolbar TextButton "Xong", phím 50, home indicator) + phím xoá ghép thêm đè đúng ô trống dưới-phải
         (DS FormNumberPad không có phím xoá → ghi ds-gaps.md; ô xoá dùng DS glyph Delete, nền trong suốt như phím xoá của DS KeypadIOS).
   <OtpKeypad onPress onDelete />          _keyboardFull (a-otp-*): DS KeypadIOS (phím có chữ ABC…, phím xoá), khung 307 neo đáy.
   Props PinKeypad: onPress?(digit), onDelete?(), onDone?(), doneLabel?="Xong".  Props OtpKeypad: onPress?(digit), onDelete?().
   Cả hai neo tuyệt đối đáy khung (.gsm-root). */
import { FormNumberPad, KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { Delete } from "@vsp/design-system/components/base/icon/icon"

const noop = () => {}

export function PinKeypad({ onPress = noop, onDelete = noop, onDone = noop, doneLabel = "Xong" }: {
  onPress?: (digit: string) => void; onDelete?: () => void; onDone?: () => void; doneLabel?: string
}) {
  return (
    <div data-gsm-keypad="pin" style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
      <FormNumberPad onPress={onPress} onDone={onDone} doneLabel={doneLabel} />
      <button
        type="button"
        aria-label="Xóa số"
        onMouseDown={(e) => e.preventDefault()}
        onClick={onDelete}
        style={{
          position: "absolute",
          right: "var(--vp-space-inline-md)",
          bottom: "var(--vp-layout-clearance-form-keypad-home)",
          width: "calc((100% - 2 * var(--vp-space-inline-md) - 2 * var(--vp-space-inline-sm)) / 3)",
          height: "var(--vp-x-keypad-ios-form-key-height)",
          display: "flex", alignItems: "center", justifyContent: "center",
          border: 0, padding: 0, background: "transparent", color: "var(--vp-color-foreground-primary)", cursor: "pointer",
        }}
      >
        <Delete data-slot="keypad-ios-delete-glyph" />
      </button>
    </div>
  )
}

export function OtpKeypad({ onPress = noop, onDelete = noop }: { onPress?: (digit: string) => void; onDelete?: () => void }) {
  return (
    <div data-gsm-keypad="otp" style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: "var(--vp-color-background-surface-secondary)" }}>
      <KeypadIOS onPress={onPress} onDel={onDelete} />
      <div style={{ height: "var(--vp-layout-home-indicator)" }} />
    </div>
  )
}
