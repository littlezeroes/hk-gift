/*
 * Driver Care — content registry. IA = ĐÚNG 3 cụm sản phẩm của brief (mục 2):
 *   1. Driver Index  → 5 hạng (Tờ trình 03/10/2026): Không đủ điều kiện · Cần cải thiện · Đạt · Tốt · Xuất sắc
 *   2. Ưu đãi        → voucher theo nhóm phi tài chính (Vận hành, Sức khỏe, Ăn uống & thiết yếu, Mua sắm, Giải trí)
 *   3. Sản phẩm tài chính → Sinh lời · Bảo hiểm · Ứng lương · Vay tiêu dùng · Vay trả góp
 * Item lộ trình được QUY VỀ đúng 1 trong 3 cụm (không tạo nhóm mới). Ngoài 3 cụm → không lên IA.
 * Phase: t11 (11/2026) · t12 (12/2026) · t1 (01/2027) · t3 (từ 03/2027). ⚠ = cần PO chốt.
 */

export type Phase = "t11" | "t12" | "t1" | "t3"
export const PHASES: Phase[] = ["t11", "t12", "t1", "t3"]
export const PHASE_LABEL: Record<Phase, string> = { t11: "11/2026", t12: "12/2026", t1: "01/2027", t3: "03/2027" }
export const reached = (now: Phase, from: Phase) => PHASES.indexOf(now) >= PHASES.indexOf(from)

/** URL `phase` → Phase (mvp = t11) */
export function toPhase(v: string | null): Phase {
  if (v === "mvp") return "t11"
  if (v && (PHASES as string[]).includes(v)) return v as Phase
  return "t3"
}

/* ── Tên hạng (Driver Index) — index = tier 0..4 ── */
/** Tên CHÍNH SÁCH (Tờ trình) — chỉ dùng nội bộ/ghi chú */
export const TIER_POLICY = ["Không đủ điều kiện xếp hạng", "Cần cải thiện", "Đạt", "Tốt", "Xuất sắc"] as const
/** Tên HIỂN THỊ cho tài xế (cập nhật 14/10/2026, thay Green/Gold/Platinum/Diamond) — trùng tên chính sách.
 * "Rủi ro" là trạng thái theo chân dung (_persona.ts), quyền lợi như tier 0. */
export const TIER_NAME = TIER_POLICY
export const tierName = (t: number) => TIER_NAME[Math.max(0, Math.min(4, t))]
/** Tên hạng kế tiếp để lên */
export const nextTierName = (t: number) => TIER_NAME[Math.min(4, Math.max(1, t + 1))]

/* ── Cụm 2. Ưu đãi — theo nhóm đặc quyền phi tài chính (Tờ trình mục 3.2) ── */
/* "di-chuyen" = Di chuyển Green SM (PRD 12/10 mục 3.2 + Confluence 15/10: mã giảm giá dịch vụ Green SM cho tài xế và người thân) */
export type Cat = "di-chuyen" | "van-hanh" | "suc-khoe" | "an-uong" | "mua-sam" | "giai-tri"
export const CATS: Cat[] = ["di-chuyen", "van-hanh", "suc-khoe", "an-uong", "mua-sam", "giai-tri"]
export const CAT_SHORT: Record<Cat, string> = {
  "di-chuyen": "Di chuyển",
  "van-hanh": "Vận hành xe", "suc-khoe": "Sức khỏe", "an-uong": "Ăn uống", "mua-sam": "Mua sắm", "giai-tri": "Giải trí",
}
export const CAT_LABEL: Record<Cat, string> = {
  "di-chuyen": "Di chuyển Green SM",
  "van-hanh": "Vận hành phương tiện",
  "suc-khoe": "Chăm sóc sức khỏe",
  "an-uong": "Ăn uống và nhu cầu thiết yếu",
  "mua-sam": "Mua sắm và tiêu dùng",
  "giai-tri": "Du lịch và giải trí",
}

/** 7 icon + "Khác" ở Trang chủ (2 hàng × 4). Nhãn 1 dòng; mỗi icon thuộc 1 nhóm cha */
export type Sub = "di-chuyen" | "an-uong" | "nhu-yeu-pham" | "suc-khoe" | "mua-sam" | "vui-choi" | "sac-pin" | "bao-duong"
export const SUBS: { key: Sub; label: string; parent: Cat }[] = [
  { key: "di-chuyen", label: "Di chuyển", parent: "di-chuyen" },
  { key: "sac-pin", label: "Sạc & đổi pin", parent: "van-hanh" },
  { key: "bao-duong", label: "Bảo dưỡng", parent: "van-hanh" }, // gồm sửa chữa, phụ tùng, rửa xe
  { key: "an-uong", label: "Ăn uống", parent: "an-uong" },
  { key: "nhu-yeu-pham", label: "Thiết yếu", parent: "an-uong" }, // gói data, đồ uống
  { key: "suc-khoe", label: "Sức khỏe", parent: "suc-khoe" },
  { key: "mua-sam", label: "Mua sắm", parent: "mua-sam" },
  { key: "vui-choi", label: "Giải trí", parent: "giai-tri" }, // Vinpearl, VinWonders, phim, KidZania
]

