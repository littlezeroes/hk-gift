import evidence from "@core/docs/core-payment/data/flows-and-states.json"

export type View = "amount" | "confirm" | "otp" | "biometric" | "activation" | "bank-handoff" | "help" | "recipients" | "banks" | "account" | "contacts" | "invite" | "scanner" | "receive" | "payment-code" | "note" | "sources" | "result" | "detail" | "history" | "filters" | "qr-confirm" | "face" | "partner" | "link" | "gateway"
export type Scenario = { id: string; flowId: string; label: string; view: View; variant: string; evidence: { source: string; node: string }[] }
export type Flow = { id: string; title: string; steps: string; states: Scenario[] }

// One explicit presentation for every audited entry. Conditions are not silently
// counted as additional runtime screens; the browser retains their original label.
const presentations: Record<string, string[]> = {
  F01: ["amount:empty", "amount:ready", "biometric:waiting", "biometric:retry", "biometric:failed", "activation:default", "otp:empty", "otp:partial", "otp:error-filled", "otp:error", "otp:expired", "result:failed", "amount:min", "amount:max", "amount:daily", "amount:monthly", "amount:source-error", "otp:eight", "otp:eight-error", "otp:exit", "partner:home", "partner:methods", "partner:payment"],
  F02: ["amount:empty", "amount:ready", "biometric:waiting", "bank-handoff:countdown", "result:success", "result:pending", "result:failed"],
  F03: ["amount:empty", "amount:ready", "bank-handoff:code", "bank-handoff:sheet", "otp:filled", "otp:partial", "otp:filled", "otp:paste", "otp:error", "otp:error-filled", "otp:compact", "help:bank"],
  F04: ["amount:empty", "amount:ready", "amount:check", "biometric:waiting"],
  F05: ["amount:empty", "amount:ready", "amount:bank-only", "amount:account-list", "confirm:withdraw", "confirm:withdraw", "confirm:fido-scan", "amount:min", "amount:max", "amount:daily", "amount:monthly", "amount:insufficient-inline", "amount:no-linked"],
  F06: ["recipients:search", "recipients:name", "recipients:number", "recipients:empty", "recipients:loading", "recipients:paste", "recipients:recent", "recipients:expanded", "recipients:no-recent", "amount:empty", "amount:ready", "amount:insufficient", "amount:recipient-error", "amount:min", "amount:max", "amount:daily", "amount:monthly", "recipients:sticky"],
  F07: ["banks:default", "banks:results", "banks:empty", "banks:loading", "account:empty", "account:valid", "account:saved", "account:error", "amount:ready", "amount:daily", "amount:min", "amount:max", "amount:monthly", "amount:recipient-error"],
  F08: ["recipients:permission", "contacts:android", "recipients:contacts", "contacts:ios", "recipients:contacts", "recipients:syncing", "contacts:limited", "contacts:limited-list", "contacts:denied", "contacts:settings", "recipients:search", "recipients:sync-failed", "recipients:sync-error", "recipients:contacts-empty", "contacts:system-settings", "contacts:system-contacts"],
  F09: ["invite:list", "invite:share"],
  F10: ["scanner:default", "scanner:intro", "scanner:permission", "scanner:invalid", "scanner:unavailable", "scanner:offline", "scanner:no-code", "scanner:recipient-error", "scanner:blurred", "scanner:multiple", "scanner:unsupported", "scanner:countries", "scanner:source-unsupported", "scanner:supported"],
  F11: ["amount:fixed", "amount:bank", "amount:bank-source", "amount:insufficient-inline", "amount:paid", "amount:min", "amount:max", "amount:recipient-error", "amount:daily", "amount:monthly", "amount:total-tip"],
  F12: ["amount:empty", "amount:loading", "amount:ready", "amount:paid", "amount:min", "amount:max", "amount:recipient-error", "amount:daily", "amount:monthly", "amount:insufficient-inline", "amount:over-wallet", "amount:total-tip"],
  F13: ["receive:plain", "receive:amount", "receive:masked", "receive:add-empty", "receive:min", "receive:max", "receive:add-ready", "receive:note-focus", "receive:note-filled", "receive:saved", "receive:save-error", "receive:export", "receive:share", "receive:no-va", "receive:save-storage"],
  F14: ["payment-code:loading", "payment-code:error", "payment-code:ready", "payment-code:fido", "payment-code:fido-done", "payment-code:qr", "payment-code:barcode", "payment-code:screenshot", "payment-code:fail-expired", "payment-code:fail-invalid", "payment-code:fail-merchant", "payment-code:fail-insufficient", "payment-code:fail-daily", "payment-code:fail-monthly", "payment-code:fail-max", "payment-code:fail-ineligible", "payment-code:fail-system"],
  F15: ["scanner:default", "confirm:merchant", "confirm:insufficient-inline", "amount:topup", "confirm:merchant", "confirm:qr-paid", "confirm:daily", "confirm:monthly", "confirm:recipient-error"],
  F16: ["scanner:default", "confirm:expiry", "confirm:description", "scanner:expired", "confirm:insufficient-inline", "amount:topup", "confirm:fixed", "confirm:daily", "confirm:monthly", "confirm:recipient-error", "confirm:min", "confirm:max", "confirm:over-wallet", "confirm:total-tip"],
  F17: ["amount:empty", "amount:ready", "amount:paid", "amount:fee-sheet", "confirm:merchant", "amount:foreign", "amount:foreign-vnd", "amount:daily", "amount:monthly", "amount:recipient-error", "confirm:foreign-fixed", "confirm:foreign-fixed-free", "amount:foreign-min", "amount:foreign-max", "confirm:foreign-fixed-min", "confirm:foreign-fixed-max", "confirm:foreign-fixed-insufficient", "amount:foreign-insufficient", "amount:min", "amount:max", "amount:total-tip"],
  F18: ["note:empty", "note:error", "note:filled", "note:long", "amount:long-note", "note:default", "note:limit", "note:bank"],
  F19: ["sources:default", "sources:expanded", "amount:bank-source", "amount:insufficient-inline", "amount:bank-source", "amount:topup"],
  F20: ["result:withdraw-success", "result:withdraw-pending", "result:withdraw-failed", "result:topup-success", "result:topup-pending", "result:topup-failed", "result:p2p-success", "result:p2p-pending", "result:p2p-failed", "result:bank-success", "result:bank-pending", "result:bank-failed", "result:earn-topup-success", "result:earn-topup-pending", "result:earn-topup-failed", "result:earn-withdraw-success", "result:earn-withdraw-pending", "result:earn-withdraw-failed", "result:loan-repay-success", "result:loan-repay-pending", "result:loan-repay-failed", "result:paylater-repay-success", "result:paylater-repay-pending", "result:paylater-repay-failed", "result:qr-success", "result:qr-pending", "result:qr-failed", "result:vnpay-success", "result:vnpay-pending", "result:vnpay-failed", "result:vietqr-global-success", "result:vietqr-global-pending", "result:vietqr-global-failed"],
  F21: ["detail:withdraw-success", "detail:withdraw-pending", "detail:withdraw-failed", "detail:no-fee", "detail:discount", "detail:collapsed", "detail:expanded", "detail:topup-success", "detail:topup-pending", "detail:topup-failed", "detail:p2p-success", "detail:p2p-pending", "detail:p2p-failed", "detail:bank-success", "detail:bank-pending", "detail:bank-failed", "detail:received-success", "detail:received-pending", "detail:received-failed", "detail:received-bank-success", "detail:received-bank-pending", "detail:received-bank-failed", "detail:earn-topup-success", "detail:earn-topup-pending", "detail:earn-topup-failed", "detail:earn-withdraw-success", "detail:earn-withdraw-pending", "detail:earn-withdraw-failed", "detail:earn-profit-success", "detail:gsm-bike-success", "detail:gsm-bike-pending", "detail:gsm-bike-failed", "detail:gsm-food-success", "detail:gsm-food-pending", "detail:gsm-food-failed", "detail:gsm-delivery-success", "detail:gsm-delivery-pending", "detail:gsm-delivery-failed", "detail:loan-disburse-success", "detail:loan-disburse-failed", "detail:loan-repay-success", "detail:loan-repay-pending", "detail:loan-repay-failed", "detail:paylater-pay-success", "detail:paylater-pay-pending", "detail:paylater-pay-failed", "detail:paylater-repay-success", "detail:paylater-repay-pending", "detail:paylater-repay-failed", "detail:refund-success", "detail:qr-success", "detail:qr-pending", "detail:qr-failed", "detail:vnpay-success", "detail:vnpay-pending", "detail:vnpay-failed", "detail:vietqr-global-success", "detail:vietqr-global-pending", "detail:vietqr-global-failed"],
  F22: ["history:loading", "history:empty", "history:ready", "history:row-types", "history:dark", "history:vp-topup", "history:vp-transfer-failed", "history:vp-receive", "history:vp-earn", "history:vp-spend", "history:vp-refund", "history:vpr-topup-success", "history:vpr-topup-pending", "history:vpr-transfer-success", "history:vpr-transfer-failed"],
  F23: ["history:search", "history:results", "history:search-loading", "history:no-results", "history:ready", "history:results", "history:search"],
  F24: ["filters:default", "filters:selected", "filters:disabled", "history:filter-loading", "history:filtered", "history:filter-empty", "history:filtered", "filters:reset", "history:cleared", "history:ready"],
  F25: ["biometric:waiting", "biometric:face", "biometric:face", "biometric:scanning", "biometric:waiting", "otp:smart", "biometric:failed", "otp:smart", "otp:smart-refreshing", "otp:smart-error", "otp:smart-expired"],
}

