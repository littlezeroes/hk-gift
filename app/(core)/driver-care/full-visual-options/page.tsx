"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@vsp/design-system/components/base/button/button"
import { cn } from "@core/lib/utils"
import options from "./options.json"

export default function FullVisualOptions() {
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
        <h1 className="typo-heading-m mt-[var(--vp-space-stack-lg)]">10 phương án visual toàn trang</h1>
        <p className="typo-body-m text-foreground-secondary mt-[var(--vp-space-stack-sm)] max-w-[760px]">
          Giữ mẫu 18 · Hành trình chung và 3 card đặc quyền. Mỗi phương án đồng bộ background, icon 3D và illustration.
        </p>
        <p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-sm)]">
          Đây là concept tạo bằng AI để chọn hướng. Chữ và chi tiết trong ảnh chưa phải UI đã triển khai.
        </p>
        <div className="flex flex-wrap items-center gap-[var(--vp-space-inline-lg)] mt-[var(--vp-space-section-gap)]">
          <Button variant="primary" size="32" disabled={!compare && selected.length !== 2} onClick={() => setCompare(!compare)}>
            {compare ? "Xem đủ 10 mẫu" : `So sánh ${selected.length}/2 mẫu`}
          </Button>
          {(compare || selected.length > 0) && <Button variant="secondary" size="32" onClick={() => { setSelected([]); setCompare(false) }}>Bỏ chọn</Button>}
          <span className="typo-body-s text-foreground-secondary">Chọn tối đa hai mẫu; bấm ảnh để xem bản gốc.</span>
        </div>
      </header>
      <section aria-label="Các phương án visual" className={cn("px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-break)] mx-auto max-w-[1440px] grid gap-[var(--vp-space-section-gap)]", compare ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3")}>
        {visible.map(o => <article key={o.id} className={cn("rounded-28 bg-secondary p-[var(--vp-space-card-padding)]", selected.includes(o.id) && "ring-2 ring-foreground-brand")}>
          <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] pb-[var(--vp-space-stack-md)]">
            <div><h2 className="typo-title-m">{o.id} · {o.title}</h2><p className="typo-body-s text-foreground-secondary">{o.subtitle}</p></div>
            <Button variant="secondary" size="32" aria-pressed={selected.includes(o.id)} onClick={() => toggle(o.id)}>{selected.includes(o.id) ? "Đã chọn" : "Chọn"}</Button>
          </div>
          <a href={`/driver-care/full-visual-options/${o.id}.png`} target="_blank" rel="noreferrer" aria-label={`Xem ảnh gốc ${o.title}`} className="block rounded-14 overflow-hidden bg-background">
            <Image src={`/driver-care/full-visual-options/${o.id}.png`} alt={`Concept ${o.id}: ${o.subtitle}`} width={780} height={1688} sizes={compare ? "(max-width: 768px) 95vw, 650px" : "(max-width: 640px) 95vw, (max-width: 1280px) 45vw, 430px"} className="w-full h-auto" />
          </a>
        </article>)}
      </section>
    </main>
  )
}
