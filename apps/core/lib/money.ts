/** R1: Vietnamese đồng, grouped with dots, no space before the lowercase đ. */
const vndNumber = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 })

/** Number only, for editable fields and amounts with a separate currency slot. */
export function formatMoneyNumber(amount: number): string {
  return vndNumber.format(amount)
}

/** Display amount, including its currency: money(1_000_000) → "1.000.000đ". */
export function money(amount: number): string {
  return `${formatMoneyNumber(amount)}đ`
}