export interface Deal { image: string; label: string; sub: string; cat: Cat; subcat: Sub; from: Phase; expires?: string; /** Lượt còn lại (minh hoạ, chờ VinClub) */ uses?: number; note?: string }
export const DEALS: Deal[] = [
  // PRD 12/10: ra mắt T12/2026 · chưa có hạn dùng/số lượt → để trống
  { image: "/driver-care/visuals/gsm-v6/voucher/di-chuyen.png", label: "Mã giảm giá Green SM", sub: "Cho bạn và người thân theo hạng", cat: "di-chuyen", subcat: "di-chuyen", from: "t12" },
  { image: "/driver-care/visuals/gsm-v6/voucher/ra-mat.png", label: "Quà chào bạn mới", sub: "Một món quà nhỏ để cùng bạn bắt đầu", cat: "an-uong", subcat: "an-uong", from: "t11", expires: "30/11/2026", uses: 1, note: "⚠ Brief chưa nói category voucher T11 — tạm xếp Ăn uống" },
  { image: "/driver-care/visuals/gsm-v6/voucher/sac-pin.png", label: "Nạp năng lượng, tiếp hành trình", sub: "Ưu đãi sạc và đổi pin cùng VinFast", cat: "van-hanh", subcat: "sac-pin", from: "t12", expires: "31/12/2026", uses: 4 },
  { image: "/driver-care/visuals/gsm-v6/voucher/bao-duong.png", label: "Chăm xe, an tâm mỗi chuyến", sub: "Khám phá ưu đãi tại xưởng đối tác", cat: "van-hanh", subcat: "bao-duong", from: "t12", expires: "31/12/2026", uses: 2 },
  { image: "/driver-care/visuals/gsm-v6/voucher/mua-sam.png", label: "Ghé Vincom, chọn món bạn thích", sub: "Ưu đãi cho buổi mua sắm của bạn", cat: "mua-sam", subcat: "mua-sam", from: "t12", expires: "31/12/2026", uses: 1 },
  { image: "/driver-care/visuals/gsm-v6/voucher/suc-khoe.png", label: "Khỏe hơn để vững tay lái", sub: "Khám định kỳ cùng Vinmec", cat: "suc-khoe", subcat: "suc-khoe", from: "t1", expires: "31/01/2027", uses: 1 },
  { image: "/driver-care/visuals/gsm-v6/voucher/nghi-duong.png", label: "Dành một ngày cho gia đình", sub: "Khám phá Vinpearl và VinWonders", cat: "giai-tri", subcat: "vui-choi", from: "t1", expires: "31/01/2027", uses: 1 },
  { image: "/driver-care/visuals/gsm-v6/voucher/bua-an.png", label: "Nghỉ một chút, ăn ngon nhé", sub: "Voucher bữa ăn từ đối tác", cat: "an-uong", subcat: "an-uong", from: "t3", expires: "31/03/2027", uses: 3 },
  { image: "/driver-care/visuals/gsm-v6/voucher/data.png", label: "Kết nối suốt hành trình", sub: "Khám phá gói data từ đối tác", cat: "an-uong", subcat: "nhu-yeu-pham", from: "t3", expires: "31/03/2027", uses: 2 },
]

/* ── MA TRẬN QUYỀN LỢI (Tờ trình 03/10/2026 · mục 4) ──
 * values[0..3] = Cần cải thiện · Đạt · Tốt · Xuất sắc (tier 1..4). null = "Chưa áp dụng".
 * Không đủ điều kiện (tier 0): không có đặc quyền, không có sản phẩm tín dụng.
 * credit = cần qua Credit Scoring (đối tác thẩm định độc lập). from = mốc lộ trình; null = chưa có mốc. */
