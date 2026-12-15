import type { ReactNode } from "react"
import s from "./layout.module.css"

export default function VayNhanhLayout({ children }: { children: ReactNode }) {
  return <div className={s.flow}>{children}</div>
}
