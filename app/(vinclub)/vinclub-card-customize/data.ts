/* Card customize flow · VinClub (VSP design system, as on /home).
   Flow and stickers from vinclub-design lacquer-visual-explore_pre-move.pen → "Flow · Sticker card" (Q6nwg).
   The card is the home tier panel: black glass, gold-tinted frame, landscape. */

export const ASSET = "/vinclub-card-customize";

export type Rarity = "kham-trai" | "thep-vang" | "son" | "moc";

export const RARITIES: { id: Rarity; name: string; range: string; label: string }[] = [
  { id: "kham-trai", name: "Khảm trai", range: "trên 2 tỷ ₫", label: "Khảm trai · Hiếm nhất" },
  { id: "thep-vang", name: "Thếp vàng", range: "100 triệu – 2 tỷ ₫", label: "Thếp vàng · Quý" },
  { id: "son", name: "Sơn", range: "5–100 triệu ₫", label: "Sơn" },
  { id: "moc", name: "Mộc", range: "dưới 5 triệu ₫", label: "Mộc" },
];

export type Sticker = {
  id: string;
  name: string;
  rarity: Rarity;
  src: string;
  /** natural aspect ratio, height / width */
  ratio: number;
  /** width when first placed on the 312-wide card */
  cardW: number;
  /** default centre on the card when placed from the tray */
  at: { x: number; y: number; rot: number };
  source: string;
  reason: string;
};

export const STICKERS: Sticker[] = [
  {
    id: "villa", name: "Biệt thự Vinhomes", rarity: "kham-trai", src: `${ASSET}/sticker-villa.webp`, ratio: 610 / 720, cardW: 104,
    at: { x: 214, y: 70, rot: 6 },
    source: "Từ hợp đồng mua nhà Vinhomes Ocean Park · 12.10.2026", reason: "Đơn trên 2 tỷ ₫ nhận nhãn khảm trai",
  },
  {
    id: "wheel", name: "Vòng quay VinWonders", rarity: "thep-vang", src: `${ASSET}/sticker-vinwonders-wheel.webp`, ratio: 783 / 720, cardW: 64,
    at: { x: 132, y: 74, rot: -8 },
    source: "Từ vé gia đình VinWonders Nha Trang · 02.08.2026", reason: "Đơn 100 triệu – 2 tỷ ₫ nhận nhãn thếp vàng",
  },
  {
    id: "vf9", name: "VinFast VF 9", rarity: "kham-trai", src: `${ASSET}/sticker-vinfast-vf9.webp`, ratio: 289 / 720, cardW: 128,
    at: { x: 168, y: 92, rot: -4 },
    source: "Từ hợp đồng mua xe VinFast VF 9 · 21.03.2026", reason: "Đơn trên 2 tỷ ₫ nhận nhãn khảm trai",
  },
  {
    id: "vinmec", name: "Khám Vinmec ×3", rarity: "son", src: `${ASSET}/sticker-vinmec.webp`, ratio: 856 / 720, cardW: 54,
    at: { x: 270, y: 60, rot: 8 },
    source: "Từ 3 lần khám tại Vinmec Times City · 2026", reason: "Đơn 5–100 triệu ₫ nhận nhãn sơn",
  },
  {
    id: "greensm", name: "Chuyến Green SM ×48", rarity: "moc", src: `${ASSET}/sticker-greensm.webp`, ratio: 559 / 720, cardW: 78,
    at: { x: 64, y: 78, rot: -6 },
    source: "Từ 48 chuyến Green SM · 2026", reason: "Đơn dưới 5 triệu ₫ nhận nhãn mộc",
  },
];

/** Shown in the album as a locked slot: the member has not earned it yet. */
export const LOCKED_STICKERS: { name: string; rarity: Rarity }[] = [{ name: "Kỳ nghỉ Vinpearl", rarity: "thep-vang" }];

export const stickerById = (id: string) => STICKERS.find((s) => s.id === id)!;

/* ---- Card (home tier panel, landscape) ---- */

export const CARD = { w: 312, h: 214 };
/** Stickers may not cover the nameplate (tier, holder, logo). Shown as an outline while editing. */
export const NO_STICKER_ZONE = { x: 10, y: 140, w: 292, h: 64 };

/* Tier ladder as on /home and the rank studies: Bạc → Vàng → Bạch Kim → Kim Cương ("Mở sau Bạch Kim"). */
export const TIER_RANK: Record<string, number> = { "Bạc": 1, "Vàng": 2, "Bạch Kim": 3, "Kim Cương": 4 };

export type TierId = "vang" | "kim-cuong";
export type TierInfo = {
  id: TierId;
  name: string;
  rank: number;
  /** sticker slots on the card at this tier */
  slots: number;
  /** the next tier and what it opens; undefined at the top tier */
  next?: string;
  /** what the accent layer is made of, as the tool and hint call it */
  accent: string;
  memberNo: string;
  since: string;
};

export const TIERS: Record<TierId, TierInfo> = {
  vang: { id: "vang", name: "Vàng", rank: 2, slots: 2, next: "Bạch Kim", accent: "Ánh vàng", memberNo: "VC 0912 4471 08", since: "10.2025" },
  "kim-cuong": { id: "kim-cuong", name: "Kim Cương", rank: 4, slots: 4, accent: "Ánh kim cương", memberNo: "VC 0912 4471 08", since: "03.2026" },
};
export const DEFAULT_TIER: TierId = "kim-cuong";
export const isTierId = (v: string | null): v is TierId => v === "vang" || v === "kim-cuong";

/** The accent's placement. The accent's material is the tier's and can't be changed. */
export type LeafLayout = "field" | "band" | "sheet";
export const LEAF_LAYOUTS: { id: LeafLayout; name: string }[] = [
  { id: "field", name: "Ánh trên" },
  { id: "band", name: "Dải dọc" },
  { id: "sheet", name: "Biểu tượng" },
];

export type BorderStyle = "none" | "gold" | "ink" | "pearl";
export const BORDERS: { id: BorderStyle; name: string; unlock?: string }[] = [
  { id: "none", name: "Không viền" },
  { id: "gold", name: "Viền vàng" },
  { id: "ink", name: "Viền bạc" },
  { id: "pearl", name: "Lăng kính", unlock: "Bạch Kim" },
];

export const DEFAULT_NAME = "Trần Anh Tuấn";
export const NAME_SUGGESTIONS = ["Trần Anh Tuấn", "Anh Tuấn", "T. A. Tuấn"];
export const NAME_MAX = 22;

export type Placement = { uid: string; stickerId: string; x: number; y: number; w: number; rot: number };

export type CardDesign = {
  leaf: LeafLayout;
  border: BorderStyle;
  name: string;
  placed: Placement[];
};

export const placeSticker = (s: Sticker, uid = `${s.id}-${Date.now().toString(36)}`): Placement => ({
  uid, stickerId: s.id, x: s.at.x, y: s.at.y, w: s.cardW, rot: s.at.rot,
});

/** The member's saved card before this flow: the VinWonders wheel is already on it. */
export const SAVED_CARD: CardDesign = {
  leaf: "field",
  border: "none",
  name: DEFAULT_NAME,
  placed: [placeSticker(stickerById("wheel"), "wheel-saved")],
};

/** The sticker just earned on screen 01. */
export const EARNED_ID = "villa";
