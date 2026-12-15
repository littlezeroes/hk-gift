/* Sa bàn ảo — dữ liệu.
 *
 * 1. PROJECTS: danh sách dự án Vinhomes và phân khu. Dữ liệu mẫu (research 27/11/2026 từ báo chí và trang dự án),
 *    Vinhomes cần xác nhận tên phân khu, ảnh và mô tả trước khi dùng thật. Bản demo chỉ Đảo Ngọc (Ocean Park 3) có tour.
 * 2. Tour Đảo Ngọc: chạy nguyên bản Web điện thoại của sabanao-daongoc (public/sa-ban/daongoc, sinh bởi sync-daongoc.py).
 */

/* Ảnh đại diện dự án: user chuẩn bị trong vinhome-resources/image (27/11/2026). */
const zoneCover = (id: string) => `/sa-ban/zones/${id}.webp`;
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
  /** Bản demo: khu biệt thự / nhà phố chưa có tour riêng thì mở thẳng căn biệt thự mẫu ĐN4-122. */
  demo?: "villa";
  cover?: string;
  /** Thời lượng tham quan ước tính (phút). TODO: số mẫu, chờ số liệu thật. Trống thì ẩn. */
  minutes?: number;
  /** Vùng chạm của khu trên bản đồ tổng thể, % theo khung bản đồ. Trống thì khu không hiện trên bản đồ. */
  mapArea?: MapArea;
}

/** Vùng của khu trên bản đồ tổng thể, % theo khung ảnh.
 *  poly: đa giác bám theo khu trên ảnh masterplan; không có poly thì dùng hình chữ nhật x, y, w, h (shape "oval" cho khu đảo).
 *  beamTop: đỉnh cột sáng / vị trí badge tên khu (% chiều cao), chỉnh để các badge không chồng nhau. TODO: toạ độ demo, chờ ranh giới phân khu thật. */
export interface MapArea { x?: number; y?: number; w?: number; h?: number; shape?: "rect" | "oval"; poly?: [number, number][]; beamTop?: number }

export interface Project {
  id: string;
  name: string;
  /** Tên thương mại phụ (The Crown, The Empire…). */
  tagline?: string;
  location: string;
  region: Region;
  area: string;
  cover?: string;
  /** Thời gian dự kiến mở tour 3D (dự án chưa có tour), ví dụ "Tháng 12/2026". TODO: dữ liệu mẫu, chờ lịch thật. Trống thì ẩn. */
  tourEta?: string;
  /** Ảnh bản đồ tổng thể / aerial. Trống thì vẽ bản đồ minh hoạ (nền be, hồ, đường). */
  masterplanImage?: string;
  zones: Zone[];
}

export const PROJECTS: Project[] = [
  { id: "ha-long-xanh", name: "Vinhomes Global Gate Hạ Long", tagline: "Hạ Long Xanh", cover: cover("ha-long-xanh"), location: "Quảng Ninh", region: "bac", area: "Đang cập nhật", zones: [] },
  { id: "trong-dong", name: "Khu đô thị Thể thao Quốc tế Hà Nội", tagline: "Trống Đồng", cover: cover("trong-dong"), location: "Hà Nội", region: "bac", area: "Đang cập nhật", zones: [] },
  {
    id: "ocean-park-3", name: "Vinhomes Ocean Park 3", tagline: "The Crown", location: "Văn Giang, Hưng Yên", region: "bac", area: "294 ha", cover: cover("ocean-park-3"),
    masterplanImage: "/sa-ban/masterplan/ocean-park-3.webp",
    zones: [
      { id: "dao-ngoc", name: "Đảo Ngọc", kind: "Biệt thự đảo khép kín", tour: true, stops: 6, minutes: 4, cover: zoneCover("dao-ngoc"), mapArea: { poly: [[3, 52], [10, 47.5], [17, 49], [20, 56], [19, 66], [8, 68], [2.5, 64]], beamTop: 28 } },
      { id: "thoi-dai", name: "Thời Đại", kind: "Nhà phố thương mại", demo: "villa", stops: 30, minutes: 8, mapArea: { poly: [[38, 79], [50, 72], [68, 78], [66, 88], [55, 93], [40, 88]], beamTop: 64 }, cover: zoneCover("thoi-dai") },
      { id: "vinh-tay", name: "Vịnh Tây", kind: "Biệt thự, liền kề", demo: "villa", stops: 30, minutes: 8, mapArea: { poly: [[20, 47], [24, 44], [35, 46.5], [37, 58], [33, 63], [22, 64], [20.5, 57]], beamTop: 42 }, cover: zoneCover("vinh-tay") },
      { id: "hai-dang", name: "Hải Đăng", kind: "Biệt thự, liền kề", demo: "villa", stops: 30, minutes: 8, mapArea: { poly: [[54, 49], [62, 45], [71, 47], [74, 53], [70, 60], [60, 62], [55, 58]], beamTop: 36 }, cover: zoneCover("hai-dang") },
      { id: "anh-duong", name: "Ánh Dương", kind: "Biệt thự, liền kề", demo: "villa", stops: 30, minutes: 8, mapArea: { poly: [[74, 44], [86, 40], [91, 45], [88, 58], [78, 60], [74, 53]], beamTop: 21 }, cover: zoneCover("anh-duong") },
    ],
  },
  {
    id: "ocean-park-2", name: "Vinhomes Ocean Park 2", tagline: "The Empire", location: "Văn Giang, Hưng Yên", region: "bac", area: "460 ha", tourEta: "Tháng 12/2026", cover: cover("ocean-park-2"),
    zones: [
      { id: "co-xanh", name: "Cọ Xanh", kind: "Biệt thự, liền kề" },
      { id: "san-ho", name: "San Hô", kind: "Biệt thự, liền kề" },
      { id: "hai-au", name: "Hải Âu", kind: "Biệt thự, liền kề" },
      { id: "dao-dua", name: "Đảo Dừa", kind: "Biệt thự đảo" },
    ],
  },
  {
    id: "ocean-park", name: "Vinhomes Ocean Park", location: "Gia Lâm, Hà Nội", region: "bac", area: "420 ha", tourEta: "Quý 1/2027", cover: cover("ocean-park"),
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
export const canVisit = (z: Zone) => !!(z.tour || z.demo);
