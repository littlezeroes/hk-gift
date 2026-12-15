/*
 * eKYC — Đăng ký khoản vay (Figma mVajVpHwBLc8e54qVQQFkD)
 * Nhánh theo node quyết định trong Figma:
 *   "KYC level khác 2 & 3?"  YES → full  (chụp 2 mặt → đang xác thực → NFC → kiểm tra → khuôn mặt)
 *   "Thiếu CCCD hai mặt?"    YES → ocr   (chụp 2 mặt → đang xác thực → kiểm tra → khuôn mặt)
 *   "Thiếu dữ liệu NFC?"     YES → nfc   (NFC → kiểm tra → khuôn mặt)
 * Màn đầu của mỗi nhánh nằm ở /ekyc/<branch>, các màn sau ở /ekyc/<branch>/<step>.
 */

export const BASE = "/driver-care/vay-nhanh/ekyc"
export const NEXT_GROUP = "/driver-care/vay-nhanh/bo-sung-1/bo-sung-thong-tin"
export const EXIT = "/driver-care/vay-nhanh/gioi-thieu/offering"

export type Branch = "full" | "ocr" | "nfc"
export type Step =
  | "chup-mat-truoc"
  | "xem-lai-mat-truoc"
  | "chup-mat-sau"
  | "xem-lai-mat-sau"
  | "dang-xac-thuc"
  | "nfc"
  | "kiem-tra-thong-tin"
  | "xac-thuc-khuon-mat"

const OCR_STEPS: Step[] = ["chup-mat-truoc", "xem-lai-mat-truoc", "chup-mat-sau", "xem-lai-mat-sau", "dang-xac-thuc"]

export const FLOWS: Record<Branch, Step[]> = {
  full: [...OCR_STEPS, "nfc", "kiem-tra-thong-tin", "xac-thuc-khuon-mat"],
  ocr: [...OCR_STEPS, "kiem-tra-thong-tin", "xac-thuc-khuon-mat"],
  nfc: ["nfc", "kiem-tra-thong-tin", "xac-thuc-khuon-mat"],
}

export const BRANCHES = Object.keys(FLOWS) as Branch[]

export const isBranch = (v: string): v is Branch => v in FLOWS

/** URL of a step inside a branch — the first step lives at the branch root. */
export function stepPath(branch: Branch, step: Step) {
  return FLOWS[branch][0] === step ? `${BASE}/${branch}` : `${BASE}/${branch}/${step}`
}

export function nextPath(branch: Branch | null, step: Step) {
  if (!branch) return NEXT_GROUP
  const steps = FLOWS[branch]
  const i = steps.indexOf(step)
  return i >= 0 && i < steps.length - 1 ? stepPath(branch, steps[i + 1]) : NEXT_GROUP
}

export function prevPath(branch: Branch | null, step: Step) {
  if (!branch) return EXIT
  const steps = FLOWS[branch]
  let i = steps.indexOf(step) - 1
  // "Đang xác thực" tự chuyển tiếp — quay lại thì bỏ qua nó, về màn xem lại ảnh.
  if (steps[i] === "dang-xac-thuc") i -= 1
  return i >= 0 ? stepPath(branch, steps[i]) : EXIT
}
