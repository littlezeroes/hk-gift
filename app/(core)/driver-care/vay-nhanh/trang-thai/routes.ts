/* Trạng thái hồ sơ · Giải ngân — Figma mVajVpHwBLc8e54qVQQFkD */
const B = "/driver-care/vay-nhanh/trang-thai"

export const ROUTES: { path: string; title: string; figma: string }[] = [
  { path: `${B}/dang-xu-ly?state=static`, title: "Đang phê duyệt (kích hoạt · 3 phút) — sau OTP", figma: "308:77079" },
  { path: `${B}/giai-ngan-thanh-cong`, title: "Giải ngân thành công", figma: "206:65993" },
  { path: `${B}/giai-ngan-thanh-cong?state=0`, title: "Giải ngân thành công · Gói vay ưu đãi 0%", figma: "206:66047" },
  { path: `${B}/cho-duyet`, title: "Chờ duyệt — Khoản vay đang được phê duyệt (1 ngày)", figma: "64:216289" },
  { path: `${B}/khong-duoc-duyet`, title: "Hồ sơ của bạn không được duyệt", figma: "64:368038" },
  { path: `${B}/khong-co-goi-vay`, title: "Rất tiếc, bạn chưa có gói vay phù hợp lúc này", figma: "64:367989" },
  { path: `${B}/khong-co-goi-vay`, title: "Rất tiếc, chưa có gói vay phù hợp (bản trùng)", figma: "64:369715" },
  { path: `${B}/danh-sach`, title: "Danh sách khoản vay · Chưa đến hạn", figma: "156:48523" },
  { path: `${B}/danh-sach?state=cho-hoan-tat`, title: "Danh sách khoản vay · Hồ sơ chờ hoàn tất (Chưa hoàn thành)", figma: "64:214685" },
  { path: `${B}/danh-sach?state=cho-ket-qua`, title: "Thẻ · Đang phê duyệt hồ sơ", figma: "217:46209" },
  { path: `${B}/danh-sach?state=den-han`, title: "Thẻ · Đến hạn thanh toán hôm nay", figma: "217:46342" },
  { path: `${B}/danh-sach?state=da-thanh-toan`, title: "Thẻ · Đã thanh toán dư nợ", figma: "217:46411" },
  { path: `${B}/danh-sach?state=thanh-toan-mot-phan`, title: "Thẻ · Đã thanh toán một phần", figma: "217:46490" },
  { path: `${B}/danh-sach?state=tre-1-ky`, title: "Thẻ · Trễ hạn 5 ngày", figma: "217:46559" },
  { path: `${B}/danh-sach?state=tre-nhieu-ky`, title: "Thẻ · Trễ hạn 120 ngày", figma: "217:46628" },
  { path: `${B}/danh-sach?state=da-tat-toan`, title: "Thẻ · Đã thanh toán toàn bộ khoản vay", figma: "217:46697" },
  { path: `${B}/danh-sach?state=that-bai`, title: "Thẻ · Đăng ký không thành công", figma: "239:67936" },
  { path: `${B}/danh-sach?state=bi-tu-choi`, title: "Thẻ · Hồ sơ bị từ chối", figma: "239:68034" },
]
