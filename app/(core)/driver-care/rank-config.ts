/** Chỉnh icon theo hạng tại đây. Đường dẫn bắt đầu từ public/ (không ghi /public).
 * badge: icon tĩnh dùng ở Trang chủ và màn Hạng.
 * video: chuyển động khi xem hạng; null = chỉ dùng icon tĩnh.
 * background: nền đầu Trang chủ. financeIcons: icon dịch vụ tài chính theo hạng (wallet = Ví VinPay).
 */
/** Bộ icon tài chính theo hạng. base = xanh GSM (Cần cải thiện, chưa xếp hạng); glass-* = kính 3D theo màu hạng (Figma Driver App 171:39886). */
const tierFinanceIcons = (set: "dat" | "glass-gold" | "glass-green" | "glass-teal") => ({
  advance: `/driver-care/visuals/finance-ranks/${set}/advance.webp`,
  loan: `/driver-care/visuals/finance-ranks/${set}/loan.webp`,
  saving: `/driver-care/visuals/finance-ranks/${set}/saving.webp`,
  insurance: `/driver-care/visuals/finance-ranks/${set}/insurance.webp`,
  wallet: `/driver-care/visuals/finance-ranks/${set}/wallet.webp`,
  noxh: `/driver-care/visuals/finance-ranks/flat-gold/noxh.webp`,
  // Action trên thẻ ví (Trang chủ)
  napRut: `/driver-care/visuals/finance-ranks/${set}/nap-rut.webp`,
  chuyen: `/driver-care/visuals/finance-ranks/${set}/chuyen.webp`,
  napVao: `/driver-care/visuals/finance-ranks/${set}/nap-vao.webp`,
  rut: `/driver-care/visuals/finance-ranks/${set}/rut.webp`,
  tienLai: `/driver-care/visuals/finance-ranks/${set}/tien-lai.webp`,
  lichSu: `/driver-care/visuals/finance-ranks/${set}/lich-su.webp`,
  vay: `/driver-care/visuals/finance-ranks/${set}/vay.webp`,
  traSau: `/driver-care/visuals/finance-ranks/${set}/tra-sau.webp`,
  ungLuong: `/driver-care/visuals/finance-ranks/${set}/ung-luong.webp`,
  // Ô "Xem tất cả" của lưới dịch vụ (chỉ có bộ flat, withFlat ghi đè theo màu hạng)
  xemTatCa: `/driver-care/visuals/finance-ranks/flat-gold/xem-tat-ca.webp`,
})
export type RankVisual = {
  label: string
  badge: string | null
  video: string | null
  background: string
  financeIcons: ReturnType<typeof tierFinanceIcons>
}
/** Icon thẻ ví + action Trang chủ: style flat 2.5D gradient theo màu hạng (finance-ranks/flat-<màu>). */
const withFlat = (base: ReturnType<typeof tierFinanceIcons>, color: "cyan" | "orange" | "gold" | "green" | "teal") => {
  const f = (name: string) => `/driver-care/visuals/finance-ranks/flat-${color}/${name}.webp`
  return { ...base, wallet: f("wallet"), saving: f("saving"), napRut: f("nap-rut"), vay: f("vay"), traSau: f("tra-sau"), ungLuong: f("ung-luong"), noxh: f("noxh"), insurance: f("insurance"), xemTatCa: f("xem-tat-ca") }
}
// Hạng theo Figma Driver App (171:39886): huy hiệu ngọc lục giác kính 3D + nền theo màu hạng.
// video: Blender xoay 360° (scratchpad gem_spin.py), frame đầu/cuối = badge tĩnh.
const G = "/driver-care/visuals/gsm-glass-ranks"
const BG = "/driver-care/backgrounds/rank-glass"
export const RANK_CONFIG: Record<number, RankVisual> = {
  0: { label: "Không đủ điều kiện xếp hạng", badge: null, video: null, background: `${BG}/khong-du.webp`, financeIcons: withFlat(tierFinanceIcons("dat"), "cyan") },
  1: { label: "Cần cải thiện", badge: `${G}/can-cai-thien.webp`, video: `${G}/can-cai-thien.webm`, background: `${BG}/can-cai-thien.webp`, financeIcons: withFlat(tierFinanceIcons("dat"), "orange") },
  2: { label: "Đạt", badge: `${G}/dat.webp`, video: `${G}/dat.webm`, background: `${BG}/dat.webp`, financeIcons: withFlat(tierFinanceIcons("glass-gold"), "gold") },
  3: { label: "Tốt", badge: `${G}/tot.webp`, video: `${G}/tot.webm`, background: `${BG}/tot.webp`, financeIcons: withFlat(tierFinanceIcons("glass-green"), "green") },
  4: { label: "Xuất sắc", badge: `${G}/xuat-sac.webp`, video: `${G}/xuat-sac.webm`, background: `${BG}/xuat-sac.webp`, financeIcons: withFlat(tierFinanceIcons("glass-teal"), "teal") },
}
/** Rủi ro dùng chung tier 0 (không quyền lợi) nhưng có nền đỏ riêng như Figma. */
const RANK_NAME_BACKGROUND: Record<string, string> = { "Rủi ro": `${BG}/rui-ro.webp` }
export const rankVisual = (tier: number, rankName?: string): RankVisual => {
  const visual = RANK_CONFIG[tier] ?? RANK_CONFIG[0]
  const background = rankName ? RANK_NAME_BACKGROUND[rankName] : undefined
  return background ? { ...visual, background } : visual
}
