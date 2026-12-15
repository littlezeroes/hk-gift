/**
 * Đăng ký màn theo IA v1.1 (app/vinclub/ia/model.ts).
 * Mỗi slug gắn đúng một mã IA; `parent` dùng cho nút quay lại khi mở thẳng bằng URL.
 * Thêm màn mới = thêm một dòng ở đây, không sửa client.tsx.
 */
export type ScreenMeta = { ia: string; title: string; parent?: string }

export const screens: Record<string, ScreenMeta> = {
  // Dùng chung
  home: { ia: "S01", title: "VinClub" },
  account: { ia: "M02", title: "Tài khoản", parent: "rank" },
  points: { ia: "S03", title: "VPoint", parent: "home" },
  notifications: { ia: "S04", title: "Thông báo", parent: "home" },
  support: { ia: "S05", title: "Hỗ trợ", parent: "home" },
  "support-request": { ia: "S05", title: "Yêu cầu hỗ trợ", parent: "support" },
  faq: { ia: "S05", title: "Câu hỏi thường gặp", parent: "support" },
  "activity-privacy": { ia: "S06", title: "Hoạt động và quyền riêng tư", parent: "account" },
  scan: { ia: "S07", title: "Quét QR" },
  "scan-result": { ia: "S08", title: "Kết quả quét", parent: "scan" },
  "my-codes": { ia: "S09", title: "Mã của tôi", parent: "rank" },

  // Voucher
  offers: { ia: "V01", title: "Ưu đãi" },
  "offer-detail": { ia: "V02", title: "Chi tiết ưu đãi", parent: "offers" },
  "redeem-confirm": { ia: "V03", title: "Xác nhận đổi", parent: "offer-detail" },
  "redeem-result": { ia: "V04", title: "Kết quả đổi", parent: "vouchers" },
  vouchers: { ia: "V05", title: "Voucher của tôi", parent: "offers" },
  "voucher-detail": { ia: "V06", title: "Chi tiết voucher", parent: "vouchers" },
  "voucher-use": { ia: "V07", title: "Xuất trình voucher", parent: "voucher-detail" },
  "voucher-accepted": { ia: "V08", title: "Kết quả sử dụng", parent: "vouchers" },
  "redeem-history": { ia: "V09", title: "Lịch sử đổi", parent: "vouchers" },
  "voucher-support": { ia: "V10", title: "Hỗ trợ voucher", parent: "voucher-detail" },

  // Bán vé
  events: { ia: "E01", title: "Sự kiện", parent: "home" },
  "event-search": { ia: "E01", title: "Tìm sự kiện", parent: "events" },
  "event-detail": { ia: "E02", title: "Chi tiết sự kiện", parent: "events" },
  "ticket-select": { ia: "E03", title: "Chọn vé", parent: "event-detail" },
  checkout: { ia: "E04", title: "Thanh toán", parent: "ticket-select" },
  "payment-waiting": { ia: "E05", title: "Thanh toán", parent: "my-events" },
  "payment-success": { ia: "E05", title: "Thanh toán", parent: "my-events" },
  "payment-cancel": { ia: "E05", title: "Thanh toán", parent: "events" },
  "my-events": { ia: "E06", title: "Vé và đơn của tôi", parent: "rank" },
  "ticket-detail": { ia: "E07", title: "Chi tiết vé", parent: "my-events" },
  "ticket-refund": { ia: "E08", title: "Hủy và hoàn vé", parent: "ticket-detail" },
  "order-support": { ia: "E09", title: "Hỗ trợ đơn và vé", parent: "my-events" },
  "event-register": { ia: "E10", title: "Đăng ký sự kiện", parent: "event-detail" },
  "registration-success": { ia: "E10", title: "Đăng ký thành công", parent: "my-events" },

  // Gamification
  challenges: { ia: "G01", title: "Thử thách" },
  "campaign-detail": { ia: "G02", title: "Chi tiết chương trình", parent: "challenges" },
  missions: { ia: "G03", title: "Nhiệm vụ", parent: "challenges" },
  "mission-detail": { ia: "G04", title: "Chi tiết nhiệm vụ", parent: "missions" },
  progress: { ia: "G05", title: "Tiến trình", parent: "challenges" },
  "reward-claim": { ia: "G06", title: "Nhận thưởng", parent: "rewards" },
  rewards: { ia: "G07", title: "Phần thưởng của tôi", parent: "challenges" },
  medals: { ia: "G08", title: "Danh hiệu", parent: "challenges" },
  "medal-detail": { ia: "G08", title: "Chi tiết danh hiệu", parent: "medals" },
  referral: { ia: "G09", title: "Giới thiệu bạn bè", parent: "challenges" },
  referrals: { ia: "G09", title: "Giới thiệu của bạn", parent: "referral" },
  "progress-appeal": { ia: "G10", title: "Giải thích tiến trình", parent: "mission-detail" },

  // Hạng nhân viên
  "employee-verify": { ia: "M01", title: "Xác minh nhân viên", parent: "rank" },
  rank: { ia: "M03", title: "Hội viên" },
  "rank-progress": { ia: "M04", title: "Điều kiện xét hạng", parent: "rank" },
  "rank-benefits": { ia: "M05", title: "Quyền lợi theo hạng", parent: "rank" },
  "rank-history": { ia: "M06", title: "Lịch sử hạng", parent: "rank" },
  qr: { ia: "M07", title: "Thẻ hội viên", parent: "rank" },
  "benefit-detail": { ia: "M08", title: "Chi tiết quyền lợi", parent: "rank-benefits" },
  "status-change": { ia: "M09", title: "Thay đổi tư cách", parent: "account" },
  "rank-request": { ia: "M10", title: "Yêu cầu điều chỉnh hạng", parent: "rank" },

  // Nội dung hỗ trợ ưu đãi và sự kiện
  news: { ia: "S01", title: "Tin tức", parent: "home" },
  "news-detail": { ia: "S01", title: "Chi tiết tin tức", parent: "news" },
  brands: { ia: "S01", title: "Thương hiệu", parent: "home" },
  "brand-detail": { ia: "S01", title: "Khám phá thương hiệu", parent: "brands" },
}

/** 4 tab + thao tác Quét QR ở giữa — IA v1.1 mục 01. */
export const tabBar = ["home", "offers", "scan", "challenges", "rank"] as const
