"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Header } from '@vsp/design-system/components/composite/header/header'
import { Button } from '@vsp/design-system/components/base/button/button'
import { WalletGlassBar as GlassBar } from '@vsp/design-system/components/composite/glass-bar/glass-bar'
import { WalletBottomSheet as BottomSheet } from '@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet'
import { ChevronLeft, ChevronRight, Gem, Wallet, ShieldCheck, Home, UserRound } from '../../_icons'
import { Icon3D } from '../../_dc'
import { useDC } from '../../_ui'
import { personaOf } from '../../_persona'
import { bacTaiXanh } from '../../_content'
import { useVouchers, VoucherCard, VoucherSheet, type Voucher } from '../../opt/h4/_voucher'
import { OPTIONS } from '../options'
import { cn } from '@core/lib/utils'
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


const A='/driver-care/visuals/gsm-v6/'
const PROGRAMS=[
 {id:'month',title:'Thưởng doanh số tháng 10',desc:'Đạt mục tiêu doanh số để nhận thưởng theo chương trình.',tag:'Theo dõi mục tiêu'},
 {id:'start',title:'Thưởng khởi đầu 30 ngày',desc:'Hoàn thành số chuyến mục tiêu trong tháng đầu.',tag:'Dành cho tài xế mới'},
 {id:'peak',title:'Thưởng giờ cao điểm',desc:'Chạy đúng giờ và khu vực được nhắc trên app.',tag:'Cập nhật mỗi ngày'},
]
type Programme=typeof PROGRAMS[number]

