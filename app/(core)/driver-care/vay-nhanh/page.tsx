import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { ROUTES as gioiThieu } from "./gioi-thieu/routes"
import { ROUTES as ekyc } from "./ekyc/routes"
import { ROUTES as boSung1 } from "./bo-sung-1/routes"
import { ROUTES as boSung2 } from "./bo-sung-2/routes"
import { ROUTES as hopDong } from "./hop-dong/routes"
import { ROUTES as trangThai } from "./trang-thai/routes"

/* Index để review flow Đăng ký khoản vay (Figma mVajVpHwBLc8e54qVQQFkD · section 64:214501). */
const FIGMA = "https://www.figma.com/design/mVajVpHwBLc8e54qVQQFkD/-Financial--Cash-Loan?node-id="
const GROUPS = [
  { title: "1 · Giới thiệu & đề xuất vay", routes: gioiThieu },
  { title: "2 · Xác thực danh tính (eKYC)", routes: ekyc },
  { title: "3 · Bổ sung thông tin", routes: boSung1 },
  { title: "4 · Địa chỉ & tài khoản nhận tiền", routes: boSung2 },
  { title: "5 · Xác nhận, ký hợp đồng, OTP", routes: hopDong },
  { title: "6 · Trạng thái hồ sơ & giải ngân", routes: trangThai },
]
const withBrand = (path: string) => path + (path.includes("?") ? "&" : "?") + "brand=gsm"

export default function VayNhanhReview() {
  const total = GROUPS.reduce((n, g) => n + g.routes.length, 0)
  return <main data-brand="gsm" className="mx-auto min-h-dvh max-w-[390px] bg-background text-foreground pb-[var(--vp-space-section-break)]">
    <header className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">
      <h1 className="typo-title-l">Vay nhanh · Đăng ký khoản vay</h1>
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
