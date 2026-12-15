// Team sự kiện · 06/11/2026. Chưa nối vào UI; fixture chỉ là sơ đồ minh họa.
export type MonthRef = { month: number; year: number; label: string };
export type DateRef = { date: string; label: string };
export type Wave = { id: string; label: string; opens: MonthRef | DateRef };
export type Show = {
  id: string;
  title: string;
  saleOpen: MonthRef | DateRef;
  happens: MonthRef | DateRef;
  waves?: Wave[];
  sellable: boolean;
  /** Bản demo: coi sự kiện là đang mở bán để thử luồng mua vé, dù lịch mở bán thật chưa tới. Không phải dữ liệu của đội sự kiện. */
  demoOnSale?: boolean;
  detailsPending: boolean;
  scale?: string;
  owner?: string;
  needsPreCheckin?: boolean;
  city?: string;
  venue?: string;
  image: string;
  description?: string;
  fixtureId?: string;
};
export type ShowStatus = "past" | "not-sold" | "on-sale" | "upcoming";

export function showStatus(show: Show, today = new Date("2026-11-06")): ShowStatus {
  // Compare calendar days in UTC, matching ISO date-only input; retain the whole event day.
  const day = today.toISOString().slice(0, 10);
  const end = "date" in show.happens
    ? show.happens.date
    : new Date(Date.UTC(show.happens.year, show.happens.month, 0)).toISOString().slice(0, 10);
  if (end < day) return "past";
  if (!show.sellable) return "not-sold";
  if (show.demoOnSale) return "on-sale";
  const sale = show.saleOpen;
  const isOpen = "date" in sale
    ? sale.date <= day
    : sale.year * 12 + sale.month < today.getUTCFullYear() * 12 + today.getUTCMonth() + 1;
  return isOpen ? "on-sale" : "upcoming";
}

// Chronological by happens; month-only events sort as day 1 of that month.
export const SHOWS: Show[] = [
  {
    id: "hieuthuhai", title: "Show Đất Việt – HIEUTHUHAI",
    saleOpen: { month: 9, year: 2026, label: "Dự kiến T9/2026" },
    happens: { date: "2026-10-30", label: "30/10/2026" },
    sellable: false, detailsPending: true, image: "/vinclub-assets/shows/show-datviet.webp",
  },
  {
    id: "vec", title: "VEC Owner Event",
    saleOpen: { month: 11, year: 2026, label: "Trong T11/2026" },
    happens: { month: 11, year: 2026, label: "Trong T11/2026" },
    sellable: true, detailsPending: true, scale: "Quy mô lớn",
    description: "Chưa có thông tin chi tiết.", image: "/vinclub-assets/shows/show-owners.webp",
  },
  {
    id: "tinhha", title: "Show Đất Việt – Tinh Hà Say Hi",
    saleOpen: { month: 10, year: 2026, label: "Dự kiến T10/2026" },
    happens: { date: "2026-11-14", label: "14/11/2026" },
    sellable: false, detailsPending: true, image: "/vinclub-assets/shows/show-datviet.webp",
  },
  {
    id: "vietjet", title: "Show Vietjet – Line-up Hàn Quốc",
    saleOpen: { date: "2026-11-28", label: "28/11/2026" },
    happens: { date: "2026-11-28", label: "28/11/2026" },
    sellable: true, detailsPending: true, image: "/vinclub-assets/shows/show-kpop.webp",
  },
  {
    id: "8wonder", title: "8Wonder · World Tour 2026",
    saleOpen: { month: 11, year: 2026, label: "Dự kiến T11/2026" },
    happens: { month: 12, year: 2026, label: "Trong T12/2026" },
    sellable: true, demoOnSale: true, detailsPending: false, scale: "Quy mô lớn", owner: "VP-OTA", needsPreCheckin: true,
    city: "Hà Nội", venue: "8Wonder Ocean City · Vinhomes Ocean Park 3", fixtureId: "gd2025",
    description: "Line-up công bố sau. Sơ đồ chỗ và giá trong bản demo là minh họa.",
    image: "/vinclub-assets/shows/show-8wonder.webp",
  },
  {
    id: "spacespeakers", title: "Kỷ niệm 15 năm SpaceSpeakers",
    saleOpen: { month: 11, year: 2026, label: "Dự kiến T11/2026" },
    happens: { date: "2026-12-12", label: "12/12/2026" },
    sellable: true, detailsPending: true, image: "/vinclub-assets/shows/show-hiphop.webp",
  },
  {
    id: "vps", title: "VPS Festival",
    saleOpen: { month: 12, year: 2026, label: "Dự kiến cuối năm 2026" },
    happens: { date: "2026-12-19", label: "19/12/2026" },
    sellable: true, detailsPending: true, image: "/vinclub-assets/shows/show-festival.webp",
  },
  {
    id: "gda", title: "GDA – Golden Disc Awards",
    saleOpen: { month: 11, year: 2026, label: "Đợt 1 giữa T11/2026" },
    happens: { month: 1, year: 2027, label: "Trong T01/2027" },
    waves: [
      { id: "d1", label: "Đợt 1 · giữa T11/2026", opens: { month: 11, year: 2026, label: "Đợt 1 · giữa T11/2026" } },
      { id: "d2", label: "Đợt 2 · giữa T12/2026", opens: { month: 12, year: 2026, label: "Đợt 2 · giữa T12/2026" } },
    ],
    sellable: true, detailsPending: true, scale: "3.500–15.000 vé (chưa chốt timeline)", fixtureId: "gd2025",
    image: "/vinclub-assets/shows/show-awards.webp",
  },
];

export const visibleShows = (today?: Date) => SHOWS.filter(s => showStatus(s, today) !== "past");

/** Nhãn trạng thái hiển thị (eyebrow/sublabel). */
export function statusLabel(show: Show, today?: Date): string {
  const status = showStatus(show, today);
  if (status === "on-sale") return "Đang mở bán";
  if (status === "upcoming") return `Sắp mở bán · ${show.saleOpen.label}`;
  if (status === "not-sold") return "Không bán qua VinClub";
  return "Đã diễn ra";
}
export const isDateRef = (ref: MonthRef | DateRef): ref is DateRef => "date" in ref;
export const HERO_SHOW_ID = "8wonder";
export const showPrice = (show: Show) => (show.id === HERO_SHOW_ID ? "Từ 1.500.000đ" : "Giá chưa cập nhật");
