/* GSM a-pin · ActPinKeypad — [VSP] fixedBottom type Keyboard: thanh "Xong" + phím số iOS + phím xoá + home indicator, neo đáy khung.
   = DS FormNumberPad (thanh "Xong", phím 50, nền tertiary, home indicator) + một nút xoá ghép bên ngoài, đặt theo hình học Figma
   (cột phải, hàng cuối) bằng token công khai — không dùng slot hay token riêng của DS (data-slot keypad-ios-*, --vp-x-*).
   DS FormNumberPad không có phím xoá; Keyboard transfer-pin có phím xoá nhưng không phải bàn phím iOS; KeypadIOS có chữ ABC → ds-gaps.md.
   import { ActPinKeypad } from "../_ui/act-pin-keypad"
   <ActPinKeypad onPress onDelete onDone />   Props: onPress?(digit), onDelete?(), onDone?(). */
import { FormNumberPad } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { Delete } from "@vsp/design-system/components/base/icon/icon"

const noop = () => {}

export function ActPinKeypad({ onPress = noop, onDelete = noop, onDone = noop }: {
  onPress?: (digit: string) => void; onDelete?: () => void; onDone?: () => void
}) {
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
      <FormNumberPad onPress={onPress} onDone={onDone} doneLabel="Xong" />
      {/* Ô xoá Figma: cột 3 (lề 8, khe 6), hàng 4 cao 50, đáy cách mép 21 + 32. */}
      <button
        type="button"
        aria-label="Xóa số"
        onClick={onDelete}
        style={{
          position: "absolute",
          right: "var(--vp-space-inline-md)",
          bottom: "calc(var(--vp-layout-home-indicator) + var(--vp-space-section-break))",
          width: "calc((100% - 2 * var(--vp-space-inline-md) - 2 * var(--vp-space-inline-sm)) / 3)",
          height: "var(--vp-size-50)",
          display: "flex", alignItems: "center", justifyContent: "center",
          border: 0, padding: 0, background: "transparent", color: "var(--vp-color-foreground-primary)", cursor: "pointer",
        }}
      >
        <Delete aria-hidden="true" />
      </button>
    </div>
  )
}
