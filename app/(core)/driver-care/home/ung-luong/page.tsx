import { redirect } from "next/navigation"

/* Điểm vào cũ (/home/ung-luong, /goc/ung-luong) → Onboarding Ứng lương, giữ query (brand, tier…). */
export default async function SalaryIntro({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(await searchParams)) {
    if (typeof value === "string") query.set(key, value)
    else value?.forEach(v => query.append(key, v))
  }
  const qs = query.toString()
  redirect("/driver-care/home/ung-luong/gioi-thieu" + (qs ? "?" + qs : ""))
}
