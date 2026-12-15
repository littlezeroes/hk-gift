/* Sa bàn ảo — dữ liệu.
 *
 * 1. PROJECTS: danh sách dự án Vinhomes và phân khu. Dữ liệu mẫu (research 27/11/2026 từ báo chí và trang dự án),
 *    Vinhomes cần xác nhận tên phân khu, ảnh và mô tả trước khi dùng thật. Bản demo chỉ Đảo Ngọc (Ocean Park 3) có tour.
 * 2. Tour Đảo Ngọc: port từ bản Web mobile của sabanao-daongoc (github.com/mvu2501/sabanao-daongoc, index.html).
 *    Toạ độ điểm (x, y) tính theo % ảnh gốc, không theo màn hình.
 */

export const SB_ASSET = "/sa-ban/dao-ngoc";
const img = (name: string) => `${SB_ASSET}/${name}.webp`;
/* Ảnh đại diện dự án: user chuẩn bị trong vinhome-resources/image (27/11/2026). */
const cover = (id: string) => `/sa-ban/projects/${id}.webp`;

/* ======================= Dự án ======================= */

export type Region = "bac" | "trung" | "nam";
export const REGIONS: { id: Region | "all"; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "bac", label: "Miền Bắc" },
  { id: "trung", label: "Miền Trung" },
  { id: "nam", label: "Miền Nam" },
];

export interface Zone {
  id: string;
  name: string;
  /** Loại hình / mô tả ngắn dưới tên khu. */
  kind: string;
  /** Có tour 3D chạy được (bản demo: chỉ Đảo Ngọc). */
  tour?: boolean;
  /** Số điểm tham quan khi có tour. */
  stops?: number;
  cover?: string;
}

export interface Project {
  id: string;
  name: string;
  /** Tên thương mại phụ (The Crown, The Empire…). */
  tagline?: string;
  location: string;
  region: Region;
  area: string;
  cover?: string;
  zones: Zone[];
}

