/* GSM kit · Notice — khối "Lưu ý" ([VSP] informMessage secondary, không icon, câu dẫn + danh sách chấm). = DS InformMessage presentation="payment" (chữ Body/S 14/20).
   import { Notice, PIN_NOTES } from "../_ui/notice"
   <Notice lead="Lưu ý" items={PIN_NOTES} />          a-pin-*: bọc trong padding-block 16 của Figma (wrapper [VSP] informMessage)
   <Notice items={[…]} padded={false} />               chỉ danh sách (bottom sheet a-note-sheet)
   Props: lead?: string, items: string[], padded?: boolean (mặc định true = padding-block 16 --vp-space-stack-lg). */
import { InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"

/* Chữ y nguyên Figma (kể cả "123456. 987654,hoặc"). */
export const PIN_NOTES = [
  "Tránh sử dụng ngày sinh ",
  "Tránh chọn các dãy số theo thứ tự 123456. 987654,hoặc các dãy lập như 111111, 222222",
  "Không dùng lại mã PIN đã thiết lập ở nơi khác ",
]

export function Notice({ lead, items, padded = true }: { lead?: string; items: string[]; padded?: boolean }) {
  const body = (
    <>
      {lead && <span style={{ display: "block", marginBottom: "var(--vp-space-stack-sm)", whiteSpace: "pre-wrap" }}>{lead + " "}</span>}
      <ul style={{ margin: 0, paddingInlineStart: 21, listStyle: "disc" }}>
        {items.map((t, i) => <li key={i}>{t}</li>)}
      </ul>
    </>
  )
  return (
    <div style={{ paddingBlock: padded ? "var(--vp-space-stack-lg)" : 0, width: "100%" }}>
      <InformMessage presentation="payment" hierarchy="secondary" icon={null} body={body} />
    </div>
  )
}
