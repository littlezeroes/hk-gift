import { WELFARE } from "../data"

export function generateStaticParams() {
  return WELFARE.map(({ id }) => ({ id }))
}

export default function Layout({ children }: { children: React.ReactNode }) { return children }
