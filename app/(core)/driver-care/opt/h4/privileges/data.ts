export type OfflinePrivilege = {
  id: string
  title: string
  /** File trong public/driver-care/visuals/privileges-v3/<icon>.webp (gen 22/10, nền mint 4:3) */
  icon: "wash" | "maintenance" | "shopping"
  /** Dòng ngắn trên card Trang chủ */
  meta: string
  summary: string
  /** Quyền lợi theo loại xe (tờ trình duyệt 12/10/2026).
   * value: giá trị quyền lợi (số tiền hoặc % giảm). Không bắt buộc: Biz chưa cung cấp thì bỏ trống, UI tự ẩn. */
  benefits: { vehicle: "2W" | "4W"; text: string; value?: string }[]
  /** Hạn sử dụng (Confluence 15/10: hiển thị trên list + detail) */
  expires?: string
  steps: { title: string; description: string }[]
  conditions: string[]
  places: { name: string; type: string; address: string; instruction: string }[]
}

// Nội dung theo tờ trình duyệt 12/10/2026. Điểm áp dụng và value là dữ liệu mẫu; chưa nối danh bạ đối tác thật.
// Mua sắm 4W cố ý không có value để xem trạng thái ẩn.
export const OFFLINE_PRIVILEGES: OfflinePrivilege[] = [
  {
    id: "rua-xe",
    title: "Rửa xe, chăm sóc xe",
    icon: "wash",
    expires: "31/12/2026",
    meta: "Điểm rửa xe liên kết",
    summary: "Giữ xe sạch và đúng tiêu chuẩn dịch vụ với ưu đãi tại các điểm rửa, chăm sóc xe liên kết.",
    benefits: [
      { vehicle: "2W", text: "Voucher rửa/vệ sinh xe tại điểm liên kết; tần suất linh hoạt, giá trị thấp.", value: "Giảm 20.000đ/lượt" },
      { vehicle: "4W", text: "Ưu tiên lượt rửa xe/chăm sóc nội–ngoại thất định kỳ để duy trì tiêu chuẩn dịch vụ; giá trị/lượt và yêu cầu chất lượng cao hơn.", value: "Giảm 50.000đ/lượt" },
    ],
    steps: [
      { title: "Chọn điểm liên kết", description: "Xem điểm rửa xe gần bạn và loại xe được tiếp nhận." },
      { title: "Xuất trình mã", description: "Đưa mã QR trong ứng dụng cho nhân viên trước khi làm dịch vụ." },
      { title: "Kiểm tra sau dịch vụ", description: "Xác nhận hạng mục đã làm và ký nhận nếu điểm yêu cầu." },
    ],
    conditions: ["Số lượt và giá trị voucher theo loại xe và theo kỳ.", "Chỉ áp dụng tại điểm liên kết đang tham gia chương trình.", "Không quy đổi thành tiền mặt."],
    places: [
      { name: "Điểm rửa xe đối tác 01", type: "Rửa xe 2W và 4W", address: "12 Nguyễn Văn Linh, Q.7, TP.HCM", instruction: "Đưa mã QR tại quầy, chọn gói rửa trong danh sách áp dụng." },
      { name: "Điểm rửa xe đối tác 02", type: "Chăm sóc nội thất 4W", address: "45 Trần Duy Hưng, Cầu Giấy, Hà Nội", instruction: "Đặt lịch trước qua nhân viên; mang theo mã QR khi đến." },
      { name: "Điểm rửa xe đối tác 03", type: "Vệ sinh nhanh 2W", address: "88 Phạm Văn Đồng, Thủ Đức, TP.HCM", instruction: "Xếp hàng tại làn dành cho bác tài, quét mã khi tới lượt." },
    ],
  },
  {
    id: "bao-duong",
    title: "Bảo dưỡng, phụ tùng, lốp",
    icon: "maintenance",
    expires: "31/12/2026",
    meta: "Gara, cửa hàng phụ tùng",
    summary: "Giảm chi phí bảo dưỡng và thay thế phụ tùng hao mòn tại gara, cửa hàng đối tác.",
    benefits: [
      { vehicle: "2W", text: "Voucher tần suất cao do trọng tâm chi phí đặc thù 2W: lốp, phanh, dầu/bảo dưỡng, pin/ắc quy và phụ tùng hao mòn nhanh.", value: "Giảm 10%" },
      { vehicle: "4W", text: "Gói dịch vụ/voucher hạn mức cao do trọng tâm chi phí 4W: bảo dưỡng định kỳ, lốp, phanh và phụ tùng giá trị lớn; tần suất thấp hơn.", value: "Giảm đến 500.000đ" },
    ],
    steps: [
      { title: "Chọn gara đối tác", description: "Xem danh sách gara và hạng mục được áp dụng." },
      { title: "Báo giá trước", description: "Nhận báo giá và xác nhận phần được ưu đãi trước khi làm." },
      { title: "Xuất trình mã", description: "Đưa mã QR để gara ghi nhận quyền lợi khi thanh toán." },
    ],
    conditions: ["Hạn mức và tần suất voucher theo loại xe và theo kỳ.", "Chỉ áp dụng cho hạng mục trong danh sách của từng gara.", "Phụ tùng thay thế theo tiêu chuẩn của đối tác."],
    places: [
      { name: "Gara đối tác 01", type: "Bảo dưỡng 2W", address: "210 Cộng Hòa, Tân Bình, TP.HCM", instruction: "Đưa mã QR khi tiếp nhận xe; xác nhận hạng mục trước khi làm." },
      { name: "Gara đối tác 02", type: "Lốp và phanh 4W", address: "19 Lê Văn Lương, Thanh Xuân, Hà Nội", instruction: "Đặt lịch trước; mang mã QR và giấy tờ xe khi đến." },
      { name: "Cửa hàng phụ tùng đối tác", type: "Phụ tùng và ắc quy", address: "7 Điện Biên Phủ, Bình Thạnh, TP.HCM", instruction: "Quét mã tại quầy để áp dụng ưu đãi cho phụ tùng trong danh sách." },
    ],
  },
  {
    id: "mua-sam-an-uong",
    title: "Mua sắm, ăn uống",
    icon: "shopping",
    expires: "31/12/2026",
    meta: "Cửa hàng, quán ăn đối tác",
    summary: "Ưu đãi cho bữa ăn, nhu yếu phẩm và mua sắm cho bạn và gia đình tại đối tác tham gia.",
    benefits: [
      { vehicle: "2W", text: "Voucher ăn uống, nhu yếu phẩm tại điểm liên kết; tần suất cao, giá trị/lần thấp.", value: "Giảm 15%" },
      { vehicle: "4W", text: "Ưu tiên mua sắm, ăn uống và nhu cầu gia đình; giá trị quyền lợi/lần có thể cao hơn và mở rộng cho người thân." },
    ],
    steps: [
      { title: "Chọn điểm đối tác", description: "Xem cửa hàng, quán ăn đang áp dụng gần bạn." },
      { title: "Xuất trình mã", description: "Đưa mã QR tại quầy trước khi thanh toán." },
      { title: "Nhận ưu đãi", description: "Ưu đãi trừ trực tiếp vào hóa đơn theo điều kiện của điểm." },
    ],
    conditions: ["Giá trị và số lần dùng theo loại xe và theo kỳ.", "Quyền lợi mở rộng cho người thân áp dụng theo điểm.", "Không gộp với chương trình khác trừ khi đối tác cho phép."],
    places: [
      { name: "Cửa hàng tiện lợi đối tác", type: "Nhu yếu phẩm", address: "33 Nguyễn Trãi, Q.1, TP.HCM", instruction: "Quét mã tại quầy thu ngân trước khi thanh toán." },
      { name: "Quán ăn đối tác", type: "Ăn uống", address: "102 Xuân Thủy, Cầu Giấy, Hà Nội", instruction: "Báo nhân viên bạn là bác tài và đưa mã QR khi gọi món." },
      { name: "Siêu thị đối tác", type: "Mua sắm gia đình", address: "Vincom Mega Mall, Vinhomes Grand Park, TP.HCM", instruction: "Đưa mã QR tại quầy; ưu đãi cho người thân áp dụng khi đi cùng." },
    ],
  },
]

export const offlinePrivilege = (id: string) => OFFLINE_PRIVILEGES.find(item => item.id === id)
export const offlinePrivilegePath = (id: string) => `/driver-care/opt/h4/privileges/${id}`

/** Ảnh dùng chung cho thumbnail Home và hero màn chi tiết (gen 20/10, cùng style thẻ voucher: tài xế GSM) */
export const privilegeScene = (id: string) => `/driver-care/visuals/partner/${id}.webp`
