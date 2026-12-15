/* GSM Smart OTP · Lưu ý · Bottom sheet · Figma node 40026645:251675 (file k8O71GbRiiWsL0xG0f1qSh) */
import { NoteSheet } from "../_ui/act-result-sheet"
import { NoteList } from "../_ui/act-result-note"

export default function Screen() {
  return (
    <NoteSheet title="Lưu ý" cta="Đóng">
      <NoteList />
    </NoteSheet>
  )
}