export default function Preview(){
 const sp=useSearchParams();const router=useRouter();const {href,tier,lv,seg}=useDC()
 const o=OPTIONS.find(x=>x.id===sp.get('option'))??OPTIONS[0]
 const member=personaOf(tier,sp.get('persona'));const vouchers=useVouchers()
 const [voucher,setVoucher]=useState<Voucher|null>(null);const [program,setProgram]=useState<Programme|null>(null)
 const [balance,setBalance]=useState(true)
 const ranked=href('/driver-care/opt/h4/hang',{from:'h4'})
 const allVouchers=href('/driver-care/opt/h4/voucher')
 const wallet=href('/driver-care/home/vi')
 const eligible=lv==='l2'&&tier>=1
 const shade=['02','06','07'].includes(o.id)?'bg-secondary':o.id==='04'?'bg-brand-subtle':'bg-background'
 const Title=({children,to}:{children:React.ReactNode;to?:string})=><div className="flex items-center justify-between gap-[var(--vp-space-inline-md)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]"><h2 className="typo-title-s">{children}</h2>{to&&<Link className="typo-caption-m text-foreground-secondary flex items-center shrink-0" href={to}>Xem tất cả<ChevronRight size={14}/></Link>}</div>
 const Member=({pass=false}:{pass?:boolean})=><Link href={ranked} data-member-tier className={cn('relative overflow-hidden flex gap-[var(--vp-space-inline-lg)] items-center rounded-28 p-[var(--vp-space-card-padding)]',pass?'bg-foreground text-background min-h-[176px]':'bg-brand-subtle text-foreground')}>
  {pass&&<img decoding="async" src={driverAsset(`/driver-care/ui-options/${o.id}.png`)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40"/>}
  <span className="relative size-[44px] rounded-14 bg-background text-foreground-brand flex items-center justify-center shrink-0"><Gem size={26}/></span>
  <span className="relative flex-1"><span className="block typo-caption-m">Hạng thành viên</span><strong className={cn('block',pass?'typo-title-xl':'typo-title-m')}>{member.rank}</strong>{pass&&<span className="block typo-caption-m mt-[var(--vp-space-stack-sm)]">Khám phá quyền lợi của bạn</span>}</span><ChevronRight size={18} className="relative"/>
 </Link>
 const Money=({mode='split'}:{mode?:'split'|'large'|'rows'|'compact'})=><div data-money className={cn('gap-[var(--vp-space-stack-sm)]',mode==='rows'?'flex flex-col':'grid grid-cols-2')}>
  <div className={cn('rounded-28 bg-background p-[var(--vp-space-card-padding)]',mode==='large'?'col-span-2 shadow-soft':'bg-sub-primary',mode==='rows'&&'flex items-center justify-between')}>
   <div><span className="flex items-center gap-[var(--vp-space-inline-sm)] typo-caption-m text-foreground-secondary"><Wallet size={16}/>Ví VinPay</span><Link href={wallet} className={cn('block mt-[var(--vp-space-stack-xs)]',mode==='large'?'typo-heading-m':'typo-title-m')}>{balance?'2.450.000đ':'••••••'}</Link></div>
   <div className="flex gap-[var(--vp-space-inline-md)] items-center mt-[var(--vp-space-stack-sm)]"><Link href={wallet} className="typo-caption-m text-foreground-brand">Nạp · Rút</Link>{mode==='large'&&<Button variant="secondary" size="32" onClick={()=>setBalance(!balance)}>{balance?'Ẩn số dư':'Hiện số dư'}</Button>}</div>
  </div>
  <Link href={href(eligible?'/driver-care/home/tai-chinh':'/driver-care/ekyc')} className={cn('rounded-28 bg-sub-primary p-[var(--vp-space-card-padding)]',mode==='large'&&'col-span-2 flex items-center justify-between')}>
   <span><span className="flex items-center gap-[var(--vp-space-inline-sm)] typo-caption-m text-foreground-secondary"><ShieldCheck size={16}/>Quỹ dự phòng</span><strong className="block typo-title-m mt-[var(--vp-space-stack-xs)]">{eligible?'5.000.000đ':'Xác thực để dùng'}</strong></span><ChevronRight size={16} className="mt-[var(--vp-space-stack-sm)]"/>
  </Link>
 </div>
 const Hero=({small=false}:{small?:boolean})=><div className={cn('relative rounded-28 overflow-hidden',small?'h-[116px]':'h-[180px]')}>
  <img decoding="async" src={driverAsset(`/driver-care/ui-options/${o.id}.png`)} alt={`Minh họa GSM — ${o.name}`} className="absolute inset-0 w-full h-full object-cover"/>
  <div className={cn('relative w-[49%] h-full p-[var(--vp-space-card-padding)] flex flex-col justify-center','text-foreground')}><p className={small?'typo-title-s':'typo-title-m'}>{o.lead}</p></div>
 </div>
 const Offers=({mode='rail'}:{mode?:'rail'|'grid'|'feature'|'list'})=><section data-group="voucher"><Title to={allVouchers}>Voucher của bạn</Title>
  {mode==='list'?<div className="flex flex-col gap-[var(--vp-space-stack-md)]">{vouchers.slice(0,3).map(v=><Button key={v.id} variant="secondary" className="!h-auto !rounded-28 !p-[var(--vp-space-surface-block-inset)] w-full" onClick={()=>setVoucher(v)}><span className="flex w-full items-center gap-[var(--vp-space-inline-lg)] text-left"><img decoding="async" src={driverAsset(v.image)} alt="" className="w-[88px] h-[60px] rounded-14 object-cover"/><span className="flex-1 min-w-0"><span className="block typo-title-xs line-clamp-2">{v.name}</span><span className="block typo-caption-s text-foreground-secondary line-clamp-1">{v.value}</span></span><ChevronRight size={16}/></span></Button>)}</div>:
  <div className={cn(mode==='rail'?'flex gap-[var(--vp-space-inline-lg)] overflow-x-auto pb-[var(--vp-space-stack-xs)]': 'grid grid-cols-2 gap-[var(--vp-space-inline-lg)]')}>
   {vouchers.slice(0,mode==='rail'?5:mode==='feature'?3:4).map((v,i)=><div key={v.id} className={cn(mode==='rail'?'shrink-0': 'min-w-0',mode==='feature'&&i===0&&'col-span-2')}><VoucherCard v={v} onOpen={setVoucher} full={mode!=='rail'}/></div>)}
  </div>}
 </section>
 const Offline=({mode='icons'}:{mode?:'icons'|'tiles'|'rows'})=><section data-group="offline"><Title>Ưu đãi tại điểm</Title><div className={cn(mode==='rows'?'flex flex-col gap-[var(--vp-space-stack-sm)]':mode==='tiles'?'grid grid-cols-2 gap-[var(--vp-space-stack-md)]':'grid grid-cols-3 gap-[var(--vp-space-stack-sm)]')}>
  {bacTaiXanh(seg).map(r=><Link key={r.id} href={href('/driver-care/home/dac-quyen')} className={cn('rounded-28',mode==='rows'?'flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]':mode==='tiles'?'bg-background p-[var(--vp-space-card-padding)] shadow-subtle':'py-[var(--vp-space-stack-sm)]')}>
   <Icon3D src={`${A}offline/${r.icon}.png`} size={mode==='tiles'?64:44}/><span className="block"><span className="block typo-title-xs mt-[var(--vp-space-stack-sm)]">{r.title}</span>{mode!=='icons'&&<span className="block typo-caption-s text-foreground-secondary mt-[var(--vp-space-stack-xs)]">{r.meta}</span>}</span>
  </Link>)}
 </div></section>
 const Programmes=({mode='rows'}:{mode?:'rows'|'cards'|'feature'|'steps'})=><section data-group="program"><Title>Chương trình của GSM</Title><div className={cn(mode==='cards'?'flex overflow-x-auto gap-[var(--vp-space-stack-md)]':'flex flex-col gap-[var(--vp-space-stack-md)]')}>
  {PROGRAMS.map((p,i)=><Button key={p.id} variant="secondary" onClick={()=>setProgram(p)} className={cn('!h-auto !rounded-28 !p-[var(--vp-space-card-padding-compact)]',mode==='cards'?'!w-[216px] shrink-0':'w-full')}><span className={cn('flex w-full gap-[var(--vp-space-stack-md)] text-left',mode==='cards'||(mode==='feature'&&i===0)?'flex-col':'items-center')}>
   {mode==='steps'&&<span className="typo-title-l text-foreground-brand">0{i+1}</span>}
   <img decoding="async" src={driverAsset(`${A}program/${p.id}.png`)} alt="" className={cn('rounded-14 object-cover shrink-0',mode==='cards'?'w-full h-[144px]':mode==='feature'&&i===0?'w-full h-[164px]':'size-[64px]')}/><span className="flex-1 min-w-0"><strong className="block typo-title-xs">{p.title}</strong><span className="block typo-caption-s text-foreground-secondary mt-[var(--vp-space-stack-xs)] whitespace-normal">{p.tag}</span></span>
  </span></Button>)}
 </div></section>
 const Space=({children}:{children:React.ReactNode})=><div className="pt-[var(--vp-space-stack-lg)]">{children}</div>
 return <main data-option={o.id} data-brand="gsm" className={cn('max-w-[390px] mx-auto min-h-screen text-foreground pb-[var(--vp-layout-clearance-glass-navigation)]',shade)}>
  <Header hostTypography title="Driver Care" leading={<Link href="/driver-care/ui-options?brand=gsm" aria-label="Quay lại các phương án" className="size-[44px] flex items-center justify-center"><ChevronLeft size={22}/></Link>} trailing={<Link href={ranked} aria-label="Hạng thành viên"><Gem size={22}/></Link>}/>
  <div className="px-[var(--vp-space-card-padding)]">
   {o.kind==='member'&&<><Member/><Space><Hero/></Space><Space><Money/></Space><Offers/><Offline/><Programmes/></>}
   {o.kind==='wallet'&&<><Member/><Space><Money mode="large"/></Space><Space><Hero small/></Space><Offers mode="grid"/><Offline mode="rows"/><Programmes/></>}
   {o.kind==='offers'&&<><Member/><Space><Hero/></Space><Offers mode="feature"/><Space><Money mode="compact"/></Space><Programmes mode="cards"/><Offline/></>}
   {o.kind==='station'&&<><Member/><Space><Hero/></Space><Offline mode="tiles"/><Space><Money mode="rows"/></Space><Offers mode="list"/><Programmes/></>}
   {o.kind==='campaign'&&<>
    <div className="relative -mx-[var(--vp-space-item-gap)] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-section-group-gap)] min-h-[248px] overflow-hidden">
      <img decoding="async" src={driverAsset("/driver-care/ui-options/05.png")} alt="" className="absolute inset-0 w-full h-full object-cover"/>
      <h1 className="relative w-[55%] typo-title-l mb-[var(--vp-space-stack-lg)]">Mỗi nỗ lực đều xứng đáng</h1>
      <Link href={ranked} data-member-tier className="relative inline-flex items-center gap-[var(--vp-space-inline-md)] rounded-14 bg-background/95 p-[var(--vp-space-card-padding-compact)]"><Gem size={24} className="text-foreground-brand"/><span><span className="block typo-caption-s">Hạng thành viên</span><strong className="block typo-title-m">{member.rank}</strong></span><ChevronRight size={16}/></Link>
    </div>
    <div className="relative -mx-[var(--vp-space-item-gap)] -mt-[var(--vp-space-stack-md)] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] rounded-t-28 bg-background"><Money/><Programmes/><Offers/><Offline/></div>
   </>}
   {o.kind==='pass'&&<><Member pass/><Space><Money/></Space><Offers/><Offline mode="rows"/><Programmes mode="cards"/></>}
   {o.kind==='bento'&&<><Member/><Space><Money/></Space><Offline mode="tiles"/><Space><Hero small/></Space><Offers mode="grid"/><Programmes mode="cards"/></>}
   {o.kind==='story'&&<><Member/><Space><Hero/></Space><p className="typo-body-s text-foreground-secondary pt-[var(--vp-space-stack-md)]">Chăm xe, chăm mình. Cùng khám phá quyền lợi dành cho bạn.</p><Space><Money mode="compact"/></Space><Programmes mode="feature"/><Offers mode="list"/><Offline mode="rows"/></>}
   {o.kind==='journey'&&<><Member/><Space><Hero/></Space><Programmes mode="steps"/><Space><Money mode="rows"/></Space><Offline/><Offers/></>}
   {o.kind==='quiet'&&<><Member/><Space><Hero small/></Space><Space><Money mode="rows"/></Space><Offers mode="list"/><Offline mode="rows"/><Programmes/></>}
  </div>
  <footer className="fixed bottom-0 inset-x-0 max-w-[390px] mx-auto px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-md)] pb-[var(--vp-space-stack-sm)] bg-background/95 z-20">
   <GlassBar activeItem="home" onItemChange={v=>router.push(v==='home'?href('/driver-care/ui-options/preview',{option:o.id}):v==='tier'?ranked:href('/driver-care/tai-khoan'))} items={[{value:'home',label:'Trang chủ',icon:<Home size={22}/>},{value:'tier',label:'Hạng',icon:<Gem size={22}/>},{value:'account',label:'Tài khoản',icon:<UserRound size={22}/>} ]}/>
   <HomeIndicatorBar className="mx-auto mt-[var(--vp-space-stack-md)]" />
  </footer>
  <VoucherSheet open={voucher} onClose={()=>setVoucher(null)}/>
  <BottomSheet open={!!program} onClose={()=>setProgram(null)} title={program?.title}>{program&&<div className="pb-[calc(var(--vp-layout-tab-bar)_+_var(--vp-space-section-group-gap))]"><img decoding="async" src={driverAsset(`${A}program/${program.id}.png`)} alt="" className="w-full max-h-[220px] object-contain rounded-28"/><p className="typo-body-m pt-[var(--vp-space-stack-lg)]">{program.desc}</p></div>}</BottomSheet>
 </main>
}
