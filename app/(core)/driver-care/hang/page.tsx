import { redirect } from "next/navigation"

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const values = await searchParams
  const query = new URLSearchParams({ brand: "gsm", phase: "t12", from: "h4" })
  for (const [key, value] of Object.entries(values)) {
    if (typeof value === "string") query.set(key, value)
    else if (Array.isArray(value)) { query.delete(key); value.forEach(v => query.append(key, v)) }
  }
  redirect("/driver-care/opt/h4/hang?" + query.toString())
}
