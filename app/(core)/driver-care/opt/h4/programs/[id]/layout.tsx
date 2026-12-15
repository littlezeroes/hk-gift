import { PROGRAMS } from "../data"

export function generateStaticParams() {
  return PROGRAMS.map(({ id }) => ({ id }))
}

export default function Layout({ children }: { children: React.ReactNode }) { return children }