export const FLOWS: Flow[] = evidence.map(flow => {
  const map = presentations[flow.id]
  if (!map || map.length !== flow.states.length) throw new Error(`Incomplete Core Payment presentation map: ${flow.id}`)
  return { id: flow.id, title: flow.title, steps: flow.steps, states: flow.states.map((state, i) => {
    const [view, variant] = map[i].split(":")
    return { ...state, flowId: flow.id, view: view as View, variant }
  }) }
})
// Type 1 has its own merchant fixtures; P2P / Type 4 states have different recipient data and keypad rules.
const type1 = FLOWS.find(flow => flow.id === "F15")!
;([['loading', 'Đang kiểm tra phí'], ['ready', 'Đã nhập, miễn phí'], ['paid', 'Đã nhập, có phí'], ['min', 'Dưới hạn mức tối thiểu'], ['max', 'Vượt hạn mức tối đa'], ['over-wallet', 'Vượt số dư ví → tự chọn ngân hàng'], ['total-tip', 'Tooltip lần đầu dòng Tổng']] as const).forEach(([variant, label], i) => {
  type1.states.push({ id: `F15-S${10 + i}`, flowId: 'F15', view: 'amount', variant, label: `VNPAY Type 1 · ${label}`, evidence: [{ source: 'nap-rut', node: '40032956:286210' }] })
})
/* user 2026-11-18 "sai faceID": QR dùng Face ID nổi trên CHÍNH màn số tiền của flow (không phải màn FIDO dùng chung "Xác nhận đó là bạn"). */
for (const id of ["F12", "F15", "F16", "F17"]) {
  const flow = FLOWS.find(f => f.id === id)!
  const base = flow.states.length
  ;([['waiting', 'Face ID đang quét trên màn số tiền'], ['retry', 'Face ID sai lần 1 → thử lại'], ['failed', 'Face ID sai lần 2 → mã PIN']] as const).forEach(([variant, label], i) => {
    flow.states.push({ id: `${id}-S${String(base + 1 + i).padStart(2, "0")}`, flowId: id, view: 'biometric', variant, label, evidence: [{ source: 'core-wallet', node: '40026645:184536' }] })
  })
}
/* user 2026-11-18 "face ID là overlay của apple, làm gì có màn hình" + "thiếu thì tự thêm" (PRD 10 CPQR): Face ID nổi trên màn Mã
 * thanh toán; các case PRD còn thiếu thêm vào F14, kết quả "QR thanh toán" vào Kết quả (F20) / Chi tiết (F21) dùng chung. */
