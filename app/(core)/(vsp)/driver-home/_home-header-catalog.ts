/** Header-only options for Home · Mới nhất (uglycash). Body layout stays identical. */
export const HOME_HEADERS = [
  { id: "default", name: "Hiện tại", description: "Tên app bên trái · chuông bên phải" },
  { id: "greeting", name: "Lời chào", description: "Avatar + lời chào · quét QR và chuông" },
  { id: "search", name: "Tìm kiếm", description: "Avatar · ô tìm dịch vụ, giao dịch · chuông" },
  { id: "center", name: "Canh giữa", description: "Avatar · logo VinPay giữa · chuông" },
  { id: "account", name: "Chọn ví", description: "Pill Ví cá nhân có mũi tên · quét QR và chuông" },
  { id: "large", name: "Tiêu đề lớn", description: "Thanh icon-only · tiêu đề VinPay 32px bên dưới" },
  { id: "logo", name: "Logo", description: "Logo + VinPay · quét QR, chuông, avatar" },
] as const

export type HomeHeaderOption = typeof HOME_HEADERS[number]["id"]
export function findHomeHeader(value: string | null) {
  return HOME_HEADERS.find(item => item.id === value)
}