export const PROJECTS: Project[] = [
  {
    id: "ocean-park-3", name: "Vinhomes Ocean Park 3", tagline: "The Crown", location: "Văn Giang, Hưng Yên", region: "bac", area: "294 ha", cover: cover("ocean-park-3"),
    zones: [
      { id: "dao-ngoc", name: "Đảo Ngọc", kind: "Biệt thự đảo khép kín", tour: true, stops: 6, cover: img("web-toan-canh") },
      { id: "thoi-dai", name: "Thời Đại", kind: "Nhà phố thương mại" },
      { id: "vinh-tay", name: "Vịnh Tây", kind: "Biệt thự, liền kề" },
      { id: "hai-dang", name: "Hải Đăng", kind: "Biệt thự, liền kề" },
      { id: "anh-duong", name: "Ánh Dương", kind: "Biệt thự, liền kề" },
    ],
  },
  {
    id: "ocean-park-2", name: "Vinhomes Ocean Park 2", tagline: "The Empire", location: "Văn Giang, Hưng Yên", region: "bac", area: "460 ha", cover: cover("ocean-park-2"),
    zones: [
      { id: "co-xanh", name: "Cọ Xanh", kind: "Biệt thự, liền kề" },
      { id: "san-ho", name: "San Hô", kind: "Biệt thự, liền kề" },
      { id: "hai-au", name: "Hải Âu", kind: "Biệt thự, liền kề" },
      { id: "dao-dua", name: "Đảo Dừa", kind: "Biệt thự đảo" },
    ],
  },
  {
    id: "ocean-park", name: "Vinhomes Ocean Park", location: "Gia Lâm, Hà Nội", region: "bac", area: "420 ha", cover: cover("ocean-park"),
    zones: [
      { id: "zenpark", name: "The Zenpark", kind: "Căn hộ" },
      { id: "pavilion", name: "The Pavilion", kind: "Căn hộ" },
      { id: "masteri-waterfront", name: "Masteri Waterfront", kind: "Căn hộ" },
      { id: "bien-ho", name: "Biển hồ nước mặn", kind: "Tiện ích nội khu" },
    ],
  },
  {
    id: "smart-city", name: "Vinhomes Smart City", location: "Nam Từ Liêm, Hà Nội", region: "bac", area: "280 ha", cover: cover("smart-city"),
    zones: [
      { id: "sapphire", name: "The Sapphire", kind: "Căn hộ" },
      { id: "tonkin", name: "The Tonkin", kind: "Căn hộ" },
      { id: "sakura", name: "The Sakura", kind: "Căn hộ" },
      { id: "masteri-west", name: "Masteri West Heights", kind: "Căn hộ" },
    ],
  },
  {
    id: "global-gate", name: "Vinhomes Global Gate", location: "Đông Anh, Hà Nội", region: "bac", area: "385 ha", cover: cover("global-gate"),
    zones: [
      { id: "thap-tang", name: "Khu thấp tầng", kind: "Biệt thự, nhà phố" },
      { id: "thuong-mai", name: "Phố thương mại", kind: "Shophouse" },
    ],
  },
  {
    id: "wonder-city", name: "Vinhomes Wonder City", location: "Đan Phượng, Hà Nội", region: "bac", area: "133 ha", cover: cover("wonder-city"),
    zones: [
      { id: "thap-tang", name: "Khu thấp tầng", kind: "Biệt thự, liền kề" },
      { id: "cong-vien", name: "Công viên trung tâm", kind: "Tiện ích nội khu" },
    ],
  },
  {
    id: "royal-island", name: "Vinhomes Royal Island", location: "Vũ Yên, Hải Phòng", region: "bac", area: "877 ha", cover: cover("royal-island"),
    zones: [
      { id: "biet-thu", name: "Khu biệt thự đảo", kind: "Biệt thự" },
      { id: "pho-bien", name: "Phố biển", kind: "Nhà phố thương mại" },
    ],
  },
  {
    id: "hai-van-bay", name: "Vinhomes Hải Vân Bay", location: "Liên Chiểu, Đà Nẵng", region: "trung", area: "Đang cập nhật", cover: cover("hai-van-bay"),
    zones: [
      { id: "ven-bien", name: "Khu ven biển", kind: "Biệt thự, căn hộ" },
    ],
  },
  {
    id: "grand-park", name: "Vinhomes Grand Park", location: "TP. Thủ Đức, TP.HCM", region: "nam", area: "271 ha", cover: cover("grand-park"),
    zones: [
      { id: "rainbow", name: "The Rainbow", kind: "Căn hộ" },
      { id: "origami", name: "The Origami", kind: "Căn hộ" },
      { id: "beverly", name: "The Beverly", kind: "Căn hộ" },
      { id: "glory-heights", name: "Glory Heights", kind: "Căn hộ" },
      { id: "manhattan", name: "The Manhattan", kind: "Nhà phố, biệt thự" },
    ],
  },
  {
    id: "green-paradise", name: "Vinhomes Green Paradise", location: "Cần Giờ, TP.HCM", region: "nam", area: "2.870 ha", cover: cover("green-paradise"),
    zones: [
      { id: "ven-bien", name: "Khu đô thị ven biển", kind: "Biệt thự, căn hộ" },
    ],
  },
];

export const hasTour = (p: Project) => p.zones.some(z => z.tour);

/* ======================= Tour Đảo Ngọc ======================= */

export interface Spot { x: number; y: number }
export interface Jump extends Spot { go: string; label: string }
export interface Nav extends Spot { r?: number; s?: number; to?: number }
export interface Unit { ma: string; loai: string; dat: string; xay: string; tang: number; huong: string; xem?: boolean }
export interface Info extends Spot { t?: string; d?: string; can?: Unit; m?: [number, number] }
export interface Stop {
  id: string;
  name: string;
  views?: string[];
  caption?: string;
  info?: Info[];
  jump?: Jump[];
  /** Mũi tên di chuyển cho mỗi điểm nhìn (navs) hoặc chung (nav). */
  navs?: Nav[][];
  nav?: Nav[];
  map?: { dots: [number, number][]; angle?: number; angles?: number[] };
  villa?: boolean;
}