const payCode = FLOWS.find(flow => flow.id === "F14")!
;([['fido-cancel', 'Huỷ Face ID → Xác thực thất bại'], ['refresh', 'Còn ≤ 40 s → hiện Tạo mã mới'], ['reauth', 'Hết phiên 600 s / quá 10 lần tạo mã → xác thực lại'], ['no-kyc', 'Chưa xác thực tài khoản'], ['locked', 'Ví chưa đủ điều kiện'], ['offline', 'Không có kết nối']] as const).forEach(([variant, label], i) => {
  payCode.states.push({ id: `F14-S${18 + i}`, flowId: 'F14', view: 'payment-code', variant, label: `Mã thanh toán · ${label}`, evidence: [{ source: 'prd', node: 'PRD 10 CPQR' }] })
})
for (const [id, view, title] of [["F20", "result", "Kết quả"], ["F21", "detail", "Chi tiết"]] as const) {
  const flow = FLOWS.find(f => f.id === id)!
  const base = flow.states.length
  ;(['success', 'failed'] as const).forEach((status, i) => {
    flow.states.push({ id: `${id}-S${String(base + 1 + i).padStart(2, "0")}`, flowId: id, view, variant: `qr-pay-${status}`, label: `${title} · QR thanh toán · ${status === 'success' ? 'Thành công' : 'Thất bại'}`, evidence: [{ source: 'prd', node: 'PRD 10 CPQR' }] })
  })
}
/* user 2026-11-26 "trống tự thêm": VAS Trả sau (PRD 3.3) Kết quả + Chi tiết S/P/F. Id cố định, nối sau QR thanh toán (F20-S35 / F21-S61). */
for (const [id, view, title, start] of [["F20", "result", "Kết quả", 36], ["F21", "detail", "Chi tiết", 62]] as const) {
  const flow = FLOWS.find(f => f.id === id)!
  ;([["success", "Thành công"], ["pending", "Đang xử lý"], ["failed", "Thất bại"]] as const).forEach(([status, label], i) => {
    flow.states.push({ id: `${id}-S${start + i}`, flowId: id, view, variant: `postpaid-${status}`, label: `${title} · Trả sau · ${label}`, evidence: [{ source: "prd", node: "PRD VinClub LSGD 3.3 Trả sau" }] })
  })
}
/* review 30/11 DC-result-tra-sau-success "Thiếu giao dịch hoàn tiền": Chi tiết · Hoàn tiền · Trả sau (hoàn tiền của lần thanh toán Trả sau lỗi). Id cố định sau Trả sau (F21-S64). */
FLOWS.find(f => f.id === "F21")!.states.push({ id: "F21-S65", flowId: "F21", view: "detail", variant: "refund-postpaid-success", label: "Chi tiết · Hoàn tiền · Trả sau · Thành công", evidence: [{ source: "prd", node: "PRD VinClub LSGD 3.3 Trả sau · Hoàn tiền" }] })
const receiveCode = FLOWS.find(flow => flow.id === "F13")!
;([['note-limit', 'Ghi chú đủ 25 ký tự → chặn gõ'], ['edit-amount', 'Sửa số tiền · Xoá số tiền về QR tĩnh'], ['loading', 'Đang tải mã'], ['received', 'Người trả đã chuyển · thông báo nhận tiền']] as const).forEach(([variant, label], i) => {
  receiveCode.states.push({ id: `F13-S${16 + i}`, flowId: 'F13', view: 'receive', variant, label: `Mã nhận tiền · ${label}`, evidence: [{ source: 'prd', node: 'PRD 9 Show QR' }] })
})
/* VietQR global · sheet Chi tiết thanh toán quy đổi LAK (Figma 40025674:43826). Id cố định sau các state Face ID. */
FLOWS.find(f => f.id === "F17")!.states.push({ id: 'F17-S25', flowId: 'F17', view: 'amount', variant: 'foreign-sheet', label: 'VietQR global · Chi tiết thanh toán (quy đổi)', evidence: [{ source: 'core-wallet', node: '40025674:43826' }] })
/* Đối chiếu PRD QR 2026-11-19 (DS/docs/qr-prd-gap-2026-11-19.html). Id cố định, nối sau các state đã có. */
FLOWS.find(f => f.id === "F14")!.states.push(
  { id: 'F14-S30', flowId: 'F14', view: 'payment-code', variant: 'sotp', label: 'Mã thanh toán · Xác thực Smart OTP', evidence: [{ source: 'prd', node: 'PRD 10 CPQR v1.1' }] },
  { id: 'F14-S31', flowId: 'F14', view: 'payment-code', variant: 'no-linked', label: 'Mã thanh toán · Chưa liên kết ngân hàng (chưa có nguồn tiền)', evidence: [{ source: 'prd', node: 'PRD 10 CPQR US_01' }] },
  { id: 'F14-S32', flowId: 'F14', view: 'payment-code', variant: 'maintenance', label: 'Mã thanh toán · Dịch vụ QR bảo trì', evidence: [{ source: 'prd', node: 'PRD 10 CPQR US_01' }] },
  { id: 'F14-S33', flowId: 'F14', view: 'payment-code', variant: 'timeout', label: 'Mã thanh toán · Kiểm tra điều kiện quá 5 s', evidence: [{ source: 'prd', node: 'PRD 10 CPQR US_01' }] },
)
FLOWS.find(f => f.id === "F13")!.states.push(
  { id: 'F13-S30', flowId: 'F13', view: 'receive', variant: 'note-only', label: 'Mã nhận tiền · QR chỉ có lời nhắn', evidence: [{ source: 'prd', node: 'PRD 7 NAPAS 2.0' }] },
  { id: 'F13-S31', flowId: 'F13', view: 'receive', variant: 'va-id-expired', label: 'Mã nhận tiền · GTTT hết hạn → không hiện QR', evidence: [{ source: 'prd', node: 'PRD 9 VA' }] },
  { id: 'F13-S32', flowId: 'F13', view: 'receive', variant: 'va-no-bank', label: 'Mã nhận tiền · Mất hết liên kết ngân hàng → không hiện QR', evidence: [{ source: 'prd', node: 'PRD 9 VA' }] },
  { id: 'F13-S33', flowId: 'F13', view: 'receive', variant: 'va-locked', label: 'Mã nhận tiền · Ví khoá / đóng → không hiện QR', evidence: [{ source: 'prd', node: 'PRD 9 VA' }] },
  /* review 01/12 QD-rc-va-locked (67990db4): không tạo được QR / VA → báo đã có lỗi xảy ra, cho thử lại. */
  { id: 'F13-S34', flowId: 'F13', view: 'receive', variant: 'va-error', label: 'Mã nhận tiền · Không tạo được QR / VA → Thử lại', evidence: [{ source: 'review', node: 'QD-rc-va-locked 67990db4' }] },
)
FLOWS.find(f => f.id === "F12")!.states.push({ id: 'F12-S30', flowId: 'F12', view: 'amount', variant: 'recipient-capacity', label: 'Ví → ví · người nhận vượt hạn mức số dư', evidence: [{ source: 'prd', node: 'PRD 9 Edge case' }] })
FLOWS.find(f => f.id === "F11")!.states.push({ id: 'F11-S30', flowId: 'F11', view: 'amount', variant: 'recipient-capacity', label: 'Ví → ví · người nhận vượt hạn mức số dư', evidence: [{ source: 'prd', node: 'PRD 9 Edge case' }] })
/* Reviewer QD-scan-default (23/11) "thiếu bottomsheet giới thiệu tính năng cho KH lần đầu mở Quét QR": sheet intro đã có ở F10-S02
   (Figma 40028823:270379), đặt tên rõ để chart review gắn được case riêng; F10-S01 vẫn là máy quét chờ quét (không sheet). */
