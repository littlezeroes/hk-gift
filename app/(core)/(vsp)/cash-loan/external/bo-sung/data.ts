/*
 * Dữ liệu demo cho section "Bổ sung thông tin" (Figma B59vkwL2oTi5tjhBfNij3p · 64:214747).
 * Danh sách lấy theo các sheet trong Figma; Tỉnh/Phường trong Figma để placeholder {{Tỉnh / Thành phố}}
 * nên dùng danh sách 34 tỉnh/thành (mô hình 2 cấp, sau 07/2025) + vài phường mẫu.
 */

export interface Option {
  value: string
  label: string
  sublabel?: string
  logo?: string
}

const opt = (label: string): Option => ({ value: label, label })

/** Sheet "Nghề nghiệp" — 64:214887 */
export const OCCUPATIONS = [
  "Công chức nhà nước",
  "Công nhân",
  "Nhân viên công ty",
  "Kinh doanh tự do",
  "Sinh viên",
  "Hưu trí",
  "Khác",
].map(opt)

/** Sheet "Chức vụ" — 64:214999 */
export const POSITIONS = ["Quản lý cấp cao", "Trưởng phòng/Giám sát", "Nhân viên", "Thực tập sinh/Khác"].map(opt)

/** Sheet "Mục đích vay" — 64:214888 */
export const PURPOSES = [
  "Mua phương tiện đi lại",
  "Mua đồ dùng, trang thiết bị gia đình",
  "Chi phí học tập",
  "Chi phí khám, chữa bệnh",
  "Chi phí du lịch, văn hóa",
  "Chi phí thể dục, thể thao",
  "Chi phí sửa chữa nhà ở",
].map(opt)

/** Sheet "Mối quan hệ" — 64:214749 */
export const RELATIONS = ["Bố/Mẹ", "Vợ/Chồng", "Anh/Chị/Em", "Bạn bè/Đồng nghiệp"].map(opt)

/** Phương thức giải ngân — Figma chỉ hiện 2 giá trị: "Ngân hàng" và "V-Smart" (đổi tên thương hiệu thành VinPay) */
export const METHODS = ["Ngân hàng", "Ví VinPay"].map(opt)

const LOGO = "/cash-loan/external/bo-sung"

/** Sheet "Ngân hàng" — 64:215163 (logo tải từ Figma, ngân hàng chưa có logo dùng ảnh placeholder của Figma) */
export const BANKS: Option[] = [
  { value: "ABBANK", label: "ABBANK", sublabel: "NH TMCP An Bình", logo: `${LOGO}/bank-abbank.png` },
  { value: "Techcombank", label: "Techcombank", sublabel: "NH TMCP Kỹ Thương Việt Nam", logo: `${LOGO}/bank-techcombank.png` },
  { value: "ABC", label: "ABC", sublabel: "NH Nông Nghiệp Trung Quốc", logo: `${LOGO}/bank-abc.png` },
  { value: "ACB", label: "ACB", sublabel: "NH TMCP Á Châu", logo: `${LOGO}/bank-placeholder.png` },
  { value: "AGRIBANK", label: "AGRIBANK", sublabel: "NH Nông nghiệp và Phát triển Nông thôn", logo: `${LOGO}/bank-placeholder.png` },
  { value: "ANZ", label: "ANZ", sublabel: "NH ANZ Việt Nam", logo: `${LOGO}/bank-placeholder.png` },
  { value: "BIDV", label: "BIDV", sublabel: "NH TMCP Đầu tư và Phát triển Việt Nam", logo: `${LOGO}/bank-placeholder.png` },
  { value: "MB", label: "MB", sublabel: "NH TMCP Quân Đội", logo: `${LOGO}/bank-placeholder.png` },
  { value: "Vietcombank", label: "Vietcombank", sublabel: "NH TMCP Ngoại Thương Việt Nam", logo: `${LOGO}/bank-placeholder.png` },
  { value: "VietinBank", label: "VietinBank", sublabel: "NH TMCP Công Thương Việt Nam", logo: `${LOGO}/bank-placeholder.png` },
]

export const PROVINCES = [
  "Hà Nội", "Hồ Chí Minh", "Hải Phòng", "Đà Nẵng", "Cần Thơ", "Huế", "An Giang", "Bắc Ninh", "Cà Mau",
  "Cao Bằng", "Đắk Lắk", "Điện Biên", "Đồng Nai", "Đồng Tháp", "Gia Lai", "Hà Tĩnh", "Hưng Yên",
  "Khánh Hòa", "Lai Châu", "Lâm Đồng", "Lạng Sơn", "Lào Cai", "Nghệ An", "Ninh Bình", "Phú Thọ",
  "Quảng Ngãi", "Quảng Ninh", "Quảng Trị", "Sơn La", "Tây Ninh", "Thái Nguyên", "Thanh Hóa",
  "Tuyên Quang", "Vĩnh Long",
].map(opt)

const WARDS: Record<string, string[]> = {
  "Hồ Chí Minh": ["Phường 17", "Phường Sài Gòn", "Phường Tân Định", "Phường Bến Thành", "Phường Bàn Cờ", "Phường Xuân Hòa", "Phường Phú Nhuận", "Phường Đức Nhuận", "Phường Cầu Kiệu", "Phường Gia Định"],
  "Hà Nội": ["Phường Hoàn Kiếm", "Phường Cửa Nam", "Phường Ba Đình", "Phường Ngọc Hà", "Phường Giảng Võ", "Phường Đống Đa", "Phường Cầu Giấy", "Phường Tây Hồ", "Xã Sóc Sơn"],
  "Đà Nẵng": ["Phường Hải Châu", "Phường Hòa Cường", "Phường Thanh Khê", "Phường Sơn Trà", "Phường Ngũ Hành Sơn", "Xã Hòa Vang"],
}

export function wardsOf(province: string): Option[] {
  return (WARDS[province] ?? ["Phường Trung tâm", "Phường Bắc", "Phường Nam", "Xã Đông", "Xã Tây"]).map(opt)
}

/** Địa chỉ thường trú lấy từ CCCD (eKYC) */
export const PERMANENT_ADDRESS = "24 Nguyễn Văn Trỗi, Phường 17, Quận 1, TP. Hồ Chí Minh"

/** "[Section] Thông tin khoản vay" — 64:214884 */
export const LOAN = {
  summary: "12.000.000đ • 6 tháng",
  rows: [
    { label: "Lãi suất (2,7%/tháng)", value: "1.996.800đ" },
    { label: "Tạm tính phải trả mỗi tháng", value: "2.342.800đ" },
    { label: "Ngày bắt đầu trả", value: "12/08/2026" },
    { label: "Tổng dự kiến phải trả", value: "14.056.800đ" },
  ],
}

/** Bỏ dấu để tìm kiếm không phân biệt dấu ("ho chi minh" khớp "Hồ Chí Minh") */
export function normalize(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim()
}
