/* Review-hub route list for hop-dong (Figma mVajVpHwBLc8e54qVQQFkD), flow order. */
const B = "/driver-care/vay-nhanh/hop-dong"

export const ROUTES: { path: string; title: string; figma: string }[] = [
  { path: `${B}/chinh-sua`, title: "Kiểm tra thông tin", figma: "239:70096" },
  { path: `${B}/chinh-sua?state=sheet`, title: "Chỉnh sửa · Sheet Thông tin bổ sung", figma: "64:216010" },
  { path: `${B}/chinh-sua?state=nghe-nghiep`, title: "Chỉnh sửa · Chọn Nghề nghiệp", figma: "64:216088" },
  { path: `${B}/chinh-sua?state=chuc-vu`, title: "Chỉnh sửa · Chọn Chức vụ", figma: "64:216086" },
  { path: `${B}/chinh-sua?state=nguon-thu-nhap`, title: "Chỉnh sửa · Chọn Nguồn thu nhập", figma: "64:216087" },
  { path: `${B}/chinh-sua?state=dia-chi`, title: "Chỉnh sửa · Địa chỉ tạm trú (trống)", figma: "64:216070" },
  { path: `${B}/chinh-sua?state=dia-chi-filled`, title: "Chỉnh sửa · Địa chỉ tạm trú (đã nhập)", figma: "64:216078" },
  { path: `${B}/chinh-sua?state=sheet-filled`, title: "Chỉnh sửa · Sheet đã cập nhật", figma: "64:216058" },
  { path: `${B}/chinh-sua?state=updated`, title: "Kiểm tra thông tin (đã cập nhật)", figma: "239:70301" },
  { path: `${B}/xac-nhan`, title: "Xác nhận thông tin", figma: "64:214737" },
  { path: `${B}/ky-hop-dong`, title: "Ký hợp đồng · Đang đọc (FAB cuộn xuống)", figma: "64:214742" },
  { path: `${B}/ky-hop-dong?state=end`, title: "Ký hợp đồng · Cuối hợp đồng (bottom bar)", figma: "64:214741" },
  { path: `${B}/ky-hop-dong?state=consent`, title: "Ký hợp đồng · Đã đồng ý (CTA bật)", figma: "64:214743" },
  { path: `${B}/ky-hop-dong?state=consent&face=expired`, title: "Ký hợp đồng · Khuôn mặt > 1h → eKYC", figma: "64:214740" },
  { path: `${B}/otp`, title: "SMS OTP · Nhập mã", figma: "64:214528" },
  { path: `${B}/otp?state=error`, title: "SMS OTP · Mã sai", figma: "64:214529" },
  { path: `${B}/otp?state=resend`, title: "SMS OTP · Gửi lại mã", figma: "64:214530" },
]
