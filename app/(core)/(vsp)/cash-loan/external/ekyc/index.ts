import type { ScreenDef } from "../_kit/types"
import { CaptureBack, CaptureFrontFull, CaptureFrontOcr } from "./capture-card"
import { ReviewBack, ReviewFront } from "./review-card"
import { Verifying } from "./verifying"
import { NfcFull, NfcOnly } from "./nfc-reader"
import { CheckInfo } from "./check-info"
import { FaceCapture } from "./face-capture"
import { RealtimeReject } from "./realtime-reject"

/*
 * Luồng (Figma):
 *   Full     : ekyc-start → review-front → capture-back → review-back → verifying → nfc → check-info → face → otp-input
 *   OCR riêng: ekyc-ocr-start → (cùng các màn OCR) → verifying → check-info → face → otp-input
 *   NFC riêng: ekyc-nfc-start → check-info → face → otp-input
 *   Sau face: kiểm tra realtime — REJECT → ekyc-realtime-reject (64:367989)
 * Màn đầu mỗi biến thể ghi mode; các màn dùng chung đọc mode (xem shared.tsx).
 */
export const screens: ScreenDef[] = [
  { id: "ekyc-start", title: "Chụp mặt trước CCCD (Full)", figmaNode: "64:214540", Component: CaptureFrontFull },
  { id: "ekyc-review-front", title: "Xem lại ảnh mặt trước", figmaNode: "64:214542", Component: ReviewFront },
  { id: "ekyc-capture-back", title: "Chụp mặt sau CCCD", figmaNode: "64:214541", Component: CaptureBack },
  { id: "ekyc-review-back", title: "Xem lại ảnh mặt sau", figmaNode: "64:214547", Component: ReviewBack },
  { id: "ekyc-verifying", title: "Đang xác thực", figmaNode: "64:214546", Component: Verifying },
  { id: "ekyc-nfc", title: "NFC — Bổ sung thông tin từ căn cước gắn chíp", figmaNode: "64:214604", Component: NfcFull },
  { id: "ekyc-check-info", title: "Kiểm tra thông tin", figmaNode: "239:68718", Component: CheckInfo },
  { id: "ekyc-face", title: "Xác thực khuôn mặt", figmaNode: "64:214606", Component: FaceCapture },
  { id: "ekyc-realtime-reject", title: "Kiểm tra realtime · Hồ sơ chưa được duyệt (REJECT)", figmaNode: "64:367989", Component: RealtimeReject },
  { id: "ekyc-ocr-start", title: "OCR riêng — Chụp mặt trước CCCD", figmaNode: "64:214611", Component: CaptureFrontOcr },
  { id: "ekyc-nfc-start", title: "NFC riêng — Bổ sung thông tin từ căn cước gắn chíp", figmaNode: "88:68173", Component: NfcOnly },
]
