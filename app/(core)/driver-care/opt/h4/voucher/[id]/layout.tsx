import { VOUCHER_DETAILS } from "../details"

export function generateStaticParams() {
  return VOUCHER_DETAILS.map(({ id }) => ({ id }))
}

export default function Layout({ children }: { children: React.ReactNode }) { return children }
