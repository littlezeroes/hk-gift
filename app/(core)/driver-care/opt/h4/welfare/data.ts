// Bảo hiểm & chế độ phúc lợi (PIC: HR). Theo Confluence "Driver Care - Chốt thông tin Quyền lợi cho từng phân hạng" 15/10/2026.
// Quà Tết: điều kiện đã chốt. Bảo hiểm: nội dung minh hoạ, chờ HR chốt chính sách và hợp đồng.
export type Welfare = {
  id: "qua-tet" | "suc-khoe" | "phuong-tien"
  title: string
  sub: string
  /** sub: mô tả ngắn trên list. sections: mô tả chi tiết chính sách ở dạng text (màn detail) */
  sections: { title: string; items: string[] }[]
}

export const WELFARE: Welfare[] = [
  {
    id: "qua-tet",
    title: "Quà Tết cho Tài xế chiến",
    sub: "Quà tri ân dịp Tết dành cho bác tài gắn bó và giữ hạng tốt",
    sections: [
      { title: "Chi trả", items: ["1 lần/năm, vào dịp Tết Nguyên đán."] },
      { title: "Điều kiện nhận quà", items: [
        "Thời gian chạy trên Green SM từ 6 tháng trở lên trong 12 tháng gần nhất.",
        "Đạt và giữ hạng trong ít nhất 80% số tháng chạy trên Green SM.",
      ] },
      { title: "Cách nhận quà", items: [
        "Hệ thống tự xét điều kiện theo thời gian chạy và lịch sử hạng của bạn, bạn không cần đăng ký.",
        "Quà được chi trả theo danh sách tổng hợp trước Tết. Green SM sẽ thông báo khi danh sách được chốt.",
      ] },
    ],
  },
  {
    id: "suc-khoe",
    title: "Bảo hiểm sức khỏe, tai nạn",
    sub: "Bảo hiểm bổ sung khi ốm đau, tai nạn trong và ngoài giờ chạy xe",
    sections: [
      { title: "Quyền lợi bảo hiểm", items: [
        "Chi trả chi phí điều trị nội trú, ngoại trú do ốm đau, bệnh tật theo hạn mức của gói.",
        "Chi trả khi bị tai nạn, thương tật hoặc tử vong do tai nạn, kể cả khi đang chạy xe.",
        "Bảo lãnh viện phí tại các bệnh viện, phòng khám trong danh sách liên kết.",
      ] },
      { title: "Đối tượng áp dụng", items: [
        "Bác tài đang hoạt động trên Green SM và thuộc hạng được áp dụng.",
        "Hiệu lực bảo hiểm theo kỳ xét hạng. Khi thay đổi hạng, quyền lợi được cập nhật ở kỳ tiếp theo.",
      ] },
      { title: "Khi cần bồi thường", items: [
        "Giữ lại hóa đơn, chứng từ khám chữa bệnh hoặc biên bản tai nạn.",
        "Chọn Liên hệ hỗ trợ để gửi yêu cầu hoặc gọi hotline, nhân viên sẽ hướng dẫn hồ sơ.",
      ] },
    ],
  },
  {
    id: "phuong-tien",
    title: "Bảo hiểm phương tiện",
    sub: "Bảo vệ xe trước rủi ro va chạm, hư hỏng và mất cắp",
    sections: [
      { title: "Quyền lợi bảo hiểm", items: [
        "Chi trả chi phí sửa chữa khi xe bị va chạm, cháy nổ hoặc thiên tai.",
        "Bồi thường khi xe bị mất cắp toàn bộ theo giá trị ghi trên hợp đồng.",
        "Sửa chữa tại xưởng dịch vụ liên kết, không cần ứng trước chi phí trong hạn mức.",
      ] },
      { title: "Đối tượng áp dụng", items: [
        "Xe đang đăng ký hoạt động trên Green SM của bác tài.",
        "Mức bảo hiểm khác nhau giữa xe máy (2W) và ô tô (4W).",
      ] },
      { title: "Khi xảy ra sự cố", items: [
        "Giữ nguyên hiện trường nếu an toàn, chụp ảnh xe và khu vực xảy ra sự cố.",
        "Chọn Liên hệ hỗ trợ để báo sự cố, nhân viên sẽ hướng dẫn giám định và sửa chữa.",
      ] },
    ],
  },
]

export const welfareArt = (id: Welfare["id"]) => `/driver-care/visuals/gsm-welfare/${id}.webp`
export const welfarePath = (id: Welfare["id"]) => `/driver-care/opt/h4/welfare/${id}`
