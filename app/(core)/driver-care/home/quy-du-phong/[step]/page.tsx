import { goNew, NEW_ROUTE } from "../_redirect"

export function generateStaticParams() {
  return Object.keys(NEW_ROUTE).map(step => ({ step }))
}
export default async function Page({ params, searchParams }: { params: Promise<{ step: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { step } = await params
  goNew(step, await searchParams)
}
