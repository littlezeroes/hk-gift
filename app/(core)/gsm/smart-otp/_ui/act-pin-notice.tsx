/* GSM a-pin · ActPinNotice — [VSP] informMessage "Lưu ý" (wrapper py16, câu dẫn + danh sách chấm Body/S).
   = DS InformMessage presentation="payment" hierarchy="secondary" icon={null} (payment = chữ Body/S 14/20 như Figma; control = 12/20).
   import { ActPinNotice, PIN_NOTES } from "../_ui/act-pin-notice"
   <ActPinNotice />   Props: không có (chữ y nguyên Figma).
   Thụt danh sách: Figma li ms 21 → không có token 21; dùng --vp-space-20 (token gần nhất) → chữ lệch trái 1 → ds-gaps.md (list indent). */
import { InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"

/* Chữ y nguyên Figma (kể cả "123456. 987654,hoặc" và khoảng trắng cuối). */
export const PIN_NOTES = [
  "Tránh sử dụng ngày sinh ",
  "Tránh chọn các dãy số theo thứ tự 123456. 987654,hoặc các dãy lập như 111111, 222222",
  "Không dùng lại mã PIN đã thiết lập ở nơi khác ",
]

export function ActPinNotice() {
  return (
    <div style={{ paddingBlock: "var(--vp-space-stack-lg)", width: "100%" }}>
      <InformMessage presentation="payment" hierarchy="secondary" icon={null} body={
        <>
          <span style={{ display: "block", marginBottom: "var(--vp-space-stack-sm)", whiteSpace: "pre-wrap" }}>{"Lưu ý "}</span>
          <ul style={{ margin: 0, paddingInlineStart: "var(--vp-space-20)", listStyle: "disc" }}>
            {PIN_NOTES.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </>
      } />
    </div>
  )
}
