import { redirect } from "next/navigation"

/* Vay nhanh đã thay bằng UI mới (Figma Cash Loan · Đăng ký khoản vay) ở /driver-care/vay-nhanh.
 * Route cũ chỉ còn chuyển hướng sang màn mới tương ứng, giữ nguyên query (?brand=gsm, …). */
const BASE = "/driver-care/vay-nhanh"
export const NEW_ROUTE: Record<string, string> = {
  home: BASE + "/gioi-thieu/onboarding",
  intro: BASE + "/gioi-thieu/onboarding",
  offer: BASE + "/gioi-thieu/offering",
  information: BASE + "/bo-sung-1/bo-sung-thong-tin",
  confirm: BASE + "/hop-dong/xac-nhan",
  contract: BASE + "/hop-dong/ky-hop-dong",
  otp: BASE + "/hop-dong/otp",
  success: BASE + "/trang-thai/giai-ngan-thanh-cong",
  "no-offer": BASE + "/trang-thai/khong-co-goi-vay",
  history: BASE + "/trang-thai/danh-sach",
  faq: BASE + "/gioi-thieu/onboarding",
}
export function goNew(step: string, searchParams: Record<string, string | string[] | undefined>): never {
  const q = new URLSearchParams()
  for (const [k, v] of Object.entries(searchParams)) if (typeof v === "string" && k !== "state") q.set(k, v)
  if (!q.has("brand")) q.set("brand", "gsm")
  redirect((NEW_ROUTE[step] ?? NEW_ROUTE.home) + "?" + q.toString())
}
