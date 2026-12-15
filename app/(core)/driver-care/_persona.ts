/* Chân dung tài xế & Driver Index — nguồn: "Persona - Copy.xlsx" (Summary Persona + Index Summary), 07/10/2026.
 * 5 nhóm điểm + 2 điều kiện chặn + "đủ dữ liệu?" → Hạng. Mỗi hạng gắn với tên chân dung tài xế hiểu ngay (cột "Tài xế …").
 * Điểm là số mô phỏng trong file; ngưỡng lên hạng KHÔNG có trong file. */
export type GroupKey = "ns" | "ut" | "tt" | "cn" | "kl"
export const GROUPS: { key: GroupKey; name: string; by: string[]; todo: string; why: string }[] = [
  { key: "ns", name: "Năng suất", by: ["Năng suất theo giờ online", "Hiệu suất thời gian có khách", "Hiệu suất quãng đường có khách"],
    todo: "Hạn chế km vận doanh rỗng, gia tăng thu nhập, giảm chi phí.", why: "Hiệu quả khai thác thời gian và quãng đường — yếu tố quyết định trực tiếp thu nhập của bạn." },
  { key: "ut", name: "Uy tín", by: ["Tỷ lệ nhận cuốc", "Tỷ lệ hoàn thành cuốc", "Tỷ lệ hủy do tài xế"],
    todo: "Không lựa, lọc đơn; hoàn thành chuyến đã nhận; hạn chế hủy chuyến khi không cần thiết.", why: "Thực hiện chuyến đi một cách chuyên nghiệp và đáng tin cậy khi được hệ thống phát cuốc." },
  { key: "tt", name: "Tận tâm", by: ["Điểm đánh giá của khách hàng", "Tỷ lệ khiếu nại (theo mức độ nghiêm trọng)", "Tuân thủ thời gian đón khách", "Tuân thủ tiêu chuẩn phục vụ"],
    todo: "Phục vụ khách niềm nở, đón khách đúng giờ, hạn chế bị khiếu nại và tuân thủ tiêu chuẩn phục vụ.", why: "Chất lượng phục vụ khách hàng GSM mang lại trong mỗi chuyến đi." },
  { key: "cn", name: "Chuyên nghiệp", by: ["Tuân thủ ca / cam kết vận doanh", "Hiện diện tại vùng, giờ thiếu cung", "Mức độ hiện diện tổng thể"],
    todo: "Vận doanh đúng ca và khu vực đã đăng ký, tăng hiện diện tại khu vực thiếu xe, giữ thời gian online đều đặn.", why: "Ghi nhận đóng góp và cam kết vận doanh của bạn với hệ thống." },
  { key: "kl", name: "Kỷ luật", by: ["An toàn khi lái xe (tốc độ, hành vi rủi ro, mất tập trung, sự cố)", "Trung thực và tuân thủ (chuyến đi, thưởng, khuyến mại, tài khoản)", "Bảo vệ phương tiện (năng lượng, pin, sạc, bảo dưỡng, hao mòn)"],
    todo: "Lái xe an toàn đúng tốc độ, trung thực trong chuyến đi và khi nhận thưởng, giữ gìn xe và pin đúng cách, sạc và bảo dưỡng đúng hạn.", why: "Vận hành an toàn, trung thực và giữ gìn phương tiện tốt." },
]

/** Hạng (cập nhật 14/10): Xuất sắc · Tốt · Đạt · Cần cải thiện · Rủi ro · Không đủ điều kiện xếp hạng */
export type Rank = "Xuất sắc" | "Tốt" | "Đạt" | "Cần cải thiện" | "Rủi ro" | "Không đủ điều kiện xếp hạng"
export interface Persona {
  id: number; name: string; nick: string; rank: Rank; enough: boolean
  /** Persona quản trị (6 nhóm, cột F — ô gộp trong file) */
  group: string
  score: Record<GroupKey, number>; gate: { safety: number; honesty: number }
  behavior: string; traits: string[]
}
/** 6 persona quản trị theo cột F (ô gộp): 1–2 Ngôi sao · 3 Tiêu chuẩn · 5–6 Năng suất cao · 4,8 Tiềm năng · 7 Chọn lọc · 9 Rủi ro · 10–12 Không đủ ĐK */
const GROUP6: Record<number, string> = { 1: "Ngôi sao", 2: "Ngôi sao", 3: "Tài xế tiêu chuẩn", 5: "Năng suất cao, cần cải thiện chất lượng", 6: "Năng suất cao, cần cải thiện chất lượng", 4: "Tiềm năng chưa khai thác", 8: "Tiềm năng chưa khai thác", 7: "Chọn lọc cuốc, giờ", 9: "Rủi ro", 10: "Không đủ điều kiện", 11: "Không đủ điều kiện", 12: "Không đủ điều kiện" }
const P = (id: number, name: string, nick: string, rank: Rank, s: number[], gate: [number, number], enough: boolean, behavior: string, traits: string[]): Persona =>
  ({ id, name, nick, rank, enough, group: GROUP6[id], score: { ns: s[0], ut: s[1], tt: s[2], cn: s[3], kl: s[4] }, gate: { safety: gate[0], honesty: gate[1] }, behavior, traits })

