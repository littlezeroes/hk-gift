import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"

/** VinPay mark = glass icon option 2 (vinclub-materials/option2/glass-v4/logo-balance.webp, user 2026-11-17: the flat black
    mark was wrong). Same 192:115 proportions as the old vector, so existing width/height props keep their layout.
    `mono` draws the vector in currentColor for places that need a single ink. */
/* Huy 10/12 "3D glass đâu chỉnh về ban đầu" (nap-rut 5b5cba98): logo VinPay về lại glass 3D. */
/* Huy 15/12 "full thay đổi cho logo vinpay", "logo vinpay đã chốt": dấu VinPay mới (bộ VinClub-VinPay-Logo 2, mark vàng) thay V kính cũ ở mọi chỗ dùng chung. */
export const VINPAY_GLASS_MARK = "/brand/vinpay-2026/mark-gold.webp"
/** Huy 15/12 "logo là glass đen": dấu V kính đen viền vàng (icon app bộ 2026) trong ô tròn trắng viền — ô chọn VinPay ở tiêu đề Chuyển tiền. */
/** Dấu V kính vàng trên nền than (cắt từ icon app 2026) — màn chào Kích hoạt ví VinClub. */
export const VINPAY_CARD_GLASS_MARK = "/brand/vinpay-2026/card-mark-glass.webp"
export const VINPAY_GLASS_BLACK_DISC = "/vsp-dls/bank-logos/vinpay-glass-black.webp"
/** Logo V vàng 3D (glass-v4). Huy 10/12 "logo vàng -> 3D nhé": video màn chào Kích hoạt ví và hero ví Onboarding. */
export const VINPAY_3D_MARK = "/brand/vinpay-2026/mark-gold.webp"

/** Logo nằm trong ô tròn (avatar, ảnh bên gửi / bên nhận): bề ngang theo % đường kính ô, cao theo tỉ lệ dấu V.
    Huy 10/12 "sao có chút xíu vậy": dấu V dẹt 192:115 nên ở 58% ô chỉ cao ~35% → thấy nhỏ hơn logo ngân hàng cùng ô (~75%).
    72% đường kính = khối tương đương logo ngân hàng, không chạm viền. */
/* Huy 15/12 "logo lỏ quá", "ko center": dấu 2026 nặng phần dưới trái (đuôi lượn đặc, đầu trên phải là chấm halftone thưa) nên căn theo khung ảnh
   thì phần mực lệch xuống ~10% ô. Dời ngược theo trọng tâm mực (đo bằng scripts/dls/logo-audit.mjs) để logo nằm giữa ô tròn. */
const AVATAR_MARK = { width: "56%", height: "auto", aspectRatio: "1680 / 1764", translate: "-6% -17%" } as const /* dấu mới gần vuông (1680:1764) */

export function WalletLogo({ width = 24, height = 14, className = "", mono = false, fit }: { width?: number; height?: number; className?: string; mono?: boolean
  /** "avatar": nằm giữa ô tròn, cỡ theo ô (bỏ qua width / height). */ fit?: "avatar" }) {
  const box = fit === "avatar" ? AVATAR_MARK : { width, height }
  /* user 2026-11-19 "logo vinpay gold 3D -> black" (GreenSM): render cả hai, brand chọn qua CSS (globals: .vinpay-mark-3d / .vinpay-mark-mono). */
  if (!mono) return <>
    <ImageFrame src={VINPAY_GLASS_MARK} alt="" aria-hidden="true" ratio={null} className={`vinpay-mark-3d shrink-0 ${className}`} style={{ ...box, background: "transparent", borderRadius: 0, objectFit: "contain" }} />
    <WalletLogo mono width={width} height={height} fit={fit} className={`vinpay-mark-mono ${className}`} />
  </>
  /* Dấu mới một màu: mask từ mark-black.svg, tô currentColor (GSM / chỗ cần một mực). */
  return <span aria-hidden="true" className={`inline-block shrink-0 bg-current ${className}`} style={{ ...(fit ? AVATAR_MARK : { width, height }), WebkitMask: "url(/brand/vinpay-2026/mark-black.svg) center / contain no-repeat", mask: "url(/brand/vinpay-2026/mark-black.svg) center / contain no-repeat" }} />
}
