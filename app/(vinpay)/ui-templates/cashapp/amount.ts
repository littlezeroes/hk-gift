/** Keep keypad state as a decimal string; avoid float rounding and invalid money. */
export function updateCashAmount(value: string, key: string): string {
  if (key === '⌫') return value.slice(0, -1) || '0'
  if (key === '.') return value.includes('.') ? value : `${value}.`
  if (!/^\d$/.test(key)) return value
  if (value.includes('.') && value.split('.')[1].length >= 2) return value
  const next = value === '0' ? key : value + key
  return next.replace('.', '').length <= 7 ? next : value
}
