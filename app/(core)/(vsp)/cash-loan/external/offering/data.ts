/**
 * Dữ liệu + công thức cho Offering (Figma B59vkwL2oTi5tjhBfNij3p, section 64:215409, UI spec 64:215418).
 *
 * - Bước slider linh hoạt (Slider Specs 64:215511): 500k → 5tr bước 500k, 5tr → 20tr bước 1tr, 20tr → 80tr bước 5tr.
 * - Trả góp đều (annuity): 3.000.000đ × 12 kỳ × 3.2%/tháng = 305.000đ/kỳ, tổng 3.660.000đ — khớp số trong Figma.
 * - Gói 0%: trả gốc chia đều, lãi 0đ.
 */

export const MIN_AMOUNT = 500_000
export const MAX_AMOUNT = 80_000_000

function buildSteps(): number[] {
  const out: number[] = []
  for (let v = 500_000; v <= 5_000_000; v += 500_000) out.push(v)
  for (let v = 6_000_000; v <= 20_000_000; v += 1_000_000) out.push(v)
  for (let v = 25_000_000; v <= MAX_AMOUNT; v += 5_000_000) out.push(v)
  return out
}

export const STEPS = buildSteps()

export function nearestStepIndex(amount: number): number {
  let best = 0
  for (let i = 0; i < STEPS.length; i++) {
    if (Math.abs(STEPS[i] - amount) < Math.abs(STEPS[best] - amount)) best = i
  }
  return best
}

/** 500000 → "500k", 1500000 → "1.5tr", 45000000 → "45tr" */
export function shortAmount(v: number): string {
  if (v < 1_000_000) return `${Math.round(v / 1000)}k`
  const tr = v / 1_000_000
  return `${Number.isInteger(tr) ? tr : tr.toFixed(1)}tr`
}

/** 3000000 → "3.000.000đ" */
export function vnd(v: number): string {
  return `${Math.round(v).toLocaleString("de-DE")}đ`
}

export interface Plan {
  months: number
  /** lãi %/tháng; 0 = gói 0% */
  rate: number
  /** số tiền mỗi kỳ (làm tròn nghìn, như hiển thị trên card) */
  monthly: number
  total: number
  interest: number
}

export const REGULAR_TENORS = [12, 15, 18, 24, 30, 36, 48]
export const REGULAR_RATE = 3.2
export const ZERO_TENORS = [1, 2, 3, 6]

export function makePlan(amount: number, months: number, rate: number): Plan {
  const r = rate / 100
  const exact = r === 0 ? amount / months : (amount * r) / (1 - Math.pow(1 + r, -months))
  const monthly = Math.round(exact / 1000) * 1000
  const total = monthly * months
  return { months, rate, monthly, total, interest: Math.max(0, total - amount) }
}

export function plansFor(amount: number, zero: boolean): Plan[] {
  return zero
    ? ZERO_TENORS.map((m) => makePlan(amount, m, 0))
    : REGULAR_TENORS.map((m) => makePlan(amount, m, REGULAR_RATE))
}

export interface ScheduleRow {
  no: string
  due: string
  amount: number
}

/** Lịch thanh toán dự kiến: kỳ đầu 12/08/2026, mỗi tháng một kỳ. */
export function scheduleFor(plan: Plan): ScheduleRow[] {
  const rows: ScheduleRow[] = []
  for (let i = 0; i < plan.months; i++) {
    const d = new Date(2026, 7 + i, 12)
    const due = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`
    rows.push({ no: String(i + 1).padStart(2, "0"), due, amount: plan.monthly })
  }
  return rows
}
