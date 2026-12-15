export const SERVICE_INTROS = {
  advance: {
    name: "Ứng lương", title: "Chủ động chi tiêu,\nkhông chờ ngày lương",
    description: "Cần lo một khoản chi trước kỳ thanh toán? Bác tài có thể tìm hiểu cách ứng trước thu nhập đã được xác nhận.",
    benefits: [
      ["Dựa trên thu nhập của bạn", "Xem số tiền có thể ứng từ thu nhập đã được xác nhận."],
      ["Biết rõ trước khi ứng", "Kiểm tra số tiền, phí và kỳ hoàn trả trước khi xác nhận."],
      ["Chủ động kỳ hoàn trả", "Nắm rõ thời điểm khấu trừ để sắp xếp chi tiêu cho kỳ tiếp theo."],
    ],
    note: "Số tiền có thể ứng và điều kiện sử dụng phụ thuộc vào hồ sơ của bạn.",
    cta: "Xem khoản có thể ứng", next: "/driver-care/home/ung-luong/tong-quan",
  },
  loan: {
    name: "Vay nhanh", title: "Thêm lựa chọn\ncho lúc cần chi tiêu",
    description: "Từ một khoản chi trong nhà đến dự định sắp tới, cùng tìm hiểu lựa chọn vay phù hợp với bác tài.",
    benefits: [
      ["Bắt đầu từ nhu cầu thực tế", "Cân nhắc số tiền cần dùng và khoản trả phù hợp mỗi tháng."],
      ["Hiểu chi phí trước khi quyết định", "Đọc lãi suất, phí, kỳ hạn và tổng số tiền phải trả."],
      ["Bạn chủ động lựa chọn", "Chỉ xác nhận khi đã hiểu điều kiện và hợp đồng vay."],
    ],
    note: "Khoản vay cần được đối tác thẩm định. Hạng thành viên không bảo đảm khoản vay được phê duyệt.",
    cta: "Tìm hiểu trước khi vay", next: null,
  },
  saving: {
    name: "Sinh lời", title: "Dành dụm hôm nay,\nvun đắp ngày mai",
    description: "Sau những chuyến xe, khoản tiền chưa cần dùng có thể trở thành một phần trong kế hoạch tích lũy của bác tài.",
    benefits: [
      ["Dành dụm theo nhịp của bạn", "Giữ riêng khoản chi tiêu và dự phòng trước khi tham gia."],
      ["Biết rõ khoản tiền của mình", "Xem cơ chế, mức sinh lời áp dụng và rủi ro của sản phẩm."],
      ["Nắm rõ cách sử dụng tiền", "Kiểm tra điều kiện rút, thời gian xử lý và phí nếu có."],
    ],
    note: "Đọc kỹ thông tin sản phẩm và điều khoản trước khi kích hoạt.",
    cta: "Tìm hiểu và thiết lập", next: "/sinhloi/activate",
  },
  insurance: {
    name: "Bảo hiểm", title: "Thêm an tâm\ntrên mỗi hành trình",
    description: "Khám phá các gói bảo hiểm cho bác tài và chiếc xe đồng hành mỗi ngày.",
    benefits: [
      ["Chọn đúng nhu cầu", "Xem các gói đang có và chọn loại bảo hiểm phù hợp."],
      ["Hiểu mình được bảo vệ thế nào", "Đọc phạm vi bảo vệ, mức phí và trường hợp loại trừ."],
      ["Có hướng dẫn khi cần hỗ trợ", "Tìm hiểu hồ sơ và hướng dẫn yêu cầu bồi thường."],
    ],
    note: "Quyền lợi và điều kiện áp dụng theo từng sản phẩm bảo hiểm.",
    cta: "Khám phá gói bảo hiểm", next: "/insurance",
  },
} as const

export type ServiceKey = keyof typeof SERVICE_INTROS
export const servicePath = (service: ServiceKey) =>
  service === "loan" ? "/driver-care/vay-nhanh/gioi-thieu/onboarding"
    : service === "advance" ? "/driver-care/home/ung-luong/gioi-thieu" : `/driver-care/services/${service}`