export type BenefitGroup = "Tài chính" | "Phi tài chính"
export interface Benefit {
  id: string; label: string; group: BenefitGroup; from: Phase | null; credit?: boolean
  values: [string | null, string | null, string | null, string | null]; note?: string
}
export const BENEFITS: Benefit[] = [
  { id: "vay", label: "Vay tiêu dùng tiền mặt", group: "Tài chính", from: "t11", credit: true,
    values: ["Vay nhanh, hạn mức thấp", "Vay nhanh, hạn mức trung bình", "Vay nhanh, hạn mức cao", "Hạn mức cao nhất · vay mua/thuê ô tô điện · vay mua nhà"] },
  { id: "ung-luong", label: "Tạm ứng thu nhập", group: "Tài chính", from: "t12", credit: true,
    values: ["Phí cao", "Phí trung bình", "Phí thấp", "Miễn phí"] },
  { id: "tra-sau", label: "Mua trước trả sau", group: "Tài chính", from: "t12", credit: true,
    values: [null, "Hạn mức 3–10 triệu · kỳ hạn 3–6 tháng", "Hạn mức 5–20 triệu · 3–12 tháng · vay mua xe máy điện", "Hạn mức 5–50 triệu · 3–18 tháng · xe máy & ô tô điện"],
    note: "⚠ Tờ trình 03/10: T12/2026 · Đề xuất 06/10: từ T4/2027" },
  { id: "bao-hiem", label: "Bảo hiểm", group: "Tài chính", from: null,
    values: [null, "Trợ giá BH tai nạn & BH xe", "Tặng BH tai nạn · trợ giá BH xe · ưu đãi BH sức khỏe", "Gói BH nâng cao · trợ giá BH sức khỏe gia đình"],
    note: "Cần cải thiện: tự mua BH tai nạn/BH xe theo chính sách hiện hành (không phải đặc quyền). Lộ trình chưa có mốc ra mắt" },
  { id: "sltd", label: "Sinh lời tự động", group: "Tài chính", from: "t12",
    values: ["Sinh lời linh hoạt", "Lãi suất ưu đãi x%", "Lãi suất ưu đãi x%+", "Lãi suất ưu đãi x%++"] },
  { id: "tc-dac-biet", label: "Quyền lợi tài chính đặc biệt", group: "Tài chính", from: "t1",
    values: [null, "Giảm phí 10%", "Giảm phí 30%", "Giảm phí 50% · hỗ trợ tài chính, giãn kỳ khi cần"] },
  { id: "van-hanh", label: "Vận hành phương tiện", group: "Phi tài chính", from: "t12",
    values: ["Quyền lợi cơ bản", "Sạc/đổi pin giảm 5%", "Sạc/đổi pin 10% · bảo dưỡng 10% · điểm dừng nghỉ", "Sạc/đổi pin 15% & ưu tiên · bảo dưỡng 20% · bãi chờ"] },
  { id: "bac-tai-xanh", label: "Đặc quyền Bác tài xanh", group: "Phi tài chính", from: "t11",
    values: ["Điểm chờ / line ưu tiên", "Điểm chờ / line ưu tiên", "Điểm chờ / line ưu tiên", "Điểm chờ / line ưu tiên"],
    note: "Đề xuất 06/10 — 4W: điểm đỗ đón/chờ, điểm sạc ưu tiên · 2W: vị trí chờ & line ưu tiên tại merchant F&B. Chưa phân theo hạng" },
  { id: "suc-khoe", label: "Chăm sóc sức khỏe", group: "Phi tài chính", from: "t1",
    values: [null, null, "Ưu đãi khám chữa bệnh", "Khám sức khỏe Vinmec 1 lần/năm · quyền lợi gia đình"] },
  { id: "an-uong", label: "Ăn uống và nhu cầu thiết yếu", group: "Phi tài chính", from: "t3",
    values: ["Driver Meal · gói data", "Thêm 2 voucher bữa ăn/tháng", "Thêm 4 voucher/tháng · Golden-hour meal", "Thêm 8 voucher/tháng · Golden-hour meal · đồ uống"] },
  { id: "mua-sam", label: "Mua sắm và tiêu dùng", group: "Phi tài chính", from: "t12",
    values: [null, "Merchant đối tác giảm 5%", "Giảm 10% · voucher Vincom 200K/quý", "Giảm 15% · voucher Vincom 500K/quý · coupon sinh nhật/Tết"] },
  { id: "giai-tri", label: "Du lịch và giải trí", group: "Phi tài chính", from: "t1",
    values: [null, null, "Vé xem phim 1 lần/quý", "Phim 1 lần/tháng · Vinpearl/VinWonders 1 lần/năm · KidZania"] },
  { id: "gan-bo", label: "Đặc quyền gắn bó", group: "Phi tài chính", from: "t12",
    values: ["Thưởng/ghi nhận theo thâm niên", "Quyền lợi thâm niên", "Vinh danh · sự kiện tri ân", "Ưu tiên NOXH Vinhomes · đặc quyền gia đình · quà đặc biệt"] },
]
/* Bản rút gọn cho card: tên ngắn + giá trị headline theo hạng (index như values) + CTA */
/* Bản rút gọn cho lưới icon — LỜI TÀI XẾ (không dùng từ chuyên môn: hạn mức TB, x%, Driver Meal…):
 *   name = "được gì" · head[t] = mức cụ thể ở hạng t (index như values) */
