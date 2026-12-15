/* Trạng thái mở thẳng bằng ?state=<key> — dùng cho Design Engine review và Figma đối chiếu.
   Chế độ state không đọc/ghi hồ sơ dở trong localStorage. Key khớp tên frame Figma 49:6195. */

import type { Step } from "./model"
import type { Outcome, PayStep } from "../tnds/model"

export type DemoSheet = "provider" | "coverage" | "specs" | "purpose" | "vehicleType" | "year" | "make" | "model" | "value" | "garage" | "photoGuide" | "benefits" | "terms-rules" | "terms-privacy"
export type DemoState = {
  step: Step
  fill?: "none" | "vehicle" | "all"
  sheet?: DemoSheet
  benefit?: string
  errors?: boolean
  /** business-invoice: Doanh nghiệp + Xuất hoá đơn + lưu ý khấu trừ VAT (handoff 40025368:88057) */
  owner?: "business" | "invoice" | "business-invoice" | "empty"
  /** Quyền lợi nâng cao: "all" = chọn tất cả (handoff 40025292:41761); mảng = các quyền lợi đã chọn */
  benefits?: "all" | string[]
  /** Góc ảnh bị từ chối sau thẩm định (handoff 40025367:87230) */
  rejected?: number[]
  photos?: 0 | 1 | 2 | 5
  /** C1 intro · C2 guide · C3 shoot · C4 review · C5 next (góc 2, đã có ảnh góc 1) · C6 invalid */
  camera?: "intro" | "guide" | "shoot" | "review" | "next" | "invalid"
  /** sheet Hãng xe / Dòng xe / Garage: chữ gõ sẵn trong SearchBar (theo frame Figma) */
  query?: string
  /** sheet Hãng xe / Dòng xe: giữ skeleton loading, không hẹn giờ */
  loading?: boolean
  /** hãng xe đã chọn (Chọn hãng xe · Đã chọn 328:22494) */
  make?: string
  /** sheet Giá trị: focus ô nhập (S3 Bàn phím) / giá trị nhập sẵn (S3e) */
  valueFocus?: boolean
  valueDraft?: number
  /** dialog "Cho phép truy cập camera" trước khi mở camera (handoff WIP 40025332:61167) */
  cameraPermission?: boolean
  editing?: boolean
  /** Xác nhận thông tin: tick đủ điều khoản */
  consent?: boolean
  consentError?: boolean
  /** Xác nhận: mở sẵn chế độ xem đầy đủ (Xem chi tiết) */
  expanded?: boolean
  /** Bước thanh toán dùng chung với TNDS VinClub (tnds/payment.tsx): Face ID → Smart OTP / SmartPinSheet → kết quả */
  pay?: PayStep
  outcome?: Outcome
  /** Số dư ví thấp (10.000đ) */
  lowBalance?: boolean
  /** mở thẳng Chi tiết giao dịch trên màn kết quả */
  detail?: boolean
}

