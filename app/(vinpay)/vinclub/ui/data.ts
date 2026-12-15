/*
 * BỘ DATA DEMO — SỐ GIẢ, DÙNG ĐỂ NHÌN RA HÌNH, KHÔNG PHẢI SPEC.
 * Chỉ dùng cho nhánh UI (app/vinclub/ui). Spec IA và wireframe vẫn giữ luật
 * không bịa số: chỗ nào chưa có nguồn thì vẫn là {chờ data} ở bên đó.
 *
 * Lấy lại từ repo chỗ nào có sẵn: số dư 2.480 và giá đổi 500 lấy từ
 * app/vinclub/_product.ts; voucher PNJ / Giovanni / Vinpearl, sự kiện
 * 8Wonder Winter Festival, thành viên Trần Thanh Lịch hạng GOLD lấy từ bản DLS.
 * Phần còn lại (ngưỡng hạng, hạn dùng, phí hoàn) là số đặt ra cho nhất quán.
 */

export const DEMO = true

export const vnd = (n: number) => new Intl.NumberFormat("vi-VN").format(n)
export const vp = (n: number) => `${vnd(n)} VPoint`

export const member = {
  name: "Trần Thanh Lịch",
  tier: "GOLD",
  nextTier: "PLATINUM",
  points: 2480,
  tierPoints: 2480,
  tierFloor: 2000,   // đạt GOLD
  tierCeiling: 3500, // lên PLATINUM
  periodEnds: "31/12/2026",
  employeeVerified: false,
}

export const offers = [
  { id: "pnj", brand: "PNJ", title: "Giảm 50% giá combo vé xem phim", price: 500, worth: 250_000, expires: "31/12/2026", left: 3, tier: "GOLD" },
  { id: "giovanni", brand: "Giovanni", title: "Đặc quyền phong cách Giovanni", price: 800, worth: 500_000, expires: "28/02/2027", left: 12, tier: "GOLD" },
  { id: "vinpearl", brand: "Vinpearl", title: "Ưu đãi nghỉ dưỡng Vinpearl", price: 1200, worth: 1_800_000, expires: "30/06/2027", left: 0, tier: "PLATINUM" },
]

export const wallet = [
  { id: "pnj", brand: "PNJ", title: "Giảm 50% giá combo vé xem phim", code: "PNJ-4K7M-2810", expires: "31/12/2026", state: "Khả dụng" },
  { id: "giovanni", brand: "Giovanni", title: "Đặc quyền phong cách Giovanni", code: "GVN-9X2B-1411", expires: "28/02/2027", state: "Khả dụng" },
]

export const events = [
  { id: "8wonder", title: "8Wonder Winter Festival", line: "Imagine Dragons", at: "14:00 · 28/06/2026", place: "Hồ Chí Minh", from: 500, to: 1000, status: "Đang mở bán" },
  { id: "pickleball", title: "Workshop nhập môn Pickleball", line: "Easy Pickleball", at: "09:00 · 12/07/2026", place: "Hà Nội", from: 0, to: 0, status: "Miễn phí" },
]

export const missions = [
  { id: "m1", title: "Đổi voucher đầu tiên trong tháng", reward: 200, state: "Đang làm", progress: "0/1" },
  { id: "m2", title: "Tham dự một sự kiện VinClub", reward: 500, state: "Đang làm", progress: "0/1" },
]

export const rewards = [
  { id: "r1", title: "200 VPoint", from: "Nhiệm vụ tháng 10", state: "Chờ nhận", expires: "15/11/2026" },
]

export const ledger = [
  { id: "t3", title: "Nhận thưởng nhiệm vụ", ref: "Lần nhận #1", delta: 200, at: "Hôm nay", state: "Đã ghi có" },
  { id: "t2", title: "Đổi voucher PNJ", ref: "Giao dịch #2", delta: -500, at: "Hôm qua", state: "Thành công" },
  { id: "t1", title: "Hoàn điểm đơn vé", ref: "Đơn #9", delta: 300, at: "02/10/2026", state: "Chờ đối soát" },
]

export const todos = [
  { id: "mission", title: "2 nhiệm vụ đang mở", sub: "Hoàn thành trước 31/10/2026", meta: "Đang làm" },
  { id: "reward", title: "1 thưởng chờ nhận", sub: "200 VPoint · hết hạn 15/11/2026", meta: "Chờ nhận" },
  { id: "verify", title: "Chưa xác minh nhân viên", sub: "Mở quyền lợi theo hạng", meta: "Cần làm" },
]

export const refundFeePercent = 10