export const PERSONAS: Persona[] = [
  P(1, "Tài xế toàn diện", "Ngôi sao", "Xuất sắc", [93.1, 96.9, 97.3, 97, 85.1], [96.9, 100], true,
    "Hiệu quả vận hành và chất lượng phục vụ đều nổi bật.",
    ["Chạy đều, biết chọn giờ và khu vực có nhu cầu cao nên ít phải chờ cuốc", "Nhận và hoàn thành cuốc tốt, đón khách đúng giờ, lái êm, giữ xe sạch", "Chủ động ra khu vực thiếu xe khi nhu cầu tăng"]),
  P(2, "Tài xế ổn định, đáng tin", "Trụ cột", "Tốt", [77.4, 96.9, 97.3, 97, 85.1], [96.9, 100], true,
    "Không nhất thiết chạy nhiều nhất nhưng giữ phong độ rất ổn định.",
    ["Lên app đều, giữ đúng lịch và ít hủy cuốc", "Phục vụ khách tốt, ít phát sinh khiếu nại", "Điểm cần cải thiện chủ yếu là tăng thêm năng suất để lên nhóm cao hơn"]),
  P(3, "Tài xế đạt chuẩn", "Cân bằng", "Đạt", [66.3, 82.9, 81, 83.9, 72.2], [74.4, 96], true,
    "Đáp ứng tương đối đầy đủ các yêu cầu nhưng chưa có điểm mạnh nổi bật.",
    ["Chạy và phục vụ ở mức ổn trong điều kiện bình thường", "Năng suất dễ giảm vào những ngày ít nhu cầu hoặc ít cuốc", "Có nền tảng tốt, cần cải thiện thêm một vài mặt để tạo khác biệt"]),
  P(4, "Tài xế phục vụ tốt", "Tận tâm", "Cần cải thiện", [26.6, 90.2, 94.6, 61.5, 82.9], [92.9, 99], true,
    "Rất chú trọng trải nghiệm khách nhưng chưa khai thác tốt thời gian online.",
    ["Đón khách đúng giờ, lái cẩn thận, giữ xe sạch và ít khiếu nại", "Có xu hướng chờ lâu hoặc chưa biết chọn giờ, khu vực có nhiều nhu cầu", "Thế mạnh là chất lượng phục vụ; điểm cần cải thiện là hiệu quả khai thác"]),
  P(5, "Tài xế chạy tốt, cần an toàn hơn", "Máu chạy", "Cần cải thiện", [87.5, 71.1, 61, 87.7, 51.8], [45, 82], true,
    "Tinh thần chạy cao nhưng đôi khi quá ưu tiên số cuốc và tốc độ.",
    ["Chạy nhiều, nhận cuốc tốt, sẵn sàng vào khu vực thiếu xe", "Có xu hướng chạy nhanh, phanh gấp hoặc xử lý vội để kịp cuốc", "Cần giữ năng suất nhưng thay đổi cách lái để giảm rủi ro"]),
  P(6, "Tài xế chăm chạy, cần giữ chất lượng", "Chạy khỏe", "Cần cải thiện", [93.1, 79.9, 55, 77.1, 73.6], [74.4, 100], true,
    "Năng suất rất tốt nhưng chất lượng phục vụ chưa theo kịp cường độ chạy.",
    ["Cắm nhiều giờ và hoàn thành nhiều cuốc", "Khi chạy dồn dập dễ vội vàng, ít chú ý đến trải nghiệm khách hoặc tình trạng xe", "Cần cân bằng giữa số cuốc và chất lượng mỗi chuyến"]),
  P(7, "Tài xế chọn cuốc, chọn giờ", "Kén cuốc", "Cần cải thiện", [77.4, 62.5, 76.5, 46.3, 82.6], [96.9, 100], true,
    "Khá chủ động chọn chuyến nhưng mức hỗ trợ hệ thống chưa cao.",
    ["Thường ưu tiên cuốc thuận tiện, dễ chạy hoặc có thu nhập tốt", "Có xu hướng bỏ cuốc ngắn, cuốc xa hoặc khu vực không thuận lợi", "Cuốc đã nhận xử lý ổn, nhưng độ sẵn sàng khi hệ thống cần còn thấp"]),
  P(8, "Tài xế ngại giờ khó, vùng khó", "Ngại khó", "Cần cải thiện", [66, 87, 97.3, 46.3, 85.1], [96.9, 100], true,
    "Ý thức phục vụ tốt nhưng chưa chủ động phủ thời điểm và khu vực khó.",
    ["Phục vụ khách tốt, lái xe an toàn và tuân thủ tốt", "Thường tránh giờ cao điểm hoặc khu vực đang thiếu xe", "Chỉ cần phủ thêm giờ và vùng thiếu cung là có thể nâng hạng đáng kể"]),
  P(9, "Tài xế có rủi ro an toàn", "Chạy ẩu", "Rủi ro", [93.1, 79.9, 76.5, 97, 47.9], [20.2, 100], true,
    "Năng suất tốt nhưng cách lái đang tạo rủi ro cao cho khách và hệ thống.",
    ["Chạy nhiều và phủ khu vực tốt nhưng thường có hành vi lái thiếu an toàn", "Có thể vượt tốc độ, phanh gấp, ôm cua nhanh hoặc xử lý vội để kịp cuốc", "Cần khắc phục an toàn trước khi tiếp tục thúc đẩy năng suất"]),
  P(10, "Tài xế có dấu hiệu bất thường", "Bất thường", "Rủi ro", [66, 79.9, 76.5, 77.1, 50.1], [74.4, 33], true,
    "Chỉ số vận hành bình thường nhưng có dấu hiệu cần kiểm tra thêm.",
    ["Có thể liên quan đến cách dùng chương trình thưởng, khuyến mại hoặc hệ thống", "Chưa kết luận là vi phạm khi chưa xác minh đầy đủ", "Quyền lợi liên quan tạm giữ trong thời gian xác minh"]),
  P(11, "Tài xế vi phạm nghiêm trọng", "Vi phạm", "Không đủ điều kiện xếp hạng", [66, 79.9, 76.5, 77.1, 38.6], [74.4, 0], true,
    "Đã phát sinh vi phạm nghiêm trọng về trung thực hoặc tuân thủ.",
    ["Vi phạm ở mức không thể bù bằng năng suất hay chất lượng phục vụ", "Xử lý theo quy định trước khi tiếp tục xét hạng", "Chỉ xem xét hoạt động trở lại khi đáp ứng đầy đủ điều kiện"]),
  P(12, "Tài xế mới, chưa đủ dữ liệu", "Mới chạy", "Không đủ điều kiện xếp hạng", [66, 79.9, 82.5, 77.1, 82.6], [96.9, 100], false,
    "Mới tham gia nên chưa đủ dữ liệu để đánh giá toàn diện.",
    ["Một số tín hiệu ban đầu tốt nhưng chưa đủ thời gian và số chuyến để kết luận", "Giai đoạn đầu ưu tiên làm quen vận hành, giữ an toàn và chất lượng phục vụ", "Khi tích lũy đủ dữ liệu sẽ chính thức xét hạng"]),
]

