/* Hành trình Vinhomes (tên tạm). Game khám phá trong cảnh render thật, dự án demo: Vinhomes Ocean Park 3, phân khu Đảo Ngọc.
 * Ảnh cảnh tạm mượn bộ render biệt thự của Sa bàn ảo (public/sa-ban/dao-ngoc), đã tránh các góc có biển tên dự án khác.
 * Tên phân khu, số liệu tiện ích là dữ liệu mẫu, cần Vinhomes xác nhận. Cảnh trong game là render biệt thự Đảo Ngọc.
 * Người chơi kéo để nhìn quanh, nhặt vật phẩm, khám phá tiện ích, mở khoá căn mẫu → nhận V-Point.
 * Toạ độ (x, y) theo % ảnh gốc. Số V-Point / XP chỉ để hình dung, team business chốt sau.
 */

export const ASSET = "/sa-ban/dao-ngoc";
const img = (n: string) => `${ASSET}/${n}.webp`;

export type SceneId = "cong" | "pho" | "ho-boi" | "the-thao" | "villa" | "san-vuon" | "lam-viec" | "ban-cong";
export type Rarity = "common" | "rare" | "epic" | "legendary";
export const RARITY: Record<Rarity, string> = { common: "Thường", rare: "Hiếm", epic: "Sử thi", legendary: "Huyền thoại" };

export type ItemKind = "vpoint" | "key" | "ticket" | "racket" | "badge" | "shell" | "sunglasses" | "blueprint" | "trophy" | "chest" | "vf3";
export type Item = { id: string; kind: ItemKind; name: string; rarity: Rarity; point: number; desc: string };

export const ITEM_INFO: Record<ItemKind, Omit<Item, "id">> = {
  vpoint: { kind: "vpoint", name: "Đồng V-Point", rarity: "common", point: 20, desc: "Cộng thẳng vào ví V-Point, dùng để đổi voucher." },
  key: { kind: "key", name: "Chìa khoá căn mẫu A-122", rarity: "epic", point: 50, desc: "Mở cửa căn biệt thự mẫu A-122 trên phố biệt thự." },
  ticket: { kind: "ticket", name: "Vé hồ bơi", rarity: "rare", point: 30, desc: "Vật phẩm sưu tầm. Đủ bộ 3 vật phẩm tiện ích để nhận thưởng chương." },
  racket: { kind: "racket", name: "Vợt tennis", rarity: "rare", point: 30, desc: "Vật phẩm sưu tầm từ khu thể thao." },
  badge: { kind: "badge", name: "Huy hiệu Cư dân Đảo Ngọc", rarity: "legendary", point: 100, desc: "Chỉ có trong căn mẫu. Chứng nhận bạn đã đi hết Chương 1." },
  shell: { kind: "shell", name: "Vỏ ốc ngọc trai", rarity: "common", point: 15, desc: "Nhặt ven kênh cảnh quan bao quanh phân khu." },
  sunglasses: { kind: "sunglasses", name: "Kính râm hồ bơi", rarity: "rare", point: 30, desc: "Ai đó để quên bên thành bể. Đồ sưu tầm khu hồ bơi." },
  blueprint: { kind: "blueprint", name: "Bản vẽ căn song lập", rarity: "rare", point: 40, desc: "Mặt bằng biệt thự song lập 4 tầng. Đồ sưu tầm phố biệt thự." },
  trophy: { kind: "trophy", name: "Cúp tennis Đảo Ngọc", rarity: "epic", point: 60, desc: "Cúp giải tennis cư dân. Đồ sưu tầm khu thể thao." },
  chest: { kind: "chest", name: "Rương quà bí ẩn", rarity: "epic", point: 80, desc: "Rương quà trong căn mẫu, mở ra được thêm V-Point." },
  vf3: { kind: "vf3", name: "Mô hình VinFast VF 3", rarity: "legendary", point: 120, desc: "Mô hình xe sưu tầm. Mỗi căn biệt thự có sẵn chỗ sạc xe điện." },
};

