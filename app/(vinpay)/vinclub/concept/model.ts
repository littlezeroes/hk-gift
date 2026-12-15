export type View = "home" | "discover" | "search" | "collection" | "experience" | "booking" | "booking-result" | "together" | "plan" | "chat" | "poll" | "split" | "value" | "points" | "benefits" | "benefit" | "redeem" | "voucher" | "payment" | "pay-review" | "pay-result" | "member" | "tier" | "brands" | "activity" | "care" | "gift" | "support" | "case" | "world" | "appointment" | "appointment-result" | "welcome" | "phone" | "otp" | "profile"
export type SectionKey = "home" | "discover" | "together" | "value" | "member"
export type Scenario = "ready" | "loading" | "empty" | "error" | "offline" | "pending" | "success"
export interface JourneyInfo { name: string; views: View[]; purpose: string }
export interface Message { id: number; name: string; text: string; mine?: boolean }
export interface Entry { id: string; title: string; detail: string; amount?: string; type: "point" | "booking" | "payment" | "appointment" | "care"; date: string }
export interface PaymentReceipt { amount: number; points: number; source: "wallet" | "bank" }
export interface ConceptState {
  points: number; money: number; voucher: "none" | "ready" | "used";
  booking: "none" | "pending" | "confirmed" | "failed";
  payment: "none" | "pending" | "confirmed" | "failed";
  appointment: "none" | "pending" | "confirmed";
  preferences: boolean[];
  gift: boolean; caseOpen: boolean; vote: string; split: boolean;
  nights: number; guests: number; planName: string; memberName: string;
  linkedBrands: string[];
  pendingPayment: PaymentReceipt | null;
  paymentReceipt: PaymentReceipt | null;
  bookingInfo: { start: number; nights: number; guests: number } | null;
  appointmentInfo: { topic: string; slot: string } | null;
  supportInfo: { topic: string; note: string } | null;
  messages: Message[]; entries: Entry[]; seen: string[];
}
export const initial: ConceptState = {
  points: 2480, money: 1200000, voucher: "none", booking: "none", payment: "none", appointment: "none",
  preferences: [true,true,true], gift: false, caseOpen: false, vote: "", split: false, nights: 2, guests: 4,
  planName: "Một kỳ nghỉ, cả nhà bên nhau", memberName: "Linh", seen: [],
  linkedBrands: ["Vinpearl", "Green SM"], pendingPayment: null, paymentReceipt: null, bookingInfo: null, appointmentInfo: null, supportInfo: null,
  messages: [{ id: 1, name: "Minh", text: "Cuối tuần mình cho cả nhà đi biển nhé?" }, { id: 2, name: "Hà", text: "Mình thích một nơi có nhiều hoạt động cho hai bé." }],
  entries: [{ id: "initial", title: "Điểm từ những trải nghiệm của bạn", detail: "Số dư đầu kỳ", amount: "+2.480 VPoint", type: "point", date: "15/10 · 09:00" }],
}
export const stayPrice = 1800000
export const pointCost = 500
export const paymentAmount = 320000
export const currency = (v: number) => new Intl.NumberFormat("vi-VN").format(v) + " ₫"
export const number = (v: number) => new Intl.NumberFormat("vi-VN").format(v)
export const titles: Record<View, string> = {
  home: "VinClub", discover: "Khám phá", search: "Bạn đang tìm điều gì?", collection: "Những khoảng nghỉ đáng nhớ", experience: "Một kỳ nghỉ bên nhau", booking: "Kỳ nghỉ của bạn", "booking-result": "Đặt chỗ của bạn",
  together: "Cùng nhau", plan: "Kế hoạch của cả nhà", chat: "Nhà mình đi đâu?", poll: "Cả nhà cùng chọn", split: "Chia sẻ khoản chi",
  value: "Giá trị của bạn", points: "VPoint", benefits: "Quyền lợi dành cho bạn", benefit: "Một bữa tối trọn vẹn", redeem: "Đổi quyền lợi", voucher: "Voucher của bạn",
  payment: "Thanh toán", "pay-review": "Kiểm tra thanh toán", "pay-result": "Kết quả thanh toán", member: "Hội viên", tier: "Giá trị của sự gắn bó", brands: "Kết nối thương hiệu", activity: "Hoạt động", care: "VinCare", gift: "Một điều riêng dành cho bạn", support: "Mình cùng giải quyết nhé", case: "Yêu cầu hỗ trợ", world: "Một góc thế giới của bạn", appointment: "Trải nghiệm trước khi chọn", "appointment-result": "Lịch trải nghiệm", welcome: "Chào mừng đến VinClub", phone: "Bắt đầu hành trình", otp: "Xác nhận số điện thoại", profile: "Thông tin của bạn",
}
export const groups: { key: SectionKey; title: string; views: View[] }[] = [
  { key: "home", title: "01 · Trang chủ & gia nhập", views: ["home", "welcome", "phone", "otp", "search", "activity"] },
  { key: "discover", title: "02 · Khám phá & trải nghiệm", views: ["discover", "collection", "experience", "booking", "booking-result", "world", "appointment", "appointment-result"] },
  { key: "together", title: "03 · Cùng nhau", views: ["together", "plan", "chat", "poll", "split"] },
  { key: "value", title: "04 · Giá trị", views: ["value", "points", "benefits", "benefit", "redeem", "voucher", "payment", "pay-review", "pay-result"] },
  { key: "member", title: "05 · Hội viên & chăm sóc", views: ["member", "tier", "brands", "care", "gift", "support", "case", "profile"] },
]
export const journeys: JourneyInfo[] = [
  { name: "Từ quyền lợi tới giá trị thực", views: ["home", "benefits", "benefit", "redeem", "voucher", "activity"], purpose: "Thấy điều phù hợp, hiểu cách dùng, đổi điểm và sử dụng tại điểm bán." },
  { name: "Một kỳ nghỉ, cả nhà cùng chọn", views: ["discover", "collection", "experience", "plan", "chat", "poll", "booking", "booking-result", "split"], purpose: "Khám phá → cùng quyết định → đặt dịch vụ → chia khoản chi có sự đồng ý." },
  { name: "Khám phá số, gặp trải nghiệm thật", views: ["world", "appointment", "appointment-result", "activity"], purpose: "Mô hình 3D là điểm vào để tìm hiểu và đặt lịch, có đường 2D tương đương." },
  { name: "Thanh toán, được ghi nhận", views: ["value", "payment", "pay-review", "pay-result", "points", "activity"], purpose: "Nhận diện merchant, hiểu nguồn tiền/điểm, theo dõi trạng thái và tra soát." },
  { name: "Được chăm sóc xuyên suốt", views: ["member", "care", "gift", "support", "case"], purpose: "Nhận quà phù hợp; khi gặp vấn đề giữ đủ ngữ cảnh để được hỗ trợ." },
]
export const viewContracts: Record<View, { job: string; data: string; edge: string; source: string }> = Object.fromEntries(groups.flatMap(g => g.views).map(view => [view, {
  job: titles[view], data: "Fixture thiết kế, tách khỏi hệ thống và chính sách thương mại thật.", edge: "Loading, thiếu dữ liệu, lỗi và đường quay lại; các state nghiệp vụ có kiểm tra riêng.", source: "Excel B0–B3, audit, reference board và source Figma",
}])) as Record<View, { job: string; data: string; edge: string; source: string }>
Object.assign(viewContracts, {
  home: { job: "Nhìn ra giá trị cá nhân và tiếp tục việc đang làm, không phải duyệt một lưới thương hiệu.", data: "Context, quyền lợi, kế hoạch, hoạt động và hội viên.", edge: "Khách mới chưa có dữ liệu; dùng nhu cầu tự chọn thay gợi ý giả.", source: "B0!6–8; B3!60,64,108; Audit Trang chủ" },
  world: { job: "Tìm trải nghiệm từ không gian rồi đi đến lịch hẹn hoặc sản phẩm.", data: "Mô hình khái niệm 3D theo các miền; không là sa bàn dự án được xác minh.", edge: "WebGL không hỗ trợ / reduced motion: có danh sách 2D tương đương.", source: "B3!83–88; hướng Sơn mài source Figma" },
  chat: { job: "Giữ sản phẩm và kế hoạch trong cuộc trò chuyện để cả nhóm cùng quyết định.", data: "Message, plan, poll; không chia sẻ tài chính thành viên mặc định.", edge: "Tin gửi lỗi có thử lại; AI gợi ý phải có sự đồng ý.", source: "B3!8–13,21–22; Pinterest P06 (cơ chế poll)" },
  "pay-result": { job: "Biết tiền/điểm đang ở đâu, không báo xong khi chưa được xác nhận.", data: "Ledger fixture với khóa giao dịch; không thanh toán thật.", edge: "Pending không bị trừ thêm khi nhấn lại; failure giữ nguyên nguồn.", source: "B3!42–49; Audit 1:20–23" },
  benefit: { job: "Hiểu quyền lợi, nơi áp dụng, chi phí điểm và cách dùng trước khi đổi.", data: "Issuer, merchant, eligibility, điểm và hạn là fixture minh họa.", edge: "Đổi khác sử dụng; một voucher chỉ cấp và trừ điểm một lần.", source: "B3!33–35; Audit 1:14; M01–M03" },
})

export function restore(value: string | null): ConceptState {
  try {
    const d = value ? JSON.parse(value) : null
    if (!d || d.version !== 1 || !d.state || !Number.isFinite(d.state.points) || !Number.isFinite(d.state.money) || d.state.points < 0 || d.state.money < 0 || !Array.isArray(d.state.entries) || !Array.isArray(d.state.messages)) return structuredClone(initial)
    return { ...structuredClone(initial), ...d.state }
  } catch { return structuredClone(initial) }
}

export function bookingDates(s: ConceptState){const start=s.bookingInfo?.start??(s.vote.startsWith("19")?19:12);return `${start}–${start+(s.bookingInfo?.nights??s.nights)}/12`}
