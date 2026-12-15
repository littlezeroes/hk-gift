// Illustrative program data shared with Home; not published eligibility or payout rules.
export const PROGRAMS = [
  {
    id: "month", title: "Thưởng doanh số tháng 10", sub: "Đạt 90% kế hoạch nhận thưởng, 110% nhận mức cao nhất",
    countdown: "Còn 12 ngày", progress: 72, status: "Bạn đang ở 72% kế hoạch", reward: "Đến 1.500.000đ",
    rewardLabel: "Mức thưởng tối đa", period: "01/10 – 31/10/2026", next: "Còn 18% kế hoạch để chạm mốc nhận thưởng đầu tiên.",
    milestones: [{ label: "90% kế hoạch", detail: "Bắt đầu được xét thưởng" }, { label: "110% kế hoạch", detail: "Mức thưởng cao nhất: 1.500.000đ" }],
    steps: ["Theo dõi doanh số được ghi nhận trong kỳ.", "Hoàn thành chuyến và tích lũy doanh số để đạt ít nhất 90% kế hoạch.", "Tiếp tục đến mốc 110% để được xét mức thưởng cao nhất."],
    conditions: ["Doanh số cần được ghi nhận hợp lệ trong kỳ chương trình.", "Kế hoạch cá nhân và mức thưởng ở từng mốc được xác nhận theo thông báo chính thức.", "Tuân thủ quy định an toàn, chất lượng dịch vụ và tính trung thực."],
    // Illustrative formula: bonus = income × rate of the reached plan tier, capped; needs a minimum trip count.
    calc: { plan: 30_000_000, minTrips: 300, cap: 1_500_000, tiers: [{ from: 0.9, rate: 0.03 }, { from: 1, rate: 0.04 }, { from: 1.1, rate: 0.05 }] },
  },
  {
    id: "start", title: "Thưởng khởi đầu 30 ngày", sub: "Hoàn thành số chuyến mục tiêu trong tháng đầu",
    countdown: null, progress: 0, status: "Dành cho tài xế mới", reward: "500.000đ",
    rewardLabel: "Mức thưởng tối đa", period: "30 ngày từ chuyến đầu tiên", next: "Mục tiêu số chuyến và ngày bắt đầu sẽ được cập nhật theo tài khoản của bạn.",
    milestones: [{ label: "Hoàn thành mục tiêu số chuyến", detail: "Được xét thưởng 500.000đ" }],
    steps: ["Kiểm tra bạn thuộc nhóm tài xế mới của chương trình.", "Theo dõi số chuyến hợp lệ trong 30 ngày đầu.", "Hoàn thành mục tiêu theo thông báo để được xét thưởng."],
    conditions: ["Dành cho tài xế mới đáp ứng điều kiện chương trình.", "Mốc bắt đầu và số chuyến yêu cầu được xác nhận theo thông báo chính thức.", "Chỉ ghi nhận chuyến hợp lệ; tuân thủ quy định an toàn và chất lượng dịch vụ."],
  },
  {
    id: "peak", title: "Thưởng giờ cao điểm, vùng thiếu xe", sub: "Chạy đúng giờ và khu vực được nhắc trên app",
    countdown: null, progress: 40, status: "4/10 ca cao điểm tuần này", reward: "200.000đ/tuần",
    rewardLabel: "Mức thưởng tối đa", period: "13/10 – 31/12/2026", next: "Còn 6 ca để hoàn thành mục tiêu 10 ca tuần này.",
    milestones: [{ label: "Mỗi ca đủ điều kiện", detail: "Thưởng thêm 20.000đ" }],
    steps: ["Xem thông báo về giờ cao điểm và khu vực đang cần xe.", "Có mặt đúng thời gian, khu vực và hoàn thành các chuyến được giao.", "Theo dõi số ca hợp lệ được ghi nhận trong tuần."],
    conditions: ["Chỉ áp dụng cho khung giờ và khu vực được thông báo.", "Ca và chuyến xe cần đáp ứng điều kiện ghi nhận của chương trình.", "Điều kiện cụ thể từng ca được xác nhận theo thông báo trên ứng dụng."],
  },
] as const