export const ROUTE: Stop[] = [
  { id: "toan-canh", name: "Toàn cảnh", views: [img("web-toan-canh")],
    caption: "Chào mừng quý khách đến Đảo Ngọc, Vinhomes Ocean Park 3. Bấm vào tên từng khu để đến nhanh, hoặc bấm Tiếp tục để đi theo lộ trình.",
    info: [],
    jump: [{ x: 41.7, y: 46.5, go: "can-biet-thu", label: "Căn biệt thự" },
      { x: 55, y: 51.4, go: "ho-boi", label: "Hồ bơi" },
      { x: 62, y: 56, go: "san-the-thao", label: "Sân thể thao" },
      { x: 58.9, y: 78.2, go: "cong-chao", label: "Cổng chào" }],
    nav: [], map: { dots: [[50, 46]], angle: 270 } },
  { id: "cong-chao", name: "Cổng chào",
    views: [1, 2, 3, 4, 5, 6].map(i => img(`cong-chao-${i}`)),
    caption: "Cổng an ninh Đảo Ngọc: bảo vệ trực 24/7, cư dân dùng thẻ để ra vào, khách phải đăng ký trước. Mời quý khách tham quan khu vực, bấm Tiếp tục tham quan khi xong.",
    info: [{ x: 21.2, y: 59.2, t: "Mặt nước", d: "Đảo bao bọc hoàn toàn bởi mặt nước." },
      { x: 56.3, y: 32.2, t: "Camera an ninh", d: "Camera phủ toàn khu." },
      { x: 65.2, y: 51.6, t: "Bốt bảo vệ", d: "Kiểm soát ra vào ngay từ cổng: cư dân dùng thẻ, khách đăng ký trước." }],
    navs: [[{ x: 37.7, y: 66.1, r: 26, s: .85, to: 1 }, { x: 75.3, y: 62.2, r: -16, s: .85, to: 4 }],
      [{ x: 55, y: 84, r: -4, to: 2 }],
      [{ x: 76, y: 74, r: -12, to: 3 }],
      [{ x: 36, y: 76, r: -8, to: 4 }],
      [{ x: 52, y: 82, r: -18, to: 5 }],
      [{ x: 55, y: 74, r: 0, to: 0 }]],
    map: { dots: [[82, 33], [61, 56], [41, 78], [21, 57], [34, 33], [60, 20]], angles: [205, 215, 300, 330, 10, 200] } },
  { id: "dao-pho", name: "Dạo phố", views: [img("web-dao-pho")],
    caption: "Mời quý khách dạo quanh các phố trong Đảo Ngọc. Hai bên là các dãy biệt thự; đường rộng 3,6 m mỗi làn, vỉa hè 3,45 m. Bấm vào từng căn để xem thông tin; căn ĐN4-122 mở cửa đón khách.",
    info: [{ x: 21.5, y: 34.5, can: { ma: "ĐN4-56", loai: "Biệt thự song lập", dat: "129,6", xay: "339", tang: 4, huong: "Nam" }, m: [30, 72] },
      { x: 31.3, y: 40, can: { ma: "ĐN4-58", loai: "Biệt thự song lập", dat: "129,6", xay: "339", tang: 4, huong: "Nam" }, m: [30, 52] },
      { x: 36.3, y: 42.5, can: { ma: "ĐN4-60", loai: "Biệt thự song lập", dat: "131,2", xay: "341", tang: 4, huong: "Nam" }, m: [30, 32] },
      { x: 56.5, y: 15, can: { ma: "ĐN4-120", loai: "Biệt thự song lập", dat: "154,8", xay: "341", tang: 4, huong: "Bắc" }, m: [70, 72] },
      { x: 53.7, y: 36.5, can: { ma: "ĐN4-122", loai: "Biệt thự song lập", dat: "156,2", xay: "343", tang: 4, huong: "Bắc", xem: true }, m: [70, 52] },
      { x: 51.9, y: 43, can: { ma: "ĐN4-124", loai: "Biệt thự song lập", dat: "156,2", xay: "343", tang: 4, huong: "Bắc" }, m: [70, 32] }],
    nav: [{ x: 48, y: 76, r: 0 }, { x: 49.4, y: 59, r: 0, s: .6 }],
    map: { dots: [[16, 26], [38, 56], [56, 56], [70, 56], [86, 56], [68, 48], [88, 48], [30, 62]], angle: 20 } },
  { id: "ho-boi", name: "Hồ bơi", views: [img("web-ho-boi")],
    caption: "Công viên hồ bơi của khu: sàn gỗ, ghế tắm nắng và chòi nướng quanh bể. Mời quý khách tham quan một vòng quanh hồ.",
    info: [{ x: 50, y: 53.5, t: "Bể bơi", d: "Rộng 5.019 m²; mặt nước 548 m²." },
      { x: 89.3, y: 45.5, t: "Sân chơi trẻ em", d: "Nhìn thấy từ đường dạo quanh hồ." },
      { x: 40, y: 47, t: "Chòi BBQ", d: "Chòi nướng ngoài trời cạnh bể." }],
    nav: [{ x: 47, y: 52.6, r: 0, s: .6 }],
    map: { dots: [[78, 20], [60, 38], [84, 47], [66, 74], [40, 88], [14, 82]], angle: 300 } },
  { id: "san-the-thao", name: "Sân thể thao", views: [img("web-san-the-thao")],
    caption: "Khu thể thao: sân tennis, sân pickleball và nửa sân bóng rổ. Cổng sân tennis và sân bóng rổ đang mở, mời quý khách vào sân; bấm vào từng sân để xem kích thước.",
    info: [{ x: 16, y: 49, t: "Sân pickleball", d: "Kích thước 6,1 × 13,41 m." },
      { x: 62, y: 49, t: "Sân tennis", d: "Kích thước 10,97 × 23,77 m." },
      { x: 33.5, y: 48.5, t: "Nửa sân bóng rổ", d: "Kích thước 15 × 14 m." }],
    nav: [{ x: 71, y: 84, r: -24 }, { x: 55, y: 61, r: 0, s: .6 }],
    map: { dots: [[38, 10], [78, 16], [66, 28], [12, 40], [50, 44], [72, 48], [36, 58], [90, 82]], angle: 340 } },
  { id: "can-biet-thu", name: "Căn biệt thự", villa: true },
];

