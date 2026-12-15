/** Player-facing vocabulary. One source for the chapter, baskets and collection targets. */
export const FOOD_NAMES = ["Bánh chưng", "Mứt gừng", "Trà sen", "Hạt dưa", "Giò lụa"] as const
export const ROUND_CONTENT = [
  { title: "Gom bánh và mứt", basket: "Bánh và mứt", targets: [0, 1], story: "Bánh và mứt đã sẵn sàng để bày lên mâm Tết." },
  { title: "Gom trà và hạt dưa", basket: "Trà và hạt dưa", targets: [2, 3], story: "Có trà, có hạt dưa. Mâm Tết thêm đủ đầy." },
  { title: "Gom mâm Tết", basket: "Mâm đủ đầy", targets: [0, 4], story: "Bạn đã gom đủ cả 3 giỏ. Mâm Tết của Lộc đã đủ món!" },
]
const FOOD_UNITS = ["bánh chưng", "phần mứt gừng", "ấm trà sen", "phần hạt dưa", "khoanh giò lụa"] as const
export const foodQuantity = (kind: number, count: number) => `${count} ${FOOD_UNITS[kind]}`