export const BENEFIT_SHORT: Record<string, { name: string; head: (string | null)[]; cta?: string }> = {
  vay: { name: "Vay tiền mặt", head: ["Vay ít", "Vay vừa", "Vay nhiều", "Vay nhiều nhất"] },
  "ung-luong": { name: "Ứng lương", head: ["Có tính phí", "Giảm phí", "Phí thấp", "Miễn phí"] },
  "tra-sau": { name: "Mua trước trả sau", head: [null, "Đến 10 triệu", "Đến 20 triệu", "Đến 50 triệu"] },
  "bao-hiem": { name: "Bảo hiểm", head: [null, "Hỗ trợ tiền BH", "Tặng BH tai nạn", "BH cả gia đình"] },
  sltd: { name: "Tiền để ví sinh lãi", head: ["Lãi thường", "Lãi cao hơn", "Lãi cao", "Lãi cao nhất"] },
  "tc-dac-biet": { name: "Giảm phí vay", head: [null, "Giảm 10%", "Giảm 30%", "Giảm 50%"] },
  "van-hanh": { name: "Sạc pin, bảo dưỡng", head: ["Giá thường", "Giảm 5%", "Giảm 10%", "Giảm 15%"], cta: "Dùng" },
  "bac-tai-xanh": { name: "Điểm chờ ưu tiên", head: ["Ưu tiên", "Ưu tiên", "Ưu tiên", "Ưu tiên"], cta: "Xem điểm" },
  "suc-khoe": { name: "Khám sức khỏe", head: [null, null, "Giảm phí khám", "Khám free 1 lần/năm"], cta: "Đặt lịch" },
  "an-uong": { name: "Bữa ăn, 4G", head: ["Cơm giá rẻ, 4G", "+2 phiếu ăn/tháng", "+4 phiếu ăn/tháng", "+8 phiếu ăn/tháng"], cta: "Dùng" },
  "mua-sam": { name: "Mua sắm", head: [null, "Giảm 5%", "Vincom 200K/quý", "Vincom 500K/quý"], cta: "Dùng" },
  "giai-tri": { name: "Xem phim, du lịch", head: [null, null, "1 vé phim/quý", "Vinpearl 1 lần/năm"], cta: "Đặt vé" },
  "gan-bo": { name: "Quà thâm niên", head: ["Được ghi nhận", "Có quà", "Được vinh danh", "Ưu tiên mua nhà"], cta: "Xem" },
}
export const headAt = (b: Benefit, t: number) => (t < 1 ? null : BENEFIT_SHORT[b.id]?.head[t - 1] ?? b.values[t - 1])

/** Giá trị quyền lợi ở hạng t (0..4); null = chưa áp dụng / không đủ điều kiện */
export const benefitAt = (b: Benefit, t: number) => (t < 1 ? null : b.values[t - 1])
/* Lộ trình (Tờ trình mục 5): một số MỨC chỉ có từ T3/2027 — trước đó dùng mức thay thế.
 *   Sinh lời: lãi suất ưu đãi từ T3 (T12 chỉ có sinh lời linh hoạt) · Vay: vay mua xe điện/ô tô điện/nhà từ T3 */
const BEFORE_T3: Record<string, { values: (string | null)[]; head: (string | null)[] }> = {
  sltd: { values: Array(4).fill("Tiền để trong ví tự sinh lãi, rút lúc nào cũng được"), head: Array(4).fill("Lãi thường") },
  vay: { values: ["Vay nhanh, số tiền thấp", "Vay nhanh, số tiền vừa", "Vay nhanh, số tiền cao", "Vay nhanh, số tiền cao nhất"], head: ["Vay ít", "Vay vừa", "Vay nhiều", "Vay nhiều nhất"] },
}
export type BenefitState = "on" | "soon" | "locked"
/** Trạng thái đặc quyền ở hạng t, tại mốc phase: on = dùng được · soon = hạng có nhưng chưa ra mắt · locked = hạng chưa có */
export const benefitState = (b: Benefit, t: number, phase: Phase): BenefitState =>
  !benefitAt(b, t) ? "locked" : b.from && reached(phase, b.from) ? "on" : "soon"
/** Giá trị theo mốc lộ trình (phase) — dùng cho UI thay vì benefitAt/headAt khi cần đúng thời điểm */
export const valueNow = (b: Benefit, t: number, phase: Phase) =>
  t < 1 ? null : !reached(phase, "t3") && BEFORE_T3[b.id] && b.values[t - 1] ? BEFORE_T3[b.id].values[t - 1] : b.values[t - 1]
export const headNow = (b: Benefit, t: number, phase: Phase) =>
  t < 1 || !b.values[t - 1] ? null : !reached(phase, "t3") && BEFORE_T3[b.id] ? BEFORE_T3[b.id].head[t - 1] : headAt(b, t)
/** Mốc ra mắt hiển thị (null = chưa có mốc trong lộ trình) */
export const launchLabel = (b: Benefit) => (b.from ? `Từ ${PHASE_LABEL[b.from].replace("+", "")}` : null)
/** Hạng thấp nhất có quyền lợi này */
export const benefitMinTier = (b: Benefit) => b.values.findIndex((v) => v !== null) + 1

/** Thâm niên hợp lệ — 5 nhóm (Đề xuất 06/10) */
export const seniorityBucket = (months: number) =>
  months < 6 ? "1–6 tháng" : months < 12 ? "6 tháng – 1 năm" : months < 24 ? "Trên 1 năm" : months < 36 ? "Trên 2 năm" : "Trên 3 năm"

