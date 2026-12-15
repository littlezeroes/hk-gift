/* GSM a-pin · ActPinDots — nhãn + [VSP] pinAsterisk 6 ô. = DS Text titleXs + DS PinInput variant="asterisk" secure (y nguyên DS, không giả trạng thái).
   import { ActPinDots } from "../_ui/act-pin-dots"
   <ActPinDots label="Nhập mã PIN Smart OTP" value="123" active />
   <ActPinDots label="Nhập lại mã PIN Smart OTP" value="123456" error errorMessage="…" />
   Props: label: string, value?: string, active?: boolean (autoFocus ô kế tiếp), error?: boolean, errorMessage?: string.
   Không truyền disabled để tắt vòng sáng ô kế tiếp ở trường chưa chọn: DS luôn sáng ô kế tiếp → ghi ds-gaps.md (PinInput asterisk | inactive field).
   Căn giữa + padding 12 + dòng lỗi giữ chỗ là của DS (Figma căn trái, khối 36) → ds-gaps.md. */
import { Text } from "@vsp/design-system/components/base/text/text"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { ReadOnlyPreviewContext } from "@vsp/design-system/components/composite/preview-context/preview-context"

export function ActPinDots({ label, value = "", active = false, error = false, errorMessage }: {
  label: string; value?: string; active?: boolean; error?: boolean; errorMessage?: string
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--vp-space-stack-md)", width: "100%" }}>
      <Text as="p" variant="titleXs" style={{ margin: 0 }}>{label}</Text>
      {/* Preview read-only: hiển thị trạng thái tĩnh, không lấy focus khỏi màn. */}
      <ReadOnlyPreviewContext.Provider value={true}>
        <PinInput variant="asterisk" length={6} value={value} secure error={error} errorMessage={errorMessage} autoFocus={active} />
      </ReadOnlyPreviewContext.Provider>
    </div>
  )
}
