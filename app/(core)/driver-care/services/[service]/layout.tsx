import { SERVICE_INTROS } from "../content"

export function generateStaticParams() {
  return Object.keys(SERVICE_INTROS).map(service => ({ service }))
}

export default function Layout({ children }: { children: React.ReactNode }) { return children }
