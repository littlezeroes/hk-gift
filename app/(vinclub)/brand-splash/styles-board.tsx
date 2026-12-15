'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ClubHeader as Header } from '@vsp/design-system/components/composite/header/surface-header'
import { ClubButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { ClubFixedBottom as FixedBottom } from '@vsp/design-system/components/composite/fixed-bottom/fixed-bottom'
import { directions } from './style-directions'
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


const base = '/brand-splash/style-research/'
const filters = [{ id: 'all', label: 'Tất cả 8 hướng' }, { id: 'light', label: 'Trong & sáng' }, { id: 'dark', label: 'Kính tối' }, { id: 'color', label: 'Màu & đổi sắc' }]

export function StylesBoard() {
  const [filter, setFilter] = useState('all')
  const [playing, setPlaying] = useState<string[]>([])
  const visible = directions.filter(d => filter === 'all' || (filter === 'picks' ? d.pick : d.group === filter))
  return <main className="min-h-screen bg-background text-foreground">
    <Header variant="large-title" largeTitle="VinClub / Material research" />
    <section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground-secondary">3D · Premium · Glass / 08 directions</p>
      <h1 className="mt-[var(--vp-space-stack-lg)] max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">Tám chất liệu.<br />Tám cách xuất hiện.</h1>
      <p className="mt-[var(--vp-space-stack-xl)] max-w-2xl text-base leading-7 text-foreground-secondary">Một vòng khám phá mới cho splash VinClub: từ kính quang học tinh khiết đến sapphire, kính khói và vật liệu đổi sắc. Mỗi hướng có một cách chuyển động riêng.</p>
      <p className="mt-[var(--vp-space-stack-md)] max-w-2xl text-sm leading-6 text-foreground-secondary">Đây là bảng nghiên cứu với hình và clip của các studio được ghi nguồn, chưa phải 8 animation VinClub hoàn thiện. Phần “Motion cho VinClub” là ý tưởng đề xuất; thời lượng là dự kiến.</p>
      <Link href="/brand-splash/vinclub/glass" className="mt-[var(--vp-space-stack-xl)] inline-block font-semibold underline underline-offset-4">Xem 4 option 3D kết hợp mới ↗</Link>
      <div className="mt-[var(--vp-space-section-gap)] flex flex-wrap gap-[var(--vp-space-inline-md)]" aria-label="Lọc hướng chất liệu">
        <Button variant="primary" size="48" aria-pressed={filter === 'picks'} onClick={() => setFilter(filter === 'picks' ? 'all' : 'picks')}>3 hướng ưu tiên</Button>
        {filters.map(f => <Button key={f.id} variant="secondary" size="48" aria-pressed={filter === f.id} className={filter === f.id ? 'ring-2 ring-foreground' : ''} onClick={() => setFilter(f.id)}>{f.label}</Button>)}
      </div>
    </section>
    <section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">
      <div className="mb-[var(--vp-space-stack-md)] flex items-baseline justify-between gap-[var(--vp-space-item-gap)]"><h2 className="text-xl font-semibold">Chọn cảm giác trước, dựng chuyển động sau</h2><span className="shrink-0 text-sm text-foreground-secondary">{visible.length} hướng</span></div>
      <div className="grid gap-[var(--vp-space-stack-xl)] md:grid-cols-2 xl:grid-cols-4">
        {visible.map(d => <article key={d.id} data-direction={d.id} className="overflow-hidden rounded-28 bg-secondary">
          <div className="relative aspect-[16/10] overflow-hidden">
            {d.film && playing.includes(d.id) ? <video className="h-full w-full object-contain" src={base + d.film} controls autoPlay muted playsInline preload="metadata" aria-label={`Clip tham khảo ${d.name}`} /> : <Image src={base + d.image} alt={`${d.project} — tham khảo ${d.vn}`} fill unoptimized sizes="(min-width:1280px) 25vw, (min-width:768px) 50vw, 100vw" className="object-cover" />}
          </div>
          <div className="p-[var(--vp-space-card-padding-spacious)]">
            <div className="flex items-center justify-between text-xs font-medium text-foreground-secondary"><span>/{d.id}</span>{d.pick && <span>ƯU TIÊN THỬ</span>}</div>
            <h3 className="mt-[var(--vp-space-stack-md)] text-2xl font-semibold tracking-tight">{d.name}</h3>
            <p className="mt-[var(--vp-space-stack-xs)] text-sm font-medium">{d.vn}</p>
            <p className="mt-[var(--vp-space-stack-lg)] text-sm leading-6 text-foreground-secondary">{d.mood}</p>
            <p className="mt-[var(--vp-space-stack-md)] text-sm leading-6 text-foreground-secondary">{d.material}</p>
            <div className="mt-[var(--vp-space-stack-xl)] rounded-14 bg-background p-[var(--vp-space-card-padding)]"><p className="text-xs font-semibold uppercase tracking-wide">Motion cho VinClub · {d.duration}</p><p className="mt-[var(--vp-space-stack-sm)] text-sm leading-6">{d.motion}</p></div>
            {d.film && <Button variant="secondary" size="32" className="mt-[var(--vp-space-stack-lg)]" onClick={() => setPlaying(p => p.includes(d.id) ? p.filter(id => id !== d.id) : [...p, d.id])}>{playing.includes(d.id) ? 'Về hình tham khảo' : 'Xem clip chất liệu'}</Button>}
            <a className="mt-[var(--vp-space-stack-xl)] block text-sm font-semibold underline underline-offset-4" href={d.url} target="_blank" rel="noreferrer">{d.studio} ↗</a>
            <p className="mt-[var(--vp-space-stack-xs)] text-xs leading-5 text-foreground-secondary">{d.project} · hình/film tham khảo</p>
          </div>
        </article>)}
      </div>
    </section>
    <section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]"><h2 className="text-xl font-semibold">Nên thử hướng nào trước?</h2><p className="mt-[var(--vp-space-stack-md)] max-w-3xl leading-7 text-foreground-secondary">01 Clear optical nếu muốn sang và tinh khiết. 03 Smoked glass nếu muốn tương phản mạnh. 06 Sapphire + titanium nếu muốn cảm giác vật phẩm cao cấp. 04 Liquid glass là hướng thử thêm khi ưu tiên khoảnh khắc bất ngờ.</p></section>
    <FixedBottom className="!relative !border-0 !shadow-none"><p className="text-xs leading-5 text-foreground-secondary">Visual credits: Dabarti · Tendril · Found · FutureDeluxe. Các clip trên trang là trích đoạn nghiên cứu chất liệu từ nguồn, không minh họa chính xác chuyển động đề xuất.</p><HomeIndicatorBar className="mx-auto mt-[var(--vp-space-section-gap)]" /></FixedBottom>
  </main>
}
