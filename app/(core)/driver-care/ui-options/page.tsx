"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@vsp/design-system/components/base/button/button'
import { ChevronLeft, ChevronRight } from '../_icons'
import { OPTIONS } from './options'
import { cn } from '@core/lib/utils'

export default function UIOptions(){
 const [selected,setSelected]=useState<string[]>([])
 const [compare,setCompare]=useState(false)
 const visible=compare?OPTIONS.filter(o=>selected.includes(o.id)):OPTIONS
 function toggle(id:string){setSelected(s=>s.includes(id)?s.filter(x=>x!==id):[...s.slice(-1),id])}
 return <main data-brand="gsm" className="min-h-screen bg-secondary text-foreground pb-[var(--vp-space-section-break-spacious)]">
  <header className="px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-gap)] bg-background sticky top-0 z-30 shadow-subtle">
   <div className="max-w-[1440px] mx-auto">
    <Link href="/driver-care" className="inline-flex items-center gap-[var(--vp-space-inline-xs)] typo-body-s text-foreground-secondary"><ChevronLeft size={16}/>Driver Care hiện tại</Link>
    <div className="flex flex-wrap justify-between items-end gap-[var(--vp-space-item-gap)] mt-[var(--vp-space-stack-md)]">
     <div><h1 className="typo-heading-m">10 hướng thiết kế Driver Care</h1><p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-sm)]">Cùng nội dung, mười cách tổ chức trải nghiệm. Cuộn trong từng màn để xem toàn bộ.</p></div>
     <div className="flex items-center gap-[var(--vp-space-inline-md)]"><Button variant="primary" size="32" disabled={!compare&&selected.length!==2} onClick={()=>setCompare(!compare)}>{compare?'Xem cả 10':'So sánh '+selected.length+'/2'}</Button>{selected.length>0&&<Button variant="secondary" size="32" onClick={()=>{setSelected([]);setCompare(false)}}>Bỏ chọn</Button>}</div>
    </div>
   </div>
  </header>
  <section aria-label="10 phương án UI" className={cn('px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)] max-w-[1440px] mx-auto grid gap-[var(--vp-space-section-gap)]',compare?'grid-cols-1 md:grid-cols-2':'grid-cols-1 md:grid-cols-2 xl:grid-cols-3')}>
   {visible.map(o=><article key={o.id} className={cn('min-w-0 rounded-28 bg-background p-[var(--vp-space-card-padding-compact)]',selected.includes(o.id)&&'ring-2 ring-foreground-brand')}>
    <div className="flex justify-between items-start gap-[var(--vp-space-inline-md)] p-[var(--vp-space-surface-block-inset)]"><div><h2 className="typo-title-m">{o.id} · {o.name}</h2><p className="typo-caption-m text-foreground-secondary mt-[var(--vp-space-stack-xs)] min-h-[36px]">{o.note}</p></div><Button variant="secondary" size="32" aria-pressed={selected.includes(o.id)} onClick={()=>toggle(o.id)}>{selected.includes(o.id)?'Đã chọn':'Chọn'}</Button></div>
    <iframe title={`${o.id} · ${o.name}`} loading={Number(o.id)<=3?"eager":"lazy"} src={`/driver-care/ui-options/preview?option=${o.id}&brand=gsm&phase=t12&from=h4`} className="block w-full max-w-[390px] mx-auto h-[780px] rounded-28 bg-background"/>
    <Link href={`/driver-care/ui-options/preview?option=${o.id}&brand=gsm&phase=t12&from=h4`} target="_blank" rel="noreferrer" className="flex items-center justify-between p-[var(--vp-space-card-padding-compact)] typo-title-xs">Mở riêng phương án {o.id}<ChevronRight size={16}/></Link>
   </article>)}
  </section>
 </main>
}
