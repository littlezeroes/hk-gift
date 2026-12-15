/* VinPay Earn · C · Kích hoạt — Figma k8O71GbRiiWsL0xG0f1qSh (section 40027140:64324) */
export const ROUTES = [
  { path: "/sinhloi/activate", title: "Đăng ký VinPay Earn (chưa tick consent)", figma: "40039592:101442" },
  { path: "/sinhloi/activate?state=checked", title: "Đăng ký VinPay Earn (đã tick consent)", figma: "40039592:101564" },
  { path: "/sinhloi/activate?sheet=nhan-lai", title: "Thời điểm nhận lợi nhuận (bottom sheet)", figma: "40027140:64612" },
  { path: "/sinhloi/activate/chinh-sach", title: "Chính Sách Bảo Vệ Dữ Liệu Cá Nhân", figma: "40027140:64595" },
  { path: "/sinhloi/activate/hop-dong?state=loading", title: "Đang tải hợp đồng (Loading)", figma: "40027140:64807" },
  { path: "/sinhloi/activate/hop-dong", title: "Hợp đồng Hợp tác kinh doanh", figma: "40027140:64759" },
  { path: "/sinhloi/activate/hop-dong?state=end", title: "Hợp đồng — cuộn tới cuối, ký Đăng ký", figma: "40027159:103392" },
  { path: "/sinhloi/activate/hop-dong?state=faceid", title: "Xác thực Face ID", figma: "40027140:64808" },
  { path: "/sinhloi/activate/hop-dong?state=consented", title: "Hợp đồng — tách riêng consent (chưa tick)", figma: "40039592:96752" },
  { path: "/sinhloi/activate/hop-dong?state=consented-checked", title: "Hợp đồng — tách riêng consent (đã tick)", figma: "40039592:96820" },
  { path: "/sinhloi/activate/passcode", title: "Nhập mật mã (Face ID thất bại)", figma: "40027140:64817" },
]
