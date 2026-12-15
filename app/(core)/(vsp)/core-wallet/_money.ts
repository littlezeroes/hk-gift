import { formatMoneyNumber } from "@core/lib/money"

/* Demo calculation helpers, not a live exchange-rate feed.
 * The Figma sample's inconsistent static labels are isolated behind
 * referenceExample in _screen.tsx. Editing the amount uses these helpers.
 */
export const LAK_RATE = 12
export const FEE_VND = 12_000

/** Merchant amount displayed in the supplied QR reference. */
export const QR_AMOUNT = { merchant: 888_888, p2p: 9_000_000 } as const

export function formatVnd(amount: number): string {
  return formatMoneyNumber(Math.max(0, Math.round(amount)))
}

/** Digits typed on the custom keyboard → grouped display (1.000.000) */
export function groupDigits(raw: string): string {
  if (!raw) return ""
  const [int, dec] = raw.split(".")
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".")
  return dec === undefined ? grouped : `${grouped},${dec}`
}

/** Hạn mức mỗi giao dịch — 100 triệu đồng. Luồng LAK quy ra VND rồi mới chặn. */
export const MAX_VND = 100_000_000

/**
 * Keyboard reducer shared by both screens.
 * Bàn phím trong comp là 1–9 · 000 · 0 · xoá — không có dấu thập phân,
 * nên "000" nối ba chữ số 0 và chặn khi vượt hạn mức.
 */
export function pressKey(raw: string, key: string, isForeign: boolean): string {
  if (key === "000" && (raw === "" || raw === "0")) return raw
  const next = raw === "0" ? key : raw + key
  const vnd = isForeign ? Number(next) * LAK_RATE : Number(next)
  if (!Number.isFinite(vnd) || vnd > MAX_VND) return raw
  return next
}
