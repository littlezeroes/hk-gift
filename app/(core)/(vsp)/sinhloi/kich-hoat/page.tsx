import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { ROUTES as entry } from "../entry/routes"
import { ROUTES as intro } from "../intro/routes"
import { ROUTES as activate } from "../activate/routes"
import { ROUTES as result } from "../result-activate/routes"

/* Index để review flow Kích hoạt sinh lời (Figma k8O71GbRiiWsL0xG0f1qSh · section 40027140:64324). */
const FIGMA = "https://www.figma.com/design/k8O71GbRiiWsL0xG0f1qSh/VSP-x-GSM-_-User-30-9?node-id="
const GROUPS = [
  { title: "1 · Điểm vào", routes: entry },
  { title: "2 · Giới thiệu VinPay Earn", routes: intro },
  { title: "3 · Đăng ký & ký hợp đồng", routes: activate },
  { title: "4 · Kết quả VinPay Earn", routes: result },
]
const withBrand = (path: string) => path + (path.includes("?") ? "&" : "?") + "brand=gsm"

export default function KichHoatReview() {
  const total = GROUPS.reduce((n, g) => n + g.routes.length, 0)
  return <main data-brand="gsm" className="mx-auto min-h-dvh max-w-[390px] bg-background text-foreground pb-[var(--vp-space-section-break)]">
    <header className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">
      <h1 className="typo-title-l">VinPay Earn · Kích hoạt sinh lời</h1>
      <p className="typo-body-s text-foreground-secondary pt-[var(--vp-space-stack-xs)]">{total} màn theo Figma · bấm để mở, “Figma” để đối chiếu</p>
    </header>
    {GROUPS.map(g => <section key={g.title} aria-labelledby={g.title}>
      <h2 id={g.title} className="typo-title-s px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">{g.title}</h2>
      <ul className="mx-[var(--vp-space-item-gap)] rounded-14 bg-secondary">
        {g.routes.map(r => <li key={r.path} className="flex items-center gap-[var(--vp-space-inline-md)] px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-surface-block-inset)]">
          <Link href={withBrand(r.path)} className="flex min-w-0 flex-1 items-center gap-[var(--vp-space-inline-md)]">
            <span className="min-w-0 flex-1 typo-body-m">{r.title}</span>
            <ChevronRight size={18} className="shrink-0 text-foreground-tertiary" />
          </Link>
          <a href={FIGMA + r.figma.replace(":", "-")} target="_blank" rel="noreferrer" className="typo-caption-m text-foreground-brand">Figma</a>
        </li>)}
      </ul>
    </section>)}
  </main>
}