export const UNIT = { code: "ĐN4-122", loai: "Biệt thự song lập", dat: "156,2", xay: "343", tang: 4, huong: "Bắc",
  caption: "Căn ĐN4-122: đất 156,2 m², xây 343 m², 4 tầng. Bấm Hiên trước hoặc mũi tên trên lối đi để vào tham quan." };

export type FloorId = "san" | "t1" | "t2" | "t3" | "t4" | "mai";
export const FLOORS: { id: FloorId; name: string }[] = [
  { id: "san", name: "Sân" }, { id: "t1", name: "Tầng 1" }, { id: "t2", name: "Tầng 2" },
  { id: "t3", name: "Tầng 3" }, { id: "t4", name: "Tầng 4" }, { id: "mai", name: "Tầng mái" },
];

export interface RoomLink extends Spot { to: string; r?: number; s?: number }
export interface Room {
  id: string; f: FloorId; name: string;
  /** Diện tích m² (khi chưa có dim). */
  a?: number;
  /** Kích thước D × R × C (m) — số tạm khớp diện tích, thay bằng số thật khi có. */
  dim?: (number | null)[];
  img?: string;
  /** Vị trí trên sơ đồ mặt bằng (hệ toạ độ so-do-can-biet-thu.svg). */
  p: [number, number];
  huong?: number;
  /** Nhãn cột sáng dẫn vào phòng khác. */
  cot?: RoomLink[];
  /** Mũi tên trên mặt đất dẫn tới phòng khác. */
  di?: RoomLink[];
  stairs?: boolean;
}

