import { goNew } from "./_redirect"

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  goNew("home", await searchParams)
}
