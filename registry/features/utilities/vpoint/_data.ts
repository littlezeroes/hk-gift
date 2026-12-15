/* VPoint sample data for the Tiện ích › VPoint flows (Nạp · Chuyển · Lịch sử · Tìm hiểu).
   Rules and copy come from VinClub v1 (screens 14–18, STAGING); see the FigJam "VinClub v1 → X mapping", section Tiện ích.
   Nothing here is connected to a backend. */

export const VPOINT_AVAILABLE = 12450
/** v1 Chính sách: 1.000 đồng = 1 VPoint. */
export const DONG_PER_VPOINT = 1000
/** v1 15-03 / 16-06: Nạp and Chuyển both need at least 50 VPoint. */
export const VPOINT_MIN = 50
/** v1 15-05 / 15-06: one fee per top-up, VAT included. */
export const TOPUP_FEE = 20000

export const SUPPORT = { hotline: "1900 2323 89", hotlineNote: "Nhánh 0", email: "support@vinclub.vn" }

export type TopupMethod = { id: "vietqr" | "galaxy" | "domestic" | "international"; name: string; logo: string }
/* Exactly v1's list (15-01 / 15-02, Phương thức thanh toán). Logos are cropped from the v1 STAGING screenshot. */
export const TOPUP_METHODS: TopupMethod[] = [
  { id: "vietqr", name: "VietQR", logo: "/vinclub-visual/vpoint/methods/vietqr.png" },
  { id: "galaxy", name: "Ví Galaxy Pay", logo: "/vinclub-visual/vpoint/methods/galaxy-pay.png" },
  { id: "domestic", name: "Thẻ nội địa", logo: "/vinclub-visual/vpoint/methods/atm.png" },
  { id: "international", name: "Thẻ quốc tế", logo: "/vinclub-visual/vpoint/methods/card.png" },
]

export type Member = { name: string; phone: string; email: string }
/** v1 16-01: "Người nhận gần đây (2)". */
export const RECENT_RECIPIENTS: Member[] = [
  { name: "Huyen", phone: "0912 386 142", email: "huyen.nguyen@gmail.com" },
  { name: "Huyentdao", phone: "0903 558 993", email: "huyentdao@gmail.com" },
]
/** Other VinClub members a search can find. */
export const MEMBER_DIRECTORY: Member[] = [
  ...RECENT_RECIPIENTS,
  { name: "Trần Thị Thu Thảo", phone: "0916 788 828", email: "thao.tran@gmail.com" },
  { name: "Phạm Minh Nhật", phone: "0907 781 921", email: "nhat.pham@gmail.com" },
]
/** The signed-in member (v1 16-02 searched their own number). */
export const SELF: Member = { name: "Nguyễn Minh", phone: "0855 086 609", email: "minh.nguyen@gmail.com" }

export type VPointKind = "earn" | "topup" | "spend" | "transfer" | "refund"
export type VPointTxn = {
  id: string; kind: VPointKind; title: string; party: string; amount: number
  status: "success" | "pending" | "failed"; date: string; time: string
  /** Nạp */ method?: string; total?: number; invoice?: string
  /** Tích */ source?: string; orderValue?: number
  /** Chuyển */ counterpart?: Member; note?: string; reason?: string
}

