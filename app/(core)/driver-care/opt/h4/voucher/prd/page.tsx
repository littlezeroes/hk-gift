"use client"

import { useSearchParams } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { useBack } from "../../detail-kit"

/* Placeholder cho các màn trong PRD Ưu đãi VinClub (20/10) chưa thiết kế — dùng trên canvas flow "Ưu đãi VinClub · PRD".
 * ?sc=<mã> → tóm tắt spec từ PRD; data-todo để canvas đếm "Chưa làm". Thiết kế xong thì thay frame bằng route thật. */
type Spec = { id: string; title: string; us: string; when: string; spec: string[] }
const SPECS: Spec[] = [
]

export default function PrdPlaceholder() {
  const back = useBack()
  const sc = useSearchParams().get("sc")
  const s = SPECS.find(x => x.id === sc) ?? { id: "PRD", title: "Ưu đãi VinClub", us: "", when: "Các màn trong flow đã có route minh họa trên canvas.", spec: ["Mở flow Ưu đãi VinClub · PRD trên canvas để xem từng màn."] }
  return <main data-todo={SPECS.length ? `${s.id} · ${s.title}` : undefined} className="mx-auto max-w-[390px] min-h-screen bg-background text-foreground">
    <Header hostTypography title={s.title} leading={<Button variant="secondary" size="32" aria-label="Quay lại" onClick={back} className="size-[44px] p-0 [&>span:first-child]:bg-transparent"><ChevronLeft size={22} /></Button>} />
    <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
      <div className="rounded-28 border-2 border-dashed border-border p-[var(--vp-space-card-padding)]">
        <p className="typo-caption-m text-foreground-secondary">{s.id} · {s.us}</p>
        <h1 className="pt-[var(--vp-space-stack-xs)] typo-title-l">{SPECS.length ? "Chưa thiết kế" : "Các màn đã có trên canvas"}</h1>
        <p className="pt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">{s.when}</p>
      </div>
      <h2 className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s">Spec từ PRD</h2>
      <ul className="flex flex-col gap-[var(--vp-space-stack-md)] pl-[var(--vp-space-card-padding-spacious)] list-disc typo-body-m">{s.spec.map(t => <li key={t}>{t}</li>)}</ul>
    </section>
  </main>
}