FLOWS.find(f => f.id === "F10")!.states.find(s => s.id === "F10-S02")!.label = "Lần đầu mở Quét QR: sheet giới thiệu tính năng"
/* Máy quét F10 (user 2026-11-19): bật đèn flash · không tìm thấy tài khoản thụ hưởng · QR giả mạo. Id cố định. */
FLOWS.find(f => f.id === "F10")!.states.push(
  { id: 'F10-S15', flowId: 'F10', view: 'scanner', variant: 'flash', label: 'Đèn flash đang bật', evidence: [] },
  { id: 'F10-S16', flowId: 'F10', view: 'scanner', variant: 'no-beneficiary', label: 'Không tìm thấy tài khoản thụ hưởng', evidence: [] },
  { id: 'F10-S17', flowId: 'F10', view: 'scanner', variant: 'fake', label: 'QR giả mạo → cảnh báo', evidence: [] },
)
/* QR có số tiền (F11): hiển thị hạn mức ngày/tháng còn lại (PRD P2P:99). */
FLOWS.find(f => f.id === "F11")!.states.push({ id: 'F11-S12', flowId: 'F11', view: 'amount', variant: 'limit-left', label: 'Hạn mức ngày/tháng còn lại', evidence: [] })
/* Bảng trạng thái nguồn tiền trong sheet "Xem tất cả" (user 2026-11-19). Id cố định sau Face ID F12-S13..15. */
FLOWS.find(f => f.id === "F12")!.states.push(
  { id: 'F12-S16', flowId: 'F12', view: 'amount', variant: 'source-states', label: 'Xem tất cả · ví thiếu số dư · TCB chưa hỗ trợ · Earn bảo trì · Pay Later không lấy được số dư', evidence: [] },
  { id: 'F12-S17', flowId: 'F12', view: 'amount', variant: 'source-states-2', label: 'Xem tất cả · ví không lấy được số dư · Earn / Pay Later thiếu số dư', evidence: [] },
)
/* user 2026-11-19 "thêm hết các màn UI đang trống": lỗi VNPAY trên máy quét · phí/min/max các nhánh QR · Smart OTP corner cases (PRD Soft OTP). Id cố định. */
FLOWS.find(f => f.id === "F10")!.states.push({ id: "F10-S20", flowId: "F10", view: "scanner", variant: "processing", label: "VNPAY: Giao dịch đang được xử lý", evidence: [] })
/* Reviewer QD 23/11 (đợt 2): Mã QR không hợp lệ · người nhận chưa nhận tiền qua ví (cùng tiêu đề + nút với F10-S04) ·
   popup hệ thống iOS xin quyền máy ảnh (trước màn chưa cấp quyền F10-S03). Id cố định. */
FLOWS.find(f => f.id === "F10")!.states.push(
  { id: 'F10-S24', flowId: 'F10', view: 'scanner', variant: 'invalid-recipient', label: 'Mã QR không hợp lệ · người nhận chưa nhận tiền qua ví', evidence: [] },
  { id: 'F10-S25', flowId: 'F10', view: 'scanner', variant: 'permission-prompt', label: 'Popup hệ thống xin quyền máy ảnh', evidence: [] },
)
FLOWS.find(f => f.id === "F15")!.states.push(...([["paid", "VNPAY Type 1 · QR có số tiền · có phí"], ["min", "VNPAY Type 1 · QR có số tiền · dưới tối thiểu"], ["max", "VNPAY Type 1 · QR có số tiền · vượt tối đa"]] as const).map(([variant, label], i) => ({ id: `F15-S${20 + i}`, flowId: "F15", view: "confirm" as const, variant, label, evidence: [] })))
/* Reviewer QD 26/11: VNPAY Type 1 · mã QR đã hết hạn (dialog trên màn số tiền, cạnh "đã được thanh toán" F15-S06) ·
   sheet "Ghi chú thanh toán" (tối đa 50 ký tự, không bắt buộc). Id cố định sau F15-S20..22. */
FLOWS.find(f => f.id === "F15")!.states.push(
  { id: 'F15-S23', flowId: 'F15', view: 'confirm', variant: 'qr-expired', label: 'VNPAY: Mã QR đã hết hạn (QR không số tiền)', evidence: [] },
  { id: 'F15-S24', flowId: 'F15', view: 'note', variant: 'merchant-note', label: 'VNPAY Type 1 · Sheet Ghi chú thanh toán', evidence: [] },
  /* Reviewer QD-vn1-open-free (30/11): sheet Chi tiết giao dịch mở từ "Xem chi tiết giao dịch". */
  { id: 'F15-S25', flowId: 'F15', view: 'amount', variant: 'fee-sheet', label: 'VNPAY Type 1 · Sheet Chi tiết giao dịch (có phí)', evidence: [] },
)
FLOWS.find(f => f.id === "F16")!.states.push(...([["paid", "VNPAY Type 4 · nhập số tiền · có phí"], ["min", "VNPAY Type 4 · nhập số tiền · dưới tối thiểu"], ["max", "VNPAY Type 4 · nhập số tiền · vượt tối đa"]] as const).map(([variant, label], i) => ({ id: `F16-S${18 + i}`, flowId: "F16", view: "amount" as const, variant, label, evidence: [] })))
FLOWS.find(f => f.id === "F17")!.states.push(...([["min", "VietQR · QR có số tiền · dưới tối thiểu"], ["max", "VietQR · QR có số tiền · vượt tối đa"]] as const).map(([variant, label], i) => ({ id: `F17-S${26 + i}`, flowId: "F17", view: "confirm" as const, variant, label, evidence: [] })))
/* PO 08/12 DC-result-nap-tien-pending 4f0719e6: đề xuất Câu hỏi thường gặp trên Kết quả đang xử lý (copy chờ CS/BA). */
{ const f20 = FLOWS.find(f => f.id === "F20")!; f20.states.push({ id: `F20-S${String(f20.states.length + 1).padStart(2, "0")}`, flowId: "F20", view: "result", variant: "topup-pending-faq", label: "Đề xuất · Nạp tiền đang xử lý + Câu hỏi thường gặp", evidence: [] }) }
/* PO 08/12 DC-detail-nhan-vi-nh-success f4a0de12: ngân hàng gửi không trả tên người gửi. */
{ const f21 = FLOWS.find(f => f.id === "F21")!; f21.states.push({ id: `F21-S${String(f21.states.length + 1).padStart(2, "0")}`, flowId: "F21", view: "detail", variant: "received-bank-noname-success", label: "Nhận tiền · ngân hàng không trả tên người gửi", evidence: [] }) }
/* PO 08/12 (v.thanhmt12, TI-active): tự chuyển tab có dữ liệu · deeplink theo ngữ cảnh · chip Loại giao dịch (đề xuất). Đặt sau S16..S21 (Teams). */
const F22_PO_0812 = [["auto-vpoint", "Ví chưa có giao dịch → tự mở tab VPoint"], ["deeplink", "Deeplink ?types=bills&month=2026-3 → mở đúng ngữ cảnh"], ["type-chips", "Đề xuất · Loại giao dịch dạng chip"]] as const
/* Teams 08/12 Mai Tấn Thành (LSGD VinClub): Loading · Failed to load · Timeout cho danh sách và Chi tiết giao dịch — có Thử lại, giữ header. */
{ const f22 = FLOWS.find(f => f.id === "F22")!, base = f22.states.length
  f22.states.push(...([["error", "Danh sách · lỗi hệ thống, Thử lại"], ["network", "Danh sách · mất mạng, Thử lại"], ["timeout", "Danh sách · quá thời gian, Thử lại"], ["detail-loading", "Chi tiết · đang tải (skeleton)"], ["detail-error", "Chi tiết · lỗi tải, Thử lại"], ["detail-timeout", "Chi tiết · quá thời gian, Thử lại"]] as const).map(([variant, label], i) => ({ id: `F22-S${String(base + 1 + i).padStart(2, "0")}`, flowId: "F22", view: "history" as const, variant, label, evidence: [] })))
  f22.states.push(...F22_PO_0812.map(([variant, label], i) => ({ id: `F22-S${String(f22.states.length + 1 + i).padStart(2, "0")}`, flowId: "F22", view: "history" as const, variant, label, evidence: [] }))) }
