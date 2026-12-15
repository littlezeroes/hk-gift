/* Lỗi hệ thống dùng chung khi gọi server (mất mạng · hết thời gian chờ · lỗi chung): một dialog, nút Thử lại / Đóng.
   Review 30/11 v.minhcnd2 A-success-handoff "Thiếu các edge case: Rớt mạng, hệ thống gặp lỗi (Timeout), lỗi chung".
   Câu chữ lấy lại từ màn đã có, không viết mới:
   - network: Quét QR / Mã thanh toán offline (_qr-pay.tsx, _qr-codes.tsx — PRD 10 CPQR).
   - timeout: tiêu đề = toast timeout Smart OTP (_auth-screens.tsx "smart-timeout"); mô tả = Mã thanh toán quá 5 s (_qr-codes.tsx "timeout").
   - system: lỗi mặc định cổng thanh toán (_gateway-screens.tsx). */
export type SystemErrorKind = "network" | "timeout" | "system"
export const SYSTEM_ERRORS: Record<SystemErrorKind, { title: string; description: string }> = {
  network: { title: "Không có kết nối", description: "Không thể kết nối tới hệ thống. Vui lòng kiểm tra lại kết nối internet và thử lại." },
  timeout: { title: "Đã có lỗi xảy ra", description: "Hệ thống đang phản hồi chậm. Vui lòng thử lại sau." },
  system: { title: "Đã có lỗi xảy ra", description: "Vui lòng thử lại sau." },
}
export const systemErrorOf = (value: string | null | undefined): SystemErrorKind | null =>
  value === "network" || value === "timeout" || value === "system" ? value : null
