"use client"
/** Transaction-type icon = ONE line glyph on the grey round shape (user 2026-11-17: "icon giao dịch không dùng glass,
 *  dùng 1 icon để trên shape xám"). Service icons stay 3D art; the two families never mix.
 *  Used by the Lịch sử row, Kết quả and Chi tiết hero — same glyph inside and outside. VPoint rows keep the VPoint coin. */
import { HugeiconsIcon } from "@hugeicons/react"
import {
  BankIcon, ChartIncreaseIcon, ChartUpIcon, CreditCardIcon, MoneyReceive01Icon, MoneySend01Icon,
} from "@hugeicons/core-free-icons"
import { cn } from "@core/lib/utils"
import { TRANSACTION_ICON_SVG } from "./transaction-icons"

type Glyph = typeof BankIcon
/* Figma [Handoff] Transaction History › UI › Lịch sử giao dịch › Transaction record › Type (Icon) (OuNZtA4RSop1dstOHs9Gud
   6005:61844, user 2026-11-26 "lấy theo figma", "dùng icon trong figma"): the exact Figma SVGs (Hugeicons sharp drawings, not the
   rounded free set), placed in their 24 frame, two-tone (transaction-icons.ts; plain copies in public/core-wallet/history/type/*.svg).
   Merchant = the merchant logo (data). Types Figma does not draw (Nhận tiền, Sinh lời, Vay, chuyển ngân hàng) keep a Hugeicon. */
const FIGMA_ASSET: Record<string, string> = {
  /* Nạp / Rút */
  topup: "topup", withdraw: "withdraw", spend: "spend", "vp-topup": "vp-topup",
  /* Chuyển tiền: P2P, tới ngân hàng / ví khác (user 2026-11-26: detail "Chuyển tiền" showed a bank glyph — same icon as the list now) */
  p2p: "transfer", transfer: "transfer", bank: "transfer",
  /* QR: VNPAY-QR, QR V-Smart, VietQR */
  qr: "qr", vnpay: "qr", "qr-pay": "qr", "vietqr-global": "qr",
  /* Thanh toán: hóa đơn / VAS (điện thoại, data, mã thẻ), khoản vay, trả sau, dịch vụ đối tác */
  payment: "payment", bill: "payment", "loan-repay": "payment",
  /* One transaction icon per transaction GROUP (user 2026-11-26 "nhận tiền thì chung 1 icon"): VAS is the exception: one icon per service (below);
     the 3D art is the SERVICE icon and belongs to the receiving party (B), never here. */
  /* VAS exception (user 2026-11-26 "phân biệt đi đừng để 1 icon"): each service has its own icon. */
  electric: "electric", water: "water", internet: "internet", "vas-loan": "vas-loan", "phone-topup": "phone-topup", data: "data", card: "card",
  /* Nhận tiền (ví, QR) = one icon; Sinh lời (nạp, rút, lãi) = one icon. Figma Type Icon has neither yet → Hugeicons money-receive /
     chart-up (review 01/12: Sinh lời = biểu đồ + mũi tên như earn-hero-chart.webp, không còn heo), exported to type/receive.svg, type/earn-*.svg like the Figma set. */
  received: "receive", "received-bank": "receive",
  /* review 01/12 v.thanhmt12 LD-list-ready "icon đang không đúng": giải ngân Vay nhanh hiện là dòng "Nhận tiền" → chung icon Nhận tiền
     (user 2026-11-26 "nhận tiền thì chung 1 icon"), không còn túi tiền MoneyBag02 (bộ rounded, lệch họ icon Figma). */
  "loan-disburse": "receive",
  "earn-topup": "earn-topup", "earn-withdraw": "earn-withdraw", "earn-profit": "earn-profit",
  "paylater-pay": "payment", postpaid: "postpaid", "paylater-repay": "payment", "gsm-bike": "payment", "gsm-food": "payment", "gsm-delivery": "payment",
  refund: "refund", "refund-postpaid": "refund" /* review 30/11 DC-result-tra-sau: Hoàn tiền Trả sau = icon Hoàn tiền */, insurance: "insurance", train: "train",
}
export const TYPE_GLYPH: Record<string, Glyph> = {
  bank: BankIcon, received: MoneyReceive01Icon, "received-bank": MoneyReceive01Icon,
  "earn-topup": ChartUpIcon, "earn-withdraw": ChartUpIcon, "earn-profit": ChartIncreaseIcon, "card-link": CreditCardIcon,
}

/** Transaction icon (user 2026-11-26: "chỗ đó phải gọi là transaction icon"): the one icon of a transaction —
 *  list row, Chi tiết hero, VAS receipt hero and the LSGD icon table all render it. */
/** Grey round shape (Background/Secondary) + 1 line glyph, sized for a row (48) or a hero (56). */
/** Only VPoint icons are amber (user 2026-11-26 "các icon vpoint đổi màu chứ ko phải icon ví"); VPoint-only glyphs are always toned. */
const TONED = new Set(["vp-topup", "spend"])

/** `tone="warn"`: every VPoint icon is amber (user 2026-11-26 "tất cả icon của Vpoint đều vàng"). */
export function TypeGlyph({ type, size = 48, className, tone }: { type: string; size?: number; className?: string; tone?: "warn" }) {
  const asset = FIGMA_ASSET[type]
  const glyph = Math.round(size * 0.5)
  return <span aria-hidden data-type-glyph={type} className={cn("relative grid shrink-0 place-items-center rounded-full", tone === "warn" || TONED.has(asset ?? "") ? cn("bg-[var(--vp-color-background-contextual-warning-subtle)] text-[var(--vp-color-foreground-warning)]", tone === "warn" && "[&_path]:!stroke-current") : "bg-[var(--vp-color-button-secondary-background)] text-foreground", className)} style={{ width: size, height: size }}>
    {asset
      /* Inline two-tone Figma artwork: ink follows currentColor, accent = success / danger token (not a one-colour mask). */
      ? <svg viewBox="0 0 24 24" width={glyph} height={glyph} fill="none" className="block" dangerouslySetInnerHTML={{ __html: TRANSACTION_ICON_SVG[asset] ?? "" }} />
      : <HugeiconsIcon icon={TYPE_GLYPH[type] ?? MoneySend01Icon} size={glyph} strokeWidth={1.5} />}
    {/* Figma Hoàn tiền: "đ" (Semibold 12; one colour like the icon — only Nạp / Rút carry an accent) inside the cashback circle — right edge x 27, centre y 23.5 of the 48 frame. */}
    {asset === "refund" && <span className="absolute" style={{ fontWeight: "var(--vp-type-title-s-weight)", right: size * (21 / 48), top: size * (23.5 / 48), transform: "translateY(-50%)", fontSize: size / 4, lineHeight: 1 }}>đ</span>}
  </span>
}

/** Preferred name (user 2026-11-26). */
export const TransactionIcon = TypeGlyph
