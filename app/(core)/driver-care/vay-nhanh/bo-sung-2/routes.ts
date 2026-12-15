/* Review-hub route list for bo-sung-2 (Figma mVajVpHwBLc8e54qVQQFkD), flow order. */
const D = "/driver-care/vay-nhanh/bo-sung-2/dia-chi"
const T = "/driver-care/vay-nhanh/bo-sung-2/tai-khoan"

export const ROUTES: { path: string; title: string; figma: string }[] = [
  { path: D, title: "Địa chỉ hiện tại · Mặc định (tắt toggle)", figma: "64:215016" },
  { path: `${D}?state=tinh`, title: "Địa chỉ · Chọn Tỉnh / Thành phố", figma: "64:215003" },
  { path: `${D}?state=tinh-empty`, title: "Địa chỉ · Tỉnh / Thành phố — không có kết quả", figma: "64:215005" },
  { path: `${D}?state=tinh-result`, title: "Địa chỉ · Tỉnh / Thành phố — kết quả tìm kiếm", figma: "64:215004" },
  { path: `${D}?state=phuong`, title: "Địa chỉ · Chọn Phường / Xã", figma: "64:215007" },
  { path: `${D}?state=phuong-empty`, title: "Địa chỉ · Phường / Xã — không có kết quả", figma: "64:215009" },
  { path: `${D}?state=phuong-result`, title: "Địa chỉ · Phường / Xã — kết quả tìm kiếm", figma: "64:215008" },
  { path: `${D}?state=typing`, title: "Địa chỉ · Nhập số nhà, tên đường", figma: "64:215060" },
  { path: `${D}?state=filled`, title: "Địa chỉ · Đã chọn & nhập đủ", figma: "64:215086" },
  { path: `${D}?state=error`, title: "Địa chỉ · Bỏ trống → báo lỗi", figma: "64:215121" },
  { path: `${D}?state=same`, title: "Địa chỉ · Bật toggle giống thường trú", figma: "64:215038" },
  { path: T, title: "Tài khoản nhận tiền · Mặc định", figma: "64:215383" },
  { path: `${T}?state=bank`, title: "Tài khoản · Chọn Ngân hàng", figma: "64:215163" },
  { path: `${T}?state=bank-empty`, title: "Tài khoản · Ngân hàng — không có kết quả", figma: "64:215162" },
  { path: `${T}?state=bank-result`, title: "Tài khoản · Ngân hàng — kết quả tìm kiếm", figma: "64:215161" },
  { path: `${T}?state=selected`, title: "Tài khoản · Đã chọn ngân hàng → hiện Số tài khoản", figma: "64:215164" },
  { path: `${T}?state=focus`, title: "Tài khoản · Nhập Số tài khoản (bàn phím)", figma: "64:215188" },
  { path: `${T}?state=error`, title: "Tài khoản · Bỏ trống → báo lỗi", figma: "64:215214" },
  { path: `${T}?state=typed`, title: "Tài khoản · Đã nhập Số tài khoản", figma: "64:215240" },
  { path: `${T}?state=loading`, title: "Tài khoản · Kiểm tra tài khoản (loading)", figma: "64:215266" },
  { path: `${T}?state=found`, title: "Tài khoản · Tìm thấy tài khoản", figma: "64:215293" },
  { path: `${T}?state=mismatch`, title: "Tài khoản · Thông tin không chính chủ", figma: "64:215321" },
  { path: `${T}?state=not-found`, title: "Tài khoản · Tài khoản không tồn tại", figma: "64:215349" },
]
