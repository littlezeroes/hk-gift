/* Dữ liệu Liên hệ & hỗ trợ (ví VinPay trên VinClub).
   Nguồn: Figma "[Handoff] Đánh giá yêu cầu hỗ trợ" (qApBycxAJsj89uJBCdNGa8), trang Help Center — ảnh chụp từng frame
   lưu ở _figma/ của task 01/12. Request PO Trâm 30/11: "không phát sinh luồng nghiệp vụ mới, chỉ thay đổi theo UI template
   của Vinclub".
   - Copy, thứ tự mục, nhãn trạng thái và các mốc xử lý lấy nguyên văn từ Figma.
   - Chỗ Figma tự mâu thuẫn (nhãn "Hoàn thành" ở Chi tiết vs "Hoàn tất" ở Lịch sử; Mã yêu cầu ghi "12/12/2000"; sheet Vấn đề
     lặp danh sách Dịch vụ; email "hotro@v-smart pay.vn" có dấu cách) dùng một giá trị thống nhất — xem openQuestions task.
   - Mã yêu cầu, thời gian là dữ liệu prototype. */

/** Tên ví trên dòng "Gọi đến …" lấy theo brand từ core-wallet/_brand-name.ts. */
export const SUPPORT_CONTACT = { hotline: "1900 0060", email: "hotro@v-smartpay.vn" } as const

/** "Vấn đề thường gặp" trên màn Liên hệ & hỗ trợ (Figma, đúng thứ tự). */
export const COMMON_TOPICS = ["Thanh toán & Hoàn tiền", "Nạp/Rút tiền", "Thanh toán hóa đơn", "Các vấn đề khác"] as const

/** Sheet "Dịch vụ" (Figma, đúng thứ tự). */
export const SUPPORT_SERVICES = ["Nạp tiền vào ví", "Nạp/Rút tiền", "Thanh toán hóa đơn", "Các vấn đề khác"] as const
/** Sheet "Vấn đề": Figma lặp lại danh sách Dịch vụ; mục đầu thay bằng giá trị form đang hiện ("Ví không được cộng số dư"). */
export const SUPPORT_ISSUES = ["Ví không được cộng số dư", "Nạp/Rút tiền", "Thanh toán hóa đơn", "Các vấn đề khác"] as const
export const SUPPORT_PHOTO_MAX = 5

export type SupportStatus = "received" | "processing" | "waiting" | "done" | "cancelled" | "closed"
export const STATUS_LABEL: Record<SupportStatus, string> = {
  received: "Đã tiếp nhận", processing: "Đang xử lý", waiting: "Chờ phản hồi", done: "Hoàn tất", cancelled: "Đã hủy", closed: "Tạm đóng",
}
export const STATUS_BADGE: Record<SupportStatus, "default" | "info" | "warning" | "success" | "danger"> = {
  received: "info", processing: "info", waiting: "warning", done: "success", cancelled: "danger", closed: "default",
}