/* Newest first. Rows marked v1 come from v1 17-01…17-09; the rest are the Tiện ích sample rows that were already in the prototype. */
export const VPOINT_LEDGER: VPointTxn[] = [
  /* user 2026-11-26 "chưa có history của Vpoint": the missing Chi tiết states (Kết quả already has S/P/F) — one row each. */
  { id: "VP2611251930SF", kind: "spend", title: "Tiêu VPoint", party: "Đổi voucher Giảm 30% VinWonders", amount: -300, status: "failed", date: "25/11/2026", time: "19:30", reason: "Đổi voucher không thành công. VPoint đã được hoàn lại." },
  { id: "VP2611241900SP", kind: "spend", title: "Tiêu VPoint", party: "Đổi voucher Giảm 20% Vinpearl Safari", amount: -200, status: "pending", date: "24/11/2026", time: "19:00" },
  { id: "VP2611231830TP", kind: "transfer", title: "Chuyển VPoint", party: "Đến Huyen", amount: -100, status: "pending", date: "23/11/2026", time: "18:30", counterpart: RECENT_RECIPIENTS[0], note: "Gửi bạn đổi vé xem phim" },
  { id: "VP2611221200TS", kind: "transfer", title: "Chuyển VPoint", party: "Đến Huyen", amount: -100, status: "success", date: "22/11/2026", time: "12:00", counterpart: RECENT_RECIPIENTS[0], note: "Gửi bạn đổi vé xem phim" },
  { id: "P26112110150FAILVP", kind: "topup", title: "Nạp VPoint", party: "Thẻ nội địa", amount: 50, status: "failed", date: "21/11/2026", time: "10:15", method: "Thẻ nội địa", total: 70000, invoice: "Cá nhân · Nguyễn Minh", reason: "Nạp VPoint không thành công. Vui lòng thử lại." },
  { id: "P26112009300PENDVP", kind: "topup", title: "Nạp VPoint", party: "VietQR", amount: 50, status: "pending", date: "20/11/2026", time: "09:30", method: "VietQR", total: 70000, invoice: "Cá nhân · Nguyễn Minh" },
  { id: "VP2611070646R", kind: "refund", title: "Hoàn VPoint", party: "Hủy voucher Giảm 20% VinKE", amount: 20, status: "success", date: "07/11/2026", time: "06:46" },
  { id: "VP2611070646S", kind: "spend", title: "Tiêu VPoint", party: "Đổi voucher Giảm 20% VinKE", amount: -20, status: "success", date: "07/11/2026", time: "06:46" },
  { id: "VP2611051647E", kind: "earn", title: "Tích VPoint", party: "Giao dịch tại Vinpearl", amount: 59, status: "success", date: "05/11/2026", time: "16:47", source: "Vinpearl Nha Trang", orderValue: 59000 },
  { id: "01a1a5f4-04d4-709d-9be3-b769d6726809", kind: "transfer", title: "Chuyển VPoint", party: "Đến Huyen", amount: -59, status: "failed", date: "04/11/2026", time: "16:46", counterpart: RECENT_RECIPIENTS[0], reason: "Chuyển VPoint không thành công. Vui lòng thử lại." },
  { id: "P26110410802SQVHJ7", kind: "topup", title: "Nạp VPoint", party: "Thẻ quốc tế", amount: 50, status: "success", date: "04/11/2026", time: "11:08", method: "Thẻ quốc tế", total: 70000, invoice: "Cá nhân · Nguyễn Minh" },
  { id: "VP2611032118S", kind: "spend", title: "Tiêu VPoint", party: "Giảm đến 50% vé xông hơi tại Aquafield Ocean City", amount: -1500, status: "success", date: "03/11/2026", time: "21:18" },
  { id: "VP2611021530T", kind: "transfer", title: "Nhận VPoint", party: "Từ Huyentdao", amount: 100, status: "success", date: "02/11/2026", time: "15:30", counterpart: RECENT_RECIPIENTS[1], note: "Gửi bạn đổi vé VinWonders" },
  { id: "VP2611011619E", kind: "earn", title: "Tích VPoint", party: "Đặt phòng Vinpearl Nha Trang", amount: 820, status: "success", date: "01/11/2026", time: "16:19", source: "Vinpearl Nha Trang", orderValue: 820000 },
  { id: "VP2610281615S", kind: "spend", title: "Tiêu VPoint", party: "Giảm 20% vé VinKE & Thủy cung Vinpearl Times City", amount: -600, status: "success", date: "28/10/2026", time: "16:15" },
  { id: "VP2610270842E", kind: "earn", title: "Tích VPoint", party: "Chuyến Green SM", amount: 240, status: "success", date: "27/10/2026", time: "08:42", source: "Green SM", orderValue: 240000 },
]

/** Board filters (Tích · Tiêu · Chuyển · Hoàn) plus Nạp, which v1's list already had. */
export const HISTORY_FILTERS: { value: "all" | VPointKind; label: string }[] = [
  { value: "all", label: "Tất cả" }, { value: "earn", label: "Tích" }, { value: "topup", label: "Nạp" },
  { value: "spend", label: "Tiêu" }, { value: "transfer", label: "Chuyển" }, { value: "refund", label: "Hoàn" },
]

/** v1 18-01 (Hướng dẫn tích VPoint), tiers renamed to X's Vietnamese names; the pending-approval step is out of scope this round. */
export const EARN_GUIDE = {
  tiers: "Chỉ áp dụng tích VPoint với hạng: Vàng, Bạch Kim, Kim Cương",
  steps: [
    "Thành viên VinClub phát sinh giao dịch mua sản phẩm, dịch vụ tại các công ty thành viên và đối tác của công ty.",
    "Hệ thống tự động đồng bộ thông tin giao dịch từ các công ty thành viên và đối tác.",
    "Thông tin giao dịch được truy vấn, tính toán theo nguyên tắc tích VPoint.",
    "VPoint được ghi nhận vào tài khoản VinClub vào ngày kế tiếp.",
    "Thành viên nhận thông báo tích VPoint qua ứng dụng.",
  ],
}

/** v1 18-03 (Chính sách VPoint). */
export const POLICY = {
  earn: [
    "VPoint được tích trên doanh số (đã bao gồm thuế GTGT) sau khi trừ chiết khấu/khuyến mại theo chính sách của các công ty thành viên và đối tác.",
    "VPoint được sử dụng vô thời hạn.",
    "Mỗi một giao dịch chỉ được tích VPoint vào 01 tài khoản VinClub.",
    "Giá trị điểm tích VPoint được quy đổi theo công thức 1.000 đồng = 1 VPoint.",
  ],
  spend: [
    "VPoint được sử dụng để thanh toán các đơn hàng thanh toán online và offline, mua voucher.",
    "VPoint không được quy đổi ra tiền mặt.",
    "Mỗi một giao dịch chỉ được áp dụng tiêu VPoint từ 01 tài khoản VinClub.",
    "Việc tiêu VPoint, trừ VPoint tại quầy cần có sự xác nhận của thành viên VinClub về số VPoint sử dụng.",
  ],
}

/** v1 14-03 opened a blank "Thông tin cập nhật" sheet. The real change list is still needed from business. */
export const TERMS_UPDATE = {
  title: "Điều khoản sử dụng VPoint đã cập nhật",
  effective: "Chính thức áp dụng từ 01/07/2026",
  changes: ["[Cần nội dung] Thay đổi thứ nhất", "[Cần nội dung] Thay đổi thứ hai", "[Cần nội dung] Thay đổi thứ ba"],
}

export const formatPoints = (n: number) => Math.abs(n).toLocaleString("vi-VN")
export { money as formatDong } from "@core/lib/money"
export const digitsOnly = (s: string) => s.replace(/\D/g, "")