const PAID = { step: 4, fill: "all", photos: 5, consent: true } as const
export const DEMO_STATES: Record<string, DemoState> = {
  "vehicle": { step: 0, fill: "none" },
  "vehicle-error": { step: 0, fill: "none", errors: true },
  "vehicle-filled": { step: 0, fill: "vehicle" },
  "vehicle-edit": { step: 0, fill: "all", photos: 5, editing: true },
  "provider": { step: 0, fill: "none", sheet: "provider" },
  "coverage": { step: 0, fill: "none", sheet: "coverage" },
  "specs": { step: 0, fill: "none", sheet: "specs" },
  "purpose": { step: 0, fill: "none", sheet: "purpose" }, // 40025292:22791
  "vehicle-type": { step: 0, fill: "none", sheet: "vehicleType" }, // 40025292:22789
  "year": { step: 0, fill: "none", sheet: "year" }, // 40025292:22790
  "brand": { step: 0, fill: "none", sheet: "make" },
  "brand-results": { step: 0, fill: "none", sheet: "make", query: "v" }, // 328:20951
  "brand-loading": { step: 0, fill: "none", sheet: "make", loading: true }, // 328:21722
  "brand-selected": { step: 0, fill: "none", sheet: "make", make: "FORD" }, // 328:22494
  "brand-empty": { step: 0, fill: "none", sheet: "make", query: "$" }, // 328:23509
  "model": { step: 0, fill: "vehicle", sheet: "model" },
  "model-results": { step: 0, fill: "vehicle", sheet: "model", query: "v" }, // 328:18144
  "model-loading": { step: 0, fill: "vehicle", sheet: "model", loading: true }, // 328:16313
  "model-empty": { step: 0, fill: "vehicle", sheet: "model", query: "$" }, // 328:17458
  "quote": { step: 1, fill: "all" },
  "quote-all": { step: 1, fill: "all", benefits: "all" }, // 40025292:41761 "Bỏ chọn tất cả"
  "value": { step: 1, fill: "all", sheet: "value" },
  "value-keyboard": { step: 1, fill: "all", sheet: "value", valueFocus: true }, // 319:21762
  "value-error": { step: 1, fill: "all", sheet: "value", valueFocus: true, valueDraft: 50_000_000 }, // 200:17084
  "benefit": { step: 1, fill: "all", benefit: "theft" },
  "garage": { step: 1, fill: "all", sheet: "garage" },
  "garage-typing": { step: 1, fill: "all", sheet: "garage", query: "Hà Nội" }, // 333:166
  "garage-empty": { step: 1, fill: "all", sheet: "garage", query: "Cần Thơ" }, // 333:946
  "owner": { step: 2, fill: "all" },
  "owner-business": { step: 2, fill: "all", owner: "business" },
  "owner-invoice": { step: 2, fill: "all", owner: "invoice" },
  "owner-business-invoice": { step: 2, fill: "all", owner: "business-invoice" }, // 40025368:88057
  "owner-error": { step: 2, fill: "all", owner: "empty", errors: true },
  "photos": { step: 3, fill: "all", photos: 0 },
  "photo-guide": { step: 3, fill: "all", photos: 0, sheet: "photoGuide" },
  "camera-permission": { step: 3, fill: "all", photos: 0, cameraPermission: true },
  "camera": { step: 3, fill: "all", photos: 0, camera: "intro" },
  "camera-guide": { step: 3, fill: "all", photos: 0, camera: "guide" }, // 736:22284
  "camera-shoot": { step: 3, fill: "all", photos: 0, camera: "shoot" }, // 51:9722
  "camera-review": { step: 3, fill: "all", photos: 0, camera: "review" }, // 51:9756
  "camera-next": { step: 3, fill: "all", photos: 1, camera: "next" }, // 51:9799
  "camera-invalid": { step: 3, fill: "all", photos: 0, camera: "invalid" },
  "photos-partial": { step: 3, fill: "all", photos: 2 },
  "photos-full": { step: 3, fill: "all", photos: 5 },
  "photos-rejected": { step: 3, fill: "all", photos: 5, rejected: [0, 3] }, // 40025367:87230
  "confirm": { step: 4, fill: "all", photos: 5 },
  "confirm-checked": { ...PAID },
  "confirm-benefits": { step: 4, fill: "all", photos: 5, sheet: "benefits", benefits: ["theft", "parts", "garage"] }, // 40025292:22764
  "confirm-error": { step: 4, fill: "all", photos: 5, consentError: true },
  "confirm-full": { step: 4, fill: "all", photos: 5, expanded: true }, // 52:10157 xem đầy đủ
  "terms-rules": { step: 4, fill: "all", photos: 5, sheet: "terms-rules" },
  "terms-privacy": { step: 4, fill: "all", photos: 5, sheet: "terms-privacy" },
  /* Đồng bộ TNDS VinClub (D040): bỏ sheet "Xác nhận giao dịch" — state cũ "payment" mở Xác nhận thông tin đã tick đủ. */
  "payment": { ...PAID },
  "insufficient": { ...PAID, pay: "insufficient", lowBalance: true },
  "limit": { ...PAID, pay: "limit" },
  "wallet-locked": { ...PAID, pay: "wallet-locked" },
  "faceid": { ...PAID, pay: "faceid" },
  "faceid-retry": { ...PAID, pay: "faceid-retry" },
  "faceid-failed": { ...PAID, pay: "faceid-failed" },
  "pin": { ...PAID, pay: "pin" },
  "auth-locked": { ...PAID, pay: "pin-locked" },
  "otp": { ...PAID, pay: "otp" },
  "activate": { ...PAID, pay: "activate" },
  "result-success": { ...PAID, pay: "result", outcome: "success" },
  "result-processing": { ...PAID, pay: "result", outcome: "processing" },
  "result-failed": { ...PAID, pay: "result", outcome: "failed" },
  "detail-success": { ...PAID, pay: "result", outcome: "success", detail: true },
  "detail-processing": { ...PAID, pay: "result", outcome: "processing", detail: true },
  "detail-failed": { ...PAID, pay: "result", outcome: "failed", detail: true },
}
