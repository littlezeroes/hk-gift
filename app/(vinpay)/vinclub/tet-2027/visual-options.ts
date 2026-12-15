export const visualOptions = [
  { id: "kakao", letter: "A", name: "Lộc mỗi ngày", reference: "KakaoBank · 26-week challenge", source: { url: "https://mobbin.com/screens/f27fdf76-b682-4eca-8d1f-7981e16880bd", image: "/vinclub/tet-2027/references/kakao-26weeks.webp" }, description: "Header, lưới tích lũy, lịch sử, nhân vật và tab dưới theo màn gốc.", motion: "Nhân vật nhún nhẹ · Nút nhấn lún · Món rơi vào giỏ" },
  { id: "path", letter: "B", name: "Đường Lộc", reference: "Duolingo · Home path", source: { url: "https://mobbin.com/screens/a13f2a69-17ab-48d1-b6bd-9b64b5cd426e", image: "/vinclub/tet-2027/references/duolingo-home.webp" }, description: "Hàng chỉ số, unit banner, nút màn, nhân vật bên cạnh và sáu tab theo mẫu.", motion: "Màn chơi phát sáng · Nút nảy · Pháo giấy khi thắng" },
  { id: "island", letter: "C", name: "Đảo Tết", reference: "2.5D playground", description: "Sân đảo nổi, nhân vật đồ chơi và vật phẩm có khối mềm.", motion: "Đảo trôi nhẹ · Bóng đổ · Nhân vật bật nhảy khi chạm" },
] as const

export type OptionId = typeof visualOptions[number]["id"]
export type TetVisual = OptionId | "friendly" | "night" | "paper"
export const clayMascot = "/vinclub/tet-2027/clay/de-loc.webp"
