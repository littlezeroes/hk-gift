export const feedbackStates = {
  "vneid-waiting": {
    title: "Đang chờ xác nhận\ntrên VNeID", description: "Bạn chưa hoàn tất việc chia sẻ thông tin trên VNeID. Vui lòng quay lại VNeID và xác nhận để hoàn tất xác thực tài khoản.", primary: "Label", secondary: "Label", primaryHref: "/driver-care/fidelity/reference?state=vneid-1", secondaryHref: "/driver-care/fidelity/method?state=vneid&legacy=true", art: "waiting",
  },
  "bank-processing": {
    title: "Yêu cầu liên kết ngân hàng đang được xử lý!",
    description: "Ngân hàng đang xác minh thẻ của bạn, kết quả sẽ được cập nhật trong tối đa 1 giờ.",
    primary: "Đóng", primaryHref: "/driver-care/home", art: "processing",
  },
  "nfc-fail": {
    title: "Không thể đọc thông tin từ CCCD",
    description: "NFC chưa thể đọc thông tin từ CCCD của bạn. Bạn có thể thử lại hoặc chuyển sang xác thực bằng VNeID.",
    primary: "Dùng VNeID", secondary: "Thử lại", primaryHref: "/driver-care/fidelity/method?state=vneid", secondaryHref: "/driver-care/activate/nfc", art: "warning",
  },
  "share-declined": {
    title: "Bạn chưa đồng ý chia sẻ thông tin",
    description: "VinPay cần thông tin hiển thị trên VNeID để xác thực. Vui lòng đồng ý chia sẻ hoặc sử dụng CCCD gắn chip.",
    primary: "Mở VNIED và thử lại", secondary: "Dùng CCCD gắn chip", primaryHref: "/driver-care/fidelity/method?state=vneid", secondaryHref: "/driver-care/fidelity/method?state=nfc", art: "warning",
  },
  "identity-mismatch": {
    title: "Thông tin chưa khớp dữ liệu định danh",
    description: "Thông tin bạn cung cấp chưa khớp với Cơ sở dữ liệu dân cư quốc gia (VNEID). Vui lòng nhập lại hoặc quét mã QR trên thẻ để xác thực chính xác hơn.",
    primary: "Nhập lại CCCD", secondary: "Quét QR", primaryHref: "/driver-care/fidelity/cccd?state=empty", secondaryHref: "/driver-care/activate/front", art: "warning",
  },
  "vneid-unavailable-nfc": {
    title: "Dịch vụ VNeID đang bảo trì hoặc tạm thời không\u2028khả dụng",
    description: "Dịch vụ xác thực VNeID hiện đang tạm thời gián đoạn. Vui lòng sử dụng CCCD gắn chip để tiếp tục xác thực.",
    primary: "Dùng CCCD gắn chip", primaryHref: "/driver-care/fidelity/method?state=nfc", art: "unavailable",
  },
  "vneid-unavailable": {
    title: "Dịch vụ VNeID đang bảo trì hoặc tạm thời không\u2028khả dụng",
    description: " Vui lòng đăng nhập trên thiết bị khác có hỗ trợ NFC để xác thực hoặc thử lại sau.",
    primary: "Về trang chủ", primaryHref: "/driver-care/home", art: "unavailable",
  },
  "vneid-level2": {
    title: "Bạn cần định danh VNeID mức 2",
    description: "Vui lòng cập nhật định danh mức 2 trên VNeID hoặc đăng nhập trên thiết bị khác có hỗ trợ NFC để xác thực.",
    primary: "Đã hiểu", primaryHref: "/driver-care/home", art: "warning",
  },
  "login-confirm": {
    title: "Xác nhận đăng nhập",
    description: "Để bảo vệ tài khoản VinPay, bạn cần xác nhận đây là bạn bằng khuôn mặt trước khi tiếp tục.",
    primary: "Tiếp tục xác thực", primaryHref: "/driver-care/activate/face", art: "login",
  },
} satisfies Record<string, { title: string; description: string; primary: string; secondary?: string; primaryHref: string; secondaryHref?: string; art: string }>

export type FeedbackKey = keyof typeof feedbackStates