FLOWS.find(f => f.id === "F25")!.states.push(...([["smart-reactivate", "Popup Kích hoạt lại Smart OTP"], ["smart-pin-locked", "Popup sai PIN quá số lần"], ["smart-regen-limit", "Quá số lần sinh mã → tạo lại giao dịch"], ["smart-invalid", "Toast mã Smart OTP không hợp lệ"], ["smart-timeout", "Toast đã có lỗi xảy ra (timeout)"], ["smart-pin", "Nhập PIN Smart OTP"], ["smart-pin-wrong", "PIN sai · còn x lần thử"]] as const).map(([variant, label], i) => ({ id: `F25-S${12 + i}`, flowId: "F25", view: "otp" as const, variant, label, evidence: [] })))
/* Review 30/11 v.minhcnd2 A-success-handoff "Thiếu flow tạo Soft OTP": kích hoạt ví VinClub xong → cùng màn Kích hoạt Smart OTP (F01-S06),
   bước đầu đọc từ variant; xong thì về ví (returnTo) thay vì quay lại giao dịch. Lỗi mạng / timeout / lỗi chung khi tạo Smart OTP (_system-errors). */
FLOWS.find(f => f.id === "F25")!.states.push(...([["authen", "Sau kích hoạt ví · Giới thiệu Smart OTP"], ["authen-sms", "Sau kích hoạt ví · Nhập OTP SMS"], ["authen-pin", "Sau kích hoạt ví · Thiết lập mã PIN Smart OTP"], ["authen-pin2", "Sau kích hoạt ví · Nhập lại mã PIN"], ["authen-pin2-error", "Sau kích hoạt ví · Mã PIN không khớp"], ["authen-done", "Sau kích hoạt ví · Bật Smart OTP thành công → về ví"], ["authen-network", "Tạo Smart OTP · Mất kết nối"], ["authen-timeout", "Tạo Smart OTP · Hệ thống phản hồi chậm (timeout)"], ["authen-system", "Tạo Smart OTP · Lỗi chung"]] as const).map(([variant, label], i) => ({ id: `F25-S${19 + i}`, flowId: "F25", view: "activation" as const, variant, label, evidence: i === 0 ? [{ source: "core-wallet", node: "40049721:185513" }] : [] })))
/* user 02/12 flow sOTP theo Figma Handoff Smart OTP 40021115:13558: OTP đã nhập · thất bại · sheet Lưu ý (id cố định sau F25-S27). */
FLOWS.find(f => f.id === "F25")!.states.push(...([["authen-sms-filled", "Sau kích hoạt ví · OTP SMS đã nhập"], ["authen-failed", "Kích hoạt Smart OTP thất bại"], ["authen-note", "Bật Smart OTP thành công · sheet Lưu ý"]] as const).map(([variant, label], i) => ({ id: `F25-S${28 + i}`, flowId: "F25", view: "activation" as const, variant, label, evidence: [] })))
/* Figma Handoff Smart OTP 40021115:13784: sheet Nhập mã PIN trên màn giao dịch QR (F12). */
FLOWS.find(f => f.id === "F12")!.states.push(
  { id: 'F12-S18', flowId: 'F12', view: 'biometric', variant: 'pin', label: 'Nhập mã PIN Smart OTP (bottom sheet)', evidence: [{ source: 'smart-otp', node: '40021115:13784' }] },
  { id: 'F12-S19', flowId: 'F12', view: 'biometric', variant: 'pin-wrong', label: 'Sai mã PIN · còn 6 lần thử', evidence: [{ source: 'smart-otp', node: '40021115:13784' }] },
)
const withdraw = FLOWS.find(flow => flow.id === "F05")!
;(['scan', 'retry', 'failed'] as const).forEach((variant, i) => {
  withdraw.states.push({ id: `F05-S${14 + i}`, flowId: 'F05', view: 'confirm', variant: `fido-${variant}`, label: `Rút tiền · Face ID ${variant}`, evidence: [{ source: 'nap-rut', node: '40035441:62296' }] })
})
FLOWS.find(flow => flow.id === "F01")!.states.push({ id: 'F01-S24', flowId: 'F01', view: 'amount', variant: 'no-linked', label: 'Nạp tiền · Chưa liên kết ngân hàng', evidence: [] })
FLOWS.find(flow => flow.id === "F01")!.states.push({ id: 'F01-S25', flowId: 'F01', view: 'amount', variant: 'total-tip', label: 'Nạp tiền · Tooltip ⓘ dòng Tổng (3 lần đầu)', evidence: [] })
/* Phiếu deposit 2026-11-19 (docs/payment/flows/deposit/brief.json, D029 bám PRD). Id cố định, nối sau các state đã có. */
FLOWS.find(flow => flow.id === "F01")!.states.push(
  { id: 'F01-S26', flowId: 'F01', view: 'amount', variant: 'quick-amount', label: 'Nạp tiền · Gợi ý số tiền 100k / 200k / 500k / 1M', evidence: [{ source: 'prd', node: 'PRD 8 Quick Amount' }] },
  { id: 'F01-S27', flowId: 'F01', view: 'amount', variant: 'wallet-capacity', label: 'Nạp tiền · Số dư ví vượt hạn mức cho phép', evidence: [{ source: 'prd', node: 'PRD 10 Bảng hạn mức' }] },
  { id: 'F01-S28', flowId: 'F01', view: 'otp', variant: 'napas', label: 'Nạp thẻ Napas · Hosted form Napas (webview)', evidence: [{ source: 'prd', node: 'PRD 10 UC_1.1.5.3' }] },
  { id: 'F01-S29', flowId: 'F01', view: 'otp', variant: 'napas-exit', label: 'Nạp thẻ Napas · Popup Bạn có muốn thoát?', evidence: [{ source: 'prd', node: 'PRD 10 UC_1.1.5.3' }] },
)
FLOWS.find(flow => flow.id === "F05")!.states.push({ id: 'F05-S17', flowId: 'F05', view: 'amount', variant: 'quick-amount', label: 'Rút tiền · Gợi ý số tiền 100k / 200k / 500k / 1M', evidence: [{ source: 'prd', node: 'PRD 8 Quick Amount' }] })
// Preserve existing deep links while correcting their method labels to the funding handoff.
for (const [id, label] of Object.entries({
  "F02-S03": "Nạp qua app ngân hàng · Xác thực Face ID",
  "F04-S04": "Auto topup · Xác thực Face ID",
  "F05-S07": "Rút tiền · Xác thực Face ID trên sheet xác nhận",
  "F14-S04": "Mã thanh toán · Face ID nổi trên màn mã",
  "F14-S05": "Mã thanh toán · Face ID thành công",
  "F14-S08": "Mã thanh toán · Chụp màn hình → ảnh đen, không dialog (PRD 10)",
})) {
  const scenario = FLOWS.flatMap(flow => flow.states).find(state => state.id === id)
  if (scenario) scenario.label = label
}
export const SCENARIOS = FLOWS.flatMap(flow => flow.states)
export const GROUPS = [
  { title: "Nạp & rút tiền", flows: ["F01", "F02", "F03", "F04", "F05"] },
  { title: "Chuyển tiền", flows: ["F06", "F07", "F08", "F09"] },
  { title: "Thanh toán & QR", flows: ["F10", "F11", "F12", "F13", "F14", "F15", "F16", "F17"] },
  { title: "Tiện ích giao dịch", flows: ["F18", "F19", "F20", "F21", "F25"] },
  { title: "Lịch sử giao dịch", flows: ["F22", "F23", "F24"] },
]
export function findScenario(flowId?: string, stateId?: string) {
  return SCENARIOS.find(s => s.id === stateId && (!flowId || s.flowId === flowId)) ?? FLOWS.find(f => f.id === flowId)?.states[0] ?? FLOWS[0].states[1]
}
export function figmaUrl(source: string, node: string) {
  if (source === "gateway") return `https://www.figma.com/board/b3Z3f5IXih1F8qeMbFUQh4?node-id=${encodeURIComponent(node)}`
  const file = source === "scan-qr-wip" ? "wROJ8NRespcEjyB2wSytGj" : source === "nap-rut-cu" ? "DaYKEoxMh6A2lDamnSoD70" : source.startsWith("handoff-history") ? "OuNZtA4RSop1dstOHs9Gud" : source.startsWith("handoff") ? "0NxSeYksapHlLBxrr69ZgU" : "k8O71GbRiiWsL0xG0f1qSh"
  return `https://www.figma.com/design/${file}?node-id=${encodeURIComponent(node)}`
}
/* Phiếu link 2026-11-19 (docs/payment/flows/link/brief.json · D029 bám PRD · D030 dựng mới bằng mảnh dùng chung): flow F26
 * Liên kết / Huỷ liên kết ngân hàng — view "link", id cố định F26-Sxx. Nối sau mọi flow đã có (không đổi id cũ). */