/** 4 nhóm theo file, cao → thấp. "Cần cải thiện" là nhóm dưới chuẩn, vẫn có quyền lợi nền (ma trận 03/10) */
export const RANKS: { rank: Rank; tier: number; persona: string }[] = [
  { rank: "Xuất sắc", tier: 4, persona: "Tài xế toàn diện" },
  { rank: "Tốt", tier: 3, persona: "Tài xế ổn định, đáng tin" },
  { rank: "Đạt", tier: 2, persona: "Tài xế đạt chuẩn" },
  { rank: "Cần cải thiện", tier: 1, persona: "Tài xế cần cải thiện một vài mặt" },
]
/** Các mốc hạng thành viên thật sự (hiện làm tab/huy hiệu): Đạt · Tốt · Xuất sắc */
/** 4 hạng hiển thị: Cần cải thiện · Đạt · Tốt · Xuất sắc */
export const TIERS = RANKS.filter((r) => r.tier >= 1)
export const rankTier = (r: Rank) => RANKS.find((x) => x.rank === r)?.tier ?? 0
/** Chân dung mặc định theo tier D0..D4 (dùng khi không có ?persona=) */
export const DEFAULT_PERSONA: Record<number, number> = { 4: 1, 3: 2, 2: 3, 1: 4, 0: 12 }
export const personaOf = (tier: number, id: string | null) => PERSONAS.find((p) => p.id === Number(id)) ?? PERSONAS.find((p) => p.id === DEFAULT_PERSONA[tier])!

/** Điểm tổng minh hoạ = trung bình 5 nhóm (file KHÔNG có điểm tổng) */
export const avgScore = (p: Persona) => Math.round((p.score.ns + p.score.ut + p.score.tt + p.score.cn + p.score.kl) / 5)
/** Ngưỡng hạng MINH HOẠ theo điểm trung bình (file không có ngưỡng) — tier 1..4 */
export const RANK_FLOOR = [0, 50, 65, 80, 90]