/* Ảnh: bản Web có ảnh riêng; phòng chưa có ảnh Web dùng ảnh render của bản Game (mac-*) để bản demo phòng nào cũng có cảnh. */
export const ROOMS: Room[] = [
  { id: "truoc-cong", f: "san", name: "Trước cổng", a: 8, img: img("can-truoc-cong"), p: [96, 26], huong: 90,
    cot: [{ to: "hien-truoc", x: 40.5, y: 62 }],
    di: [{ x: 22, y: 83, r: 10, s: .8, to: "san-truoc" }, { x: 52.5, y: 82, r: 0, s: .85, to: "san-vuon-ben" }, { x: 53.5, y: 70, r: 0, s: .55, to: "san-vuon-sau" }] },
  { id: "san-truoc", f: "san", name: "Sân trước", a: 22, img: img("can-san-truoc"), p: [97.5, 61],
    di: [{ x: 63, y: 88, r: -6, s: .9, to: "san-vuon-ben" }, { x: 59, y: 69, r: -4, s: .55, to: "san-vuon-sau" }, { x: 25, y: 91, r: -30, s: .75, to: "hien-truoc" }] },
  { id: "san-vuon-ben", f: "san", name: "Sân vườn bên", a: 16, img: img("can-san-vuon-ben"), p: [24, 242],
    di: [{ x: 50, y: 82, r: 0, s: .9, to: "san-vuon-sau" }, { x: 58, y: 67, r: 6, s: .55, to: "san-vuon-sau" }, { x: 45, y: 74, r: -28, s: .62, to: "bep" }] },
  { id: "san-vuon-sau", f: "san", name: "Sân vườn sau", a: 20, img: img("can-san-vuon-sau"), p: [99, 307],
    di: [{ x: 37, y: 82, r: 22, s: .9, to: "san-truoc" }, { x: 41, y: 62, r: 14, s: .55, to: "san-truoc" }, { x: 58, y: 90, r: -10, s: .8, to: "san-vuon-ben" }] },
  { id: "hien-truoc", f: "t1", name: "Hiên trước", a: 5, dim: [2.5, 2.0, 3.6], img: img("web-san-truoc"), p: [100, 88] },
  { id: "phong-khach", f: "t1", name: "Phòng khách", a: 31, dim: [6.2, 5.0, 3.6], img: img("can-phong-khach"), p: [103, 127],
    cot: [{ to: "bep", x: 47.8, y: 47 }],
    di: [{ x: 43, y: 64.6, r: -6, s: .5, to: "ct-t1" }, { x: 45.5, y: 69.2, r: -4, s: .62, to: "bep" }, { x: 49, y: 84, r: 0, s: .95, to: "bep" }] },
  { id: "bep", f: "t1", name: "Bếp và phòng ăn", a: 37, dim: [7.4, 5.0, 3.6], img: img("p-bep"), p: [111, 271] },
  { id: "ct-t1", f: "t1", name: "Cầu thang", p: [124, 192], stairs: true },
  { id: "ban-cong", f: "t2", name: "Ban công", a: 2, dim: [2.0, 1.0, 3.3], img: img("p-ban-cong"), p: [100, 82] },
  { id: "ngu-chinh", f: "t2", name: "Phòng ngủ chính", a: 31, dim: [6.2, 5.0, 3.3], img: img("p-master"), p: [103, 130] },
  { id: "tam-t2", f: "t2", name: "Phòng tắm", a: 9, dim: [3.0, 3.0, 3.3], img: img("p-ve-sinh-1"), p: [140, 262] },
  { id: "lam-viec", f: "t2", name: "Phòng làm việc", a: 29, dim: [5.8, 5.0, 3.3], img: img("mac-t2-lam-viec"), p: [100, 250] },
  { id: "ct-t2", f: "t2", name: "Cầu thang", p: [124, 192], stairs: true },
  { id: "logia-truoc", f: "t3", name: "Lô gia trước", a: 4, dim: [4.0, 1.0, 3.3], img: img("mac-t3-logia-truoc"), p: [96, 82] },
  { id: "logia-goc", f: "t3", name: "Lô gia góc", a: 3, dim: [3.0, 1.0, 3.3], img: img("mac-t3-logia-goc"), p: [150, 88] },
  { id: "ngu-4", f: "t3", name: "Phòng ngủ 4", a: 29, dim: [5.8, 5.0, 3.3], img: img("p-ngu-2"), p: [103, 130] },
  { id: "tam-t3", f: "t3", name: "Phòng tắm", a: 5, dim: [2.5, 2.0, 3.3], img: img("mac-t3-tam-t3"), p: [140, 262] },
  { id: "sinh-hoat", f: "t3", name: "Phòng sinh hoạt chung", a: 21, dim: [4.2, 5.0, 3.3], img: img("p-sinh-hoat"), p: [100, 250] },
  { id: "logia-sau", f: "t3", name: "Lô gia sau", a: 3, dim: [3.0, 1.0, 3.3], img: img("mac-t3-logia-sau"), p: [100, 312] },
  { id: "ct-t3", f: "t3", name: "Cầu thang", p: [124, 192], stairs: true },
  { id: "ban-cong-truoc", f: "t4", name: "Ban công trước", a: 2, dim: [2.0, 1.0, 3.3], img: img("mac-t4-ban-cong-truoc"), p: [100, 82] },
  { id: "logia-t4", f: "t4", name: "Lô gia", a: 3, dim: [3.0, 1.0, 3.3], img: img("mac-t4-logia-t4"), p: [150, 88] },
  { id: "ngu-3", f: "t4", name: "Phòng ngủ 3", a: 29, dim: [5.8, 5.0, 3.3], img: img("p-ngu-3"), p: [103, 130] },
  { id: "tam-t4", f: "t4", name: "Phòng tắm", a: 4, dim: [2.0, 2.0, 3.3], img: img("mac-t4-tam-t4"), p: [140, 262] },
  { id: "hien-hong", f: "t4", name: "Sân hiên bên hông", a: 6, dim: [3.0, 2.0, 3.3], img: img("mac-t4-hien-hong"), p: [60, 240] },
  { id: "phong-tap", f: "t4", name: "Phòng tập", a: 18, dim: [4.5, 4.0, 3.3], img: img("mac-t4-phong-tap"), p: [100, 268] },
  { id: "ban-cong-sau", f: "t4", name: "Ban công sau", a: 2, dim: [2.0, 1.0, 3.3], img: img("mac-t4-ban-cong-sau"), p: [100, 312] },
  { id: "ct-t4", f: "t4", name: "Cầu thang", p: [124, 192], stairs: true },
  { id: "tum-thang", f: "mai", name: "Tum thang", a: 11, dim: [5.5, 2.0, 2.4], img: img("mac-mai-tum-thang"), p: [124, 192], stairs: true },
  { id: "san-ky-thuat", f: "mai", name: "Sân kỹ thuật", a: 24, dim: [6.0, 4.0, null], img: img("p-san-thuong"), p: [100, 130] },
];

