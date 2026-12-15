/** /vas → /vas/home, keeping every query param (embedded, hostCanvas, brand, state…). */
import { redirect } from "@registry/lib/preview-navigation"

export default async function VasIndex({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams
  const query = new URLSearchParams()
  for (const [name, value] of Object.entries(params)) {
    if (Array.isArray(value)) value.forEach(item => query.append(name, item))
    else if (value !== undefined) query.set(name, value)
  }
  const text = query.toString()
  redirect(text ? `/vas/home?${text}` : "/vas/home")
}