export type Pickup = { id: string; kind: ItemKind; x: number; y: number };
export type Explore = { id: string; x: number; y: number; title: string; desc: string };
export type Go = { to: SceneId; x: number; y: number; label: string; lock?: ItemKind };

export type Scene = {
  id: SceneId; name: string; sub: string; img: string; ratio: number;
  start: number; // vị trí nhìn ban đầu, % chiều ngang ảnh
  say?: string;
  pickups: Pickup[]; explores: Explore[]; go: Go[];
  map: [number, number];
};

export const SCENES: Scene[] = [
  {
    id: "cong", name: "Cổng an ninh", sub: "Phân khu Đảo Ngọc", img: img("cong-chao-6"), ratio: 1920 / 950, start: 50,
    say: "Chào mừng tới Đảo Ngọc, Vinhomes Ocean Park 3. Kéo màn hình để nhìn quanh và chạm vào các điểm để khám phá.",
    pickups: [{ id: "c1", kind: "vpoint", x: 62, y: 80 }, { id: "c2", kind: "vpoint", x: 90, y: 76 }, { id: "s1", kind: "shell", x: 6, y: 74 }, { id: "v1", kind: "vf3", x: 40, y: 84 }],
    explores: [
      { id: "e-cong", x: 76, y: 34, title: "Đại lộ hàng cọ", desc: "Trục đường chính trồng cọ hai bên, dẫn thẳng vào khu biệt thự." },
      { id: "e-bot", x: 24, y: 60, title: "Barie kiểm soát", desc: "Cư dân dùng thẻ để ra vào, khách đăng ký trước. Bảo vệ trực 24/7." },
      { id: "e-bien", x: 10, y: 50, title: "Kênh cảnh quan", desc: "Phân khu được bao quanh bởi kênh nước và dải cây xanh." },
    ],
    go: [{ to: "pho", x: 50, y: 66, label: "Vào phố biệt thự" }],
    map: [50, 88],
  },
  {
    id: "pho", name: "Phố biệt thự", sub: "Dãy song lập khu A", img: img("web-dao-pho"), ratio: 1920 / 947, start: 45,
    say: "Khám phá phố biệt thự và ghé thăm nhà mẫu.",
    pickups: [{ id: "c3", kind: "vpoint", x: 24, y: 66 }, { id: "c4", kind: "vpoint", x: 47, y: 58 }, { id: "k1", kind: "key", x: 61, y: 88 }, { id: "bp1", kind: "blueprint", x: 84, y: 72 }],
    explores: [
      { id: "e-bt", x: 16, y: 30, title: "Biệt thự song lập", desc: "Biệt thự 4 tầng, đất khoảng 130–156 m², xây 339–343 m²." },
      { id: "e-duong", x: 33, y: 74, title: "Đường nội khu", desc: "Mỗi làn rộng 3,6 m, vỉa hè 3,45 m, hai bên trồng cây bóng mát." },
    ],
    go: [
      { to: "villa", x: 83, y: 60, label: "Vào biệt thự" },
      { to: "ho-boi", x: 45, y: 52, label: "Hồ bơi" },
      { to: "cong", x: 8, y: 84, label: "Cổng" },
    ],
    map: [44, 60],
  },
  {
    id: "ho-boi", name: "Công viên hồ bơi", sub: "Tiện ích nội khu", img: img("web-ho-boi"), ratio: 1920 / 947, start: 50,
    pickups: [{ id: "c5", kind: "vpoint", x: 12, y: 86 }, { id: "c6", kind: "vpoint", x: 80, y: 53 }, { id: "t1", kind: "ticket", x: 39, y: 50 }, { id: "g1", kind: "sunglasses", x: 68, y: 72 }],
    explores: [
      { id: "e-be", x: 56, y: 66, title: "Bể bơi", desc: "Công viên hồ bơi rộng 5.019 m², mặt nước 548 m², sàn gỗ và ghế tắm nắng quanh bể." },
      { id: "e-chong", x: 85, y: 50, title: "Ghế tắm nắng", desc: "Dãy ghế và ô che nắng dọc thành bể, nhìn ra khu biệt thự." },
    ],
    go: [{ to: "the-thao", x: 95, y: 44, label: "Sân thể thao" }, { to: "pho", x: 5, y: 58, label: "Phố biệt thự" }],
    map: [64, 36],
  },
  {
    id: "the-thao", name: "Khu thể thao", sub: "Tennis · Pickleball · Bóng rổ", img: img("web-san-the-thao"), ratio: 1920 / 947, start: 55,
    pickups: [{ id: "c7", kind: "vpoint", x: 70, y: 84 }, { id: "r1", kind: "racket", x: 55, y: 60 }, { id: "tr1", kind: "trophy", x: 24, y: 74 }],
    explores: [
      { id: "e-tennis", x: 40, y: 45, title: "Sân tennis", desc: "Kích thước 10,97 × 23,77 m, có đèn chiếu sáng chơi buổi tối." },
      { id: "e-tap", x: 92, y: 53, title: "Khu tập ngoài trời", desc: "Máy tập thể dục dọc đường dạo, miễn phí cho cư dân." },
    ],
    go: [{ to: "ho-boi", x: 6, y: 70, label: "Hồ bơi" }],
    map: [76, 22],
  },
  {
    id: "villa", name: "Căn mẫu A-122", sub: "Biệt thự song lập · 4 tầng", img: img("can-phong-khach"), ratio: 1920 / 950, start: 50,
    say: "Chào mừng bạn đến tham quan nhà mẫu.",
    pickups: [{ id: "b1", kind: "badge", x: 53, y: 50 }, { id: "c8", kind: "vpoint", x: 17, y: 64 }, { id: "ch1", kind: "chest", x: 80, y: 74 }],
    explores: [
      { id: "e-khach", x: 25, y: 40, title: "Phòng khách", desc: "Rộng khoảng 31 m², trần 3,6 m, ốp đá và phào chỉ cổ điển." },
      { id: "e-an", x: 47, y: 40, title: "Bếp và phòng ăn", desc: "Khoảng 37 m², liền mạch với phòng khách, mở ra sân vườn sau." },
    ],
    go: [
      { to: "pho", x: 92, y: 88, label: "Ra phố" },
      { to: "san-vuon", x: 65, y: 62, label: "Ra sân vườn" },
      { to: "lam-viec", x: 40, y: 68, label: "Phòng làm việc" },
    ],
    map: [36, 56],
  },
  {
    id: "san-vuon", name: "Sân vườn", sub: "Nhà mẫu Đảo Ngọc", img: img("can-san-vuon-sau"), ratio: 1920 / 951, start: 50,
    pickups: [], explores: [
      { id: "e-vuon", x: 42, y: 62, title: "Lối dạo", desc: "Khoảng sân xanh bao quanh nhà mẫu." },
      { id: "e-ket-noi", x: 80, y: 45, title: "Kết nối trong và ngoài", desc: "Cửa kính mở tầm nhìn từ không gian sinh hoạt ra sân vườn." },
    ],
    go: [{ to: "villa", x: 62, y: 75, label: "Về phòng khách" }, { to: "ban-cong", x: 28, y: 46, label: "Lên ban công" }], map: [30, 60],
  },
  {
    id: "lam-viec", name: "Phòng làm việc", sub: "Nhà mẫu Đảo Ngọc", img: img("mac-t2-lam-viec"), ratio: 1920 / 950, start: 50,
    pickups: [], explores: [
      { id: "e-ban-lam-viec", x: 50, y: 53, title: "Góc làm việc", desc: "Góc làm việc riêng trong nhà mẫu." },
      { id: "e-anh-sang", x: 82, y: 45, title: "Ánh sáng tự nhiên", desc: "Không gian làm việc có cửa đón ánh sáng." },
    ],
    go: [{ to: "villa", x: 18, y: 72, label: "Về phòng khách" }, { to: "ban-cong", x: 82, y: 68, label: "Ra ban công" }], map: [40, 52],
  },
  {
    id: "ban-cong", name: "Ban công", sub: "Nhà mẫu Đảo Ngọc", img: img("mac-t4-ban-cong-truoc"), ratio: 1920 / 950, start: 50,
    pickups: [], explores: [
      { id: "e-ban-cong", x: 50, y: 50, title: "Góc nhìn từ ban công", desc: "Ngắm không gian xung quanh từ ban công nhà mẫu." },
      { id: "e-thu-gian", x: 70, y: 65, title: "Không gian thư giãn", desc: "Một góc ngoài trời để nghỉ ngơi và ngắm cảnh." },
    ],
    go: [{ to: "lam-viec", x: 25, y: 72, label: "Phòng làm việc" }, { to: "san-vuon", x: 78, y: 70, label: "Xuống sân vườn" }], map: [42, 48],
  },
];

