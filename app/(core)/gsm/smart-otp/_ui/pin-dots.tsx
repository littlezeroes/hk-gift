/* GSM kit · PinDots — nhãn + [VSP] pinAsterisk 6 ô (trống / đã nhập / ô đang nhập / lỗi). = DS Text titleXs + DS PinInput variant="asterisk".
   import { PinDots } from "../_ui/pin-dots"
   <PinDots label="Nhập mã PIN Smart OTP" value="" active />            ô đầu sáng (active)
   <PinDots label="Nhập lại mã PIN Smart OTP" value="123" />            3 chấm đặc, không ô active
   <PinDots label="…" value="123456" error errorMessage="Mã PIN không trùng khớp, vui lòng thử lại" />
   <PinDots value="" active />                                           không nhãn (PIN trong bottom sheet b-pin-*)
   Props: label?: string, value?: string (độ dài = số chấm đặc), active?: boolean (ô kế tiếp sáng),
          error?: boolean, errorMessage?: string, length?: 4 | 6 (mặc định 6).
   DS luôn sáng ô kế tiếp; ô không được chọn (active=false) dùng trạng thái disabled của DS để tắt vòng sáng (chấm giữ nguyên màu).
   Nhãn cách hàng chấm 12 (--vp-space-stack-md). Căn giữa + padding 12 + dòng lỗi là của DS (Figma a-pin-* căn trái, không padding → ds-gaps.md). */
import { Text } from "@vsp/design-system/components/base/text/text"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { ReadOnlyPreviewContext } from "@vsp/design-system/components/composite/preview-context/preview-context"

export function PinDots({ label, value = "", active = false, error = false, errorMessage, length = 6 }: {
  label?: string; value?: string; active?: boolean; error?: boolean; errorMessage?: string; length?: 4 | 6
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--vp-space-stack-md)", width: "100%" }}>
      {label && <Text as="p" variant="titleXs" style={{ margin: 0 }}>{label}</Text>}
      {/* Preview read-only: hiển thị trạng thái tĩnh, không lấy focus khỏi màn. */}
      <ReadOnlyPreviewContext.Provider value={true}>
        <PinInput variant="asterisk" length={length} value={value} secure error={error} errorMessage={errorMessage} autoFocus={active}
          disabled={!active && !error} />
      </ReadOnlyPreviewContext.Provider>
    </div>
  )
}
