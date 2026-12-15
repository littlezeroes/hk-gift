"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@vsp/design-system/components/base/button/button"
import { cn } from "@core/lib/utils"
import options from "./options.json"

export default function PerkOptions() {
  const [selected, setSelected] = useState<string[]>([])
  const [compare, setCompare] = useState(false)
  const visible = compare ? options.filter(o => selected.includes(o.id)) : options
  function toggle(id: string) {
    setSelected(current => current.includes(id) ? current.filter(x => x !== id) : [...current.slice(-1), id])
  }
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)] pb-[var(--vp-space-section-gap)] max-w-[1440px] mx-auto">
        <Link href="/driver-care" className="typo-body-s text-foreground-secondary">← Driver Care</Link>
        <h1 className="typo-heading-m mt-[var(--vp-space-stack-lg)]">Đặc quyền Bác tài xanh · 20 phương án</h1>
        <p className="typo-body-m text-foreground-secondary mt-[var(--vp-space-stack-sm)] max-w-[760px]">
          Chọn hình đại diện cho bác tài: cùng ngôn ngữ 3D GSM, khác nhân vật, hình khối và bố cục.
        </p>
        <p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-sm)]">
          Bản thử visual. Nội dung quyền lợi sẽ ghép sau khi xác nhận; các mẫu không dùng số liệu hay ưu đãi giả định.
        </p>
        <div className="flex flex-wrap items-center gap-[var(--vp-space-inline-lg)] mt-[var(--vp-space-section-gap)]">
          <Button variant="primary" size="32" disabled={!compare && selected.length !== 2} onClick={() => setCompare(!compare)}>
            {compare ? "Xem đủ 20 mẫu" : `So sánh ${selected.length}/2 mẫu`}
          </Button>
          {(compare || selected.length > 0) && <Button variant="secondary" size="32" onClick={() => { setSelected([]); setCompare(false) }}>Bỏ chọn</Button>}
          <span className="typo-body-s text-foreground-secondary">Chọn tối đa hai mẫu; bấm ảnh để xem bản gốc.</span>
        </div>
      </header>
      <section aria-label="Các phương án visual" className={cn("px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-break)] mx-auto max-w-[1440px] grid gap-[var(--vp-space-section-gap)]", compare ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-2")}>
        {visible.map(o => <article key={o.id} data-option={o.id} className={cn("rounded-28 bg-secondary p-[var(--vp-space-card-padding)]", selected.includes(o.id) && "ring-2 ring-foreground-brand")}>
          <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] pb-[var(--vp-space-stack-md)]">
            <div><h2 className="typo-title-m">{o.id} · {o.title}</h2><p className="typo-body-s text-foreground-secondary">{o.subtitle}</p></div>
            <Button variant="secondary" size="32" aria-pressed={selected.includes(o.id)} onClick={() => toggle(o.id)}>{selected.includes(o.id) ? "Đã chọn" : "Chọn"}</Button>
          </div>
          <a href={`/driver-care/perk-options/${o.id}.png`} target="_blank" rel="noreferrer" aria-label={`Xem ảnh gốc ${o.title}`} className="relative block rounded-14 overflow-hidden bg-background">
            <div className={cn("z-10 px-[var(--vp-space-card-padding)]", ["08", "19"].includes(o.id) ? "relative pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-card-padding-compact)]" : "absolute left-0 top-1/2 -translate-y-1/2 w-[46%]")}><h3 className="typo-title-m">Đặc quyền<br />Bác tài xanh</h3></div>
            <Image src={`/driver-care/perk-options/${o.id}.png`} alt={`Concept ${o.id}: ${o.subtitle}`} width={1200} height={600} sizes={compare ? "(max-width: 768px) 95vw, 650px" : "(max-width: 640px) 95vw, (max-width: 1280px) 45vw, 430px"} className="w-full aspect-[2/1] object-cover" />
          </a>
        </article>)}
      </section>
    </main>
  )
}
