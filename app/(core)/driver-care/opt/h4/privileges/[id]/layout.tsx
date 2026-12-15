import { OFFLINE_PRIVILEGES } from "../data"

export function generateStaticParams() {
  return OFFLINE_PRIVILEGES.map(({ id }) => ({ id }))
}

export default function Layout({ children }: { children: React.ReactNode }) { return children }