/* ── Cụm 3. Sản phẩm tài chính — đúng 5 tên của brief ── */
export type Product = "Ứng lương" | "Vay tiêu dùng" | "Vay trả góp" | "Sinh lời" | "Bảo hiểm"
export interface Fin {
  label: Product
  need: string
  value: string
  /** Mốc ra mắt; null = chưa có trong lộ trình */
  from: Phase | null
  /** Hạn mức theo hạng (Credit Scoring) từ mốc này */
  byTier?: Phase
  /** Các tên trong lộ trình được gộp vào sản phẩm này */
  includes?: string[]
  to?: string
}
export const FINANCE: Fin[] = [
  { label: "Vay tiêu dùng", need: "Cần tiền mặt gấp?", value: "Kiểm tra hạn mức", from: "t11", byTier: "t1", includes: ["Vay tiền mặt (T11)", "Vay nhanh (T1)"] },
  { label: "Ứng lương", need: "Cần tiền trước kỳ lương?", value: "Ứng đến 1.260.000đ", from: "t12", to: "/driver-care/home/ung-luong" },
  { label: "Sinh lời", need: "Tiền đang nhàn rỗi?", value: "Sinh lời tự động mỗi ngày", from: "t12", includes: ["Lãi suất ưu đãi (T3)"] },
  { label: "Vay trả góp", need: "Mua trước, trả dần?", value: "Trả góp linh hoạt", from: "t12", includes: ["Trả Sau (T12) ⚠", "Vay mua xe điện, ô tô điện (T3)", "Vay mua nhà (T3)"] },
  { label: "Bảo hiểm", need: "Bảo vệ bạn và xe?", value: "Gói bảo hiểm cho tài xế", from: null },
]

/* ── QUÀ CỦA TÔI — CHỈ quà THEO HẠNG, đã thành món dùng được (voucher / lượt / quota) ──
 * Đặc quyền chung (Bác tài xanh, đặc quyền offline) nằm ở Trang chủ — xem BAC_TAI_XANH.
 * Chỉ quyền lợi cụ thể mới thành quà; quyền lợi trừu tượng (phí, hạn mức, NOXH…) áp dụng bên trong sản phẩm, không liệt kê.
 * Nguồn giá trị: MA TRẬN QUYỀN LỢI (BENEFITS). minTier = hạng thấp nhất nhận quà; value/meta theo hạng. */
export interface Gift { id: string; benefit: string; value: string; title: string; meta: string; cta: string; from: Phase }
type GiftRule = { id: string; benefit: string; title: string; cta: string; from: Phase; byTier: (null | { value: string; meta: string })[] }
const GIFT_RULES: GiftRule[] = [
  { id: "sac-pin", benefit: "van-hanh", title: "Sạc / đổi pin VinFast", cta: "Dùng", from: "t12",
    byTier: [null, { value: "-5%", meta: "Còn 3 lượt · HSD 31/12" }, { value: "-10%", meta: "Còn 5 lượt · HSD 31/12" }, { value: "-15%", meta: "Không giới hạn · ưu tiên tại trạm" }] },
  { id: "bao-duong", benefit: "van-hanh", title: "Bảo dưỡng tại xưởng đối tác", cta: "Dùng", from: "t12",
    byTier: [null, null, { value: "-10%", meta: "1 lần/tháng · HSD 31/12" }, { value: "-20%", meta: "1 lần/tháng · ưu tiên" }] },
  { id: "bua-an", benefit: "an-uong", title: "Driver Meal", cta: "Dùng", from: "t3",
    byTier: [{ value: "1 bữa", meta: "Tháng này" }, { value: "2 bữa", meta: "Tháng này" }, { value: "4 bữa", meta: "Tháng này · Golden-hour" }, { value: "8 bữa", meta: "Tháng này · Golden-hour" }] },
  { id: "vincom", benefit: "mua-sam", title: "Voucher Vincom", cta: "Dùng", from: "t12",
    byTier: [null, null, { value: "200K", meta: "Quý này · HSD 31/12" }, { value: "500K", meta: "Quý này · HSD 31/12" }] },
  { id: "merchant", benefit: "mua-sam", title: "Merchant đối tác", cta: "Dùng", from: "t12",
    byTier: [null, { value: "-5%", meta: "Không giới hạn" }, { value: "-10%", meta: "Không giới hạn" }, { value: "-15%", meta: "Không giới hạn" }] },
  { id: "phim", benefit: "giai-tri", title: "Vé xem phim", cta: "Đặt vé", from: "t1",
    byTier: [null, null, { value: "1 vé", meta: "Quý này" }, { value: "1 vé", meta: "Tháng này" }] },
  { id: "vinmec", benefit: "suc-khoe", title: "Khám sức khỏe Vinmec", cta: "Đặt lịch", from: "t1",
    byTier: [null, null, null, { value: "1 lần", meta: "Năm nay" }] },
  { id: "vinpearl", benefit: "giai-tri", title: "Nghỉ dưỡng Vinpearl", cta: "Đặt", from: "t1",
    byTier: [null, null, null, { value: "1 lần", meta: "Năm nay · cả gia đình" }] },
]
/** Quà dùng được ở hạng t + mốc phase (đã ra mắt) */
export const giftsFor = (t: number, phase: Phase): Gift[] =>
  t < 1 ? [] : GIFT_RULES.filter((r) => r.byTier[t - 1] && reached(phase, r.from)).map((r) => ({ id: r.id, benefit: r.benefit, title: r.title, cta: r.cta, from: r.from, ...r.byTier[t - 1]! }))
