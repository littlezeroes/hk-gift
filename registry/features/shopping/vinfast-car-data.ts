/* Mini app Ô tô VinFast (user 02/12): dữ liệu xe lấy từ vinfastauto.com/vn_vi ngày 02/12/2026
   (giá niêm yết, quãng đường/lần sạc, công suất, số chỗ, màu). Ảnh xe: ảnh màu tách nền của VinFast,
   đã tô kính + cắt sát (public/vinclub-car/<id>/<màu>.webp). Đại lý và lịch hẹn là dữ liệu minh họa. */

export type CarGroup = "personal" | "service" | "gas" | "bike"
export type ColorId = "white" | "silver" | "grey" | "black" | "red" | "crimson" | "yellow" | "blue" | "aqua" | "mint" | "jade" | "pink" | "beige" | "ocean" | "brown" | "ivy" | "menu"
export type Car = {
  id: string; name: string; group: CarGroup; segment: string; tagline: string
  price: number | null /* triệu đồng */; range: number /* km/lần sạc */; rangeNote?: string; rangeStd: "NEDC" | "WLTP"
  seats: number; power: number /* kW */; fastCharge?: number /* phút 10–70% */; warranty: string
  colors: ColorId[]
  /* ảnh + giá "Từ …" lấy từ menu vinfastauto.com/vn_vi (07/12/2026) cho mẫu chưa có ảnh riêng trong mini app */
  img?: string; priceFrom?: string
  /* màu mặc định trên thẻ danh sách + lúc mở trang chi tiết (user 04/12: theo ảnh danh sách xe của VinFast); không có → màu đầu tiên */
  hero?: ColorId
  /* màu sơn riêng của mẫu (đè COLOR_META): mã màu lấy từ ảnh ngoại thất trên vinfastauto.com + màu nóc của từng màu */
  paints?: Partial<Record<ColorId, { hex: string; roof?: Roof; name?: string }>>
}
export type Roof = "black" | "white" | "body"

export const COLOR_META: Record<ColorId, { name: string; hex: string }> = {
  white: { name: "Infinity Blanc", hex: "#F1F1EE" }, silver: { name: "Desat Silver", hex: "#B8BBBE" }, grey: { name: "Zenith Grey", hex: "#7E8286" },
  black: { name: "Jet Black", hex: "#1D1E20" }, red: { name: "Solar Ruby", hex: "#A11C24" }, crimson: { name: "Crimson Red", hex: "#7F1420" },
  yellow: { name: "Summer Yellow", hex: "#F0D35A" }, blue: { name: "Sky Blue", hex: "#8EC2E4" }, aqua: { name: "Aqua Blue", hex: "#3F8FCB" },
  mint: { name: "Urban Mint", hex: "#86D3CC" }, jade: { name: "Tropical Jade", hex: "#86B99B" }, pink: { name: "Rose Pink", hex: "#E7A2B5" },
  beige: { name: "Pebble Beige", hex: "#CBBBA0" }, ocean: { name: "Moonlit Ocean", hex: "#22405F" }, brown: { name: "Introspective Brown", hex: "#6A4936" },
  ivy: { name: "Ivy Green", hex: "#2E4A3A" }, menu: { name: "Màu tiêu chuẩn", hex: "#9AA0A6" },
}