const LINK_STATES: [string, string, string][] = [
  ["banks-default", "Thêm mới tài khoản/thẻ · danh sách ngân hàng + Thẻ nội địa Napas", "40021533:62599"],
  ["banks-focus", "Chạm ô tìm · bàn phím mở", "40021533:23008"],
  ["banks-loading", "Đang tìm · skeleton danh sách", "40021533:23007"],
  ["banks-results", "Gõ tên ngân hàng · lọc kết quả", "40021533:22958"],
  ["banks-empty", "Không tìm thấy ngân hàng", "40021533:22951"],
  ["banks-maintenance", "Ngân hàng bảo trì · xám, nhãn Bảo trì, không bấm được", "40021533:23027"],
  ["banks-error", "Không tải được danh sách ngân hàng · Thử lại", ""],
  ["banks-open-account", "Chưa có tài khoản ngân hàng · Mở tài khoản", "40021533:23094"],
  ["banks-hide-linked", "Đã liên kết Techcombank · ẩn khỏi danh sách, Napas vẫn hiện", ""],
  ["banks-pending", "Yêu cầu liên kết trước đang chờ · chặn liên kết lại", ""],
  ["form-tcb", "Liên kết Techcombank · không cần STK · consent chưa tick", "40020751:143766"],
  ["form-tcb-checked", "Techcombank · tick consent · Tiếp tục bật", "40020751:143766"],
  ["form-empty", "Nhập STK · chưa nhập, bàn phím mở", "40020704:67572"],
  ["form-typing", "Đang gõ STK · bàn phím sát đáy", "40020704:67576"],
  ["form-consent", "STK hợp lệ · consent chưa tick, Tiếp tục tắt", "40020751:155352"],
  ["form-valid", "STK hợp lệ · tick đủ consent · Tiếp tục bật", "40020704:67580"],
  ["form-invalid", "STK không hợp lệ · lỗi đỏ dưới ô", "40020704:67577"],
  ["form-mismatch", "Thông tin chưa trùng khớp · sheet 2 cách xử lý", "40020704:67569"],
  ["form-exit", "Bấm back · Bạn có muốn thoát?", ""],
  ["form-lpbank", "LPBank · consent riêng của LPBank", "40020751:143783"],
  ["form-terms", "Bấm điều khoản · mở webview", ""],
  ["auth-deeplink", "Techcombank · chuyển sang app NH duyệt liên kết", "40020704:67547"],
  ["auth-deeplink-wait", "Quay lại ví sớm · chờ kết quả liên kết", ""],
  ["auth-sms", "SMS OTP 8 số · chưa nhập", "40020704:67617"],
  ["auth-sms-partial", "SMS OTP · đang nhập", "40020704:67619"],
  ["auth-sms-filled", "SMS OTP · đủ 8 số, tự gửi", "40020704:67620"],
  ["auth-sms-error", "SMS OTP · sai mã", "40020704:67633"],
  ["auth-sms-resend", "SMS OTP · hết hiệu lực, Gửi lại mã", "40020704:67634"],
  ["auth-bank-otp", "Lấy mã qua app NH · sheet mở app", "40020942:58504"],
  ["auth-bank-otp-autofill", "Quay về từ app NH · mã tự điền", "40020704:67684"],
  ["auth-bank-otp-manual", "Nhập mã 8 số thủ công", "40020704:67694"],
  ["auth-bank-otp-error", "Lấy mã qua app NH · sai mã", "40020704:67733"],
  ["auth-napas", "Thẻ Napas · hosted form (phiên 30 phút, xác minh 10.000đ)", ""],
  ["auth-napas-exit", "Thẻ Napas · back → Bạn có muốn thoát?", ""],
  ["auth-stb-bank-otp", "Sacombank · lấy OTP qua app NH", "40020751:150717"],
  ["auth-stb-sms", "Sacombank · SMS OTP 8 số", "40020751:144271"],
  ["auth-otp-limit", "Sacombank · gửi lại OTP quá số lần", "40020751:144347"],
  ["result-success", "Liên kết thành công (entry Thêm liên kết) · Nạp tiền ngay / Đóng", "40020751:135032"],
  ["result-pending", "Đang xử lý · chờ NH / Napas phản hồi", ""],
  ["result-failed", "Liên kết thất bại · Thực hiện lại / Về trang chủ", "40020751:135033"],
  ["result-token-existed", "Thẻ đã được liên kết (TOKEN_EXISTED)", ""],
  ["result-name-mismatch", "Napas · tên chủ thẻ không khớp KYC, hoàn 10.000đ", ""],
  ["result-locked", "Ví đang bị khoá · thất bại", ""],
  ["onetap-consent", "Liên kết 1 chạm VPBank · sheet consent", "40020715:107126"],
  ["onetap-otp", "Liên kết 1 chạm · OTP 8 số", "40020715:107378"],
  ["onetap-result", "Liên kết 1 chạm · thành công · Đổi tài khoản", "40020736:126460"],
  ["onetap-change", "Đổi tài khoản liên kết · chọn tài khoản", "40020715:107498"],
  ["onetap-changed", "Đổi tài khoản xong · banner đã thay đổi", "40020715:107498"],
  ["manage-list", "Quản lý tài khoản · danh sách đã liên kết", "40020777:156006"],
  ["manage-single", "Quản lý tài khoản · 1 nguồn", "40020777:156009"],
  ["manage-empty", "Quản lý tài khoản · chưa liên kết", "40020777:156005"],
  ["manage-error", "Quản lý tài khoản · lỗi tải · Thử lại", "40020777:156005"],
  ["manage-wallet", "Chi tiết ví VinPay · hạn mức", "40020777:156044"],
  ["manage-detail", "Chi tiết tài khoản liên kết · hạn mức, phí, Hủy liên kết", "40020777:156042"],
  ["unlink-confirm", "Hủy liên kết · dialog xác nhận", "40020777:156030"],
  ["unlink-last", "Hủy nguồn cuối cùng · cảnh báo mức cao", "40020777:156031"],
  ["unlink-pending-txn", "Còn giao dịch đang xử lý · không thể hủy", "40020777:156037"],
  ["unlink-faceid", "Hủy liên kết · Face ID / Passcode (D032)", "40020777:156033"],
  ["unlink-tcb", "Hủy Techcombank · xác nhận trên app TCB", ""],
  ["unlink-success", "Hủy thành công · về danh sách, toast xác nhận", "40020777:156017"],
  ["unlink-failed", "Hủy thất bại · toast lỗi, nguồn giữ nguyên", "40020777:156019"],
  ["unlink-pending", "Đang hủy liên kết · ẩn nút Hủy liên kết", ""],
  ["form-deeplink-account", "Deeplink cần STK · nhập số tài khoản chính chủ", "40020704:67576"],
  ["form-deeplink-account-valid", "Deeplink cần STK · tick đủ consent → mở app ngân hàng", "40020704:67580"],
  ["auth-deeplink-account", "Deeplink cần STK · chuyển sang app ngân hàng xác thực", "40020704:67555"],
  ["form-deeplink-no-account", "Deeplink không cần STK · consent dùng chung", "40020704:67549"],
  ["form-deeplink-no-account-checked", "Deeplink không cần STK · tick đủ consent", "40020704:67550"],
  ["auth-deeplink-no-account", "Deeplink không cần STK · mở ứng dụng ngân hàng", "40020704:67548"],
  ["form-bank-otp", "Qua bank lấy OTP · nhập STK", "40021227:95646"],
  ["form-bank-otp-valid", "Qua bank lấy OTP · STK hợp lệ và đủ consent", "40020704:67649"],
  ["auth-bank-otp-entry", "Qua bank lấy OTP · hướng dẫn 2 bước", "40020704:67684"],
  ["form-stb-sms", "Sacombank · xác nhận thông tin → SMS OTP", "40020751:144271"],
  ["form-stb-bank-otp", "Sacombank · xác nhận thông tin → lấy OTP trong app", "40020751:150717"],
  ["auth-stb-bank-otp-autofill", "Sacombank · mã từ app tự điền", "40020751:150735"],
  ["auth-stb-bank-otp-manual", "Sacombank · nhập mã thủ công", "40020751:150740"],
  ["auth-stb-bank-otp-error", "Sacombank · nhập sai mã từ app", "40020751:150780"],
  ["form-onetap", "VPBank 1 chạm · tự động chọn tài khoản và consent", "40021064:47595"],
  ["form-onetap-checked", "VPBank 1 chạm · tick đủ consent", "40021064:47493"],
  ["onetap-failed", "VPBank 1 chạm · liên kết thất bại", "40020715:126200"],
  ["onetap-change-selected", "Đổi tài khoản · chọn tài khoản khác", "40021002:17364"],
  ["onetap-change-otp", "Đổi tài khoản · xác thực SMS OTP", "40020732:126299"],
  ["onetap-change-failed", "Đổi tài khoản thất bại · giữ tài khoản cũ", "40020715:107631"],
  ["auth-sms-retry", "SMS OTP · mã sai tự xóa · sẵn sàng nhập lại", ""],
]
FLOWS.push({ id: "F26", title: "Liên kết / Huỷ liên kết ngân hàng", steps: "Chọn ngân hàng → nhập thông tin + consent → xác thực của ngân hàng → kết quả · Quản lý → Huỷ liên kết", states: LINK_STATES.map(([variant, label, node], i) => ({ id: `F26-S${String(i + 1).padStart(2, "0")}`, flowId: "F26", view: "link" as const, variant, label, evidence: node ? [{ source: "nap-rut-cu", node }] : [{ source: "prd", node: "PRD 10 Liên kết / Huỷ liên kết" }] })) })
SCENARIOS.push(...FLOWS.find(flow => flow.id === "F26")!.states)
GROUPS.push({ title: "Liên kết ngân hàng", flows: ["F26"] })
/* Phiếu transfer 2026-11-19 (docs/payment/flows/transfer/brief.json · D029 bám PRD): Chọn ngân hàng · NH đang bảo trì. Id cố định F07-S15, nối cuối. */
FLOWS.find(flow => flow.id === "F07")!.states.push({ id: 'F07-S15', flowId: 'F07', view: 'banks', variant: 'maintenance', label: 'Chọn ngân hàng · NH bảo trì (xám, nhãn Bảo trì, không bấm được)', evidence: [{ source: 'prd', node: 'PRD 9 VPAY 1.1.6.2' }] })
SCENARIOS.push(FLOWS.find(flow => flow.id === "F07")!.states.at(-1)!)
/* Thanh toán VinPay qua cổng V-Smart Pay (PRD Wallet x Gateway v0.4 · FigJam [INT] Wallet x Gateway b3Z3f5IXih1F8qeMbFUQh4, user 30/11/2026).
 * F27 Liên kết trên Merchant · F28 Thiết lập / Quên mật khẩu · F29 Thanh toán bằng tài khoản đã liên kết · F31 Quản lý & hủy liên kết: view "gateway".
 * F30 Quét V-Smart QR (Dynamic QR) trên app: dùng lại màn máy quét / xác nhận merchant / xác thực / kết quả của Scan QR. Id cố định, nối cuối. */
