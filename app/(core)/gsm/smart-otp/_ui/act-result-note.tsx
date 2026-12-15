/* GSM kit · act-result · NoteList — nội dung bottom sheet "Lưu ý" (a-note-sheet): Slot py 16 (px 22 là padding nội dung của DS BottomSheet, pb 16 cũng của DS), danh sách chấm Body/S 14/20, thụt 21.
   Ghép từ DS Text bodyS (as="ul"); chữ y nguyên Figma.
   import { NoteList, SOTP_NOTES } from "../_ui/act-result-note"
   <NoteList />  hoặc <NoteList items={[…]} /> */
import { Text } from "@vsp/design-system/components/base/text/text"

export const SOTP_NOTES = [
  "Dùng Sinh trắc học thiết bị hoặc mã PIN đã tạo khi kích hoạt để truy cập và tạo mã Smart OTP.",
  "Mỗi mã Smart OTP tạo ra chỉ được sử dụng 01 lần và hiệu lực trong 30 giây.",
  "PIN Smart OTP bị hủy hiệu lực sau 5 lần nhập sai liên tiếp. Khi đó bạn cần thiết lập lại PIN để tiếp tục sử dụng.",
  "Các thông số trên có thể thay đổi và thông báo từng thời kỳ.",
]

export function NoteList({ items = SOTP_NOTES }: { items?: string[] }) {
  return (
    <div style={{ paddingTop: "var(--vp-space-stack-lg)" }}>
      <Text as="ul" variant="bodyS" style={{ margin: 0, paddingInlineStart: 21, listStyle: "disc" }}>
        {items.map((t, i) => <li key={i}>{t}</li>)}
      </Text>
    </div>
  )
}