export const sceneById = (id?: string | null) => SCENES.find(s => s.id === id);
export const ALL_PICKUPS = SCENES.flatMap(s => s.pickups);
export const ALL_EXPLORES = SCENES.flatMap(s => s.explores);
export const COINS = ALL_PICKUPS.filter(p => p.kind === "vpoint");

export const XP_EXPLORE = 20;
export const XP_ITEM = 15;
export const CHAPTER_BONUS = 200;
export const REAL_MISSION_POINT = 500;

export const LEVELS = [
  { name: "Khách tham quan", xp: 0 },
  { name: "Cư dân mới", xp: 300 },
  { name: "Cư dân thân thiết", xp: 1000 },
  { name: "Đại sứ", xp: 3000 },
];
export function levelOf(xp: number) {
  let i = 0;
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].xp) i++;
  const cur = LEVELS[i], next = LEVELS[i + 1];
  return { index: i, name: cur.name, next, pct: next ? Math.min(1, (xp - cur.xp) / (next.xp - cur.xp)) : 1 };
}

export type State = { scene: SceneId; got: string[]; seen: string[]; point: number; xp: number };
export const START: State = { scene: "cong", got: [], seen: [], point: 1250, xp: 180 };

/* Nhiệm vụ chương: tính từ trạng thái. */
/* icon: vật phẩm minh hoạ cho từng nhiệm vụ ("compass" = điểm khám phá, vẽ trong item-icons.tsx). */
export type QuestIcon = ItemKind | "compass";
export function quests(s: State): { id: string; label: string; have: number; need: number; icon: QuestIcon[] }[] {
  return [
    { id: "q1", label: "Cổng và cảnh quan", have: ["e-cong", "e-bot", "e-bien"].some(e => s.seen.includes(e)) ? 1 : 0, need: 1, icon: ["compass"] },
    { id: "q2", label: "Công viên hồ bơi", have: s.seen.includes("e-be") ? 1 : 0, need: 1, icon: ["compass"] },
    { id: "q3", label: "Nhà mẫu", have: s.seen.includes("e-khach") ? 1 : 0, need: 1, icon: ["compass"] },
    { id: "q4", label: "Sân vườn", have: s.seen.includes("e-vuon") ? 1 : 0, need: 1, icon: ["compass"] },
    { id: "q5", label: "Phòng làm việc", have: s.seen.includes("e-ban-lam-viec") ? 1 : 0, need: 1, icon: ["compass"] },
    { id: "q6", label: "Ban công", have: s.seen.includes("e-ban-cong") ? 1 : 0, need: 1, icon: ["compass"] },
  ];
}
export function missionTarget(id: string, state: State): { scene: SceneId; point: string } | null {
  const targets: Record<string, { scene: SceneId; points: string[] }> = {
    q1: { scene: "cong", points: ["e-cong", "e-bot", "e-bien"] },
    q2: { scene: "ho-boi", points: ["e-be"] },
    q3: { scene: "villa", points: ["e-khach"] },
    q4: { scene: "san-vuon", points: ["e-vuon"] },
    q5: { scene: "lam-viec", points: ["e-ban-lam-viec"] },
    q6: { scene: "ban-cong", points: ["e-ban-cong"] },
  };
  const target = targets[id];
  return target ? { scene: target.scene, point: target.points.find(point => !state.seen.includes(point)) ?? target.points[0] } : null;
}

