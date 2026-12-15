/* Review hub — nhóm bo-sung-1: form "Bổ sung thông tin" (tổng) + Thông tin khoản vay + Nghề nghiệp + Người liên hệ khẩn cấp. */
const B = "/driver-care/vay-nhanh/bo-sung-1"

export const ROUTES: { path: string; title: string; figma: string }[] = [
  { path: `${B}/bo-sung-thong-tin`, title: "Bổ sung thông tin — mặc định (chưa điền)", figma: "64:215996" },
  { path: `${B}/bo-sung-thong-tin?state=partial`, title: "Bổ sung thông tin — đã điền một phần", figma: "64:215406" },
  { path: `${B}/bo-sung-thong-tin?state=done`, title: "Bổ sung thông tin — đã điền đủ → Xác nhận", figma: "64:214800" },
  { path: `${B}/bo-sung-thong-tin?state=error`, title: "Bổ sung thông tin — bỏ trống, báo lỗi", figma: "64:214931" },
  { path: `${B}/bo-sung-thong-tin?state=loan-expanded`, title: "Thông tin khoản vay — mở rộng", figma: "64:214882" },
  { path: `${B}/nghe-nghiep`, title: "Nghề nghiệp — mặc định", figma: "64:214889" },
  { path: `${B}/nghe-nghiep?state=sheet-nghe-nghiep`, title: "Nghề nghiệp — sheet chọn nghề nghiệp", figma: "64:214887" },
  { path: `${B}/nghe-nghiep?state=sheet-chuc-vu`, title: "Nghề nghiệp — sheet chọn chức vụ", figma: "64:214999" },
  { path: `${B}/nghe-nghiep?state=thu-nhap-focus`, title: "Thu nhập — focus, tự thêm .000.000", figma: "64:214912" },
  { path: `${B}/nghe-nghiep?state=thu-nhap-typing`, title: "Thu nhập — đang nhập", figma: "64:214975" },
  { path: `${B}/nghe-nghiep?state=thu-nhap-filled`, title: "Thu nhập — đã nhập", figma: "64:214953" },
  { path: `${B}/nghe-nghiep?state=error`, title: "Nghề nghiệp — bỏ trống thu nhập, báo lỗi", figma: "64:214931" },
  { path: `${B}/nghe-nghiep?state=sheet-muc-dich`, title: "Nghề nghiệp — sheet mục đích vay", figma: "64:214888" },
  { path: `${B}/lien-he`, title: "Người liên hệ — mặc định", figma: "64:214750" },
  { path: `${B}/lien-he?state=ten-focus`, title: "Người liên hệ — nhập họ tên", figma: "64:214825" },
  { path: `${B}/lien-he?state=sheet-quan-he`, title: "Người liên hệ — sheet mối quan hệ", figma: "64:214749" },
  { path: `${B}/lien-he?state=sdt-focus`, title: "Người liên hệ — nhập số điện thoại", figma: "64:214851" },
  { path: `${B}/lien-he?state=danh-ba`, title: "Người liên hệ — xin quyền danh bạ", figma: "64:214881" },
  { path: `${B}/lien-he?state=error-lien-he`, title: "Người liên hệ — bỏ trống, báo lỗi", figma: "64:214775" },
  { path: `${B}/lien-he?state=filled`, title: "Người liên hệ — đã điền đủ", figma: "64:214800" },
]