/** "Lên hạng t+1: …" — tối đa n quà mới / tăng giá trị */
export const giftGains = (t: number, n = 3) => {
  if (t >= 4) return []
  return GIFT_RULES.filter((r) => r.byTier[t] && r.byTier[t]!.value !== r.byTier[t - 1]?.value)
    .slice(0, n).map((r) => `${r.title} ${r.byTier[t]!.value}`)
}

/* ── ĐẶC QUYỀN BÁC TÀI XANH — CHUNG cho mọi tài xế trong hệ thống (không theo hạng) · Đề xuất 06/10 ──
 * Hiển thị ở Trang chủ, dùng trên đường; nhận diện bằng POSM tại điểm. Khác nhau theo 2W / 4W. */
export interface RoadPerk { id: string; title: string; meta: string; icon: "parking" | "charge" | "food" | "store" }
export const bacTaiXanh = (seg: string): RoadPerk[] =>
  seg.startsWith("4w")
    ? [
        { id: "diem-don", title: "Điểm đỗ đón/chờ khách", meta: "8 điểm gần bạn", icon: "parking" },
        { id: "sac-uu-tien", title: "Điểm sạc ưu tiên", meta: "5 trạm gần bạn", icon: "charge" },
        { id: "offline", title: "Đặc quyền offline", meta: "Gara, cửa hàng đối tác", icon: "store" },
      ]
    : [
        { id: "line-fnb", title: "Line ưu tiên lấy hàng F&B", meta: "24 merchant gần bạn", icon: "food" },
        { id: "vi-tri-cho", title: "Vị trí chờ ưu tiên", meta: "12 điểm gần bạn", icon: "parking" },
        { id: "offline", title: "Đặc quyền offline", meta: "Điểm sạc, cửa hàng đối tác", icon: "store" },
      ]

/* ── Nhóm quyền lợi theo NHU CẦU tài xế (màn "Quyền lợi & hạng") ── */
export const NEED_GROUPS: { title: string; ids: string[] }[] = [
  { title: "Tiền & tài chính", ids: ["ung-luong", "vay", "tra-sau", "sltd", "bao-hiem", "tc-dac-biet"] },
  { title: "Xe & đi đường", ids: ["van-hanh", "bac-tai-xanh"] },
  { title: "Ăn uống, mua sắm, giải trí", ids: ["an-uong", "mua-sam", "giai-tri"] },
  { title: "Sức khỏe & gia đình", ids: ["suc-khoe", "gan-bo"] },
]

/* Tờ trình 03/10 · mục 2 — "Giá trị cho tài xế" theo hạng (index = tier 0..4) */
export const TIER_VALUE = [
  "Chưa hưởng đặc quyền; được hướng dẫn hoàn thiện điều kiện để gia nhập hệ thống quyền lợi.",
  "Hưởng ngay quyền lợi thiết yếu từ đầu và thấy rõ lộ trình lên hạng để mở khóa đặc quyền cao hơn.",
  "Quyền lợi tăng theo mức hoạt động và gắn bó, tập trung vào nhu cầu thiết thực: tài chính, vận hành, ăn uống, tiêu dùng.",
  "Mở rộng quyền lợi giá trị cao hơn về tài chính, sức khỏe, vận hành và đời sống.",
  "Nhóm đặc quyền cao nhất: quyền lợi giá trị lớn cho bạn và gia đình — khám sức khỏe, nghỉ dưỡng, ưu tiên mua NOXH Vinhomes.",
] as const
/* Tờ trình 03/10 · mục 3 — mô tả ngắn từng quyền lợi */
export const BENEFIT_DESC: Record<string, string> = {
  vay: "Vay tiền mặt nhanh qua VinPay. Hạng càng cao, vay được càng nhiều, lãi càng tốt",
  "ung-luong": "Lấy trước một phần tiền cuốc xe đã chạy, không cần chờ ngày trả lương",
  "tra-sau": "Mua điện thoại, phụ kiện xe, sạc, bảo dưỡng… trả dần theo tháng",
  "bao-hiem": "Bảo hiểm tai nạn, bảo hiểm xe, bảo hiểm sức khỏe cho bạn và gia đình",
  sltd: "Tiền để trong ví tự sinh lãi mỗi ngày, cần thì rút ra dùng ngay",
  "tc-dac-biet": "Giảm phí khi vay nhanh và mua trả sau. Hạng cao nhất được hỗ trợ khi gặp khó khăn",
  "van-hanh": "Giảm giá đổi pin, sạc xe, bảo dưỡng, phụ tùng, rửa xe; có điểm dừng nghỉ",
  "suc-khoe": "Khám sức khỏe tại Vinmec, giảm phí khám chữa bệnh cho bạn và người thân",
  "an-uong": "Bữa cơm giá rẻ cho tài xế, phiếu ăn mỗi tháng, gói 4G",
  "mua-sam": "Giảm giá ở cửa hàng đối tác, phiếu mua sắm Vincom, đồ nghề, phụ kiện",
  "giai-tri": "Vé xem phim, nghỉ dưỡng Vinpearl, vui chơi VinWonders, KidZania cho con",
  "gan-bo": "Chạy càng lâu càng có quà: vinh danh, sự kiện tri ân, ưu tiên mua nhà ở xã hội Vinhomes",
}