/* 12 điểm đứng trên sơ đồ tầng trệt (Sân + Tầng 1), từ cổng tới cuối nhà. */
export const DIEM: { p: [number, number]; ten: string; room: string; a?: number }[] = [
  { p: [96, 30], ten: "Trước cổng", room: "truoc-cong" },
  { p: [97, 60], ten: "Sân trước", room: "san-truoc" },
  { p: [100, 90], ten: "Hiên trước", room: "hien-truoc" },
  { p: [102, 116], ten: "Sảnh vào", room: "phong-khach" },
  { p: [103, 142], ten: "Phòng khách", room: "phong-khach" },
  { p: [86, 168], ten: "Góc phòng khách", room: "phong-khach" },
  { p: [124, 192], ten: "Cầu thang", room: "ct-t1" },
  { p: [100, 214], ten: "Phòng ăn", room: "bep" },
  { p: [108, 244], ten: "Bếp", room: "bep" },
  { p: [112, 276], ten: "Cuối bếp", room: "bep" },
  { p: [28, 242], ten: "Sân vườn bên", room: "san-vuon-ben", a: 180 },
  { p: [99, 310], ten: "Sân vườn sau", room: "san-vuon-sau" },
];

/* Nhãn phòng trên ảnh Nhìn từ trên / Mô hình 3D (toạ độ % trên ảnh). */
export const LB_TOP: Record<string, [number, number]> = { "san-truoc": [24, 14], "hien-truoc": [56, 19.5], "phong-khach": [56, 33], "ct-t1": [69, 57], "san-vuon-ben": [22, 36], bep: [41, 76], "san-vuon-sau": [50, 94] };
export const LB_3D: Record<string, [number, number]> = { "san-truoc": [62, 91], "hien-truoc": [60, 63], "phong-khach": [44, 52], "ct-t1": [42, 35], bep: [55, 29], "san-vuon-ben": [76, 58], "san-vuon-sau": [56, 14] };
export const VILLA_TOP = img("villa-top-t1");
export const VILLA_3D = img("villa-3d");

/* Bản đồ tổng thể: vị trí người xem theo chặng [x, y, hướng] và chấm "đi nhanh tới chặng" (0–100). */
export const TT_VT: Record<string, [number, number, number | null]> = { "toan-canh": [50, 52, null], "cong-chao": [45, 90, 270], "dao-pho": [45, 72, 270], "ho-boi": [53, 47, 300], "san-the-thao": [62, 38, 330], "can-biet-thu": [47, 84, 200] };
export const OV_PIN: Record<string, [number, number]> = { "toan-canh": [46, 59], "cong-chao": [45, 90], "dao-pho": [45, 72], "ho-boi": [53, 47], "san-the-thao": [62, 38], "can-biet-thu": [61.5, 86] };

export const roomById = (id: string) => ROOMS.find(r => r.id === id)!;
export const floorOf = (id: FloorId) => FLOORS.find(f => f.id === id)!;
export const stopIndex = (id: string) => ROUTE.findIndex(r => r.id === id);
const fmtM = (n: number) => n.toFixed(1).replace(".", ",");
export const dimText = (r?: Room) => r && r.dim ? r.dim.filter((v): v is number => v != null).map(fmtM).join(" × ") + " m" : (r && r.a ? `${r.a} m²` : "");