const W7 = "7 năm hoặc 160.000 km", W10 = "10 năm hoặc 200.000 km", P8 = "Pin 8 năm"
export const CARS: Car[] = [
  { id: "vf3", name: "VF 3", group: "personal", segment: "Xe đô thị cỡ nhỏ", tagline: "Chiếc xe đô thị dành cho thế hệ người Việt mới", price: 285, range: 215, rangeStd: "NEDC", seats: 4, power: 30, fastCharge: 36, warranty: W7, colors: ["white", "grey", "red", "yellow", "blue", "pink", "mint"], hero: "yellow",
    /* user 04/12: màu + tên theo trang đặt cọc VF 3 (vinfastauto.com/vn_vi/dat-coc-xe-dien-vf3, 04/12/2026); vàng / xanh / hồng nóc trắng Infinity Blanc */
    paints: { white: { hex: "#F2F2F0", roof: "white" }, grey: { hex: "#8B8D90", roof: "body" }, red: { hex: "#E8262F", roof: "body" }, yellow: { hex: "#F5D23A", roof: "white", name: "Summer Yellow Body - Infinity Blanc Roof" }, blue: { hex: "#4FC0D8", roof: "white", name: "Sky Blue - Infinity Blanc Roof" }, pink: { hex: "#E2A3B4", roof: "white", name: "Rose Pink - Infinity Blanc Roof" }, mint: { hex: "#9AAE97", roof: "body" } } },
  { id: "vf2", name: "VF 2", group: "personal", segment: "Xe đô thị cỡ nhỏ", tagline: "Ô tô đầu đời – Ước mơ trong tầm với", price: 188, range: 210, rangeStd: "NEDC", seats: 4, power: 30, warranty: W7, colors: ["mint", "white", "silver", "red", "yellow", "blue"] },
  { id: "vf5", name: "VF 5", group: "personal", segment: "Xe gia đình", tagline: "Người bạn đồng hành thông minh và hiệu quả", price: 496, range: 326, rangeStd: "NEDC", seats: 5, power: 100, warranty: W7, colors: ["white", "grey", "red", "yellow", "blue", "mint"], hero: "grey",
    /* user 04/12: màu VF 5 đậm, tươi như ảnh trang đặt cọc (vinfastauto.com/vn_vi/dat-coc-xe-dien-vf5, 04/12/2026); nóc: đỏ + vàng nóc đen, xanh dương nóc trắng */
    paints: { white: { hex: "#F2F2F0", roof: "white" }, grey: { hex: "#8B8D90", roof: "body" }, red: { hex: "#E8262F", roof: "black" }, yellow: { hex: "#F5D23A", roof: "black", name: "Summer Yellow Body - Jet Black Roof" }, blue: { hex: "#5DB0DC", roof: "white", name: "Sky Blue - Infinity Blanc Roof" }, mint: { hex: "#889985", roof: "body" } } },
  { id: "vf5-moi", name: "VF 5 Mới", group: "personal", segment: "Xe gia đình", tagline: "Bạn đồng hành thông minh và hiệu quả", price: 540, range: 370, rangeStd: "NEDC", seats: 5, power: 72, warranty: P8, colors: ["beige", "white", "black", "ocean", "red", "grey"] },
  { id: "vf6", name: "VF 6", group: "personal", segment: "Xe gia đình", tagline: "Mạnh mẽ, năng động, lựa chọn lý tưởng cho gia đình", price: 646, range: 485, rangeStd: "NEDC", seats: 5, power: 130, fastCharge: 25, warranty: W7, colors: ["white", "grey", "black", "mint", "red"], hero: "red",
    /* user 04/12: màu + thứ tự theo trang đặt cọc VF 6 (vinfastauto.com/vn_vi/dat-coc-xe-dien-vf6, 04/12/2026), nóc cùng màu thân */
    paints: { white: { hex: "#F2F2F0", roof: "body" }, grey: { hex: "#8B8D90", roof: "body" }, black: { hex: "#1A1B1D", roof: "body" }, mint: { hex: "#76826F", roof: "body" }, red: { hex: "#C41C26", roof: "body" } } },
  { id: "vf6-moi", name: "VF 6 Mới", group: "personal", segment: "Xe gia đình", tagline: "Vận hành linh hoạt, công nghệ an toàn", price: 646, range: 510, rangeStd: "NEDC", seats: 5, power: 130, warranty: W7, colors: ["white", "black", "ocean", "grey", "red"] },
  { id: "vf7", name: "VF 7", group: "personal", segment: "Xe cá nhân thể thao", tagline: "Chọn khác biệt. Chọn dẫn đầu", price: 740, range: 440, rangeStd: "NEDC", seats: 5, power: 130, warranty: W7, colors: ["mint", "white", "grey", "black", "red"] },
  { id: "mpv7", name: "VF MPV 7", group: "personal", segment: "Xe đô thị 7 chỗ", tagline: "Xe gia đình Quốc dân thế hệ mới", price: 750, range: 450, rangeStd: "NEDC", seats: 7, power: 150, warranty: W7, colors: ["brown", "white", "grey", "black", "red", "ocean"] },
  { id: "vf8", name: "VF 8", group: "personal", segment: "Xe đô thị cỡ lớn", tagline: "Chuẩn D-SUV mới dành cho gia đình Việt", price: 898, range: 635, rangeStd: "NEDC", seats: 5, power: 150, warranty: W10, colors: ["ivy", "white", "black", "crimson"] },
  { id: "vf8-moi", name: "VF 8 Thế hệ mới", group: "personal", segment: "Xe đô thị cỡ lớn", tagline: "Bản lĩnh. Phong cách. Công nghệ", price: 899, range: 480, rangeStd: "NEDC", seats: 5, power: 170, warranty: W7, colors: ["menu"] },
  { id: "vf9", name: "VF 9", group: "personal", segment: "Xe doanh nhân", tagline: "Chuẩn di chuyển xanh của người thành đạt", price: 1348, range: 626, rangeStd: "WLTP", seats: 7, power: 300, fastCharge: 35, warranty: W10, colors: ["grey", "white", "black", "mint", "red", "ivy"] },
  { id: "wild", name: "VF Wild", group: "personal", segment: "Bán tải điện", tagline: "Bán tải điện mở rộng phạm vi đầu tiên tại Việt Nam", price: 860, range: 250, rangeNote: "Tới 1.000 km khi kết hợp xăng & điện", rangeStd: "NEDC", seats: 5, power: 160, warranty: W7, colors: ["menu"] },
  { id: "minio", name: "Minio Green", group: "service", segment: "Xe dịch vụ mini", tagline: "Nhỏ gọn xuống phố – Khởi nghiệp dễ dàng", price: 188, range: 210, rangeStd: "NEDC", seats: 4, power: 30, warranty: W7, colors: ["pink", "white", "black", "red", "jade"] },
  { id: "herio", name: "Herio Green", group: "service", segment: "Xe dịch vụ", tagline: "Tối ưu chi phí – Tối đa doanh thu", price: 450, range: 326, rangeStd: "NEDC", seats: 5, power: 100, warranty: W7, colors: ["black", "silver", "red", "white"] },
  { id: "vf5-green", name: "VF 5 Green", group: "service", segment: "Xe dịch vụ", tagline: "Bạn đồng hành thông minh và hiệu quả", price: 460, range: 320, rangeStd: "NEDC", seats: 5, power: 72, warranty: P8, colors: ["white", "black", "silver", "red", "aqua"] },
  { id: "nerio", name: "Nerio Green", group: "service", segment: "Xe dịch vụ", tagline: "Vận hành bền bỉ cho mỗi chuyến xe dịch vụ", price: null, range: 318, rangeStd: "NEDC", seats: 5, power: 110, fastCharge: 27, warranty: W7, colors: ["menu"] },
  { id: "limo", name: "VF Limo Green", group: "service", segment: "Xe dịch vụ cỡ lớn", tagline: "Tương lai của di chuyển xanh", price: 699, range: 450, rangeStd: "NEDC", seats: 7, power: 150, warranty: W7, colors: ["white", "silver", "black", "red"] },
  /* user 07/12: thêm đủ xe trên vinfastauto.com/vn_vi (menu 07/12/2026): xe vận tải, xe xăng, xe máy điện */
  { id: "ecvan", name: "EC Van", group: "service", segment: "Xe vận tải đô thị", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-ec-van-mau-xanh-menu.webp" },
  { id: "ebus", name: "EBus", group: "service", segment: "Xe bus đô thị", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 45, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-ebus-mau-xam-menu_0.webp" },
  { id: "fadil", name: "VinFast Fadil", group: "gas", segment: "Xe gia đình cỡ nhỏ", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 5, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-fadil-xam-nghieng-menu.webp" },
  { id: "lux-a", name: "VinFast Lux A2.0", group: "gas", segment: "Xe gia đình", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 5, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-luxa-xam-nghieng-menu.webp" },
  { id: "lux-sa", name: "VinFast Lux SA2.0", group: "gas", segment: "Xe gia đình hạng sang", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 5, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-luxsa-xam-nghieng-menu.webp" },
  { id: "president", name: "VinFast President", group: "gas", segment: "Xe doanh nhân", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 5, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-president-xam-nghieng-menu.webp" },
  { id: "bike-rasad", name: "Rasad", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/hinh-anh-vinfast-rasad-mau-den-menu_1.webp", priceFrom: "Từ 65.900.000đ" },
  { id: "bike-sadie", name: "Sadie", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/hinh-anh-vinfast-sadie-mau-den-menu_1.webp", priceFrom: "Từ 51.900.000đ" },
  { id: "bike-kinet", name: "Kinet", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-kinet-mau-trang-ngang-menu.webp", priceFrom: "Từ 34.000.000đ" },
  { id: "bike-viper", name: "Viper", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-viper-mau-xam-ngang-menu.webp", priceFrom: "Từ 29.000.000đ" },
  { id: "bike-vero-x", name: "Vero X", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-verox-mau-xanh-menu.webp", priceFrom: "Từ 34.900.000đ" },
  { id: "bike-kyo", name: "Kyo", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-kyo-mau-nau-ngang-menu.webp", priceFrom: "Từ 25.000.000đ" },
  { id: "bike-feliz-ii", name: "Feliz II", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-feliz-ii-mau-do-menu.webp", priceFrom: "Từ 19.000.000đ" },
  { id: "bike-feliz-2025", name: "Feliz 2025", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-feliz-2025-mau-xanh-menu.webp", priceFrom: "Từ 23.000.000đ" },
  { id: "bike-feliz-2027", name: "Feliz 2027", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-feliz-2027-mau-trang-menu.webp", priceFrom: "Từ 23.900.000đ" },
  { id: "bike-evo-grand-limited", name: "Evo Grand Limited", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/hinh-anh-vinfast-evo-grand-limited-mau-trang-menu.webp", priceFrom: "Từ 26.900.000đ" },
  { id: "bike-evo-grand-premia", name: "Evo Grand Premia", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/hinh-anh-vinfast-evo-grand-premia-mau-nau-menu.webp", priceFrom: "Từ 24.900.000đ" },
  { id: "bike-evo-grand-ii", name: "Evo Grand II", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-evo-grand-ii-mau-do-menu.webp", priceFrom: "Từ 22.900.000đ" },
  { id: "bike-evo", name: "Evo", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-evo-mau-do-menu.webp", priceFrom: "Từ 15.800.000đ" },
  { id: "bike-evo-grand", name: "Evo Grand", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-evo-grand-mau-xanh-menu.webp", priceFrom: "Từ 19.500.000đ" },
  { id: "bike-amio", name: "Amio", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-amio-mau-xanh-menu.webp", priceFrom: "Từ 9.600.000đ" },
  { id: "bike-amio-s", name: "Amio S", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-amio-s-mau-trang-menu.webp", priceFrom: "Từ 9.600.000đ" },
  { id: "bike-amio-s2", name: "Amio S2", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-amio-s2-mau-hong-menu.webp", priceFrom: "Từ 12.500.000đ" },
  { id: "bike-flazz", name: "Flazz", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-flazz-mau-do-menu.webp", priceFrom: "Từ 12.200.000đ" },
  { id: "bike-flazz-max", name: "Flazz Max", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-flazz-max-mau-cam-menu.webp", priceFrom: "Từ 10.500.000đ" },
  { id: "bike-zgoo", name: "ZGoo", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-zgoo-mau-xanh-menu.webp", priceFrom: "Từ 11.300.000đ" },
  { id: "bike-evo-lite", name: "Evo Lite", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-evo-lite-mau-xanh-menu.webp", priceFrom: "Từ 13.200.000đ" },
  { id: "bike-vf-drgnfly", name: "VF DrgnFly", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-drgnfly-mau-den-menu.webp", priceFrom: "Từ 18.690.000đ" },
  { id: "bike-evo-grand-lite", name: "Evo Grand Lite", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-evo-grand-lite-mau-tim-menu.webp", priceFrom: "Từ 14.500.000đ" },
  { id: "bike-evo-lite-neo", name: "Evo Lite Neo", group: "bike", segment: "Xe máy điện", tagline: "", price: null, range: 0, rangeStd: "NEDC", seats: 2, power: 0, warranty: "", colors: ["menu"], img: "https://static-cms-prod.vinfastauto.com/vinfast-evo-lite-neo-mau-xanh-menu_0.webp", priceFrom: "Từ 14.400.000đ" },
]
export const carOf = (id: string) => CARS.find(c => c.id === id) ?? CARS[0]
export const heroColor = (car: Car): ColorId => car.hero ?? car.colors[0]
export const carImage = (car: Car, color: ColorId = heroColor(car)) => `/vinclub-car/${car.id}/${color}.webp`
/* Ảnh nghiêng ngang trong menu Ô tô của vinfastauto.com (gốc quay đầu về trái). User 04/12: hiển thị quay đầu sang PHẢI
   → lật ngang bằng CSS (class vf-side) ở mọi chỗ dùng ảnh này */

/* Huy 07/12 "chưa giống xe trên web": ảnh danh sách lấy đúng ảnh menu vinfastauto.com cho mọi mẫu */
const WEB_IMG: Record<string, string> = {
 "vf3": "https://static-cms-prod.vinfastauto.com/vinfast-vf3-mau-vang-menu.webp",
 "vf2": "https://static-cms-prod.vinfastauto.com/vinfast-vf2-mau-xanh-menu.webp",
 "vf5": "https://static-cms-prod.vinfastauto.com/vinfast-vf5-mau-xam-menu.webp",
 "vf5-moi": "https://static-cms-prod.vinfastauto.com/vinfast-vf5-moi-mau-be-menu.webp",
 "vf6": "https://static-cms-prod.vinfastauto.com/vinfast-vf6-mau-do-menu.webp",
 "vf6-moi": "https://static-cms-prod.vinfastauto.com/vinfast-vf6-moi-mau-trang-menu.webp",
 "vf7": "https://static-cms-prod.vinfastauto.com/vinfast-vf7-mau-xanh-menu.webp",
 "vf8": "https://static-cms-prod.vinfastauto.com/vinfast-vf8-mau-xanh-menu.webp",
 "vf8-moi": "https://static-cms-prod.vinfastauto.com/vinfast-vf8-mau-cam-trang-den-menu.webp",
 "vf9": "https://static-cms-prod.vinfastauto.com/vinfast-vf9-mau-xam-menu.webp",
 "minio": "https://static-cms-prod.vinfastauto.com/vinfast-minio-green-mau-hong-menu.webp",
 "herio": "https://static-cms-prod.vinfastauto.com/vinfast-herio-green-mau-den-menu.webp",
 "vf5-green": "https://static-cms-prod.vinfastauto.com/vinfast-vf5-green-menu_0.webp",
 "nerio": "https://static-cms-prod.vinfastauto.com/vinfast-nerio-green-mau-xam-menu.webp",
 "limo": "https://static-cms-prod.vinfastauto.com/vinfast-vf-limo-green-mau-trang-megamenu-04122026.webp"
}
export const carSide = (car: Car) => car.img ?? WEB_IMG[car.id] ?? `/vinclub-car/${car.id}/menu.webp`
export const priceLabel = (car: Car) => car.priceFrom ? car.priceFrom : car.price == null ? "Liên hệ" : car.price >= 1000 ? `${(car.price / 1000).toLocaleString("vi-VN", { maximumFractionDigits: 3 })} tỷ` : `${car.price} triệu`
export const MAX_RANGE = 650

/* ───────────── Đại lý (minh họa) ───────────── */
export type Service = "test" | "consult" | "service"
export type Dealer = { id: string; name: string; address: string; km: number; hours: string; phone: string; services: Service[]; x: number; y: number }
export const DEALERS: Dealer[] = [
  { id: "ocean-park", name: "VinFast Ocean Park", address: "Vinhomes Ocean Park, Gia Lâm, Hà Nội", km: 1.2, hours: "08:00 – 20:00", phone: "1900 23 23 89", services: ["test", "consult", "service"], x: 78, y: 62 },
  { id: "long-bien", name: "VinFast Vincom Long Biên", address: "Vincom Plaza Long Biên, Long Biên, Hà Nội", km: 6.8, hours: "09:00 – 21:00", phone: "1900 23 23 89", services: ["test", "consult"], x: 62, y: 40 },
  { id: "times-city", name: "VinFast Times City", address: "458 Minh Khai, Hai Bà Trưng, Hà Nội", km: 9.4, hours: "08:30 – 21:00", phone: "1900 23 23 89", services: ["test", "consult", "service"], x: 48, y: 64 },
  { id: "royal-city", name: "VinFast Royal City", address: "72A Nguyễn Trãi, Thanh Xuân, Hà Nội", km: 13.1, hours: "09:00 – 21:00", phone: "1900 23 23 89", services: ["test", "consult"], x: 34, y: 70 },
  { id: "smart-city", name: "Xưởng dịch vụ VinFast Smart City", address: "Vinhomes Smart City, Nam Từ Liêm, Hà Nội", km: 19.6, hours: "07:30 – 18:00", phone: "1900 23 23 89", services: ["service"], x: 14, y: 56 },
  { id: "my-dinh", name: "VinFast Mỹ Đình", address: "Lê Đức Thọ, Nam Từ Liêm, Hà Nội", km: 16.2, hours: "08:00 – 20:00", phone: "1900 23 23 89", services: ["test", "consult", "service"], x: 20, y: 38 },
  { id: "cau-giay", name: "VinFast Cầu Giấy", address: "Trần Duy Hưng, Cầu Giấy, Hà Nội", km: 12.4, hours: "08:30 – 20:30", phone: "1900 23 23 89", services: ["test", "consult"], x: 30, y: 50 },
  { id: "metropolis", name: "VinFast Metropolis", address: "29 Liễu Giai, Ba Đình, Hà Nội", km: 10.8, hours: "09:00 – 21:00", phone: "1900 23 23 89", services: ["consult"], x: 38, y: 34 },
  { id: "tay-ho", name: "VinFast Tây Hồ", address: "Võ Chí Công, Tây Hồ, Hà Nội", km: 11.5, hours: "08:00 – 20:00", phone: "1900 23 23 89", services: ["test", "consult"], x: 42, y: 18 },
  { id: "ha-dong", name: "VinFast Hà Đông", address: "Quang Trung, Hà Đông, Hà Nội", km: 18.9, hours: "08:00 – 20:00", phone: "1900 23 23 89", services: ["test", "consult", "service"], x: 22, y: 86 },
  { id: "thanh-tri", name: "VinFast Thanh Trì", address: "Ngọc Hồi, Thanh Trì, Hà Nội", km: 12.7, hours: "08:00 – 18:00", phone: "1900 23 23 89", services: ["service"], x: 54, y: 88 },
  { id: "gia-lam", name: "VinFast Gia Lâm", address: "Nguyễn Đức Thuận, Gia Lâm, Hà Nội", km: 4.6, hours: "08:00 – 20:00", phone: "1900 23 23 89", services: ["test", "consult", "service"], x: 86, y: 44 },
  { id: "dong-anh", name: "VinFast Đông Anh", address: "Cao Lỗ, Đông Anh, Hà Nội", km: 17.3, hours: "08:00 – 18:00", phone: "1900 23 23 89", services: ["test", "service"], x: 58, y: 8 },
  { id: "hoang-mai", name: "VinFast Hoàng Mai", address: "Giải Phóng, Hoàng Mai, Hà Nội", km: 10.1, hours: "08:30 – 20:30", phone: "1900 23 23 89", services: ["test", "consult"], x: 46, y: 78 },
]
/* Danh sách đại lý: gần nhất trước */
export const DEALERS_BY_KM = [...DEALERS].sort((a, b) => a.km - b.km)
export const SERVICE_LABEL: Record<Service, string> = { test: "Lái thử", consult: "Tư vấn", service: "Bảo dưỡng" }

/* ───────────── Lịch hẹn ───────────── */
export type Booking = { id: string; kind: Service; carId: string; plate?: string; dealerId: string; date: string /* yyyy-mm-dd */; time: string; mode?: "showroom" | "call"; status: "upcoming" | "done" | "cancelled"; code: string
  /* user 03/12: đăng ký để lại thông tin — chưa có giờ hẹn, sale VinFast gọi lại; dealerId rỗng = để VinFast chọn đại lý gần */
  lead?: boolean; note?: string }
export const SLOTS = ["08:30", "09:30", "10:30", "13:30", "14:30", "15:30", "16:30", "17:30"]
/* Khung giờ đã kín (minh họa): theo ngày thứ mấy + giờ */
export const isSlotFull = (date: Date, time: string) => (date.getDate() + SLOTS.indexOf(time)) % 4 === 0
export const MY_CAR = { carId: "vf6", plate: "30K-688.25", color: "red" as ColorId, km: 12480 }

/* Trang dòng xe trên vinfastauto.com (user 04/12: nút "xem thông tin trên web" ở trang chi tiết) */
const WEB_SLUG: Record<string, string> = {
  vf3: "dat-coc-xe-dien-vf3", vf2: "dat-coc-xe-vf2", vf5: "dat-coc-xe-dien-vf5", "vf5-moi": "dat-coc-xe-vf5-premium", vf6: "dat-coc-xe-dien-vf6",
  "vf6-moi": "dat-coc-xe-vf6-moi", vf7: "dat-coc-xe-dien-vf7", mpv7: "dat-coc-xe-vf-mpv7", vf8: "dat-coc-xe-vf8", "vf8-moi": "dat-coc-xe-vf8-the-all-new-2026",
  vf9: "dat-coc-xe-vf9", wild: "dat-coc-xe-vf-wild", minio: "minio-green", herio: "herio-green", "vf5-green": "dat-coc-xe-vf5-green", nerio: "nerio-green", limo: "limo-green",
}
export const carWeb = (car: Car) => `https://vinfastauto.com/vn_vi/${WEB_SLUG[car.id] ?? "o-to-dien"}`

/* màu sơn của một mẫu: hex để hiển thị ô màu; gl = "hex/nóc" truyền vào cảnh 3D (nóc không khai báo thì theo mặc định của model) */
export const paintOf = (car: Car, c: ColorId) => { const p = car.paints?.[c]; const hex = p?.hex ?? COLOR_META[c].hex; return { hex, name: p?.name ?? COLOR_META[c].name, gl: p?.roof ? `${hex}/${p.roof}` : hex } }