/* ── QUYỀN LỢI CỤ THỂ (tách từ ma trận mục 4 — mỗi dòng = 1 quyền lợi tài xế hiểu ngay) ──
 * Không hiển thị % (mức chưa chốt với PnL, tài xế không hình dung được) → chữ tăng dần; giữ số lượng có trong tờ trình.
 * at[0..3] = Cần cải thiện · Đạt · Tốt · Xuất sắc; null = hạng chưa có. of = nhóm gốc trong ma trận (BENEFITS) · from = mốc ra mắt (mục 5)
 * Chờ PO: "Golden-hour meal", "quyền lợi gia đình" chưa rõ nội dung → chưa đưa vào. */
export interface Perk {
  id: string; name: string; of: string; icon: string; from: Phase | null; credit?: boolean
  at: [string | null, string | null, string | null, string | null]
}
const I3 = "/driver-care/icons/v2/"
export const PERKS: Perk[] = [
  { id: "vay-nhanh", name: "Vay nhanh VinPay", of: "vay", icon: `${I3}vay-tieu-dung.png`, from: "t11", credit: true, at: ["Số tiền nhỏ", "Số tiền vừa", "Số tiền lớn", "Số tiền lớn nhất"] },
  { id: "ung-luong", name: "Ứng lương", of: "ung-luong", icon: `${I3}ung-luong.png`, from: "t12", credit: true, at: ["Lấy trước tiền đã chạy", "Phí ứng thấp hơn", "Phí ứng thấp", "Miễn phí ứng"] },
  { id: "tra-sau", name: "Mua trước trả sau", of: "tra-sau", icon: `${I3}vay-tra-gop.png`, from: "t12", credit: true, at: [null, "Đến 10 triệu, trả trong 6 tháng", "Đến 20 triệu, trả trong 12 tháng", "Đến 50 triệu, trả trong 18 tháng"] },
  { id: "vay-xe", name: "Vay mua xe điện", of: "tra-sau", icon: `${I3}vay-tra-gop.png`, from: "t3", credit: true, at: [null, null, "Xe máy điện", "Xe máy và ô tô điện"] },
  { id: "vay-nha", name: "Vay mua nhà", of: "vay", icon: `${I3}vay-tieu-dung.png`, from: "t3", credit: true, at: [null, null, null, "Dành cho hạng cao nhất"] },
  { id: "vi-lai", name: "Tiền trong ví sinh lãi", of: "sltd", icon: `${I3}sltd.png`, from: "t12", at: ["Rút lúc nào cũng được", "Rút lúc nào cũng được", "Rút lúc nào cũng được", "Rút lúc nào cũng được"] },
  { id: "lai-uu-dai", name: "Lãi suất ưu đãi", of: "sltd", icon: `${I3}sltd.png`, from: "t3", at: [null, "Lãi cao hơn thường", "Lãi cao hơn nữa", "Lãi cao nhất"] },
  { id: "bh-tai-nan", name: "Bảo hiểm tai nạn", of: "bao-hiem", icon: `${I3}bao-hiem.png`, from: null, at: [null, "Hỗ trợ tiền mua", "Được tặng", "Gói nâng cao"] },
  { id: "bh-xe", name: "Bảo hiểm xe", of: "bao-hiem", icon: `${I3}bao-hiem.png`, from: null, at: [null, "Hỗ trợ tiền mua", "Hỗ trợ tiền mua", "Hỗ trợ tiền mua"] },
  { id: "bh-suc-khoe", name: "Bảo hiểm sức khỏe", of: "bao-hiem", icon: `${I3}bao-hiem.png`, from: null, at: [null, null, "Giá ưu đãi cho bạn", "Hỗ trợ cả gia đình"] },
  { id: "giam-phi", name: "Giảm phí vay, trả sau", of: "tc-dac-biet", icon: `${I3}vay-tieu-dung.png`, from: "t1", at: [null, "Được giảm phí", "Giảm nhiều hơn", "Giảm nhiều nhất"] },
  { id: "kho-khan", name: "Hỗ trợ khi gặp khó khăn", of: "tc-dac-biet", icon: `${I3}khac.png`, from: "t1", at: [null, null, null, "Giãn kỳ trả khi mất thu nhập"] },

  { id: "sac-pin", name: "Ưu đãi sạc, đổi pin", of: "van-hanh", icon: "/driver-care/icons/road-v2/charge.png", from: "t12", at: [null, "Giá ưu đãi", "Ưu đãi hơn", "Ưu đãi nhất, được ưu tiên"] },
  { id: "bao-duong", name: "Ưu đãi bảo dưỡng xe", of: "van-hanh", icon: `${I3}bao-duong.png`, from: "t12", at: [null, null, "Giá ưu đãi", "Ưu đãi hơn, được ưu tiên"] },
  { id: "dung-nghi", name: "Điểm dừng nghỉ", of: "van-hanh", icon: "/driver-care/icons/road-v2/parking.png", from: "t12", at: [null, null, "Nghỉ chân giữa ca", "Nghỉ chân và bãi chờ"] },
  { id: "com", name: "Cơm tài xế giá rẻ", of: "an-uong", icon: `${I3}an-uong.png`, from: "t3", at: ["Suất ăn riêng cho tài xế", "Suất ăn riêng cho tài xế", "Suất ăn riêng cho tài xế", "Suất ăn riêng cho tài xế"] },
  { id: "data", name: "Gói 4G ưu đãi", of: "an-uong", icon: `${I3}nhu-yeu-pham.png`, from: "t3", at: ["Lướt mạng giá rẻ", "Lướt mạng giá rẻ", "Lướt mạng giá rẻ", "Lướt mạng giá rẻ"] },
  { id: "phieu-an", name: "Phiếu ăn", of: "an-uong", icon: `${I3}an-uong.png`, from: "t3", at: [null, "2 phiếu mỗi tháng", "4 phiếu mỗi tháng", "8 phiếu mỗi tháng"] },
  { id: "do-uong", name: "Đồ uống tại điểm nghỉ", of: "an-uong", icon: `${I3}an-uong.png`, from: "t3", at: [null, null, null, "Tại điểm dừng nghỉ"] },
  { id: "cua-hang", name: "Giảm giá cửa hàng đối tác", of: "mua-sam", icon: "/driver-care/icons/road-v2/store.png", from: "t12", at: [null, "Được giảm giá", "Giảm nhiều hơn", "Giảm nhiều nhất"] },
  { id: "vincom", name: "Phiếu mua sắm Vincom", of: "mua-sam", icon: `${I3}mua-sam.png`, from: "t12", at: [null, null, "200.000đ mỗi quý", "500.000đ mỗi quý"] },
  { id: "phu-kien", name: "Ưu đãi đồ nghề, phụ kiện", of: "mua-sam", icon: `${I3}mua-sam.png`, from: "t12", at: [null, null, "Phụ kiện xe, đồ nghề", "Phụ kiện xe, đồ nghề"] },
  { id: "sinh-nhat", name: "Quà sinh nhật, Tết", of: "mua-sam", icon: `${I3}mua-sam.png`, from: "t12", at: [null, null, null, "Phiếu giảm giá"] },
  { id: "kham-benh", name: "Ưu đãi khám chữa bệnh", of: "suc-khoe", icon: `${I3}suc-khoe.png`, from: "t1", at: [null, null, "Tại Vinmec", "Tại Vinmec"] },
  { id: "kham-tq", name: "Khám sức khỏe tổng quát", of: "suc-khoe", icon: `${I3}suc-khoe.png`, from: "t1", at: [null, null, null, "1 lần mỗi năm tại Vinmec"] },
  { id: "phim", name: "Vé xem phim", of: "giai-tri", icon: `${I3}vui-choi.png`, from: "t1", at: [null, null, "1 vé mỗi quý", "1 vé mỗi tháng"] },
  { id: "vinpearl", name: "Vinpearl, VinWonders", of: "giai-tri", icon: `${I3}vui-choi.png`, from: "t1", at: [null, null, null, "1 lần mỗi năm"] },
  { id: "kidzania", name: "KidZania cho con", of: "giai-tri", icon: `${I3}vui-choi.png`, from: "t1", at: [null, null, null, "Vé vui chơi cho con"] },
  { id: "tham-nien", name: "Quà thâm niên", of: "gan-bo", icon: `${I3}khac.png`, from: "t12", at: ["Ghi nhận theo năm chạy", "Quà theo năm chạy", "Quà theo năm chạy", "Quà đặc biệt"] },
  { id: "vinh-danh", name: "Vinh danh, tri ân", of: "gan-bo", icon: `${I3}khac.png`, from: "t12", at: [null, null, "Sự kiện tri ân", "Vinh danh đặc biệt"] },
  { id: "noxh", name: "Ưu tiên mua nhà ở xã hội", of: "gan-bo", icon: `${I3}khac.png`, from: "t12", at: [null, null, null, "Suất ưu tiên Vinhomes"] },
]
export const perkAt = (p: Perk, t: number) => (t < 1 ? null : p.at[t - 1])
export const perkLive = (p: Perk, phase: Phase) => !!p.from && reached(phase, p.from)
export const perkGroup = (p: Perk) => BENEFITS.find((b) => b.id === p.of)?.group ?? "Phi tài chính"