/** Các mốc xử lý (Figma Chi tiết yêu cầu). `now` = câu khi đây là mốc hiện tại, `past` = câu khi đã qua. */
export type StepKey = "received" | "processing" | "waiting" | "done"
export const STEPS: Record<StepKey, { title: string; now: string; past: string }> = {
  received: { title: "Đã tiếp nhận yêu cầu của bạn", now: "Yêu cầu của bạn đã được ghi nhận và đang được chuyển đến bộ phận xử lý.", past: "Yêu cầu của bạn đã được ghi nhận và đang được chuyển đến bộ phận xử lý." },
  processing: { title: "Đang xử lý yêu cầu của bạn", now: "Chúng tôi đang kiểm tra và xử lý yêu cầu. Sẽ cập nhật ngay khi có kết quả.", past: "Chúng tôi đang kiểm tra và sẽ cập nhật trạng thái trong thời gian sớm nhất." },
  waiting: { title: "Đợi phản hồi từ bạn", now: "Vui lòng kiểm tra email và phản hồi để chúng tôi tiếp tục xử lý yêu cầu.", past: "Vui lòng kiểm tra email và phản hồi để chúng tôi tiếp tục xử lý yêu cầu." },
  done: { title: "Hoàn tất xử lý yêu cầu", now: "Yêu cầu đã được hoàn tất.", past: "Yêu cầu đã được hoàn tất." },
}
/** Mốc đã đi qua theo trạng thái, mới nhất ở trên. Mốc đầu là mốc hiện tại trừ khi yêu cầu đã kết thúc. */
export const STATUS_STEPS: Record<SupportStatus, StepKey[]> = {
  received: ["received"],
  processing: ["processing", "received"],
  waiting: ["waiting", "processing", "received"],
  done: ["done", "waiting", "processing", "received"],
  cancelled: ["processing", "received"],
  closed: ["processing", "received"],
}
export const isFinished = (status: SupportStatus) => status === "done" || status === "cancelled" || status === "closed"

export type SupportRequest = { id: string; title: string; text: string; created: string; updated: string; status: SupportStatus; service?: string; /** Mã giao dịch khi tạo từ Kết quả / Chi tiết giao dịch. */ transaction?: string }

const TITLE = "Kiểm tra giao dịch chuyển tiền đến"
const TEXT = "Tôi nạp tiền vào ví 200k, đã bị trừ tiền nhưng số tiền chưa được cộng vào tài khoản"
const sample = (id: string, status: SupportStatus, created: string, updated: string, extra: Partial<SupportRequest> = {}): SupportRequest =>
  ({ id, title: TITLE, text: TEXT, created, updated, status, ...extra })

/** Yêu cầu mẫu (Figma lặp cùng một nội dung với các trạng thái khác nhau). Mới nhất ở trên. */
export const SAMPLE_REQUESTS: SupportRequest[] = [
  sample("CS-44212332", "processing", "12/08/2024, 14:20", "30/10/2025, 22:05"),
  sample("CS-44212331", "waiting", "12/08/2024, 14:20", "30/10/2025, 22:05"),
  sample("CS-44212330", "received", "12/08/2024, 14:20", "12/08/2024, 14:20"),
  sample("CS-44212329", "done", "12/08/2024, 14:20", "30/10/2025, 22:05"),
  sample("CS-44212328", "cancelled", "12/08/2024, 14:20", "30/10/2025, 22:05"),
  sample("CS-44212327", "closed", "12/08/2024, 14:20", "30/10/2025, 22:05"),
  sample("CS-44212326", "processing", "12/08/2024, 14:20", "30/10/2025, 22:05", { text: "" }),
]
/** Thứ tự trong màn Lịch sử yêu cầu (Figma): Chờ phản hồi · Đang xử lý · Đang xử lý · Hoàn tất · Đã hủy · Tạm đóng. */
export const HISTORY_REQUESTS: SupportRequest[] = ["CS-44212331", "CS-44212332", "CS-44212330", "CS-44212329", "CS-44212328", "CS-44212327"]
  .map(id => SAMPLE_REQUESTS.find(r => r.id === id)!)
  .map(r => r.id === "CS-44212330" ? { ...r, status: "processing" as const } : r)

/** Ảnh mẫu đã đính kèm (state form đã điền: Figma có 2 ảnh). Dùng lại ảnh hoá đơn mẫu có sẵn của VAS, không thêm ảnh mới. */
export const SAMPLE_PHOTOS = ["/vas/guides/electric.png", "/vas/guides/internet.png"]

/** Push (Figma Notification): số yêu cầu trong push theo Figma. */
export const PUSH = { title: "Cập nhật mới cho yêu cầu 37890978", body: "Yêu cầu hỗ trợ của bạn có cập nhật mới, bấm vào để xem chi tiết", requestId: "CS-44212332" } as const
