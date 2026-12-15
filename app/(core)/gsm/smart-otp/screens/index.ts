/* Bản đồ màn GSM Smart OTP. Danh sách gốc: scripts/gsm/screens.json */
import type { ComponentType } from "react"
import S_a_entry from "./a-entry"
import S_a_otp_empty from "./a-otp-empty"
import S_a_otp_typing from "./a-otp-typing"
import S_a_pin_empty from "./a-pin-empty"
import S_a_pin_typing from "./a-pin-typing"
import S_a_pin_full from "./a-pin-full"
import S_a_pin_mismatch from "./a-pin-mismatch"
import S_a_pin_reconfirm from "./a-pin-reconfirm"
import S_a_pin_confirm_full from "./a-pin-confirm-full"
import S_a_success from "./a-success"
import S_a_success_note from "./a-success-note"
import S_a_note_sheet from "./a-note-sheet"
import S_a_failed from "./a-failed"
import S_a_sotp_home from "./a-sotp-home"
import S_b_confirm from "./b-confirm"
import S_b_faceid from "./b-faceid"
import S_b_face_fail_1 from "./b-face-fail-1"
import S_b_face_fail_2 from "./b-face-fail-2"
import S_b_sotp_code from "./b-sotp-code"
import S_b_sotp_animated from "./b-sotp-animated"
import S_b_sotp_error from "./b-sotp-error"
import S_b_face_capture from "./b-face-capture"
import S_b_reactivate_dialog from "./b-reactivate-dialog"
import S_b_system_dialog from "./b-system-dialog"
import S_b_locked_dialog from "./b-locked-dialog"
import S_b_pin_empty from "./b-pin-empty"
import S_b_pin_typing from "./b-pin-typing"
import S_b_pin_error from "./b-pin-error"

export const SCREENS: Record<string, ComponentType> = {
  "a-entry": S_a_entry,
  "a-otp-empty": S_a_otp_empty,
  "a-otp-typing": S_a_otp_typing,
  "a-pin-empty": S_a_pin_empty,
  "a-pin-typing": S_a_pin_typing,
  "a-pin-full": S_a_pin_full,
  "a-pin-mismatch": S_a_pin_mismatch,
  "a-pin-reconfirm": S_a_pin_reconfirm,
  "a-pin-confirm-full": S_a_pin_confirm_full,
  "a-success": S_a_success,
  "a-success-note": S_a_success_note,
  "a-note-sheet": S_a_note_sheet,
  "a-failed": S_a_failed,
  "a-sotp-home": S_a_sotp_home,
  "b-confirm": S_b_confirm,
  "b-faceid": S_b_faceid,
  "b-face-fail-1": S_b_face_fail_1,
  "b-face-fail-2": S_b_face_fail_2,
  "b-sotp-code": S_b_sotp_code,
  "b-sotp-animated": S_b_sotp_animated,
  "b-sotp-error": S_b_sotp_error,
  "b-face-capture": S_b_face_capture,
  "b-reactivate-dialog": S_b_reactivate_dialog,
  "b-system-dialog": S_b_system_dialog,
  "b-locked-dialog": S_b_locked_dialog,
  "b-pin-empty": S_b_pin_empty,
  "b-pin-typing": S_b_pin_typing,
  "b-pin-error": S_b_pin_error
}