export const chapterDone = (s: State) => quests(s).every(q => q.have >= q.need);

/* ======================= Trang chọn (hub) ======================= */

/* Dự án chơi được ở Mùa 1: Vinhomes Ocean Park 3 · The Crown (user 27/11/2026). Ảnh bìa dùng chung với Sa bàn ảo;
 * ảnh phân khu từ vinhome-resources/image, nén webp vào public/hanh-trinh/ocean-park-3. */
const op3 = (n: string) => `/hanh-trinh/ocean-park-3/${n}.webp`;
export const PROJECT = { id: "ocean-park-3", name: "Vinhomes Ocean Park 3", place: "Văn Giang, Hưng Yên", region: "bac", cover: "/sa-ban/projects/ocean-park-3.webp", plan: op3("dao-ngoc") };
export const PLAYABLE_PROJECT = "ocean-park-3";

export type ZoneCard = {
  id: string; chapter: number; name: string; short: string; sub: string; cover: string; pos?: string;
  /* Vị trí trên bản đồ thế giới (% của khung 1000×1400, khớp world-map-art.tsx). */
  map: [number, number];
  status: "open" | "locked" | "soon"; lockText?: string; reward: number; time?: string;
};
export const ZONES: ZoneCard[] = [
  { id: "dao-ngoc", chapter: 1, map: [11, 57], short: "Đảo Ngọc", name: "Phân khu Đảo Ngọc", sub: "Cổng an ninh · Phố biệt thự · Hồ bơi · Khu thể thao · Căn mẫu", cover: op3("dao-ngoc"), status: "open", reward: 570, time: "3 phút" },
  { id: "vinh-tay", chapter: 2, map: [28, 54], short: "Vịnh Tây", name: "Phân khu Vịnh Tây", sub: "Biệt thự, liền kề quanh công viên hồ bơi", cover: op3("vinh-tay"), pos: "50% 90%", status: "locked", lockText: "Mở khi xong Chương 1", reward: 650 },
  { id: "hai-dang", chapter: 3, map: [64, 54], short: "Hải Đăng", name: "Phân khu Hải Đăng", sub: "Shophouse, quán cà phê, phố đi bộ", cover: op3("hai-dang"), pos: "60% 50%", status: "soon", lockText: "Sắp ra mắt", reward: 700 },
  { id: "thoi-dai", chapter: 4, map: [53, 82], short: "Thời Đại", name: "Phân khu Thời Đại", sub: "Nhà phố thương mại cạnh công viên", cover: op3("thoi-dai"), pos: "50% 50%", status: "soon", lockText: "Sắp ra mắt", reward: 800 },
];

/* Nhiệm vụ đời thật. Bản demo: 2 nhiệm vụ đầu coi như đã làm xong ngoài đời, người chơi nhận thưởng ngay trong tab Nhiệm vụ. */
export type RealMission = { id: string; title: string; sub: string; point: number; done?: boolean; href?: string };
export const REAL_MISSIONS: RealMission[] = [
  { id: "phao-hoa", title: "Ngắm pháo hoa ở công viên nước", sub: "Trải nghiệm đang phát triển", point: 0 },
  { id: "lai-thu", title: "Lái thử xe VinFast", sub: "Trải nghiệm đang phát triển", point: 0 },
  { id: "noi-that", title: "Tùy chỉnh nội thất nhà mẫu", sub: "Trải nghiệm đang phát triển", point: 0 },
  { id: "vincom", title: "Dạo trung tâm thương mại Vincom", sub: "Trải nghiệm đang phát triển", point: 0 },
];