const GATEWAY: [string, string, [string, string, string][]][] = [
  ["F27", "Liên kết VinPay trên Merchant", [
    ["link-login", "Đăng nhập · nhập số điện thoại", "820:36532"],
    ["link-login-unregistered", "Số điện thoại chưa đăng ký VinPay · gợi ý phương thức khác", "PRD 3.2.1"],
    ["link-device", "Thiết bị / trình duyệt không hỗ trợ", "220:30342"],
    ["link-ekyc", "Tài khoản chưa xác thực eKYC", "220:30279"],
    ["link-no-bank", "Tài khoản chưa liên kết ngân hàng", "220:30321"],
    ["link-password", "Nhập mật khẩu 6 số", "820:36523"],
    ["link-password-error", "Sai mật khẩu · còn số lần thử", "820:36540"],
    ["link-password-locked", "Sai mật khẩu quá số lần · Tạo mật khẩu mới", "820:36555"],
    ["link-consent", "Xác nhận liên kết · chưa tick điều khoản", "820:36673"],
    ["link-consent-checked", "Xác nhận liên kết · đã tick, CTA bật", "820:36685"],
    ["link-terms", "Điều khoản liên kết (webview)", "820:36710"],
    ["link-exit", "Bấm X giữa chừng · Chưa hoàn tất liên kết", "820:36518"],
    ["link-otp", "Nhập OTP xác nhận liên kết", "820:36697"],
    ["link-otp-error", "OTP sai · còn số lần thử", "820:36697"],
    ["link-otp-limit", "Sai OTP quá số lần · thử lại sau", "264:41621"],
    ["link-success", "Liên kết thành công · Quay về Merchant", "820:36757"],
    ["link-failed", "Liên kết không thành công", "820:36738"],
    ["link-session-expired", "Phiên xác thực đã hết hạn · Bắt đầu lại", "114:15138"],
  ]],
  ["F28", "Thiết lập / Quên mật khẩu VinPay", [
    ["pw-otp", "Xác thực OTP trước khi đặt mật khẩu", "264:37644"],
    ["pw-otp-error", "OTP sai · còn số lần thử", "264:37644"],
    ["pw-otp-limit", "Sai OTP quá số lần · Quay về đăng nhập", "264:41621"],
    ["pw-create", "Tạo mật khẩu · nhập + nhập lại", "217:26186"],
    ["pw-create-weak", "Mật khẩu dễ đoán (123456, 111111)", "217:26186"],
    ["pw-create-mismatch", "Nhập lại không khớp", "217:26186"],
    ["pw-success", "Thiết lập mật khẩu thành công · Đăng nhập", "264:41493"],
  ]],
  ["F29", "Thanh toán bằng tài khoản đã liên kết", [
    ["pay-reauth", "Payment Token hết hạn · nhập mật khẩu xác thực lại", "1:43073"],
    ["pay-otp", "Xác thực lại · OTP", "280:22096"],
    ["pay-processing", "Đang xử lý thanh toán", "1:43112"],
    ["pay-err-merchant", "Lỗi · Merchant không hoạt động", "378:42441"],
    ["pay-err-timeout", "Lỗi · Hết thời gian xử lý", "378:42441"],
    ["pay-err-network", "Lỗi · Mất kết nối", "378:42441"],
    ["pay-err-account", "Lỗi · Tài khoản không hoạt động", "369:42231"],
    ["pay-err-level", "Lỗi · Tài khoản chưa kích hoạt (level < 3)", "369:42231"],
    ["pay-err-balance", "Lỗi · Không đủ số dư", "369:42231"],
    ["pay-err-merchant-limit", "Lỗi · Vượt hạn mức giao dịch của Merchant", "369:42231"],
    ["pay-err-txn-limit", "Lỗi · Vượt hạn mức 10.000.000đ / giao dịch", "369:42231"],
    ["pay-err-month-limit", "Lỗi · Vượt hạn mức tháng", "369:42231"],
  ]],
  ["F31", "Quản lý & hủy liên kết dịch vụ", [
    ["manage-list", "Dịch vụ liên kết · danh sách", "16:23401"],
    ["manage-empty", "Chưa có dịch vụ liên kết", "16:23520"],
    ["manage-error", "Không tải được danh sách · Thử lại", ""],
    ["manage-detail", "Chi tiết liên kết · Giới thiệu", "16:23460"],
    ["manage-history", "Chi tiết liên kết · Lịch sử liên kết", "16:23520"],
    ["manage-history-item", "Lịch sử liên kết · sheet chi tiết", "16:23605"],
    ["manage-terms", "Điều khoản liên kết (webview)", "16:23785"],
    ["unlink-confirm", "Hủy liên kết · chưa tick xác nhận", "395:42913"],
    ["unlink-checked", "Hủy liên kết · đã tick, CTA bật", "395:42973"],
    ["unlink-pin", "Xác thực bằng mật khẩu ví", "16:23646"],
    ["unlink-face", "Xác thực bằng sinh trắc học", "16:23646"],
    ["unlink-failed", "Hủy liên kết không thành công · Thử lại", "16:23646"],
    ["unlink-done", "Hủy thành công · trạng thái Đã hủy + thông báo", "388:42465"],
  ]],
]
for (const [id, title, states] of GATEWAY) {
  FLOWS.push({ id, title, steps: title, states: states.map(([variant, label, node], i) => ({ id: `${id}-S${String(i + 1).padStart(2, "0")}`, flowId: id, view: "gateway" as const, variant, label, evidence: node && !node.startsWith("PRD") ? [{ source: "gateway", node }] : [{ source: "prd", node: node || "PRD Wallet x Gateway" }] })) })
  SCENARIOS.push(...FLOWS.find(flow => flow.id === id)!.states)
}
/* F30 Quét V-Smart QR của cổng (Dynamic QR) trên app VinPay — FigJam 672:23669: quét → xác nhận (có thời hạn) → ≤10tr FIDO / >10tr khuôn mặt → kết quả. */
const F30: [View, string, string][] = [
  ["scanner", "default", "Quét V-Smart QR của cổng"],
  ["confirm", "merchant", "Xác nhận thanh toán · có thời hạn thanh toán"],
  ["confirm", "insufficient-inline", "Không đủ số dư"],
  ["confirm", "daily", "Vượt hạn mức ngày"],
  ["biometric", "waiting", "≤ 10 triệu · xác thực FIDO (Face ID / Touch ID)"],
  ["confirm", "face", "> 10 triệu · xác nhận thanh toán 12.000.000đ"],
  ["biometric", "face", "> 10 triệu · chụp ảnh khuôn mặt"],
  /* Kết quả dùng mẫu chung "vsmart-qr" của màn Kết quả giao dịch — đi tay từ Quét QR ra đúng màn này. */
  ["result", "vsmart-qr-success", "Thanh toán thành công"],
  ["result", "vsmart-qr-pending", "Thanh toán đang xử lý"],
  ["result", "vsmart-qr-failed", "Thanh toán thất bại"],
]
FLOWS.push({ id: "F30", title: "Quét V-Smart QR của cổng V-Smart Pay", steps: "Quét QR → xác nhận → xác thực → kết quả", states: F30.map(([view, variant, label], i) => ({ id: `F30-S${String(i + 1).padStart(2, "0")}`, flowId: "F30", view, variant, label, evidence: [{ source: "gateway", node: "672:23669" }] })) })
SCENARIOS.push(...FLOWS.find(flow => flow.id === "F30")!.states)
/* user 30/11: cổng V-Smart Pay nằm trong Scan QR. */
GROUPS.find(group => group.title === "Thanh toán & QR")!.flows.push("F27", "F28", "F29", "F30", "F31")
